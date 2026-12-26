# Guion detallado · Atlas GA

Algoritmo genético para planificar itinerarios turísticos, basado en Şehab y Turan (2024), su port a Python y el PDF de guion entregado por el equipo.

## Reparto para tres personas

El bloque de cada persona reúne discurso, fórmulas, demostración y precauciones. El reparto se equilibra por extensión y dificultad, no solo por cantidad de diapositivas. Glosario y preguntas son material de consulta compartido, fuera del tiempo asignado a cada bloque.

La carga cuenta palabras de texto, excluyendo fórmulas. El cálculo de lectura usa 130 palabras por minuto; sirve para ensayar, no para fijar la duración total de la exposición.

| Persona | Diapositivas | Texto del bloque | Lectura orientativa |
|---|---|---|---|
| Persona 1 | 1–4 | 1009 palabras | 7.8 min |
| Persona 2 | 5–9 | 1299 palabras | 10.0 min |
| Persona 3 | 10–16 | 1234 palabras | 9.5 min |

Las diapositivas 9 (supervivencia de esquemas, Persona 2) y 12 (convergencia, Persona 3) van justo después del paso que explican. Su guion ampliado no está incluido en los tiempos de la tabla anterior.

En cada paso, **En pantalla** indica qué señalar; **Decir** propone el discurso; **Fórmula y ejemplo** desarrolla el razonamiento; **Cuidado** delimita lo que puede afirmarse. Ensayen también las transiciones entre personas. Los tiempos de lectura son orientativos: las demostraciones y las preguntas requieren tiempo adicional.

El PDF menciona pestañas de una rama local —Suma de celdas, Costo, Paper vs port y Demo numérica—. Sus explicaciones se incorporan aquí como ejemplos de apoyo. Las indicaciones “En pantalla” corresponden a los controles de la web publicada; no dependen de tener esas pestañas adicionales.

## Glosario para preparar la exposición

| Término | Significado en este trabajo |
|---|---|
| Destino o lugar | Un museo con coordenadas fijas. |
| Itinerario o ruta | Orden de visita \(I=(i_1,\ldots,i_n)\). |
| Ruta abierta | No vuelve al inicio: tiene \(n-1\) traslados. |
| Permutación | Cada destino aparece exactamente una vez. |
| Tramo \(i\to j\) | Traslado entre dos destinos; importa el sentido. |
| Matrices \(D,T,C\) | Fila = origen, columna = destino; kilómetros, minutos y costo local. |
| Asimetría | Puede cumplirse \(D_{ij}\ne D_{ji}\); se guardan ambas direcciones. |
| Diagonal | \(D_{ii}=T_{ii}=C_{ii}=0\): no hay traslado. |
| Presupuesto \(B\) | Dinero disponible para los traslados modelados. |
| Normalizar | Escalar entradas: \(\widehat D_{ij}=D_{ij}/D_{\max}\), con diagonal cero. |
| Fitness \(F\) | Calificación de una ruta; mayor es preferible dentro del mismo caso. |
| Algoritmo genético (GA) | Búsqueda que mantiene, selecciona y modifica una población de candidatos. |
| Gen e individuo | Gen = ID de un destino; individuo o cromosoma = ruta completa. |
| Población y generación | Aquí, cien rutas; una generación completa selección, cruce, mutación y reemplazo. |
| Padres e hijos | Rutas seleccionadas y candidatos producidos a partir de ellas. |
| Torneo modificado | Selección entre candidatos sorteados, buscando dos planes distintos. |
| COX | Copy Order Crossover: combina orden sin duplicar ni omitir destinos. |
| Mutación y \(\mu\) | Intercambios vecinos gobernados por una matriz de indicadores. |
| Elitismo | Padres e hijos compiten y se conservan los mejores. |
| Meseta | Intervalo sin mejora del mejor fitness guardado. |
| Bing Maps | Servicio que el paper declara para adquirir distancias y tiempos. |
| ORS | openrouteservice: devuelve recorridos viales, distancia, duración y geometría. |
| OpenStreetMap y Leaflet | OSM aporta datos geográficos y teselas; Leaflet muestra el mapa. |

## Los tres casos

| Caso | Lugares e inicio | Distancia y tiempo | Costo y presupuesto | Mapa |
|---|---|---|---|---|
| Estambul · datos del paper | Doce destinos; inicio 6, Pelit | Matrices originales; el artículo declara Bing Maps | Histórico, \(B=2000\) TL | Conexiones esquemáticas |
| Estambul · ORS | Las mismas doce coordenadas | ORS automóvil; 132 pares dirigidos | Misma matriz histórica y presupuesto | Geometrías viales guardadas |
| Lima · ORS | Veinte museos; inicio 1, MALI | ORS automóvil; 380 pares dirigidos | Simulado en soles, \(B=360\) | Geometrías viales guardadas |

Paper significa artículo científico; Estambul es la ciudad del caso original. Los dos casos de Estambul usan el mismo conjunto de cien rutas iniciales. Cambiar de proveedor sustituye D/T, mientras que la evolución sigue siendo aleatoria: no atribuir toda diferencia de resultados únicamente a la fuente.


## Persona 1 · Problema, datos y representación

**Responsabilidad:** abrir la exposición y explicar de dónde salen los insumos. Diapositivas 1–4. Usar Estambul original para los ejemplos numéricos y alternar Lima u ORS cuando se indique.

### Diapositiva 1 · El problema

**En pantalla.** Marcadores, ruta candidata, métricas y botón Comparar otra ruta. Cada tramo actual tiene un color distinto; los anteriores son grises discontinuos. Al señalar una línea aparece el par de destinos. Los colores ayudan a seguir la secuencia, no representan costos ni calidad.

**Decir.** “Estudiamos el algoritmo genético de itinerarios de Şehab y Turan y su port a Python. El algoritmo decide el orden de visita de un conjunto fijo de museos considerando distancia, tiempo y costo frente a un presupuesto. La presentación conecta código, fórmulas y cambios del recorrido. Conservamos el caso original de Estambul, adquirimos rutas ORS para las mismas coordenadas y adaptamos el procedimiento a veinte museos de Lima.”

“Los museos no se mueven. Si visitamos 6, 9 y 5, usamos los tramos 6→9 y 9→5. Otro orden combina otras conexiones. Comparar otra ruta permite observar ese cambio manteniendo los puntos geográficos fijos.”

**Fórmula y ejemplo.** Una ruta abierta suma únicamente tramos consecutivos:

\[
D(I)=\sum_{k=1}^{n-1}D_{i_k,i_{k+1}}.
\]

Con inicio fijo quedan \((n-1)!\) órdenes: \(11!=39\,916\,800\) en Estambul y \(19!\approx1.216\times10^{17}\) en Lima. Cien rutas representan aproximadamente \(0.00025\,\%\) de los órdenes de Estambul. La población es una muestra que evoluciona; el espacio combinatorio no se reduce a cien soluciones.

**Cuidado.** Se decide el orden, no un subconjunto de museos. Los tiempos son de traslado; no validan una jornada con visitas, entradas y horarios. Decir “mejor encontrada”, no “óptimo demostrado”.

### Diapositiva 2 · Paper y código

**En pantalla.** Referencia del paper, cadena Datos → Población → Fitness → Selección → COX → Mutación → Reemplazo y fragmento del ciclo.

**Decir.** “Primero preparamos matrices y geometrías. Después el algoritmo consulta esas tablas para evaluar muchas rutas. No llama a una API cada vez que cruza o muta. Python genera una corrida real y guarda su traza; la web la reproduce y permite explorar operadores por separado.”

“La configuración corresponde al ciclo equivalente a S6: cien individuos, cien generaciones, torneo modificado y COX. En cada generación se eligen padres, se crean y mutan hijos, y padres e hijos compiten para formar la siguiente población.”

**Fórmula y ejemplo.** Datos → evaluación → selección → cruce → mutación → reemplazo, repetidos cien veces. ORS resuelve los recorridos entre pares; el genético busca el orden global. Preparar datos y optimizar son trabajos distintos.

