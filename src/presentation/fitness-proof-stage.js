import { fitnessProofContent } from './fitness-proof-content.js';

export function fitnessProof({ stage, profile }) {
  const sections = fitnessProofContent(profile);
  stage.innerHTML = `<div class="fitness-proof-panel">
    <section aria-labelledby="convergence-steps-title">
      <h2 id="convergence-steps-title">La convergencia en cuatro pasos</h2>
      <ol class="convergence-steps">
        <li><strong>Todo hijo es una ruta válida.</strong> COX y la mutación solo cambian el orden.</li>
        <li><strong>El mejor fitness nunca baja.</strong> Los padres compiten con sus hijos, así que la mejor ruta solo se reemplaza por una igual o superior.</li>
        <li><strong>En algún momento se estabiliza.</strong> Hay una cantidad finita de rutas y no puede subir para siempre.</li>
        <li><strong>Se estabiliza en un óptimo local.</strong> Si intercambiar dos destinos vecinos mejora la mejor ruta, siempre hay una probabilidad positiva de que ocurra.</li>
      </ol>
      <p class="fitness-proof-limit">Óptimo local no es óptimo global: puede existir una ruta mejor que exija varios cambios a la vez.</p>
    </section>
    <section aria-labelledby="fitness-proof-title">
      <h2 id="fitness-proof-title">Demostración formal</h2>
      <p>Cada apartado desarrolla un resultado distinto.</p>
      ${sections.map((section, i) => `<details class="fitness-proof-step"><summary>${section.title}</summary>${section.paragraphs.map(text => `<p>${text}</p>`).join('')}${section.equations.map((_, j) => `<div id="fitness-proof-${i}-${j}" class="proof-formula" tabindex="0" role="region" aria-label="Fórmula ${j + 1}: ${section.title}"></div>`).join('')}<p class="fitness-proof-limit">${section.conclusion}</p></details>`).join('')}
    </section>
    <section aria-labelledby="fitness-example-title">
      <h2 id="fitness-example-title">Cuándo mejora y cuándo empata</h2>
      <div class="fitness-example-table" tabindex="0" role="region" aria-label="Ejemplos didácticos de reemplazo elitista">
        <table><caption>Valores didácticos; no son resultados de la corrida</caption><thead><tr><th scope="col">Mejor padre bₜ</th><th scope="col">Mejor hijo yₜ</th><th scope="col">Nuevo mejor</th><th scope="col">Ganancia</th></tr></thead><tbody><tr><td>0,10</td><td>0,12</td><td>0,12</td><td>+0,02</td></tr><tr><td>0,10</td><td>0,08</td><td>0,10</td><td>0</td></tr><tr><td>−0,02</td><td>−0,01</td><td>−0,01</td><td>+0,01</td></tr></tbody></table>
      </div>
    </section>
  </div>`;
  const options = { displayMode: true, throwOnError: true };
  sections.forEach((section, i) => section.equations.forEach((formula, j) => {
    window.katex.render(formula, stage.querySelector(`#fitness-proof-${i}-${j}`), options);
  }));
}
