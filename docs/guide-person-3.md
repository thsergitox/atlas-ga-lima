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

{{FITNESS_PROOF}}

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