**Cuidado.** Es una adaptación de un escenario del artículo, no una réplica de todos sus experimentos. Las curvas visibles corresponden a nuevas corridas guardadas, no a la tabla de resultados publicada por los autores.

### Diapositiva 3 · Dataset y matrices

**En pantalla.** Museos/Matriz, selector de métrica, origen y destino e Invertir recorrido. Mostrar una celda y luego su dirección inversa.

**Decir.** “Fila significa origen y columna destino. D guarda kilómetros, T minutos y C costo. La ruta suma solo las celdas de sus tramos. Guardamos los dos sentidos porque calles y accesos pueden producir valores diferentes.”

“El paper declara Bing Maps con Excel/Visual Basic. Nuestra versión actual obtiene de ORS distancia, tiempo y coordenadas de un mismo recorrido. Es longitud vial del trayecto devuelto: no calculamos distancia euclidiana, Manhattan ni Haversine entre los museos.”

**Fórmula y ejemplo.** En los datos originales, \(6\to9\to5\to4\) suma \(31+4+9=44\) km. La dirección \(9\to6\) mide 32 km, frente a los 31 km de \(6\to9\).

\[
N_{\mathrm{pares}}=n(n-1),\qquad
D_{ij}=\frac{d_{ij}^{\mathrm{metros}}}{1000},\qquad
T_{ij}=\frac{t_{ij}^{\mathrm{segundos}}}{60}.
\]

Hay 144 celdas y 132 pares fuera de la diagonal en Estambul; 400 celdas y 380 pares en Lima. Las diagonales se fijan en cero sin consultar. Usamos Directions y construimos las matrices a partir de sus respuestas, conservando también las geometrías.

**Ejemplo de costo del PDF.** El artículo propone caminar si \(d\le1\) km y, para un taxi, una tarifa de apertura, una parte por kilómetro y un mínimo:

\[
C_{\mathrm{articulo}}(d)=
\begin{cases}
0,&d\le1,\\
\max(8.51d+12.65,40),&d>1.
\end{cases}
\]

La expresión da 40 TL para 2 km y 55.20 TL para 5 km. **Hay una diferencia con los archivos:** las celdas originales de 1 km cuestan 40 TL y las de 5 km, 55 TL. El PDF usa el umbral efectivo \(d<1\); al exponer distinguimos la regla escrita del artículo, la fórmula ilustrativa y los valores históricos realmente leídos. No reescribimos la matriz para forzar coincidencia.

Lima utiliza \(C_{ij}=\max(8,4+2.5D_{ij})\) soles fuera de la diagonal, como hipótesis didáctica. Estambul ORS conserva el costo histórico: ORS no nos entrega precios de taxi.

**Cuidado.** Las rectas del caso original son esquemáticas, no evidencia de Haversine. Los tiempos ORS son de automóvil sin tráfico en vivo; el acceso peatonal desde la vía al museo queda excluido.

### Diapositiva 4 · Población y cromosoma

**En pantalla.** Elegir una fila de la población y relacionar sus IDs con la ruta del mapa.

**Decir.** “Un individuo es una permutación: cada destino aparece una vez y el inicio está fijo. La población contiene cien rutas, no cien museos. El valor del gen identifica el destino y su posición indica cuándo se visita. Los dos casos de Estambul parten de las mismas cien rutas; Lima baraja la cola sin repetir el inicio.”

**Fórmula y ejemplo.** \(x=(6,\pi_2,\ldots,\pi_{12})\), con la cola una permutación de \(\{1,\ldots,12\}\setminus\{6\}\). Copiar mitades sin cuidado puede producir una ruta inválida: de [1,2,3,4] y [1,4,2,3], unir [1,2] con [2,3] genera [1,2,2,3], repite 2 y omite 4. Por eso necesitaremos operadores que conserven la validez.

**Por qué permutaciones y no binario.** “La representación es por permutación. El factorial es la cantidad de rutas que existen, no el nombre de la representación. Elegimos permutaciones porque buscamos un orden: el cromosoma ya es la ruta y no hay que decodificarlo. En binario, si el destino 4 es 00100 y cambia un bit, pasa a ser 00101, que es el 5; se repite uno y se pierde otro. Con COX y los intercambios solo cambia el orden, así que toda ruta sigue siendo válida.”

Con veinte destinos y cinco bits por destino habría \(2^{100}\approx1.27\times10^{30}\) cadenas, y casi ninguna sería una ruta válida. Con permutaciones se busca solo entre \(19!\approx1.22\times10^{17}\) rutas, todas válidas.

**Transición.** “Ya conocemos los datos y cómo se representa una ruta. Ahora veremos cómo calificarla y elegir padres para producir candidatos nuevos.”


## Persona 2 · Fitness, selección y cruzamiento

**Responsabilidad:** explicar cómo se comparan y combinan los candidatos. Diapositivas 5–9. Este bloque tiene menos slides porque concentra la normalización, la función objetivo y el ejemplo de COX.

### Diapositiva 5 · Fitness

**En pantalla.** Fórmula, fragmento de Fitness.py, cromosoma, métricas y control de presupuesto. Mostrar Estambul original; mover B después de explicar el ejemplo guardado.

**Decir.** “La evaluación combina distancia, tiempo y dinero disponible. Primero sumamos los tramos de la ruta. Para combinar kilómetros y minutos, normalizamos cada entrada por el máximo global de su matriz. En el numerador usamos la fracción del presupuesto que queda. Mayor fitness es preferible dentro del mismo caso.”

**Fórmula y ejemplo.** La diagonal cero hace equivalente la normalización min-max a dividir por el máximo:

\[
\widehat D_{ij}=\frac{D_{ij}}{D_{\max}},\qquad
\widehat T_{ij}=\frac{T_{ij}}{T_{\max}}.
\]

La fórmula ejecutada por Python es:

\[
F(I)=\frac{(B-C(I))/B}{
\displaystyle\sum_{k=1}^{n-1}\left(\widehat D_{i_k,i_{k+1}}+\widehat T_{i_k,i_{k+1}}\right)}
=\frac{(B-C(I))/B}{D(I)/D_{\max}+T(I)/T_{\max}}.
\]

“Los máximos pertenecen a toda la matriz, no a cada ruta. Cada entrada normalizada queda entre cero y uno; sumar once tramos puede superar uno. El fitness completo tampoco tiene garantizado ese intervalo y no expresa kilómetros ni un porcentaje de satisfacción.”

Para la mejor ruta inicial de Estambul original, \(D=115\), \(T=204\), \(C=1126\), \(B=2000\), \(D_{\max}=55\) y \(T_{\max}=52\):

\[
F=\frac{(2000-1126)/2000}{115/55+204/52}
=\frac{0.437}{2.091+3.923}\approx0.0727.
\]

La mejor final guardada tiene \(D=87\), \(T=149\) y \(C=854\):

\[
F=\frac{0.573}{87/55+149/52}\approx0.1288.
\]

**Apoyo numérico del PDF.** Estos valores son inventados para aislar efectos, no otra ruta observada. Con \(B=2000\), suma normalizada de distancia 4 y de tiempo 5:

| Cambio | Cálculo | Fitness | Interpretación |
|---|---|---|---|
| Base, \(C=800\) | \(0.6/9\) | 0.0667 | Referencia |
| Costo sube a 1200 | \(0.4/9\) | 0.0444 | Menor margen de presupuesto |
| Distancia normalizada baja a 2 | \(0.6/7\) | 0.0857 | Mejora en régimen factible |
| Costo sube a 2500 | \(-0.25/9\) | −0.0278 | Presupuesto excedido |

**Cuidado importante.** Si \(C>B\), el numerador es negativo. Manteniendo ese costo, aumentar el denominador acerca F a cero: \(-0.25/10=-0.025>-0.0278\). Por ello, decir que reducir distancia siempre aumenta el fitness necesita el supuesto de margen positivo. Si el costo también cambia con la distancia, se debe evaluar la expresión completa. En Lima la mejor inicial cuesta unos 367.2 soles con \(B=360\), por lo que su fitness empieza negativo.

