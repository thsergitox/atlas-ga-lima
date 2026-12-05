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
  stage.innerHTML = executionPanel(profile);
  const startInput = stage.querySelector('#execution-start');
  let execution, initial, running = false, timer = 0, disposed = false;
  const stepButton = stage.querySelector('#execution-step');
  const allButton = stage.querySelector('#execution-all');
  function stop() {
    clearTimeout(timer); running = false;
    allButton.textContent = 'Ejecutar todo';
    startInput.disabled = false;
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
    stage.querySelector('#execution-detail').hidden = false;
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
    const start = Number(startInput.value);
    execution = createExecution({ profile: { ...profile, start }, matrices: ctx.experiment.matrices });
    allButton.disabled = false; stepButton.disabled = false;
    stage.querySelector('.execution-status').hidden = true;
    for (const id of ['execution-detail', 'execution-outcome']) {
      const message = stage.querySelector('#' + id);
      message.hidden = true;
      message.textContent = '';
    }
    for (const id of ['execution-route', 'execution-chart', 'execution-route-metrics']) {
      stage.querySelector('#' + id).replaceChildren();
    }
    stage.querySelector('#execution-progress').textContent = '0 / 100';
    source.highlight('initial_population');
    map.show([start], { animate: false });
  }
  stepButton.onclick = () => {
    try { show(advance(), true); announce(stage.querySelector('#execution-detail').textContent); }
    catch (error) { fail(error); }
  };
  allButton.onclick = () => {
    if (running) { stop(); announce('Ejecución pausada. Puedes avanzar un paso o continuar.'); return; }
    running = true; stepButton.disabled = true; startInput.disabled = true;
    allButton.textContent = 'Pausar'; tick();
  };
  startInput.onchange = () => {
    reset();
    announce(`Destino inicial ${startInput.value}. Ejecución reiniciada.`);
  };
  stage.querySelector('#execution-reset').onclick = reset;
  reset();
  return () => { disposed = true; stop(); codeHost.remove(); };
}
