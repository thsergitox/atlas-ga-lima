import { escape, announce } from './components.js';

function highlightedLines(lines, section, phase) {
  if (phase === 'replace') {
    const start = lines.findIndex(line => line.includes('population + mutated'));
    return [start, lines.findIndex((line, i) => i > start && line.includes('history.append'))];
  }
  const first = section === 'crossover' ? 'copy_order' : section;
  const start = lines.findIndex(line => line.startsWith(`def ${first}(`));
  const last = lines.findIndex((line, i) => i > start && (line.startsWith('def ') || line.startsWith('if __name__')) && !(section === 'crossover' && line.startsWith('def crossover(')));
  return [start, last < 0 ? lines.length - 1 : last - 1];
}

export function createExecutionSource(host, algorithm, profile) {
  const lines = algorithm.split('\n');
  host.innerHTML = `<div class="execution-source"><div class="execution-code-heading"><h2 id="execution-code-title" tabindex="-1">Código y ejecución</h2><div><a href="data/algorithm.py" download="algorithm.py">Descargar Python</a><a href="${profile.path}experiment.json" download="experiment.json">Datos</a><button id="copy-algorithm" class="secondary small">Copiar</button></div></div><p class="execution-language">Código Python completo · motor equivalente en JavaScript local</p><nav class="code-sections" aria-label="Funciones del algoritmo">${[['initial_population','Población'],['evaluate','Evaluación'],['tournament','Torneo'],['crossover','COX'],['mutate','Mutación'],['execute','Ciclo']].map(([name,label])=>`<button data-code-section="${name}">${label}</button>`).join('')}</nav><p id="execution-source-caption">Avanza para resaltar las líneas de la operación.</p><pre id="complete-python" tabindex="0" aria-label="Código Python completo con función activa resaltada"><code>${lines.map((line, i) => `<span class="code-line" id="execution-line-${i}"><span class="line-number" aria-hidden="true">${i + 1}</span><span class="${line.trim().startsWith('#') ? 'code-comment' : ''}">${escape(line)}</span></span>`).join('')}</code></pre><div class="code-command"><span>Ejecutar el archivo descargado</span><code>python algorithm.py experiment.json</code></div></div>`;
  let previous = '';
  function highlight(section, phase = '') {
    const key = section + phase;
    if (previous === key) return;
    previous = key;
    const [start, end] = highlightedLines(lines, section, phase);
    host.querySelectorAll('.code-highlight').forEach(line => line.classList.remove('code-highlight'));
    for (let i = start; i <= end; i++) host.querySelector(`#execution-line-${i}`)?.classList.add('code-highlight');
    host.querySelector('#execution-source-caption').textContent = `${section} · líneas ${start + 1}–${end + 1}${phase === 'replace' ? ' · reemplazo y registro' : ''}`;
    const target = host.querySelector(`#execution-line-${start}`);
    const pre = host.querySelector('#complete-python');
    if (target) pre.scrollTop += target.getBoundingClientRect().top - pre.getBoundingClientRect().top - 14;
    host.querySelectorAll('[data-code-section]').forEach(button => button.setAttribute('aria-pressed', button.dataset.codeSection === section));
  }
  host.querySelectorAll('[data-code-section]').forEach(button => button.onclick = () => highlight(button.dataset.codeSection));
  host.querySelector('#copy-algorithm').onclick = async event => {
    try { await navigator.clipboard.writeText(algorithm); event.target.textContent = 'Copiado'; announce('Código Python completo copiado.'); }
    catch { event.target.textContent = 'Usa Descargar Python'; }
  };
  return { highlight };
}