El presupuesto funciona como penalización suave: no se descartan automáticamente rutas que lo exceden. La ecuación 11 del paper muestra \((B-C)/(D+T)\) y discute normalización; el port ejecuta el margen relativo \((B-C)/B\) con D/T normalizadas y C histórica o simulada. Explicamos el programa que realmente se ejecuta y hacemos explícita la diferencia con la expresión del artículo.

**Demostración.** Mover el presupuesto. La distancia y las calles siguen iguales; solo cambia la calificación. Para ilustrar los cuatro casos numéricos se puede usar esta tabla del guion, sin depender de una pestaña adicional.

### Diapositiva 6 · Selección por torneo modificado

**En pantalla.** Veinte candidatos entre cien rutas, barras de fitness y Sortear otro torneo. Las barras se reescalan para admitir valores negativos.

**Decir.** “Sorteamos veinte candidatos sin reemplazo dentro del torneo y los ordenamos por fitness. El mejor es el primer padre. Para el segundo buscamos un plan diferente: primero entre los demás candidatos y luego en toda la población. Lo importante es que no se trata de una ruleta proporcional.”

\[
k=\lfloor0.2N\rfloor=20,\qquad
p_1=\operatorname*{arg\,max}_{x\in S}F(x),\quad |S|=20.
\]

**Cuidado.** Si no aparece un plan distinto, el código intenta una mutación de rescate con \(\mu=0.9\) y conserva ese valor en el resto de la corrida. No garantiza diversidad: el rescate puede no cambiar la ruta. Que el sorteo sea sin reemplazo dentro de un torneo no impide que un padre vuelva a participar en otro torneo.

**Cómo leer la demostración.** Sortear otro torneo cambia los candidatos, no las matrices del problema. Comparar la cifra escrita junto a cada barra y señalar los padres elegidos. Una barra larga representa mayor fitness relativo entre los candidatos mostrados; su longitud reescalada no es una probabilidad de selección. Tampoco indica la proporción de museos visitados. Todos los individuos siguen conteniendo los mismos destinos.

### Diapositiva 7 · Copy Order Crossover

**En pantalla.** Dos padres, controles de cortes, Aplicar COX y alternancia entre Hijo 1/Hijo 2. Señalar el centro conservado y el mapa del hijo elegido.

**Decir.** “COX produce dos hijos usando los mismos dos cortes. Cada hijo conserva el centro de su propio padre. Sus extremos se reordenan, por separado, según la posición de sus genes en el otro padre. Se conservan los destinos y se evita el problema de duplicar u omitir lugares.”

Con cortes \(a,b\), el centro corresponde a los índices \(a,\ldots,b-1\) de Python:

\[
h_1=\operatorname{ord}_{p_2}(L_1)\,\Vert\,M_1\,\Vert\,\operatorname{ord}_{p_2}(R_1),
\qquad
h_2=\operatorname{ord}_{p_1}(L_2)\,\Vert\,M_2\,\Vert\,\operatorname{ord}_{p_1}(R_2).
\]

Para \(a=3,b=5\), padres [1,7,2,4,3,6,5] y [1,5,3,2,6,4,7]:

| Hijo | Izquierda reordenada | Centro propio | Derecha reordenada | Resultado |
|---|---|---|---|---|
| 1 | [1,2,7] | [4,3] | [5,6] | [1,2,7,4,3,5,6] |
| 2 | [1,3,5] | [2,6] | [7,4] | [1,3,5,2,6,7,4] |

**Recorrer el primer hijo.** El centro propio es [4,3] y se copia intacto. El extremo izquierdo contiene [1,7,2]; buscar esos tres IDs en el segundo padre da el orden [1,2,7]. El extremo derecho conserva sus IDs [6,5], pero allí 5 aparece antes que 6, de modo que queda [5,6]. Concatenar los tres bloques produce el hijo de la tabla. Para el segundo hijo se intercambian los papeles de los padres y se mantienen los mismos cortes. Revisar que ambos tengan siete genes y cada ID aparezca una sola vez.

**Cuidado.** No se mezclan los dos extremos en un único conjunto ni se trata de cruzamiento binario de un punto. Los hijos pueden mejorar, empeorar o empatar: COX genera candidatos y el fitness los evalúa.

### Diapositiva 8 · Fundamento de COX

**En pantalla.** Fórmula de agrupación, tres museos centrales resaltados y los dos hijos. Las referencias distinguen la teoría de Goldberg del operador del artículo.

**Decir.** “Goldberg estudia las posiciones de genes de interés en una permutación. En nuestro caso, son museos y su posición indica el orden de visita. COX conserva un bloque central completo y combina el orden de los extremos con el otro padre. Así conserva una estructura de la ruta y genera un candidato que podemos evaluar.”

Con el inicio fijo, quedan \(\ell=n-1\) posiciones libres. Para \(o\ge2\) museos concretos que no incluyen el inicio, sea \(D\) la última posición ocupada menos la primera. Bajo una permutación uniforme de la cola:

\[
P(D=\delta)=\frac{(\ell-\delta)\binom{\delta-1}{o-2}}{\binom{\ell}{o}},
\qquad o-1\le\delta\le\ell-1.
\]

Hay \(\ell-\delta\) ubicaciones para los extremos y \(\binom{\delta-1}{o-2}\) formas de ubicar los demás museos entre ellos. El denominador cuenta todos los conjuntos de posiciones posibles. Para tres museos juntos, \(o=3\) y \(\delta=2\): en Lima \(17/969\approx1.75\,\%\); en Estambul \(9/165\approx5.45\,\%\). Es la probabilidad de agrupación en cualquier orden, no de mejora ni de conservación por COX.

**Lo que ambos padres comparten.** “Si los dos padres visitan A antes que B, el hijo también. Cuando A y B caen en el mismo extremo, el hijo copia el orden del otro padre; en cualquier otro caso mantiene el del suyo. Como los dos órdenes coinciden, no se pierde.”

**Por qué conserva la validez.** Izquierda, centro y derecha contienen conjuntos disjuntos que reúnen todos los destinos. COX solo reordena los extremos y copia el centro: cada ID sigue apareciendo una vez. Como ambos padres empiezan en el mismo destino, ese gen conserva el primer lugar. Los tres museos del centro mantienen sus posiciones, su orden y sus dos tramos internos; las conexiones entre bloques pueden cambiar.

**Precisión de la fuente.** Goldberg p. 175, PDF 193, resume a Frantz. La expresión impresa usa un ancho inclusivo y muestra C(ℓ,δ) en el denominador, que no normaliza en general. Mostramos una derivación de conteo explícita con D = última − primera y denominador C(ℓ,o), no una transcripción literal. El desplegable de la diapositiva explica la adaptación. Las pp. 177–179 exigen analizar los esquemas y la supervivencia según cada operador; no prueban mejora de COX. El artículo describe COX en pp. 18–20.

**Cuidado.** La población seleccionada no es una permutación uniforme. La fórmula es una referencia combinatoria para comprender agrupaciones; preservar un bloque tampoco garantiza que sea beneficioso. El fitness evalúa el hijo y el reemplazo decide si sobrevive.

**Transición.** “Vimos qué conserva COX. Ahora calculamos con qué probabilidad conserva una parte concreta de la ruta.”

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



## Persona 3 · Mutación, evolución y resultados

**Responsabilidad:** completar el ciclo, demostrar cambios de ruta y cerrar con evidencia y límites. Diapositivas 10–16. Hay más slides porque varias son breves; el tiempo se concentra en mutación y comparación.

### Diapositiva 10 · Mutación

**En pantalla.** Ver matriz, selector de \(\mu\), probabilidad de activar una fila y Siguiente intercambio. Relacionar los genes intercambiados con los tramos de colores; las conexiones anteriores quedan grises discontinuas.

**Decir.** “Se sortea una matriz de indicadores de tamaño n por n. Cada celda es verdadera con probabilidad μ. Un intercambio de destinos vecinos se activa solo cuando toda la fila es verdadera. El primer gen queda fijo; los museos conservan sus coordenadas. Lo que cambia es el orden, y con él las conexiones.”

