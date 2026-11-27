import { fitnessProofContent } from './fitness-proof-content.js';

export function fitnessProof({ stage, profile }) {
  const sections = fitnessProofContent(profile);
  stage.innerHTML = `<div class="fitness-proof-panel">
    <section aria-labelledby="fitness-proof-title">
      <h2 id="fitness-proof-title">Demostración formal del reemplazo</h2>
      <p>Supuestos, prueba por ordenación, esperanza condicional y alcance de la convergencia. Cada apartado desarrolla un resultado distinto.</p>
      ${sections.map((section, i) => `<details class="fitness-proof-step" ${i === 1 ? 'open' : ''}><summary>${section.title}</summary>${section.paragraphs.map(text => `<p>${text}</p>`).join('')}${section.equations.map((_, j) => `<div id="fitness-proof-${i}-${j}" class="proof-formula" tabindex="0" role="region" aria-label="Fórmula ${j + 1}: ${section.title}"></div>`).join('')}<p class="fitness-proof-limit">${section.conclusion}</p></details>`).join('')}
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
