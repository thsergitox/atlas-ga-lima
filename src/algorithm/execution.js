import { crossover, mutate, shuffle, totals } from './operators.js';
import { selectParents } from './execution-selection.js';

function validateInputs(profile, matrices, initial, size, generations) {
  const n = matrices.distance.length;
  if (n < 4 || !Number.isInteger(size) || size < 6 || size % 2 ||
      !Number.isInteger(generations) || generations < 0) {
    throw new Error('COX requiere al menos 4 destinos, población par de al menos 6 y generaciones enteras no negativas.');
  }
  if (!Number.isInteger(profile.start) || profile.start < 1 || profile.start > n ||
      !(profile.budget > 0) || (profile.n !== undefined && profile.n !== n)) {
    throw new Error('El inicio, presupuesto o tamaño del perfil no coincide con las matrices.');
  }
  for (const key of ['distance', 'time', 'cost']) {
    if (matrices[key]?.length !== n || matrices[key].some(row =>
      row.length !== n || row.some(value => !Number.isFinite(value) || value < 0))) {
      throw new Error(`La matriz ${key} debe ser cuadrada, finita y no negativa.`);
    }
  }
  if (!Math.max(...matrices.distance.flat()) || !Math.max(...matrices.time.flat())) {
    throw new Error('Los máximos de distancia y tiempo deben ser positivos.');
  }
  if (initial && (initial.length !== size || initial.some(route =>
    route.length !== n || route[0] !== profile.start || new Set(route).size !== n ||
    route.some(place => !Number.isInteger(place) || place < 1 || place > n)))) {
    throw new Error('La población inicial debe contener rutas completas sin repetidos y con el inicio fijo.');
  }
}

function evaluatePopulation(routes, matrices, budget) {
  return routes.map(route => {
    const metrics = totals(route, matrices, budget);
    if (!Number.isFinite(metrics.fitness)) throw new Error('La ruta tiene un fitness no finito: revisa las matrices.');
    return { route, ...metrics };
  }).sort((first, second) => second.fitness - first.fitness);
}

function summary(population) {
  return {
    route: [...population[0].route], bestFitness: population[0].fitness,
    meanFitness: population.reduce((sum, individual) => sum + individual.fitness, 0) / population.length
  };
}

function* execute({ profile, matrices, initial, size, generations }) {
  const tail = Array.from({ length: matrices.distance.length }, (_, index) => index + 1)
    .filter(place => place !== profile.start);
  const routes = initial ? initial.map(route => [...route]) :
    Array.from({ length: size }, () => [profile.start, ...shuffle(tail)]);
  const history = [];
  let mu = 0.1;
  let generation = 0;
  let current = { route: [...routes[0]], bestFitness: null, meanFitness: null };
  const snapshot = (phase, section, detail, extra = {}) => ({
    phase, section, generation, populationSize: size, mu, ...current,
    history: history.slice(), done: false, detail, ...extra
  });
  yield snapshot('initialize', 'initial_population',
    `${size} rutas ${initial ? 'copiadas de la población indicada' : 'nuevas por permutación aleatoria'}; inicio ${profile.start} fijo.`);
  let population = evaluatePopulation(routes, matrices, profile.budget);
  current = summary(population);
  yield snapshot('evaluate-initial', 'evaluate',
    'Se evalúa y ordena la población inicial por fitness descendente.', { done: generations === 0 });
  for (generation = 1; generation <= generations; generation++) {
    const firstChildren = [];
    const secondChildren = [];
    for (let pair = 1; pair <= size / 2; pair++) {
      const selected = selectParents(population, mu);
      mu = selected.mu;
      const [first, second] = selected.parents;
      const reason = selected.kind === 'rescue' ? 'Toda la población es idéntica: rescate con μ = 0.9, que permanece activo.' :
        selected.kind === 'population' ? 'El torneo contiene copias iguales; se busca el primer distinto en la población.' :
          'Se toman el mejor del torneo y el primer candidato con una ruta distinta.';
      yield snapshot('select', 'tournament', reason, {
        pair, route: [...first], compareRoute: [...second], parents: selected.parents.map(route => [...route]),
        candidates: selected.candidates.map(candidate => ({ route: [...candidate.route], fitness: candidate.fitness })),
        candidateCount: selected.candidates.length, selectionKind: selected.kind, mutation: selected.rescue
      });
      const a = 2 + Math.floor(Math.random() * (first.length - 3));
      const b = a + 1 + Math.floor(Math.random() * (first.length - a - 1));
      const children = crossover(first, second, a, b);
      firstChildren.push(children[0]);
      secondChildren.push(children[1]);
      yield snapshot('crossover', 'crossover',
        `Pareja ${pair}: COX conserva [${a}, ${b}) y reordena los extremos según el otro padre.`, {
          pair, route: [...children[0]], compareRoute: [...children[1]],
          parents: selected.parents.map(route => [...route]), children: children.map(route => [...route]),
          cuts: [a, b], middle: [a, b], offspringCount: firstChildren.length + secondChildren.length
        });
    }
    // Python concatena primero todos los hijos 1 y después todos los hijos 2.
    const offspring = firstChildren.concat(secondChildren);
    const mutated = [];
    for (let index = 0; index < offspring.length; index++) {
      const mutation = mutate(offspring[index], mu);
      mutated.push(mutation.after);
      yield snapshot('mutate', 'mutate',
        `Hijo ${index + 1}/${size}: ${mutation.steps.length} intercambios; cada fila exige sus ${tail.length + 1} sorteos menores que μ.`, {
          route: [...mutation.after], compareRoute: [...mutation.before], mutation,
          mutationIndex: index + 1, offspringCount: mutated.length
        });
    }
    const evaluated = evaluatePopulation(mutated, matrices, profile.budget);
    yield snapshot('evaluate-offspring', 'evaluate',
      `Se evalúan los ${size} hijos mutados; los ${size} padres conservan sus rutas.`, {
        route: [...evaluated[0].route], offspringCount: size, offspringBestFitness: evaluated[0].fitness
      });
    population = population.concat(evaluated).sort((first, second) => second.fitness - first.fitness).slice(0, size);
    current = summary(population);
    const { route, ...metrics } = population[0];
    history.push({ generation, route: [...route], mu, ...metrics, mean: current.meanFitness });
    yield snapshot('replace', 'execute',
      `Generación ${generation}: sobreviven las ${size} mejores rutas de padres e hijos; se registra mejor fitness y media.`, {
        done: generation === generations, evaluatedSize: size * 2
      });
  }
}

/** Cada next avanza una etapa; leer snapshot o pausar no vuelve a sortear. */
export function createExecution({ profile, matrices, initial, size = 100, generations = 100 }) {
  validateInputs(profile, matrices, initial, size, generations);
  const iterator = execute({ profile, matrices, initial, size, generations });
  let latest = null;
  return {
    next() {
      if (!latest?.done) latest = iterator.next().value;
      return latest;
    },
    get snapshot() { return latest; }
  };
}