**Fórmula y ejemplo.** Por independencia de los indicadores:

\[
P(\mathrm{swap\ en\ fila}\ i)=\mu^n,\qquad
\mathbb E[S]=(n-2)\mu^n.
\]

| Caso | Con \(\mu=0.9\), probabilidad por fila | Con \(\mu=0.1\) |
|---|---|---|
| Estambul, \(n=12\) | \(0.9^{12}\approx28.24\,\%\) | \(10^{-12}\) |
| Lima, \(n=20\) | \(0.9^{20}\approx12.16\,\%\) | \(10^{-20}\) |

Hay diez filas candidatas en Estambul y dieciocho en Lima. Los swaps se aplican secuencialmente y pueden compartir genes. El número esperado de intercambios no es un conteo garantizado en cada sorteo.

**Demostración.** Avanzar un intercambio guardado. Señalar qué par desaparece y cuál se incorpora. Cada tramo activo tiene un color único; los tramos compartidos conservan su color entre estados consecutivos. Al pasar por una línea se identifica su origen y destino. El color ayuda a seguirla, pero no indica un fitness mejor o peor.

**Cuidado.** μ = 0.9 no significa 90 % de swaps por gen. Con μ = 0.1 la mutación casi nunca actúa para estos tamaños: es una particularidad del código revisado. Un sorteo sin filas activas deja la ruta intacta; no se fabrica un cambio para la animación.

### Diapositiva 11 · Reemplazo

**En pantalla.** Cien padres más cien hijos, doscientos candidatos y cien supervivientes.

**Decir.** “En cada generación, cincuenta parejas producen cien hijos, que después se mutan. Se unen a los cien padres, se ordenan los doscientos por fitness y se conservan los cien mejores. Esto es elitismo: el mejor padre puede sobrevivir aunque ningún hijo lo supere.”

\[
P_{t+1}=\operatorname{Top}_{100}(P_t\uplus O_t),\qquad f^*_{t+1}\ge f^*_t.
\]

El símbolo de unión con multiplicidad recuerda que el código concatena listas y permite duplicados. **Cuidado:** conservar la mejor aptitud no conserva necesariamente diversidad ni demuestra un óptimo global.

### Diapositiva 12 · Convergencia

**Versión corta, siguiendo los cuatro pasos de la pantalla.** “Primero, todo hijo es una ruta válida, porque COX y la mutación solo cambian el orden. Segundo, el mejor fitness nunca baja, porque los padres compiten con sus hijos. Tercero, en algún momento se estabiliza, porque hay una cantidad finita de rutas y no puede subir para siempre. Cuarto, se estabiliza en un óptimo local. Si intercambiar dos destinos vecinos mejora la mejor ruta, siempre hay una probabilidad positiva de que el algoritmo lo haga. Esa ruta puede ganar el torneo, los cortes pueden devolver un hijo idéntico a ella y la mutación puede hacer justo ese intercambio. Óptimo local no es óptimo global. Puede existir una ruta mejor que exija varios cambios a la vez.”

El texto que sigue desarrolla cada paso y sirve para responder preguntas.

**En pantalla.** Mostrar los cuatro pasos, la regla de reemplazo y la tabla de ejemplos. Abrir los apartados formales solo si los piden. Los valores de la tabla son didácticos. La fuente del principio elitista es Goldberg (1989), página impresa 115, página 133 del PDF, apartado “De Jong and Function Optimization”. La demostración siguiente se adapta al código de Atlas; no es una transcripción de una ecuación del libro.

“En esta diapositiva queremos responder una pregunta concreta: ¿qué podemos demostrar sobre el fitness a medida que avanza nuestro algoritmo? Nuestro objetivo es encontrar un orden de visita con una evaluación cada vez mayor. Cada individuo es una ruta completa que contiene todos los destinos una sola vez y mantiene el lugar de inicio. La función \(F(x)\) asigna una puntuación a la ruta \(x\), considerando el presupuesto, el costo de los traslados, la distancia y el tiempo normalizados. Durante una ejecución mantenemos las mismas matrices, el mismo presupuesto y la misma función de evaluación. Esto es necesario para comparar generaciones: si cambiáramos la regla con la que calificamos las rutas, dos puntuaciones de momentos distintos ya no tendrían el mismo significado. La propiedad que vamos a demostrar se refiere al mejor fitness de la población.”

“La base conceptual está en Goldberg, página 115. Allí se presenta el modelo elitista R2 de De Jong, cuya idea consiste en conservar al mejor individuo cuando podría perderse al pasar a la siguiente generación. Nuestro programa aplica ese principio mediante una competencia entre padres e hijos. El torneo elige los padres, COX combina sus órdenes de visita y la mutación puede introducir intercambios. Estos operadores producen nuevos candidatos, pero un candidato también puede resultar peor. El reemplazo es el paso que evita perder la mejor puntuación disponible. Por eso la demostración debe apoyarse en cómo elegimos a los supervivientes.”

“Leamos ahora la primera fórmula: \(P_{t+1}=\operatorname{Top}_{100}(P_t\uplus O_t)\). La letra \(t\) representa el número de generación; \(t+1\) es la siguiente. \(P_t\) representa la población actual de cien rutas, que aquí llamamos padres. \(O_t\) representa los cien hijos después del cruce y de la mutación. El símbolo \(\uplus\) indica que concatenamos ambas listas, conservando las repeticiones si existen. Tenemos, por tanto, doscientos candidatos. \(\operatorname{Top}_{100}\) significa ordenar esos candidatos por fitness de mayor a menor y conservar los cien primeros. El resultado es \(P_{t+1}\), la nueva población. El número cien corresponde al tamaño de población que utiliza esta implementación; el mismo razonamiento funcionaría con cualquier tamaño positivo \(N\) si conserváramos los \(N\) mejores.”

“Para expresar qué ocurre con la mejor puntuación definimos dos cantidades. La primera es \(b_t=\max_{x\in P_t}F(x)\): \(b_t\) es el mayor fitness entre los padres. En esa expresión, \(x\in P_t\) significa que recorremos los individuos de la población y \(\max\) significa que elegimos la puntuación más alta. La segunda cantidad es \(y_t=\max_{x\in O_t}F(x)\), el mayor fitness entre los hijos ya mutados. Tanto \(b_t\) como \(y_t\) son números, no rutas ni promedios. La ruta que logra ese máximo puede cambiar y también puede haber varias rutas empatadas. Para la prueba basta con conservar al menos una que alcance la mejor puntuación.”

“La demostración parte de una observación: el mejor padre sigue presente entre los doscientos candidatos. No lo eliminamos antes de evaluar a los hijos. El candidato con mayor fitness de toda la lista combinada debe pertenecer a uno de los dos grupos; por tanto, su puntuación es exactamente \(\max(b_t,y_t)\). Al conservar los cien candidatos con mayor fitness, necesariamente conservamos ese máximo. Así obtenemos \(b_{t+1}=\max(b_t,y_t)\). Como el máximo entre dos números nunca es menor que el primero, concluimos \(b_{t+1}\ge b_t\). Se lee: el mejor fitness de la siguiente generación es mayor o igual que el mejor fitness de la actual. La igualdad está permitida, de modo que también hemos explicado por qué la curva puede presentar mesetas. El argumento funciona incluso cuando hay fitness negativos, porque ordenar de mayor a menor sigue siendo una comparación válida.”

“Para distinguir una mejora de un empate introducimos la ganancia \(\Delta b_t=b_{t+1}-b_t\). La letra griega delta, \(\Delta\), indica un cambio; aquí restamos la mejor puntuación anterior de la nueva. Sustituyendo la igualdad que acabamos de demostrar obtenemos \(\Delta b_t=\max(0,y_t-b_t)\). Hay dos casos. Si el mejor hijo supera al mejor padre, la diferencia \(y_t-b_t\) es positiva y la conservamos. Si el mejor hijo empata o queda por debajo, la ganancia es cero porque mantenemos el mejor valor anterior. Por eso podemos afirmar una condición exacta: \(b_{t+1}>b_t\) si y solo si \(y_t>b_t\). No hace falta que todos los hijos mejoren; basta con que al menos uno supere al mejor padre.”

