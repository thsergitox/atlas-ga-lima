import { format } from './components.js';
import { totals } from '../algorithm/operators.js';
import { executionChart } from './execution-chart.js';

const phaseNames = { initialize: 'Inicializar población', 'evaluate-initial': 'Evaluar población', select: 'Seleccionar padres', crossover: 'Cruzar con COX', mutate: 'Mutar descendiente', 'evaluate-offspring': 'Evaluar hijos', replace: 'Reemplazar y registrar' };

export function executionPanel({ n, start }) {
  const options = Array.from({ length: n }, (_, index) => {
    const id = index + 1;
    return `<option value="${id}"${id === start ? ' selected' : ''}>${id}</option>`;
  }).join('');
  return `<div class="execution-panel">
    <div class="execution-actions">
      <label class="execution-start" for="execution-start">Destino inicial
        <select id="execution-start" title="Al cambiar el destino inicial se reinicia la ejecución">${options}</select>
      </label>
      <button id="execution-step" class="primary small">Paso a paso</button>
      <button id="execution-all" class="secondary small">Ejecutar todo</button>
      <button id="execution-reset" class="text-button">Reiniciar</button>
      <span id="execution-progress">0 / 100</span>
    </div>
    <div class="execution-status" hidden><strong id="execution-phase"></strong><span id="execution-loop"></span></div>
    <p id="execution-detail" hidden></p>
    <div id="execution-route"></div>
    <p id="execution-route-metrics"></p>
    <div id="execution-chart"></div>
    <p id="execution-outcome" hidden></p>
  </div>`;
}

function routePositions(route, state) {
  const active = state.phase === 'mutate' ? [...new Set((state.mutation?.steps || []).flatMap(step => [step.index, step.index + 1]))] : [];
  return `<div class="execution-route-heading"><span>Posición y destino de la ruta mostrada</span><span>Inicio fijo ${route[0]}</span></div><div class="execution-positions ${route.length > 12 ? 'long' : ''}" role="img" aria-label="${route.map((id,i)=>`Posición ${i+1}: destino ${id}`).join('; ')}">${route.map((id, i) => `<span class="execution-position ${i === 0 ? 'fixed' : ''} ${state.middle && i >= state.middle[0] && i < state.middle[1] ? 'middle' : ''} ${active.includes(i) ? 'swapped' : ''}"><small>${i+1}</small><strong>${id}</strong></span>`).join('')}</div>`;
}

export function renderExecution(ctx, state, initial) {
  const { stage, profile } = ctx;
  stage.querySelector('.execution-status').hidden = false;
  stage.querySelector('#execution-detail').hidden = false;
  stage.querySelector('#execution-phase').textContent = phaseNames[state.phase];
  stage.querySelector('#execution-progress').textContent = `${state.done ? 'Finalizado' : 'Generación'} · ${state.generation} / 100`;
  stage.querySelector('#execution-loop').textContent = state.pair ? `Pareja ${state.pair} / 50` : state.mutationIndex ? `Hijo ${state.mutationIndex} / 100` : `Población ${state.populationSize} · μ = ${state.mu}`;
  stage.querySelector('#execution-detail').textContent = state.detail;
  stage.querySelector('#execution-route').innerHTML = routePositions(state.route, state);
  const result = totals(state.route, ctx.experiment.matrices, profile.budget);
  stage.querySelector('#execution-route-metrics').textContent = `Ruta mostrada: F = ${format(result.fitness, 5)} · ${format(result.distance, 1)} km · ${format(result.time, 1)} min · ${profile.currency} ${format(result.cost, 1)}`;
  stage.querySelector('#execution-chart').innerHTML = executionChart(initial ? [initial, ...state.history] : []);
  stage.querySelector('#execution-outcome').hidden = !state.done;
  if (state.done) {
    const last = state.history.at(-1);
    const gain = last.fitness - initial.fitness;
    const curve = [initial, ...state.history];
    let flat = 0;
    for (let i = curve.length - 1; i > 0 && curve[i].fitness === curve[i-1].fitness; i--) flat++;
    stage.querySelector('#execution-outcome').textContent = `100 generaciones · Δ mejor = ${format(gain, 5)} · ${flat} transiciones finales sin mejora. Una meseta no demuestra un óptimo global.`;
  }
}
