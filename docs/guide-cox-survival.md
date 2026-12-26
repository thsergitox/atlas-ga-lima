### Diapositiva 9 · Supervivencia de esquemas con COX

**Idea para abrir.** «Un esquema es una parte de la ruta: ciertos destinos en ciertas posiciones. Lo que calculamos ahora es la probabilidad de que esa parte pase intacta al hijo. No calculamos si el hijo es mejor. Eso recién se sabe al evaluar su fitness, y el reemplazo decide si se queda».

**Goldberg y Lingle.** «En 1985, Goldberg y Lingle propusieron PMX para cruzar permutaciones como las del problema del viajante. Dos cortes delimitan un tramo. En ese tramo, emparejan los elementos de ambos padres posición por posición. Esos pares indican los intercambios con los que construyen hijos que siguen siendo permutaciones. También introducen los esquemas de ordenación. Un esquema dice qué destinos tienen que ocupar determinadas posiciones. Llamo \(H\) al conjunto de rutas que cumplen esa regla. Si una ruta tiene cada destino exigido en su posición, pertenece a \(H\). Las demás posiciones se pueden completar con los destinos restantes». [Artículo original, pp. 155–157](https://gpbib.cs.ucl.ac.uk/icga/icga1985-ocr.pdf#page=162).

**Los tres casos de PMX.** «En la página 157 se preguntan si un esquema sobrevive al cruce. Miran dónde queda respecto al tramo. Usan \(W\) por *within* para el caso interior, \(O\) por *outside* para el caso exterior y \(C\) por *cut* cuando un corte atraviesa el esquema. La letra \(S\) representa la supervivencia. Multiplican la probabilidad de cada caso por la probabilidad de supervivencia en ese caso, y suman. Para cadenas largas estiman los aportes del interior y del exterior. Tratan como muy pequeña la supervivencia si el esquema queda cortado». [Artículo original, p. 157](https://gpbib.cs.ucl.ac.uk/icga/icga1985-ocr.pdf#page=164).

**El paso de PMX a COX.** «En AtlasGA recuperamos la pregunta del caso \(W\). ¿Cuándo quedan todas las posiciones que exige el esquema dentro del tramo heredado? Fijemos dos rutas de los mismos \(n\) destinos. El padre \(p\) cumple el esquema \(H\) y \(q\) es su pareja. Llamemos \(h\) al hijo que copia el centro de \(p\), antes de mutar. Los cortes son \(a\) y \(b\). El código copia el segmento \(\texttt{p[a:b]}\) y reordena los dos extremos según la pareja. Como el extremo izquierdo conserva su tamaño, el centro sigue en las posiciones \(a+1\) a \(b\) al contar desde uno. Si \(u\) y \(v\) son la primera y la última posición fijada, basta con que \(a<u\) y \(b\ge v\). Cada destino exigido conserva su casilla». [Implementación de COX en AtlasGA](https://github.com/thsergitox/atlas-ga-lima/blob/main/python/operators.py#L14-L23).

**La cota.** «Ahora \(W\) reúne los cortes que garantizan la supervivencia en COX. Llamamos \(S\) al evento de que el hijo cumpla \(H\). En símbolos, \(h\in H\) se lee “el hijo pertenece a \(H\)”. Todo corte de \(W\) pertenece a \(S\), así que \(P(S)\) es al menos \(P(W)\). Los demás cortes podrían conservar el esquema si el reordenamiento deja intactas las posiciones exigidas. Su aporte quedaría por encima de la cota».

**El sorteo del programa.** «Para calcular \(P(W)\), primero miramos cómo sortea nuestro código. Para \(a\) hay \(n-3\) opciones. Una vez elegido \(a\), para \(b\) hay \(n-1-a\) opciones. Fíjense en que ese número depende de \(a\). Qué cortes sirven se lee en la condición anterior. Conservamos los \(a\) menores que \(u\). Para cada uno, los \(b\) desde \(v\) hasta \(n-1\) cubren el esquema. Son \(n-v\) valores. Sumamos sus probabilidades para obtener la cota».

**Ejemplo y cierre.** «En Lima hay 20 destinos. Supongamos que queremos conservar los destinos que visitamos en las posiciones 7 y 9. La posición 8 queda libre en el esquema. Con \(a=6\) y \(b=9\) se copian las tres casillas del centro, así que el hijo conserva las dos que exigimos. Esto funciona con los destinos que tenga el padre en esas posiciones. Siguiendo la idea de Goldberg y Lingle, identificamos el caso favorable y calculamos su probabilidad, que aquí es de al menos 21,76 %, con el operador y el sorteo de AtlasGA».

#### Fórmulas para preparar la exposición

En PMX, la partición de Goldberg y Lingle da la siguiente identidad. La barra en \(P(S\mid W)\) se lee «dado que», así que la expresión pregunta por la probabilidad de supervivencia cuando el esquema queda dentro del tramo. El término \(P(S\mid C)P(C)\) se omite en su estimación posterior.

\[
P(S)=P(S\mid W)P(W)+P(S\mid O)P(O)+P(S\mid C)P(C).
\]

En COX, \(W\) es un subconjunto de \(S\). Por eso \(S\) se divide entre los cortes de \(W\) y los cortes que conservan el esquema fuera de \(W\). La identidad vale incluso si \(W\) es imposible.

\[
\begin{aligned}
P(S)&=P(W)+P(S\cap W^c)\\
&\ge P(W).
\end{aligned}
\]

Para toda longitud \(n\ge 4\) y todo esquema con al menos una posición fijada además del inicio común, la cota resulta de sumar el peso de los pares de cortes que cubren el esquema.

\[
\begin{aligned}
P(a,b)&=\frac{1}{(n-3)(n-1-a)},\\
P(S)&\ge P(W)=
\frac{n-v}{n-3}\sum_{a=2}^{\min(u-1,n-2)}\frac{1}{n-1-a}.
\end{aligned}
\]

En el ejemplo, \(u=7\) y \(v=9\). El intervalo para \(a\) va de 2 a 6. Para cada \(a\), los 11 valores \(b=9,\ldots,19\) cubren el esquema, y la cota resulta \(\tfrac{11}{17}\left(\tfrac1{17}+\tfrac1{16}+\tfrac1{15}+\tfrac1{14}+\tfrac1{13}\right)\approx 21{,}76\,\%\). El par \((6,9)\) ilustra uno de esos casos.

#### Preguntas de defensa

**¿Esto mide si el cruce es apto?** No. Mide si una parte de la ruta se hereda en su sitio. Un esquema que sobrevive puede ser bueno o malo, y la aptitud del hijo se conoce al evaluarlo.

**¿Qué parte viene del artículo?** El esquema de posiciones absolutas y la partición por ubicación respecto al tramo vienen de Goldberg y Lingle, pp. 156–157. Para COX probamos qué condición garantiza la copia, agrupamos los casos restantes y usamos las probabilidades de los cortes de nuestro código. [Fuente original](https://gpbib.cs.ucl.ac.uk/icga/icga1985-ocr.pdf#page=163).

**¿Por qué la posición 8 queda libre si COX la copia?** El esquema impone dos restricciones. La posición 8 queda entre ambas y se copia con el bloque en este caso. Su contenido puede variar entre rutas que cumplen el mismo esquema. El orden del esquema es 2 y su longitud definitoria es \(9-7=2\).

**¿Por qué es una cota?** Solo contamos los cortes que cubren todas las posiciones fijadas. Para obtener la supervivencia exacta de una pareja habría que examinar los hijos producidos por los demás cortes y añadir el peso de los que también cumplen \(H\). Si la suma queda vacía o \(v=n\), el caso interior aporta cero. Si el esquema solo exige el inicio común, todas las rutas válidas lo satisfacen.

**¿Qué significa para el fitness?** La demostración mide la conservación de posiciones en el hijo de COX antes de mutar. La mejora del mejor fitness de la población se demuestra en la diapositiva 12 con el reemplazo elitista. Para una afirmación sobre la supervivencia durante toda una generación habría que incorporar selección, mutación y reemplazo.

**Transición.** “Ya sabemos qué hereda el hijo. Falta observar cómo muta, quiénes sobreviven en la población y qué permiten concluir los resultados.”