“Veamos la tabla con valores didácticos. Si el mejor padre tiene fitness \(0.10\) y el mejor hijo alcanza \(0.12\), el nuevo mejor será \(0.12\) y la ganancia será \(0.02\). Si el mejor padre tiene \(0.10\) y los hijos solo llegan a \(0.08\), la nueva población conserva un individuo con \(0.10\), de modo que no hay retroceso. El tercer ejemplo muestra por qué esto también funciona con números negativos: pasar de \(-0.02\) a \(-0.01\) constituye una mejora de \(0.01\), porque \(-0.01\) es mayor. Estos ejemplos explican la regla; no son resultados adicionales de nuestra corrida. La prueba conserva el mejor valor, aunque un individuo particular pueda empeorar al cruzarse o mutar.”

“Podemos dar un paso más y hablar de mejora esperada, pero tenemos que declarar una condición. Dado todo el estado actual del algoritmo, incluyendo la población y la tasa de mutación vigente, sea \(\varepsilon>0\) una ganancia de referencia. La letra griega épsilon, \(\varepsilon\), representa cuánto exigimos superar al mejor fitness actual. Sea \(q_t\) la probabilidad de que los operadores generen al menos un hijo con fitness mayor o igual que \(b_t+\varepsilon\). El subíndice \(t\) recuerda que esa probabilidad puede cambiar entre generaciones. No hemos calculado un valor de \(q_t\) para nuestra corrida ni lo suponemos positivo para toda población; sí lo es mientras un intercambio vecino mejore la mejor ruta. Tampoco es la tasa de mutación \(\mu\), ni la probabilidad \(\mu^n\) de activar una fila de intercambios.”

“Con esas definiciones, la expresión \(\mathbb E[\Delta b_t\mid\text{estado actual}]\ge q_t\varepsilon\) se entiende por dos casos. El símbolo \(\mathbb E\) representa una esperanza matemática: el promedio probabilístico de la ganancia sobre las posibles continuaciones del estado actual. La barra vertical significa ‘condicionado al estado actual’. En el evento favorable, cuya probabilidad es \(q_t\), la ganancia es al menos \(\varepsilon\). Fuera de ese evento, la ganancia sigue siendo al menos cero gracias al elitismo. Si llamamos \(I_t\) al indicador que vale uno cuando ocurre ese evento y cero cuando no ocurre, tenemos \(\Delta b_t\ge\varepsilon I_t\). Al tomar esperanza condicional, el promedio de ese indicador es precisamente \(q_t\), y queda la cota \(q_t\varepsilon\). Si \(q_t>0\) y \(\varepsilon>0\), ese producto es positivo y la mejora esperada también lo es. Es una conclusión condicional; no permite afirmar que cada ejecución mejore en cada generación.”

“Nuestra conclusión es que el algoritmo conserva la mejor puntuación alcanzada y la aumenta cuando descubre un descendiente superior. COX y la mutación aportan candidatos; la evaluación determina su calidad y el reemplazo elitista conserva las mejoras. El principio de conservación se apoya en Goldberg y la igualdad se demuestra a partir del reemplazo que ejecuta nuestro código. La curva puede quedarse constante porque no apareció una alternativa superior, y esa meseta no demuestra por sí misma que se haya alcanzado el óptimo global. Podemos defender matemáticamente la no disminución del mejor fitness y describir exactamente cuándo ocurre una mejora estricta; para garantizar que se llegará al óptimo global harían falta condiciones adicionales de exploración que aquí no estamos suponiendo.”

#### Ampliación formal · Hipótesis, dominación y convergencia

La notación numérica siguiente ilustra Lima (n = 20, s = 1); en la web se adapta al caso seleccionado. Las demostraciones valen para cualquier n y N que satisfagan las hipótesis. Las fórmulas son deducciones para el programa; Goldberg p. 115 respalda el principio elitista.

##### Hipótesis: dominio finito y una evaluación fija

Una ruta es una permutación de 20 destinos con inicio 1. Las matrices y B no cambian. Exigimos B, Dmáx y Tmáx positivos y A(x) > 0 en toda ruta admitida; así F(x) es real y finito, aunque pueda ser negativo.

D(x), T(x) y C(x) suman los n − 1 traslados de la ruta abierta. Dmáx y Tmáx son los máximos de sus matrices; B es el presupuesto. La existencia de un máximo global se deduce de la finitud, no del éxito del algoritmo.

\[
\Omega_s=\{x\in\mathfrak S_n:x_1=s\},\quad |\Omega_s|=(n-1)!=19!
\]

\[
A(x)=\frac{D(x)}{D_{\max}}+\frac{T(x)}{T_{\max}}>0,\quad F(x)=\frac{1-C(x)/B}{A(x)}
\]

\[
\mathcal V=F(\Omega_s),\quad F^*=\max_{x\in\Omega_s}F(x)\in\mathbb R
\]

𝔖ₙ es el conjunto de permutaciones; Ωₛ, las que empiezan en s. 𝒱 es el conjunto finito de valores posibles de fitness. No se exige F(x) ≥ 0.

##### Prueba: dominación de cada posición y del promedio

Ordenemos los N = 100 fitness de los padres como r₁ ≥ ⋯ ≥ r_N. N es el tamaño de población; n es la cantidad de destinos. Llamemos zᵢ al i-ésimo mayor fitness de los supervivientes. Toda suma sobre Pₜ ⊎ Oₜ cuenta las ocurrencias con multiplicidad, incluidas las rutas repetidas.

Para cada i ya existen i padres con fitness ≥ rᵢ. Esos padres pertenecen a la lista combinada; por tanto, su i-ésimo mayor valor no puede ser menor que rᵢ. Esta prueba vale para cada realización de los hijos, sin suponer independencia ni una distribución particular.

\[
r_1\ge\cdots\ge r_N,\quad P_{t+1}=\operatorname{Top}_N(P_t\uplus O_t)
\]

\[
\sum_{x\in P_t\uplus O_t}\mathbf1_{\{F(x)\ge r_i\}}\ge i\ \Longrightarrow\ z_i\ge r_i\quad(1\le i\le N)
\]

\[
\bar F_{t+1}-\bar F_t=\frac1N\sum_{i=1}^N(z_i-r_i)\ge0
\]

\[
b_{t+1}=\max(b_t,y_t),\qquad\Delta b_t=(y_t-b_t)_+
\]

\[
\Delta b_t>0\iff y_t>b_t,\quad\bar F_{t+1}>\bar F_t\iff y_t>c_t
\]

bₜ = r₁, cₜ = r_N y yₜ es el mejor hijo. (u)₊ = max(0,u). Si yₜ > cₜ, reemplazar al peor padre por ese hijo ya aumenta la suma y Top_N no puede hacerlo peor. Si yₜ ≤ cₜ, los N padres siguen siendo una selección óptima y la suma no cambia. El promedio puede mejorar sin que cambie el máximo; la identidad de las rutas también puede cambiar.

##### Esperanza: identidad exacta y condición de mejora

ℱₜ representa toda la información disponible antes de generar los hijos: población, matrices, presupuesto y tasa de mutación vigente. Yₜ es el mejor fitness de los hijos como variable aleatoria; yₜ es su valor observado. Condicionamos a ℱₜ para no suponer una probabilidad fija entre generaciones.

Como la ganancia es no negativa y toma valores en un conjunto finito, su esperanza es positiva exactamente cuando hay probabilidad positiva de una mejora estricta. Para ε > 0 fijado, qₜ(ε) mide la probabilidad de ganar al menos ε.

\[
\mathbb E[\Delta b_t\mid\mathcal F_t]=\sum_{\substack{v\in\mathcal V\\v>b_t}}(v-b_t)\,P(Y_t=v\mid\mathcal F_t)
\]

\[
\mathbb E[\Delta b_t\mid\mathcal F_t]>0\iff P(Y_t>b_t\mid\mathcal F_t)>0
\]

