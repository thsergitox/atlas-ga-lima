import { mutate } from './operators.js';

function sameRoute(first, second) {
  return first.every((place, index) => place === second[index]);
}

function sampleCandidates(population) {
  const indices = population.map((_, index) => index);
  const count = Math.floor(population.length / 5);
  for (let index = 0; index < count; index++) {
    const chosen = index + Math.floor(Math.random() * (indices.length - index));
    [indices[index], indices[chosen]] = [indices[chosen], indices[index]];
  }
  return indices.slice(0, count).map(index => population[index])
    .sort((first, second) => second.fitness - first.fitness);
}

// Igual que Python: las copias idénticas no sirven como segundo padre distinto.
export function selectParents(population, mu) {
  const candidates = sampleCandidates(population);
  const first = candidates[0].route;
  for (const [kind, pool] of [['tournament', candidates.slice(1)], ['population', population]]) {
    for (const candidate of pool) {
      if (!sameRoute(first, candidate.route)) {
        return { parents: [[...first], [...candidate.route]], candidates, mu, kind };
      }
    }
  }
  const rescue = mutate(first, 0.9);
  return { parents: [[...first], rescue.after], candidates, mu: 0.9, kind: 'rescue', rescue };
}
