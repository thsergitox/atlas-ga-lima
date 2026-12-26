const formulas = {
  pmx: String.raw`\begin{aligned}P(S)&=P(S\mid W)P(W)\\&\quad+P(S\mid O)P(O)\\&\quad+P(S\mid C)P(C).\end{aligned}`,
  center: String.raw`\begin{gathered}W=\{a<u,\ b\ge v\},\quad S=\{h\in H\}\\W\subseteq S.\end{gathered}`,
  partition: String.raw`\begin{aligned}P(S)&=P(W)+P(S\cap W^c)\\&\ge P(W).\end{aligned}`,
  cuts: String.raw`\begin{aligned}P(a,b)&=P(a)P(b\mid a)\\&=\frac{1}{(n-3)(n-1-a)}.\end{aligned}`,
  bound: String.raw`\begin{aligned}P(S)&\ge P(W)\\&=\frac{n-v}{n-3}\sum_{a=2}^{\min(u-1,n-2)}\frac{1}{n-1-a}.\end{aligned}`
};

export function coxProof({ stage }) {
  stage.innerHTML = `
    <article class="cox-proof-paper" aria-label="Demostración de supervivencia de esquemas con COX">
      <section aria-labelledby="cox-pmx-title">
        <h2 id="cox-pmx-title">Cómo analizaron Goldberg y Lingle el PMX</h2>
        <p>En 1985, Goldberg y Lingle propusieron PMX para permutaciones. Dos cortes delimitan un tramo en cada padre. Los elementos que ocupan la misma posición en esos tramos se emparejan. El operador usa esos emparejamientos para efectuar intercambios y conservar una permutación válida.</p>
        <p>Definieron un <em>o-schema</em> como un patrón que fija elementos en posiciones concretas. Aquí llamamos <var>H</var> al conjunto de rutas que cumplen ese patrón. Una ruta pertenece a <var>H</var> si tiene cada destino exigido en su posición. Las demás posiciones se pueden completar con los destinos restantes.</p>
        <p>Para estudiar la supervivencia del esquema, los autores distinguieron tres casos según el tramo de cruce. En <var>W</var> (<em>within</em>) queda dentro, en <var>O</var> (<em>outside</em>) queda fuera y en <var>C</var> (<em>cut</em>) un corte lo atraviesa. <var>S</var> significa que el esquema sobrevive. El término <var>P</var>(<var>S</var> | <var>W</var>) se lee «probabilidad de que sobreviva dado que queda dentro». Los tres casos se suman mediante la ley de probabilidad total.</p>
        <div class="cox-proof-formula" data-math="pmx"></div>
        <p>El caso interior conserva las posiciones del tramo heredado. Fuera del tramo, la supervivencia depende de los intercambios. Para cadenas largas, los autores estimaron los aportes de esos dos casos y trataron la supervivencia del caso cortado como muy pequeña. <a href="https://gpbib.cs.ucl.ac.uk/icga/icga1985-ocr.pdf#page=163" target="_blank" rel="noreferrer">Goldberg y Lingle (1985), pp. 156–157 ↗</a></p>
      </section>
      <section aria-labelledby="cox-adaptation-title">
        <h2 id="cox-adaptation-title">Demostración para COX en AtlasGA</h2>
        <p class="cox-proof-claim"><strong>Proposición.</strong> Para dos rutas válidas dadas, el hijo que copia el centro de un padre que cumple <var>H</var> conserva ese esquema siempre que el centro cubra todas sus posiciones fijadas.</p>
        <p><strong>Identificar el caso interior.</strong> Como en el caso <var>W</var> de PMX, buscamos cuándo todas las posiciones fijadas quedan dentro del tramo. Sea <var>p</var> el padre que cumple <var>H</var> y <var>q</var> su pareja. Ambas rutas tienen los mismos <var>n</var> destinos, con <var>n</var> ≥ 4, y un inicio común. Sean <var>u</var> y <var>v</var> la primera y la última posición fijada por <var>H</var>, omitiendo el inicio común.</p>
        <p>Llamamos <var>a</var> y <var>b</var> a los dos cortes. COX copia el tramo <code>p[a:b]</code> para formar el hijo <var>h</var> y reordena cada extremo según <var>q</var>. El extremo izquierdo sigue teniendo <var>a</var> destinos. Por eso el centro permanece en las posiciones <var>a</var> + 1 a <var>b</var>. Llamamos <var>W</var> a los cortes que cubren de <var>u</var> a <var>v</var> y <var>S</var> a los que producen un hijo que cumple el esquema. Escribimos <var>h</var> ∈ <var>H</var> para decir que el hijo cumple todas las posiciones exigidas. La copia conserva las posiciones del centro, así que todo corte de <var>W</var> está en <var>S</var>.</p>
        <div class="cox-proof-formula" data-math="center"></div>
        <p><strong>Acotar la supervivencia.</strong> Agrupamos los demás cortes en <var>W</var><sup>c</sup>. Los cortes que conservan el esquema fuera de <var>W</var> están en <var>S</var> ∩ <var>W</var><sup>c</sup> y aportan una probabilidad adicional.</p>
        <div class="cox-proof-formula" data-math="partition"></div>
        <p><strong>Calcular la probabilidad del caso interior.</strong> AtlasGA sortea <var>a</var> uniformemente entre 2 y <var>n</var> − 2. Luego sortea <var>b</var> uniformemente entre <var>a</var> + 1 y <var>n</var> − 1. La probabilidad de cada par admisible depende de <var>a</var>.</p>
        <div class="cox-proof-formula" data-math="cuts"></div>
        <p>Para cada <var>a</var> menor que <var>u</var>, sirven los <var>n</var> − <var>v</var> valores de <var>b</var> desde <var>v</var> hasta <var>n</var> − 1. Sumamos el peso de esos pares para obtener <var>P</var>(<var>W</var>).</p>
        <div class="cox-proof-formula cox-proof-result" data-math="bound"></div>
        <p>La cota se aplica al hijo estudiado antes de mutar. Una suma vacía da una cota de cero. Si el esquema carece de restricciones adicionales al inicio común, todas las rutas válidas lo cumplen. <a href="https://github.com/thsergitox/atlas-ga-lima/blob/main/python/operators.py#L14-L23" target="_blank" rel="noreferrer">Operador y sorteo de cortes ↗</a></p>
      </section>
      <section aria-labelledby="cox-example-title">
        <h2 id="cox-example-title">Ejemplo en Lima</h2>
        <p>En una ruta de 20 destinos, fijemos las visitas 7 y 9 del padre y dejemos libre la 8. Los cortes <code>a = 6</code> y <code>b = 9</code> copian las posiciones 7, 8 y 9. Así, las dos visitas exigidas quedan en su lugar, cualquiera sea el destino que ocupe cada una. Al sumar todos los cortes favorables, la cota es <strong>21,76 %</strong>: el esquema sobrevive al cruce por lo menos esa fracción de las veces.</p>
      </section>
      <p class="cox-proof-guide"><a href="guion.html#diapositiva-9-supervivencia-de-esquemas-con-cox" target="_blank" rel="noreferrer">Guion para exponer la demostración ↗</a></p>
    </article>`;

  for (const element of stage.querySelectorAll('[data-math]')) {
    window.katex.render(formulas[element.dataset.math], element, { displayMode: true, throwOnError: true });
  }
}
