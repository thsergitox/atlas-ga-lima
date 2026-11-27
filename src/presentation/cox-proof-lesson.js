export function coxSchemaBounds(n) {
  const u = Math.floor(n / 3) + 1;
  const v = u + 2;
  let sum = 0;
  for (let a = 2; a <= Math.min(u - 1, n - 2); a++) sum += 1 / (n - 1 - a);
  return { n, u, v, lowerBound: (n - v) * sum / (n - 3) };
}

export function coxProofLesson(profile) {
  const { n, u, v, lowerBound } = coxSchemaBounds(profile.n);
  const percent = new Intl.NumberFormat('es-PE', { maximumFractionDigits: 2 }).format(100 * lowerBound);
  return {
    id: 'supervivencia-esquemas', label: 'Supervivencia de esquemas', title: 'Un centro intacto.\nUn esquema que sobrevive.',
    lead: 'Si todas las posiciones fijadas por el esquema quedan dentro del centro copiado, COX las conserva. Esta condición permite demostrar una cota de supervivencia.',
    insight: `H fija tres destinos del padre real en las posiciones ${u}, ${u + 1} y ${v}. Con n = ${n}, su cota es ${percent} %. Se condiciona a ese padre y se mide antes de mutar.`,
    formula: String.raw`\begin{gathered}W=\{a<u,\ b\ge v\}\ \Longrightarrow\ S\\[.6em]P(S)\ge P(W)=q_H\\[.6em]q_H=\frac{n-v}{n-3}\sum_{a=2}^{\min(u-1,n-2)}\frac{1}{n-1-a}\end{gathered}`,
    formulaCaption: 'S: el hijo conserva H. W: el centro cubre todas sus posiciones fijas. u y v: primera y última posición fija, contando desde 1. Es una cota por cruce, NO una probabilidad de mejorar el fitness.',
    referenceLabel: 'Método de Goldberg–Lingle · deducción propia para COX',
    references: [
      { title: 'Goldberg y Lingle (1985) · o-schemata y PMX · pp. 156–157', url: 'https://gpbib.cs.ucl.ac.uk/icga/icga1985-ocr.pdf#page=163' },
      { title: 'Goldberg (1989) · supervivencia según operador · p. 179 · PDF 197', url: 'https://www2.fiit.stuba.sk/~kvasnicka/Free%20books/Goldberg_Genetic_Algorithms_in_Search.pdf#page=197' },
      { title: 'COX y sorteo de cortes · python/operators.py', url: 'https://github.com/thsergitox/atlas-ga-lima/blob/main/python/operators.py#L14' }
    ],
    notes: `Goldberg y Lingle (1985), páginas 156–157, estudian o-schemata absolutos de permutaciones y su supervivencia bajo PMX. Descomponen la probabilidad por la posición del esquema respecto al tramo de cruce. Su estimación de PMX no se copia a COX. Aquí adaptamos el método al operador ejecutado. Sean p y q dos rutas con los mismos destinos sin repeticiones y el mismo inicio fijo; p pertenece a H. H es un patrón posicional: fija destinos concretos y deja libres las demás posiciones, siempre dentro del conjunto de permutaciones válidas. No describe solamente un orden relativo. Estudiamos el hijo que conserva el centro de p. COX ordena los destinos del extremo izquierdo de p según q, copia p[a:b] y ordena por separado el extremo derecho según q. Como las longitudes no cambian, el centro ocupa las posiciones a+1 hasta b, contando desde uno. u es la primera posición fijada por H y v la última; ignoramos el inicio fijo común a toda ruta. S es el evento de que el hijo pertenezca a H. W es el evento a<u y b≥v. En W todas las posiciones fijas están en el centro y se copian sin moverse, luego P(S|W)=1. Por probabilidad total, P(S)=P(S|W)P(W)+P(S|Wᶜ)P(Wᶜ)≥P(W). No asumimos que fuera de W el esquema se destruya: podría sobrevivir también. El código elige a uniformemente entre 2 y n−2, y después b uniformemente entre a+1 y n−1. Hay n−3 primeros cortes y n−1−a segundos cortes para un a dado; por tanto los pares no son equiprobables. Para cubrir H, a va de 2 a min(u−1,n−2). Para cada a permitido hay n−v valores de b favorables: v hasta n−1. Sumar sus probabilidades da q_H=(n−v)/(n−3) por la suma de 1/(n−1−a). Si no hay a admisible, la suma es cero y la cota no informa supervivencia positiva. En este caso n=${n}, u=${u}, v=${v}, y q_H≈${percent} %. Es una cota condicional por un hijo antes de mutar; la cifra no es un porcentaje medido de éxito ni un aumento del fitness. La mutación puede alterar las posiciones. Top100 conserva puntuaciones altas, pero no garantiza conservar cualquier esquema particular. El torneo tampoco permite sustituir sin prueba el cociente de aptitud media del teorema de ruleta. El guion completo desarrolla las letras, la cuenta, sus ejemplos y el alcance de cada afirmación.`
  };
}
