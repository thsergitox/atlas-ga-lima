## Guion ampliado de cierre · Supervivencia de esquemas con COX

### Diapositiva 16 · Un centro intacto y un esquema que sobrevive

**En pantalla.** Mostrar el esquema posicional del padre real, las dos rutas parentales y el hijo cuyo centro procede del primer padre. El ejemplo usa un centro de tres destinos. El porcentaje es una cota matemática calculada con la distribución de cortes del programa; no es una frecuencia de éxito medida. Los desplegables desarrollan la definición, la condición suficiente, la probabilidad total y la cuenta de los cortes. Este guion amplía el cierre de la Persona 3 y puede ensayarse después de la demostración del fitness.

### 1. Qué pregunta responde esta prueba

“En la diapositiva anterior demostramos que el reemplazo conserva o mejora la mejor puntuación de la población. Ahora hacemos una pregunta diferente: cuando cruzamos dos rutas, ¿qué información de uno de los padres podemos garantizar que se conserve en un hijo? Una ruta puede cambiar su evaluación aunque conserve algunas posiciones. También puede mejorar aunque pierda esas posiciones. Por eso necesitamos definir exactamente qué información estamos siguiendo. En esta prueba seguimos un esquema: una condición que exige ciertos destinos en determinadas posiciones de la ruta. Después calculamos una cota inferior para la probabilidad de que el cruce conserve esa condición.”

“La diferencia entre una garantía condicional y una probabilidad es fundamental. Si los cortes encierran todas las posiciones que nos interesan, la copia del centro garantiza su conservación. Pero los cortes se sortean y no siempre encierran esas posiciones. Calcularemos la probabilidad de ese evento favorable. Esa probabilidad será una cota de supervivencia, porque también podrían existir otros cortes que conserven el esquema. No vamos a tratar como destrucción todos los casos que no hemos analizado.”

### 2. Qué tomamos de Goldberg y Lingle

“La referencia histórica es Goldberg y Lingle, en el trabajo *Alleles, loci, and the traveling salesman problem*, publicado en 1985. En las páginas impresas 156 y 157, páginas 163 y 164 del PDF de las actas, presentan esquemas de ordenación, u o-schemata, y estudian su supervivencia bajo PMX. Estos esquemas fijan elementos de una permutación en posiciones concretas. El análisis separa casos según la ubicación del esquema respecto al tramo de cruce y utiliza probabilidades condicionales. Esa separación es el método matemático que recuperamos aquí.”

“El operador de aquel análisis es PMX. Nuestro programa ejecuta COX: copia un centro y reordena por separado los extremos. En consecuencia, no podemos trasladar una fórmula de supervivencia de PMX a COX como si ambos modificaran las mismas posiciones. Además, el desarrollo de 1985 presenta una estimación para PMX que descarta un término de supervivencia por corte y trabaja con supuestos de aproximación. Nuestra deducción siguiente no necesita esas aproximaciones: usa la copia exacta del centro de COX y la distribución finita de cortes que encontramos en `python/operators.py`.”

“Goldberg vuelve a señalar en su libro de 1989, página impresa 179, página 197 del PDF, que el análisis de supervivencia debe ajustarse al operador y al tipo de esquema. Por tanto, la atribución correcta es: adaptamos a COX el método de probabilidades condicionales de Goldberg y Lingle. La cota concreta que mostramos se deduce para nuestro código. No afirmamos que el artículo de 1985 haya demostrado este COX ni que nuestra expresión sea una ecuación textual de aquella publicación.”

### 3. Qué significan las letras y los asteriscos

“Llamamos \(p\) al padre del que se copia el centro y \(q\) a su pareja. Ambos son permutaciones de los mismos \(n\) destinos: contienen cada ID una sola vez. Además, comparten el mismo destino inicial. La letra \(n\) es la longitud de la ruta, incluyendo ese inicio. En Lima tenemos \(n=20\); en los dos casos de Estambul tenemos \(n=12\). Estas letras representan rutas completas, no puntuaciones ni probabilidades.”