\[
q_t(\varepsilon)=P(Y_t\ge b_t+\varepsilon\mid\mathcal F_t),\quad I_t=\mathbf1_{\{Y_t\ge b_t+\varepsilon\}}
\]

\[
\Delta b_t\ge\varepsilon I_t\ \Longrightarrow\ \mathbb E[\Delta b_t\mid\mathcal F_t]\ge\varepsilon q_t(\varepsilon)
\]

Iₜ vale 1 si ocurre ese evento y 0 en otro caso. La esperanza del indicador, condicionada a ℱₜ, es qₜ(ε). La cota es estrictamente positiva si qₜ(ε) > 0. El apartado del óptimo local muestra una situación en la que qₜ(ε) > 0; no vale para toda población. qₜ no es μ ni μⁿ.

##### Convergencia: qué se demuestra y qué queda abierto

Si prolongáramos el ciclo indefinidamente, el mejor valor sería no decreciente, acotado por F* y perteneciente al conjunto finito 𝒱. Por ello solo puede experimentar un número finito de aumentos estrictos. En cada trayectoria termina siendo constante, aunque no conocemos de antemano la generación de estabilización.

El límite de valores no implica que la población completa se vuelva constante. Tampoco implica b∞ = F*: pueden faltar transiciones capaces de generar una ruta superior. Cien generaciones no certifican ni estabilización definitiva ni optimalidad.

\[
b_t\le b_{t+1}\le F^*,\quad b_t\in\mathcal V,\quad |\mathcal V|\le(n-1)!
\]

\[
\#\{t:b_{t+1}>b_t\}\le|\mathcal V|-1
\]

\[
\exists\,T<\infty:\quad b_t=b_\infty\le F^*\quad\forall t\ge T
\]

T puede depender de la trayectoria aleatoria. La cota cuenta aumentos estrictos, no generaciones de espera. Estas son deducciones para nuestro reemplazo; Goldberg p. 115 aporta el principio de conservación elitista, no una prueba específica de COX.

##### Óptimo local: por qué puede dar el paso que falta

Sea r la mejor ruta y supongamos que intercambiar las posiciones i e i + 1 la mejora, con 2 ≤ i ≤ n − 1. En una misma generación pueden coincidir tres eventos: r gana un torneo, los cortes son a = 2 y b = n − 1, y la mutación activa solo la fila i.

Con esos cortes el hijo es idéntico a r. El extremo izquierdo tiene el inicio y un destino, el derecho tiene un solo destino y el centro se copia: no queda nada que reordenar. La mutación hace entonces el intercambio que mejora.

\[
P(a=2,\,b=n-1)=\frac1{(n-3)^2},\quad P(\text{solo fila }i)=\mu^n(1-\mu^n)^{n-3}
\]

\[
p=P(r\text{ gana})\cdot\frac1{(n-3)^2}\cdot\mu^n(1-\mu^n)^{n-3}>0
\]

\[
P(\text{no mejorar en }t\text{ generaciones})\le(1-p_{\min})^t\longrightarrow0
\]

pₘᵢₙ es el menor p entre los estados posibles, que son finitos. Con probabilidad 1 se llega a un óptimo local por intercambio vecino. Es una garantía a largo plazo: con n = 20 y μ = 0,1, μⁿ es 10⁻²⁰, y el camino solo es práctico cuando μ sube a 0,9. De las 90 réplicas guardadas en `docs/informe-latex/replicas.csv`, 89 terminaron en un óptimo local de este tipo. Este razonamiento es nuestro; no aparece en Goldberg ni en el artículo.


### Diapositiva 13 · Evolución

**En pantalla.** Gráfica, reproducción y selector de generación. El mapa y las métricas corresponden a la ruta guardada de ese paso.

**Decir.** “Recorremos una ejecución Python real que ya está guardada. En Estambul original, el mejor fitness pasa aproximadamente de 0.073 a 0.129 y llega pronto a una meseta. Eso indica ausencia de mejoras encontradas durante esos pasos, no que hayamos probado todas las rutas.”

\[
f_t^*=\max_{0\le s\le t}\;\max_{x\in P_s}F(x).
\]

**Cuidado.** La curva no se inventa en JavaScript ni representa entrenamiento de una red neuronal. La no disminución se explica por el reemplazo elitista. Las demostraciones interactivas de operadores pueden producir ejemplos distintos de la corrida guardada.

### Diapositiva 14 · Resultado y comparación

**En pantalla.** Mejor inicial/Mejor encontrada. En Estambul ORS, abrir Paper vs ORS y señalar la nota que evalúa ambas rutas bajo las mismas matrices.

**Decir.** “Primero comparamos el mejor individuo inicial con el mejor encontrado en cada corrida, usando sus propios datos. La inicial de Lima excede el presupuesto y tiene fitness negativo. Para comparar fuentes en Estambul tomamos las dos rutas finales y las reevaluamos bajo las mismas D/T de ORS y la misma C histórica.”

| Caso, dentro de su propia corrida | Fitness inicial → final | Distancia (km) | Tiempo (min) | Costo local |
|---|---|---|---|---|
| Estambul original | 0.0727 → 0.1288 | 115 → 87 | 204 → 149 | 1126 → 854 TL |
| Estambul ORS | 0.0792 → 0.1459 | 112.0 → 82.0 | 149.7 → 108.5 | 1126 → 829 TL históricos |
| Lima ORS | −0.0016 → 0.0275 | 116.1 → 75.0 | 189.0 → 139.0 | 367.2 → 273.2 soles simulados |

**Comparación común.** La ruta encontrada con datos originales mide 83.34 km y 111.94 min al evaluarla con ORS; la encontrada con ORS mide 81.98 km y 108.51 min. Sus costos históricos son 854 y 829 TL. Estas cifras describen dos rutas guardadas.

**Cuidado.** Son corridas aleatorias con fechas y proveedores diferentes. No prueban que ORS sea mejor, que cambiar la fuente cause la mejora ni que se alcanzó el óptimo. Tampoco se comparan directamente los fitness de Lima y Estambul, porque difieren tamaño, moneda, presupuesto y normalizadores. Para investigar superioridad harían falta repeticiones controladas y análisis de variabilidad.

### Diapositiva 15 · Código y ejecución en vivo

**En pantalla.** Código Python completo a la izquierda. A la derecha: controles, explicación del paso, posiciones del cromosoma, fitness y mapa. La casilla pequeña es la posición de visita y el número grande es el ID del destino; un museo no cambia de coordenadas cuando se reordena la ruta.

**Decir.** “Ahora ejecutaremos el algoritmo. El primer clic inicializa cien rutas: conserva el inicio y baraja los destinos restantes. El segundo evalúa sus tres matrices, calcula el fitness y ordena la población. Las líneas resaltadas muestran la función que corresponde a esa operación. No estamos mostrando una animación prefabricada: el estado se calcula aquí, con los datos del caso seleccionado.”

**Demostrar el orden.** Pulsar de nuevo para el torneo: se sortean veinte candidatos y se eligen dos planes distintos. El siguiente paso aplica COX y muestra el primer hijo comparado con su padre; el centro dorado permanece intacto. Se repite selección y cruce para cincuenta parejas. Solo después se mutan los cien descendientes, se evalúan y se reemplaza la población con Top₁₀₀ de los doscientos candidatos. La etiqueta de pareja o hijo indica en qué repetición estamos: no confundimos una operación con una generación completa.

**Decir al ejecutar todo.** “Este botón continúa desde el estado actual hasta cien generaciones. Podemos pausarlo sin volver a sortear los pasos anteriores. La curva azul muestra la mejor aptitud y la verde discontinua el promedio, desde la evaluación inicial en la generación cero. Su forma proviene de los cálculos. Si se aplana, lo observamos; no lo imponemos. El mejor valor y el promedio no disminuyen por el reemplazo elitista, aunque cada hijo pueda empeorar.”

