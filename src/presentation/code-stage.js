import { createExecution } from '../algorithm/execution.js';
import { createExecutionSource } from './execution-source.js';
import { executionPanel, renderExecution } from './execution-view.js';
import { announce } from './components.js';

export function completeCode(ctx) {
  const { stage, profile, map } = ctx;
  const codeHost = document.createElement('div');
  codeHost.className = 'execution-code-host';
  document.querySelector('.lesson').append(codeHost);
  const source = createExecutionSource(codeHost, ctx.algorithm, profile);
  stage.innerHTML = executionPanel();
  let execution, initial, running = false, timer = 0, disposed = false;
  const stepButton = stage.querySelector('#execution-step');
  const allButton = stage.querySelector('#execution-all');
  function stop() {
    clearTimeout(timer); running = false;
    allButton.textContent = 'Ejecutar todo';
    stepButton.disabled = !!execution?.snapshot?.done;
  }
  function show(state, animate = false) {
    renderExecution(ctx, state, initial);
    source.highlight(state.section, state.phase);
    const compare = state.phase === 'crossover' ? state.parents[0] : state.phase === 'mutate' ? state.compareRoute : null;
    map.show(state.route, { compare, animate });
    if (state.done) {
      stop(); allButton.disabled = true;
      announce('Ejecución completa: cien generaciones calculadas. Se muestran la mejor ruta y su curva.');
    }
  }
  function fail(error) {
    stop(); allButton.disabled = true; stepButton.disabled = true;
    stage.querySelector('#execution-detail').textContent = `No se pudo continuar: ${error.message}. Usa Reiniciar para volver a intentarlo.`;
    announce('La ejecución se detuvo por un error. Puedes reiniciarla.');
  }
  function advance() {
    const state = execution.next();
    if (state.phase === 'evaluate-initial') initial = { generation: 0, fitness: state.bestFitness, mean: state.meanFitness };
    return state;
  }
  function tick() {
    if (disposed || !running) return;
    try {
      let state;
      const deadline = performance.now() + 8;
      for (let i = 0; i < 300; i++) {
        state = advance();
        if (state.done || performance.now() >= deadline) break;
      }
      show(state);
      if (running) timer = setTimeout(tick, 16);
    } catch (error) { fail(error); }
  }
  function reset() {
    stop(); initial = null;
    execution = createExecution({ profile, matrices: ctx.experiment.matrices });
    allButton.disabled = false; stepButton.disabled = false;
    stage.querySelector('#execution-outcome').hidden = false;
    stage.querySelector('#execution-outcome').textContent = 'Ejecución nueva en el navegador. Los datos y la traza guardada permanecen disponibles en las demás diapositivas.';
    for (const id of ['execution-route', 'execution-chart']) stage.querySelector('#' + id).replaceChildren();
    stage.querySelector('#execution-route-metrics').textContent = '';
    stage.querySelector('#execution-phase').textContent = 'Preparado para inicializar';
    stage.querySelector('#execution-progress').textContent = 'Preparado · 0 / 100';
    stage.querySelector('#execution-loop').textContent = '';
    stage.querySelector('#execution-detail').textContent = 'Pulsa Paso a paso para generar cien rutas válidas. Después evaluaremos la población, seleccionaremos padres y aplicaremos los operadores.';
    source.highlight('initial_population');
    map.show([profile.start], { animate: false });
  }
  stepButton.onclick = () => {
    try { show(advance(), true); announce(stage.querySelector('#execution-detail').textContent); }
    catch (error) { fail(error); }
  };
  allButton.onclick = () => {
    if (running) { stop(); announce('Ejecución pausada. Puedes avanzar un paso o continuar.'); return; }
    running = true; stepButton.disabled = true;
    allButton.textContent = 'Pausar'; tick();
  };
  stage.querySelector('#execution-reset').onclick = reset;
  reset();
  return () => { disposed = true; stop(); codeHost.remove(); };
}