“La letra \(H\) representa el esquema que vamos a seguir. Por ejemplo, si exigimos el destino 4 en la posición 7, el destino 7 en la posición 8 y el destino 2 en la posición 9, hemos definido tres restricciones posicionales. Dejamos las demás posiciones con un asterisco. Aquí el asterisco permite cualquier destino restante que mantenga una permutación válida. No permite repetir el destino 4 en otra casilla ni añadir un destino inexistente. Este patrón usa IDs de destinos, por lo que no es un esquema binario de ceros y unos.”

“Escribimos \(p\in H\), que se lee: el padre p pertenece al esquema H. Significa que p cumple todas sus restricciones. La diapositiva construye H a partir de tres posiciones del padre guardado, de modo que esta pertenencia se verifica directamente. Nuestro esquema es absoluto: exige IDs en posiciones concretas. Decir solamente que 4 aparece antes que 7 y que 7 aparece antes que 2 definiría una condición de orden relativo diferente. La prueba visible utiliza posiciones absolutas.”

“La letra \(u\) identifica la primera posición fijada por H y \(v\) la última. Contamos las posiciones desde uno para leerlas en pantalla. Para el ejemplo de Lima son \(u=7\) y \(v=9\). El orden del esquema es tres porque fija tres posiciones, y su longitud definitoria es \(v-u=2\). No confundimos esa longitud con la cantidad de destinos fijados. El inicio fijo es común a todas las rutas válidas y se conserva por la construcción de COX; lo omitimos al definir las restricciones adicionales de H.”

### 4. Qué hace exactamente COX

“Los cortes del código se llaman \(a\) y \(b\). Son índices de slicing de Python. El padre queda dividido en el extremo izquierdo \(L_p=p[:a]\), el centro \(M_p=p[a:b]\) y el extremo derecho \(R_p=p[b:]\). La notación \(\operatorname{ord}_q\) significa ordenar los IDs de un bloque según su aparición en q. El símbolo \(\Vert\) significa concatenar bloques, conservando el número de elementos de cada uno.”

\[
h=\operatorname{ord}_q(L_p)\;\Vert\;M_p\;\Vert\;\operatorname{ord}_q(R_p).
\]

“La letra h designa al hijo cuyo centro procede de p. El extremo izquierdo conserva sus mismos IDs, aunque cambie su orden interno. Lo mismo ocurre con el extremo derecho. El centro se copia directamente y los tres tamaños permanecen iguales. Por eso el bloque central ocupa las mismas posiciones que ocupaba en p. Este es el hecho estructural en el que se apoya toda la demostración. No necesitamos suponer que q tenga un fitness elevado ni que el hijo resulte mejor.”

“Python empieza a contar desde cero y excluye el extremo derecho del slice. Por tanto, p[a:b] comprende los índices a hasta b−1, que corresponden a las posiciones a+1 hasta b al contar desde uno. Con a=6 y b=9, el centro tiene las posiciones 7, 8 y 9. No comprende las posiciones 6 a 9. Escribir correctamente esta equivalencia evita un desplazamiento de una casilla que cambiaría la condición favorable y la probabilidad calculada.”

“COX genera un segundo hijo con los mismos cortes y los papeles parentales invertidos. Nuestra prueba se refiere al hijo que copia el centro del padre p que pertenece a H. Para el otro hijo se puede repetir el razonamiento tomando como referencia su propio padre y un esquema que ese padre satisfaga. No afirmamos que ambos hijos hereden necesariamente las posiciones de H definido a partir de p.”

### 5. La condición que garantiza supervivencia

“Definimos el evento \(S=\{h\in H\}\). S ocurre cuando el hijo conserva todas las posiciones exigidas por H. Definimos también el evento \(W=\{a<u,\ b\ge v\}\). W ocurre cuando el centro contiene desde la primera hasta la última posición fijada. La desigualdad a<u equivale a a+1≤u, y b≥v asegura que el centro llega hasta la última restricción. Aunque hubiera asteriscos entre posiciones fijadas, cubrir todo ese intervalo seguiría siendo suficiente.”