**Distinguir los entornos.** El panel muestra el archivo Python íntegro y descargable, pero el cálculo interactivo utiliza un motor JavaScript equivalente que se ejecuta localmente. El laboratorio genera una población nueva; `python3 algorithm.py experiment.json` carga la población inicial guardada del JSON. Ambos respetan el mismo orden de operadores y función objetivo, pero sus generadores aleatorios y poblaciones de partida pueden diferir. No se afirma igualdad de resultados ni reproducción exacta de la traza guardada de la diapositiva 13.

**Cuidado.** Reiniciar prepara una nueva corrida; Paso a paso realiza su inicialización. No se fija semilla ni se alteran las matrices. Una meseta en cien generaciones no demuestra un óptimo global. Terminada la ejecución, relacionar el reemplazo con la convergencia de la diapositiva 12 y la conservación del centro con la diapositiva 9.

### Diapositiva 16 · Fuentes y límites

**En pantalla.** Artículo, repositorio original, port Python, procedencia y descargas CSV/GeoJSON/JSON.

**Decir.** “Nuestro aporte es una implementación explicable y una adaptación de datos. Conectamos el artículo y su código con matrices verificables, geometrías y demostraciones. Los operadores y el planteamiento se atribuyen a sus autores. Conservamos el caso original para distinguirlo de nuestras nuevas adquisiciones.”

**Cierre.** “El tiempo de traslado no incluye visitas; el costo de Lima es simulado y el de Estambul es histórico. Con estas condiciones claras, el algoritmo nos da rutas válidas, no pierde la mejor que encuentra y mejora la ruta inicial en los tres casos.”


## Preguntas para defender los datos y las distancias

### ¿El paper usa Haversine?

Para sus matrices de itinerarios de Estambul, declara Bing Maps API con Excel/Visual Basic. Haversine apareció en una versión preliminar de nuestro caso Lima; la versión actual toma D/T de ORS. La función antigua sigue en el código de apoyo, pero run_lima.py importa la construcción de matrices de `routing.dataset`, no la función Haversine. Verificar qué función se llama es más sólido que deducir el método por una recta en el mapa.

### ¿Qué diferencia hay entre Haversine, euclidiana, Manhattan y nuestra distancia?

Haversine aproxima la distancia de círculo máximo entre dos coordenadas sobre una Tierra esférica. La euclidiana mide el segmento recto en un plano; Manhattan suma desplazamientos sobre dos ejes. Ninguna de esas fórmulas, aplicada directamente a dos museos, reproduce por sí sola sentidos de circulación, accesos o restricciones de una ciudad.

Aquí usamos **la longitud del recorrido vial devuelto por ORS con perfil automóvil**. Se interpreta como distancia de una ruta sobre una red de calles. No debemos llamarla “distancia Manhattan” por contener giros ni “euclidiana” por estar dibujada en un mapa. Tampoco afirmamos que sea el camino de menor kilometraje entre todos los posibles: es la ruta entregada bajo la configuración del proveedor.

### ¿El servicio se llama OpenRouteMap, OpenRouter u OpenStreetMap?

En este proyecto, el enrutamiento lo hace **openrouteservice (ORS)**. OpenStreetMap es la fuente geográfica de la red y las teselas del fondo. Leaflet es la biblioteca que permite ver e interactuar con el mapa. OpenRouter no interviene. Distinguir esas funciones evita atribuir una matriz a la biblioteca que solo la dibuja.

### ¿Usamos la misma metodología que los autores?

Conservamos el flujo y los operadores del ciclo equivalente a S6: cien individuos, cien generaciones, torneo modificado, COX, mutación y reemplazo elitista. Conservamos además los datos publicados en un caso independiente. Al usar ORS sustituimos el proveedor de D/T; en Lima cambiamos lugares, tamaño, presupuesto y modelo de costo. Es una adaptación y una nueva ejecución del procedimiento, no una reproducción numérica íntegra de todos los experimentos del artículo.

### ¿Por qué hay dos casos de Estambul?

Uno permite estudiar el algoritmo con las matrices originales. El otro muestra la misma selección de lugares con D/T y geometrías adquiridas mediante ORS. Conservar el primero evita sobrescribir la referencia y permite distinguir qué cambió. Una línea esquemática del caso original no significa distancia recta en su matriz.

### ¿La matriz debe ser simétrica?

No imponemos simetría. Calles de un solo sentido y accesos pueden producir A→B diferente de B→A. Por eso adquirimos todos los pares dirigidos y no copiamos el triángulo superior al inferior. La diagonal se fija en cero. Para calcular una ruta se respeta siempre el orden fila-origen, columna-destino.

### ¿Por qué 380 consultas y no 400? ¿Se repiten al mutar?

Hay 400 celdas, pero veinte son diagonales y quedan en cero. Los 380 pares restantes se adquieren durante la preparación del dataset. Una respuesta aporta D, T y geometría; no son tres consultas por par. Estambul añade 132 pares. Reintentos o pilotos de adquisición pueden incrementar el consumo total: el número de pares únicos no pretende ser un registro de facturación. Durante la exposición no hay nuevas llamadas de enrutamiento; cargar teselas del mapa es otro tipo de solicitud.

### ¿Tiempo, distancia y dibujo corresponden al mismo camino?

Sí: tomamos distancia y duración del resumen de la misma respuesta Directions cuya LineString guardamos. Después construimos D/T con esas propiedades. No usamos el kilometraje de una ruta y la geometría de otra. Las polilíneas no son posiciones GPS observadas de un viaje: son el recorrido calculado por el servicio.

### ¿Por qué una ruta empieza algo alejada del museo?

La coordenada del lugar puede estar dentro de un edificio, parque o predio sin acceso directo para automóviles. El motor encuentra una vía accesible cercana. Publicamos esa separación en la procedencia y la ficha. En Estambul el mayor acceso guardado ronda 354.8 m; se permitió un radio de búsqueda de hasta 1000 m. Esa distancia de acceso no se suma a los tiempos ni kilómetros de traslado, y debe mencionarse como limitación.

### ¿ORS también devuelve el precio del taxi?

No en nuestra adquisición. Para Lima usamos por tramo fuera de la diagonal `C = max(8, 4 + 2.5D)` soles: es una hipótesis didáctica, no una tarifa comercial. En Estambul ORS conservamos Travel_Costs.mat para aislar el cambio de D/T. Por eso su costo es histórico y no se recalcula desde la nueva distancia. El paper describe un modelo de taxi basado en distancia y cargos de su época; no debemos presentarlo como tarifa vigente.

### ¿Los tiempos incluyen tráfico, visitas, entradas y horarios?

No. Son estimaciones de traslado del perfil automóvil, sin tráfico en vivo en este dataset. No agregamos estacionamiento, accesos peatonales, tiempo dentro del museo, colas ni horarios de apertura. Visitar veinte museos en una jornada no queda validado por optimizar sus traslados.

## Preguntas para defender el algoritmo y los resultados

### ¿ORS ya optimiza todo el tour? ¿Para qué sirve el genético?

ORS resuelve cada tramo entre un origen y un destino. Nuestro algoritmo genético decide el orden completo de visita usando los pesos de esos tramos. Son dos niveles: recorrido vial entre pares y combinación global de los destinos. No usamos el endpoint Optimization de ORS para sustituir el ciclo genético.

### ¿Es exactamente el problema clásico del viajante?

Comparte la representación por permutación y la visita única de cada destino. Esta implementación evalúa una **ruta abierta**, suma n−1 tramos y no agrega retorno al inicio. Además combina distancia, tiempo y costo relativo al presupuesto. Añadir el regreso requeriría cambiar y verificar la evaluación y su visualización; no basta con dibujar una línea más. El artículo también presenta una formulación mediante restricciones de entrada/salida: al exponer diferenciamos esa formulación general del código abierto efectivamente ejecutado.

### ¿El algoritmo elige cuáles museos visitar?

No en esta implementación. Visita todos los lugares del caso una vez y optimiza el orden. Seleccionar un subconjunto, premiar preferencias o respetar ventanas horarias requeriría otra representación, evaluación o restricciones.

### ¿El presupuesto se respeta obligatoriamente?

El código no contiene un filtro de factibilidad que descarte C > B. Esa situación produce fitness negativo y empeora la evaluación. Se debe comprobar el costo de la ruta devuelta antes de afirmar que es viable. Decir “penaliza exceder el presupuesto” describe el programa con más precisión que “garantiza el presupuesto”.

