export function fitnessProof({ stage }) {
  stage.innerHTML = `<div class="fitness-proof-panel">
    <section aria-labelledby="fitness-proof-title">
      <h2 id="fitness-proof-title">Por qué se cumple la desigualdad</h2>
      <p>El mejor padre sigue entre los 200 candidatos. Al conservar los cien mejores, permanece un individuo con fitness al menos igual al suyo.</p>
      <p>El máximo de padres e hijos es exactamente el mayor entre bₜ e yₜ. Ese valor se conserva en la siguiente generación.</p>
      <div id="fitness-gain-formula" class="proof-formula" tabindex="0" role="region" aria-label="Ganancia del mejor fitness"></div>
    </section>
    <section aria-labelledby="fitness-example-title">
      <h2 id="fitness-example-title">Cuándo mejora y cuándo empata</h2>
      <div class="fitness-example-table" tabindex="0" role="region" aria-label="Ejemplos didácticos de reemplazo elitista">
        <table><caption>Valores didácticos; no son resultados de la corrida</caption><thead><tr><th scope="col">Mejor padre bₜ</th><th scope="col">Mejor hijo yₜ</th><th scope="col">Nuevo mejor</th><th scope="col">Ganancia</th></tr></thead><tbody><tr><td>0,10</td><td>0,12</td><td>0,12</td><td>+0,02</td></tr><tr><td>0,10</td><td>0,08</td><td>0,10</td><td>0</td></tr><tr><td>−0,02</td><td>−0,01</td><td>−0,01</td><td>+0,01</td></tr></tbody></table>
      </div>
    </section>
    <section aria-labelledby="fitness-expectation-title">
      <h2 id="fitness-expectation-title">Mejora esperada: una condición explícita</h2>
      <p>Dado el estado actual, si hay probabilidad qₜ &gt; 0 de generar un hijo con fitness ≥ bₜ + ε, donde ε &gt; 0, entonces:</p>
      <div id="fitness-expectation-formula" class="proof-formula" tabindex="0" role="region" aria-label="Cota condicional de la mejora esperada"></div>
      <p class="fitness-proof-limit">La no disminución está demostrada para el código. La mejora estricta necesita un hijo superior; alcanzar el óptimo global requiere más condiciones.</p>
    </section>
  </div>`;
  const options = { displayMode: true, throwOnError: true };
  window.katex.render(String.raw`\Delta b_t=b_{t+1}-b_t=\max(0,y_t-b_t)`, stage.querySelector('#fitness-gain-formula'), options);
  window.katex.render(String.raw`\mathbb E[\Delta b_t\mid\text{estado actual}]\ge q_t\varepsilon>0`, stage.querySelector('#fitness-expectation-formula'), options);
}