“Si ocurre W, cada posición fijada pertenece al centro. Ese centro se copia sin reordenarse ni desplazarse. Como p cumplía H, el hijo cumple exactamente esas mismas restricciones. Hemos demostrado la implicación \(W\Rightarrow S\). En lenguaje probabilístico escribimos \(P(S\mid W)=1\): dado que W ocurrió, la supervivencia es segura. La barra vertical significa ‘condicionado a’. Este uno corresponde a una condición específica sobre los cortes; no significa que todo cruce preserve H.”

“Durante esta deducción mantenemos fijos a p y q y suponemos p∈H. La única aleatoriedad que contamos procede del sorteo de a y b. Para simplificar la escritura, omitimos esas condiciones fijas dentro de cada P. También nos detenemos inmediatamente después de COX y antes de la mutación. Así queda claro qué experimento aleatorio estamos analizando.”

### 6. De la implicación a una cota de probabilidad

“El complemento \(W^c\) reúne todos los cortes que no satisfacen W. W y su complemento no se superponen y cubren todos los resultados posibles. Aplicando la ley de probabilidad total obtenemos la primera igualdad. Después sustituimos la supervivencia condicional dentro del centro por uno.”

\[
\begin{aligned}
P(S)&=P(S\mid W)P(W)+P(S\mid W^c)P(W^c)\\
&=P(W)+P(S\mid W^c)P(W^c)\\
&\ge P(W).
\end{aligned}
\]

“La última desigualdad usa una propiedad elemental: las probabilidades son no negativas, de modo que el segundo producto no puede restar. Este paso es exacto. No hemos supuesto que el esquema siempre muera fuera del centro. Si un extremo ya tiene el orden adecuado en la pareja, por ejemplo, podría conservar sus posiciones incluso al reordenarlo. Por eso presentamos P(W) como cota inferior. Llamamos \(q_H=P(W)\) a esa cota, usando H como subíndice para recordar que depende de las posiciones fijadas por el esquema.”

“El estudio original escribe una descomposición en tres eventos, W, O y C, relativos al tramo de cruce. Nuestra partición entre W y su complemento agrupa los casos restantes. Esa agrupación basta para demostrar la cota de COX y evita asignar probabilidades aproximadas a supervivencias que no hemos calculado. Si se quisiera obtener P(S) exacta para una pareja concreta, habría que comprobar también los hijos producidos por los cortes de Wᶜ y sumar sus probabilidades reales.”

### 7. Cómo se sortean los cortes en el programa

“El código exige n≥4 para disponer del rango de cortes utilizado. Primero sortea a uniformemente entre 2 y n−2, incluyendo ambos extremos. Hay \((n-2)-2+1=n-3\) posibilidades. Después, una vez conocido a, sortea b uniformemente entre a+1 y n−1. Para ese a hay \((n-1)-(a+1)+1=n-1-a\) posibilidades. Por la regla del producto, la probabilidad de un par permitido es la siguiente.”

\[
P(a,b)=P(a)P(b\mid a)=\frac{1}{n-3}\frac{1}{n-1-a}.
\]

“Los pares no son equiprobables. Cuando a es pequeño hay más segundos cortes posibles y la probabilidad de cada par es menor. Cuando a es grande hay menos segundos cortes y cada par recibe más peso. Contar simplemente ‘pares favorables entre pares totales’ daría la distribución de otro procedimiento de sorteo. En una demostración adaptada al programa debemos conservar su sorteo secuencial.”

“Para que W ocurra necesitamos a<u. Junto con el rango del código, esto deja a entre 2 y min(u−1,n−2). Para cada a favorable, b puede tomar los valores v,v+1,…,n−1. Son n−v valores. Como a<u≤v, esos b también respetan b>a. Multiplicamos el número de segundos cortes favorables por el peso de cada par y sumamos sobre los primeros cortes favorables.”

