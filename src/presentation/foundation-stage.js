import { crossover } from '../algorithm/operators.js';
import { genes, announce } from './components.js';

export function foundation(ctx) {
  const { stage, experiment, profile } = ctx;
  const parents = experiment.run.crossover.parents;
  const a = Math.floor(profile.n / 3);
  const b = a + 3;
  const children = crossover(...parents, a, b);
  stage.innerHTML = `<div class="foundation-panel">
    <section class="foundation-demo" aria-labelledby="foundation-demo-title">
      <div class="foundation-heading"><h2 id="foundation-demo-title">COX conserva ese centro</h2><div class="child-switch"><button type="button" data-foundation-child="0" aria-pressed="true">Hijo 1</button><button type="button" data-foundation-child="1" aria-pressed="false">Hijo 2</button></div></div>
      <p>Padres de la ejecución guardada; cortes didácticos después de las posiciones ${a} y ${b}. El oro señala los tres museos del centro propio.</p>
      <div id="foundation-routes"></div>
      <p id="foundation-check" class="foundation-check" role="status"></p>
    </section>
    <section class="foundation-proof" aria-labelledby="foundation-proof-title">
      <h2 id="foundation-proof-title">Por qué el hijo sigue siendo válido</h2>
      <p>Izquierda, centro y derecha contienen conjuntos disjuntos de IDs. Ordenar cada extremo y copiar el centro conserva exactamente los ${profile.n} destinos y el inicio ${profile.start}.</p>
      <p><strong>Lo que ambos padres comparten no se pierde.</strong> Si los dos visitan A antes que B, el hijo también. Cuando A y B caen en el mismo extremo, el hijo copia el orden del otro padre; en cualquier otro caso mantiene el del suyo. Los dos órdenes coinciden.</p>
      <p>Se conservan el orden del centro y sus dos tramos internos. Los extremos heredan orden del otro padre; sus nuevas conexiones pueden cambiar el fitness.</p>
      <p class="foundation-limit">COX genera candidatos válidos. La evaluación y el reemplazo deciden cuáles conservar.</p>
    </section>
    <details class="foundation-precision"><summary>Cómo se adaptó la fórmula de Goldberg</summary><p>Conteo propio basado en la idea de la p. 175: para D = última posición − primera, elegimos los dos extremos y las o − 2 posiciones interiores. El denominador es C(ℓ,o). La expresión impresa usa un ancho inclusivo y muestra C(ℓ,δ) como denominador; esa transcripción no normaliza en general. Aquí se explicitan la corrección de conteo y el supuesto uniforme.</p></details>
  </div>`;
  function showChild(index) {
    const own = parents[index];
    const other = parents[1 - index];
    const child = children[index];
    stage.querySelector('#foundation-routes').innerHTML = genes(own, { label: 'Padre propio', middle: [a, b] }) + genes(other, { label: 'Otro padre' }) + genes(child, { label: `Hijo ${index + 1}`, middle: [a, b] });
    const center = own.slice(a, b);
    const intact = center.every((id, i) => child[a + i] === id);
    stage.querySelector('#foundation-check').textContent = `${new Set(child).size} IDs distintos de ${child.length} · Inicio ${child[0]} · Centro [${center.join(', ')}] ${intact ? 'intacto' : 'modificado'} · D = 2`;
    stage.querySelectorAll('[data-foundation-child]').forEach(button => {
      const selected = +button.dataset.foundationChild === index;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', selected);
    });
  }
  stage.querySelectorAll('[data-foundation-child]').forEach(button => button.onclick = () => {
    showChild(+button.dataset.foundationChild);
    announce(`Se muestra el ${button.textContent.toLowerCase()}; centro conservado y destinos sin repetidos.`);
  });
  showChild(0);
}
