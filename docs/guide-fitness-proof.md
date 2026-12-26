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