\[
q_H=P(W)=\frac{n-v}{n-3}
\sum_{a=2}^{\min(u-1,n-2)}\frac{1}{n-1-a}.
\]

“La letra griega sigma indica una suma: sustituimos a sucesivamente por los enteros del rango y añadimos cada fracción. Si el rango está vacío, la suma vale cero. Si H fija una posición que el centro nunca puede incluir, esta condición suficiente tampoco ofrece una probabilidad positiva. Por ejemplo, el centro no incluye la última posición n porque b≤n−1. Una cota cero no demuestra destrucción segura: informa que esta prueba basada en cubrir todo el esquema no acredita supervivencia positiva.”

“La igualdad condicional P(S|W)=1 se utiliza cuando P(W)>0, como ocurre en los ejemplos de la pantalla. Si W tiene probabilidad cero, esa probabilidad condicional elemental no está definida. En ese caso usamos directamente la inclusión de eventos W⊆S para concluir P(S)≥P(W)=0. La cota general sigue siendo válida sin dividir por una probabilidad nula.”

### 8. Ejemplo de Lima con los datos guardados

“En Lima usamos n=20 y construimos H con las posiciones 7, 8 y 9 del primer padre real de la corrida. Sus IDs son 4, 7 y 2. Así, u=7 y v=9. Los primeros cortes favorables son a=2,3,4,5,6. Para cada uno hay once segundos cortes favorables, desde b=9 hasta b=19. Pero sus denominadores son diferentes porque hay respectivamente 17,16,15,14 y 13 segundos cortes posibles.”

\[
q_H=\frac{11}{17}\left(\frac1{17}+\frac1{16}+\frac1{15}+\frac1{14}+\frac1{13}\right)
=\frac{1373647}{6311760}\approx0.2176329582.
\]

“Multiplicar por cien permite expresar la cota como aproximadamente 21.76 %. La diapositiva usa coma decimal según el formato local. Esto significa que, condicionado a ese padre que cumple H y a una pareja válida, al menos esa probabilidad del sorteo de cortes conserva H en el hijo estudiado antes de mutación. No significa que el fitness aumente un 21.76 %, ni que el 21.76 % de una población concreta vaya a conservar H exactamente. Una probabilidad y un conteo observado tienen unidades distintas.”

### 9. Cómo se adapta a Estambul

“Para n=12 escogemos u=5 y v=7. En el caso de las matrices del paper, las posiciones del primer padre guardado contienen los IDs 10,4,12. En el caso Estambul ORS contienen 12,2,10. La diapositiva consulta el padre del caso activo; no reutiliza los IDs de Lima. La cota basada en el centro es la misma para estos dos casos porque ambos tienen n=12 y las mismas posiciones u y v.”

\[
q_H=\frac5{9}\left(\frac1{9}+\frac1{8}+\frac1{7}\right)
=\frac{955}{4536}\approx0.2105379189.
\]

“El resultado es aproximadamente 21.05 %. Cambiar los IDs de las tres posiciones no cambia la probabilidad de que el centro las cubra. Sin embargo, sí podría cambiar la supervivencia adicional fuera de W, porque esa parte depende del orden de los padres. Por eso dos parejas con la misma cota no tienen por qué tener la misma probabilidad total de supervivencia. Tampoco inferimos que una cota mayor implique mejores rutas: aquí medimos conservación de restricciones, no calidad de la evaluación.”

### 10. Cómo se relaciona con selección, mutación y elitismo

“Nuestra afirmación comienza cuando ya tenemos padres válidos y p pertenece a H. No calcula la probabilidad de elegir a ese padre mediante torneo. El teorema habitual de esquemas con selección proporcional contiene un cociente entre la aptitud media del esquema y la de la población. Nuestro programa usa torneo y puede tener fitness negativos; no podemos insertar ese cociente sin demostrar las hipótesis de otro modelo. La cota mostrada describe la fase de COX, no todo el ciclo generacional.”