### ¿Un fitness mayor siempre significa menos kilómetros?

No necesariamente. Es una función escalar que combina tres aspectos; una ruta puede compensar mayor distancia con menos tiempo o menor costo. No calculamos un frente de Pareto. La comparación directa de fitness exige el mismo presupuesto, matrices y normalizadores; no se mezclan valores de distintos casos.

### ¿Por qué no probamos todas las rutas?

Con veinte destinos e inicio fijo hay 19! órdenes. La búsqueda exhaustiva crece factorialmente. El genético explora candidatos mediante selección y variación; sacrifica la garantía de enumerar todo a cambio de una búsqueda acotada. Cien generaciones no garantizan encontrar la mejor ruta existente. Para saber qué tan cerca quedamos calculamos aparte el óptimo con programación dinámica (`python/exact_optimum.py`).

### ¿Qué tan lejos quedaron del óptimo?

La corrida guardada de Estambul original quedó a 3.76 % del óptimo, la de Estambul ORS lo alcanzó y la de Lima quedó a 45.41 %. En treinta réplicas por caso se llegó al óptimo 1, 12 y 0 veces. En Lima, ir siempre al museo más cercano da un fitness de 0.0444, mejor que el 0.0275 de la corrida guardada, y solo 2 de las 30 réplicas lo superan. En Estambul las 60 réplicas superan a esa regla. Con veinte destinos, la misma población y las mismas generaciones exploran una parte mucho menor del espacio.

### ¿Por qué COX y no cruzamiento de un punto normal?

Un corte simple que concatena partes de permutaciones puede repetir y omitir destinos. COX reordena genes existentes de cada padre y conserva una permutación válida. Lo usamos para estudiar el operador propuesto en el trabajo y el port, no porque esta demostración pruebe que supera a todos los demás operadores.

### ¿Por qué a veces no pasa nada al mutar?

Porque se requieren n indicadores verdaderos en una fila; la probabilidad es μ^n. Incluso μ = 0.9 no garantiza un swap. La demostración permite inspeccionar los indicadores y los pasos efectivos. No debemos fabricar un cambio para aparentar que el operador siempre actúa.

### ¿La gráfica que siempre mejora demuestra aprendizaje u óptimo?

El mejor fitness no decrece por el reemplazo elitista: los padres compiten con los hijos y los mejores se conservan. Es optimización evolutiva; no entrenamos una red neuronal. La gráfica muestra progreso de esa corrida, no una prueba de óptimo ni evidencia estadística de superioridad.

### ¿Podemos decir que nuestra versión mejoró el paper?

Podemos afirmar que añadimos explicación visual, una adaptación a Lima y recorridos ORS verificables. Las cifras guardadas permiten describir diferencias entre rutas. Para sostener superioridad del algoritmo o del proveedor harían falta corridas repetidas, condiciones controladas, criterios comunes y análisis de variabilidad. Dos ejecuciones aleatorias con distintas fuentes no bastan.

### ¿Cómo se haría una comparación más rigurosa?

Mantener constantes lugares, población inicial, presupuesto y costo; medir ambas rutas con matrices comunes; repetir las corridas; reportar mejor, promedio, dispersión y tiempo de ejecución; contrastar con una referencia exacta cuando sea viable. Para estudiar solo el efecto de D/T habría que controlar también la aleatoriedad experimental. Aquí se hicieron treinta réplicas por caso desde una población inicial fija y se compararon con el óptimo exacto; aislar el efecto de cada operador queda como trabajo futuro.

### ¿Qué parte es original de nuestro trabajo?

La presentación, el vínculo entre código y visualización, el dataset adaptado de Lima, la adquisición y validación de geometrías y la comparación de fuentes. Los operadores y la idea del modelo se atribuyen al paper y al port Python. No adjudicamos COX, el torneo modificado ni la función objetivo como invenciones nuestras.

### ¿Se puede reproducir? ¿Por qué cambia al volver a ejecutar?

Los CSV, JSON, GeoJSON, matrices originales y procedencia permiten inspeccionar los insumos. La traza guardada reproduce la exposición. Una ejecución nueva del genético es aleatoria y no fija semilla en este proyecto, por lo que puede variar. Reproducir la visualización guardada y obtener el mismo resultado en una nueva corrida son dos afirmaciones distintas.

### ¿Cómo validó el paper su fitness con la entropía de barrios?

El artículo compara ejemplos de itinerarios agrupados por barrios con otros más fragmentados. En su tabla 3 reporta entropía 2.2213 para R1–R5 y 3.5850 para R6–R10; \(\log_2 12\approx3.5850\). Lo utiliza como evidencia de relación entre fitness y agrupación en esos ejemplos, no como una demostración de optimalidad global. Nuestra corrida no incorpora una nueva función de entropía ni la usa como término adicional del fitness.

### ¿La tarifa del PDF coincide exactamente con los archivos originales?

Hay diferencias que deben separarse. El artículo escribe costo cero para \(d\le1\), pero la matriz publicada contiene costo 40 TL para tramos de 1 km. La fórmula ilustrativa da 55.20 TL para 5 km; las celdas originales de esa distancia guardan 55 TL. El algoritmo lee la matriz histórica intacta. No corregimos ni recalculamos sus celdas para hacerlas coincidir con el modelo escrito.

## Frases que conviene corregir al exponer

| Evitar | Formulación precisa |
|---|---|
| “El paper usa Haversine porque dibuja rectas.” | “El paper declara Bing Maps; nuestro caso original no incluye las geometrías.” |
| “OpenStreetMap calcula el fitness.” | “ORS aporta D/T; Python evalúa los cromosomas; Leaflet los muestra.” |
| “Calculamos una distancia Manhattan.” | “Usamos la longitud vial del recorrido devuelto por ORS.” |
| “Las mutaciones mueven los museos.” | “Cambian el orden y las conexiones entre ubicaciones fijas.” |
| “μ = 0.9 implica 90 % de swaps.” | “Cada fila requiere n éxitos: probabilidad μ^n.” |
| “Encontramos la ruta óptima.” | “Encontramos esta mejor ruta en la corrida guardada.” |
| “Cien individuos reducen el espacio a cien soluciones.” | “Mantenemos cien candidatos simultáneos dentro del espacio original.” |
| “La nueva ruta cuesta una tarifa actual.” | “Lima usa costo simulado; Estambul conserva costos históricos.” |
| “Los tiempos demuestran que se visitan todos en un día.” | “Solo modelamos traslados; faltan visitas, accesos y horarios.” |

## Evidencia para consultar

- [Paper de Şehab y Turan (2024), texto completo](https://pmc.ncbi.nlm.nih.gov/articles/PMC11623113/): preparación de matrices, p. 8; costo, pp. 9–10; fitness y normalización, p. 11; operadores, pp. 16–21; escenario S6 en tabla 6. [DOI](https://doi.org/10.7717/peerj-cs.2340).
- [Código original MATLAB y datos](https://github.com/MuhammedSehab/GA-for-Itinerary-Planning) y [port Python de Arbues](https://github.com/Arbues/ga-itinerary-planning-pc3).
- [Directions de ORS: respuestas y unidades](https://giscience.github.io/openrouteservice/api-reference/endpoints/directions/requests-and-return-types): resumen en metros/segundos y geometría LineString en GeoJSON.
- [Repositorio de esta presentación](https://github.com/thsergitox/atlas-ga-lima): `python/routing/client.py` adquiere recorridos; `routing/dataset.py` crea matrices; `dataset.py:evaluate` evalúa; `operators.py` contiene selección/COX/mutación; `evolution.py` ejecuta el ciclo; `run_istanbul.py` reevalúa las dos rutas con matrices comunes.
- Datos descargables: [Lima](data/experiment.json), [Estambul original](data/paper/experiment.json), [Estambul ORS](data/istanbul/experiment.json); procedencia [Lima](data/provenance.json) y [Estambul ORS](data/istanbul/provenance.json).
