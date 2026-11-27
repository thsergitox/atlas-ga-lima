import { copyOrder } from '../algorithm/operators.js';
import { genes } from './components.js';
import { coxSchemaBounds } from './cox-proof-lesson.js';

function schemaRow(parent, u, v) {
  return `<div class="cox-schema-row" role="img" aria-label="Esquema posicional: ${parent.map((id, i) => i + 1 >= u && i + 1 <= v ? `destino ${id} en posición ${i + 1}` : 'libre').join(', ')}">${parent.map((id, i) => `<span class="cox-schema-slot ${i + 1 >= u && i + 1 <= v ? 'specified' : ''}"><small>${i + 1}</small><strong>${i + 1 >= u && i + 1 <= v ? id : '*'}</strong></span>`).join('')}</div>`;
}

export function coxProof({ stage, experiment, profile }) {
  const [parent, other] = experiment.run.crossover.parents;
  const { n, u, v, lowerBound } = coxSchemaBounds(profile.n);
  const a = u - 1;
  const b = v;
  const child = copyOrder(parent, other, a, b);
  const percent = new Intl.NumberFormat('es-PE', { maximumFractionDigits: 2 }).format(100 * lowerBound);
  const sections = [
    { title: '1. Definir el esquema y el evento de supervivencia', text: 'H fija destinos en posiciones absolutas; los asteriscos admiten los destinos restantes sin repetir. p pertenece a H. S significa que el hijo h también pertenece a H. Analizamos el hijo que copia el centro de p, antes de mutación.', formula: String.raw`p\in H,\quad S=\{h\in H\},\qquad h=\operatorname{ord}_{q}(L_p)\Vert M_p\Vert\operatorname{ord}_{q}(R_p)` },
    { title: '2. Demostrar la condición suficiente', text: 'El centro Python p[a:b] ocupa las posiciones a+1,…,b. Si a<u y b≥v, contiene todas las posiciones que H fija. COX conserva ese bloque y las longitudes de sus extremos. Cada destino exigido queda en su posición.', formula: String.raw`W=\{a<u,\ b\ge v\}\ \Longrightarrow\ h\in H,\qquad P(S\mid W)=1` },
    { title: '3. Aplicar probabilidad total', text: 'W y su complemento cubren todos los cortes y no se superponen. La supervivencia fuera de W puede ser positiva; basta con que nunca sea negativa. Así obtenemos una cota inferior, sin aproximaciones sobre la pareja.', formula: String.raw`\begin{aligned}P(S)&=P(S\mid W)P(W)+P(S\mid W^c)P(W^c)\\&=P(W)+P(S\mid W^c)P(W^c)\ge P(W).\end{aligned}` },
    { title: '4. Contar con el sorteo REAL de los cortes', text: `a es uniforme entre 2 y n−2. Después b es uniforme entre a+1 y n−1. Para cada a<u, los valores b=v,…,n−1 son favorables: hay n−v. Los pares (a,b) NO tienen todos el mismo peso. Para este esquema, q_H≈${percent} %.`, formula: String.raw`\begin{gathered}P(a,b)=\frac{1}{n-3}\frac{1}{n-1-a}\\q_H=P(W)=\sum_{a=2}^{\min(u-1,n-2)}\frac{n-v}{(n-3)(n-1-a)}\end{gathered}` }
  ];
  stage.innerHTML = `<div class="cox-proof-panel"><section aria-labelledby="cox-schema-title"><h2 id="cox-schema-title">Un esquema del padre real</h2><p>H fija las posiciones ${u}, ${u + 1} y ${v}: destinos ${parent.slice(u - 1, v).join(', ')}. Arriba de cada casilla se indica la posición; dentro, el ID del destino.</p>${schemaRow(parent, u, v)}<p class="cox-proof-caption">* = cualquier destino restante compatible con una permutación válida. El inicio fijo es común a todas las rutas; no añade una condición de supervivencia.</p><div class="cox-proof-chromosomes">${genes(parent, { label: 'Padre p', middle: [a, b] })}${genes(other, { label: 'Pareja q' })}${genes(child, { label: 'Hijo h', middle: [a, b] })}</div><p>Cortes de ejemplo: a=${a}, b=${b}. El centro dorado cubre exactamente esas tres posiciones y se conserva.</p><div class="cox-proof-bound"><strong>≥ ${percent} %</strong><span>Cota de supervivencia por cruce, con p∈H y pareja válida.<br>Antes de mutación; no es probabilidad de mejora.</span></div></section><section aria-labelledby="cox-proof-title"><h2 id="cox-proof-title">De la copia del centro a la cota</h2>${sections.map((section, i) => `<details class="cox-proof-step" ${i === 1 ? 'open' : ''}><summary>${section.title}</summary><p>${section.text}</p><div id="cox-proof-${i}" class="cox-proof-formula" tabindex="0" role="region" aria-label="Fórmula: ${section.title}"></div></details>`).join('')}<p class="cox-proof-limit">Adaptación propia del método de Goldberg–Lingle (1985), que analiza PMX. Esta cota de COX no demuestra mejora del fitness, supervivencia tras mutación o Top₁₀₀, ni óptimo global. Si la suma está vacía, q_H=0: la cota no descarta supervivencia por otros cortes.</p><div class="download-links"><a href="downloads/AtlasGA-demostracion-COX-fitness.pptx" download>PPT de la demostración · 14 diapositivas</a><a href="guion.html#guion-ampliado-de-cierre-supervivencia-de-esquemas-con-cox" target="_blank" rel="noreferrer">Guion ampliado de la prueba ↗</a></div></section></div>`;
  sections.forEach((section, i) => window.katex.render(section.formula, stage.querySelector(`#cox-proof-${i}`), { displayMode: true, throwOnError: true }));
}