“Después del cruce se aplica mutación. Un intercambio puede mover un destino fijado y hacer que el hijo deje de cumplir H. Por tanto, la cota anterior no pasa automáticamente a los hijos mutados. Para estudiar esa etapa habría que incorporar su distribución real y qué intercambios afectan las posiciones fijadas. La tasa de mutación no debe añadirse por intuición a una fórmula de otro operador.”

“El reemplazo Top₁₀₀ conserva a los cien candidatos de mayor fitness entre padres e hijos. La prueba anterior demuestra conservación de puntuaciones ordenadas y, en particular, del mejor fitness. Eso no garantiza que cualquier esquema H conserve representantes. Si sus portadores quedan por debajo de los candidatos retenidos, puede perderse. Incluso cuando se conserva una puntuación por un empate, la ruta retenida podría pertenecer a otro esquema. La supervivencia de información y el elitismo del fitness son propiedades distintas que debemos explicar con sus propias condiciones.”

### 11. Preguntas para defender el razonamiento

“Si preguntan por qué la supervivencia condicional vale uno, responderemos que COX copia literalmente el centro y mantiene las longitudes de los extremos; así ninguna posición fija del centro cambia de ID ni de índice. Si preguntan por qué aparece una desigualdad y no una igualdad para P(S), responderemos que solo contamos un subconjunto de los cortes que podrían preservar H. El término de supervivencia fuera de W es no negativo y puede aportar más probabilidad.”

“Si preguntan por qué no basta con contar cortes favorables, mostraremos el sorteo en dos etapas: la cantidad de b posibles depende de a. Si preguntan qué parte pertenece a Goldberg y Lingle, distinguiremos la definición de o-schemata y el método condicional para PMX de nuestra cota exacta del evento W para COX. Si preguntan si esto demuestra convergencia al óptimo, responderemos que una conservación local de posiciones no prueba calidad del esquema ni exploración de todas las rutas. Tampoco cien generaciones constituyen una garantía de óptimo global.”

“La conclusión que sí hemos establecido es precisa: para un padre que cumple H, COX conserva H en el hijo correspondiente siempre que el centro cubra sus posiciones fijas. Con el sorteo real del código, la probabilidad de ese evento es q_H y la supervivencia total es al menos q_H. Esa es la conexión rigurosa entre una instrucción concreta del programa, una propiedad de la representación y una afirmación probabilística defendible.”

### Fuentes y alcance

Goldberg, D. E., y Lingle, R., Jr. (1985). *Alleles, loci, and the traveling salesman problem*. Actas de la International Conference on Genetic Algorithms and Their Applications, pp. 154–159. Definición posicional y análisis de supervivencia bajo PMX: pp. 156–157 impresas, pp. 163–164 del [PDF de las actas](https://gpbib.cs.ucl.ac.uk/icga/icga1985-ocr.pdf#page=163). La descomposición por casos es la referencia metodológica; la estimación PMX de ese trabajo no se presenta como nuestra fórmula COX.

Goldberg, D. E. (1989). *Genetic Algorithms in Search, Optimization, and Machine Learning*. Discusión de supervivencia de esquemas de ordenación y ajuste al operador: p. 179 impresa, p. 197 del [PDF del libro](https://www2.fiit.stuba.sk/~kvasnicka/Free%20books/Goldberg_Genetic_Algorithms_in_Search.pdf#page=197).

Implementación auditada: `python/operators.py`, funciones `copy_order` y `crossover`; equivalente visual en `src/algorithm/operators.js`, función `copyOrder`. Los ejemplos numéricos usan los padres de `data/experiment.json`, `data/paper/experiment.json` y `data/istanbul/experiment.json`. La expresión de q_H y su aplicación a COX son una deducción propia sobre ese código.
