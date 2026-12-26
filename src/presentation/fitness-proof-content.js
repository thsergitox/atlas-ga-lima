export function fitnessProofContent({ n, start }) {
  return [
    {
      title: 'Hipótesis: dominio finito y una evaluación fija',
      paragraphs: [`Una ruta es una permutación de ${n} destinos con inicio ${start}. Las matrices y B no cambian. Exigimos B, Dmáx y Tmáx positivos y A(x) > 0 en toda ruta admitida; así F(x) es real y finito, aunque pueda ser negativo.`, 'D(x), T(x) y C(x) suman los n − 1 traslados de la ruta abierta. Dmáx y Tmáx son los máximos de sus matrices; B es el presupuesto. La existencia de un máximo global se deduce de la finitud, no del éxito del algoritmo.'],
      equations: [
        String.raw`\Omega_s=\{x\in\mathfrak S_n:x_1=s\},\quad |\Omega_s|=(n-1)!=${n - 1}!`,
        String.raw`A(x)=\frac{D(x)}{D_{\max}}+\frac{T(x)}{T_{\max}}>0,\quad F(x)=\frac{1-C(x)/B}{A(x)}`,
        String.raw`\mathcal V=F(\Omega_s),\quad F^*=\max_{x\in\Omega_s}F(x)\in\mathbb R`
      ],
      conclusion: '𝔖ₙ es el conjunto de permutaciones; Ωₛ, las que empiezan en s. 𝒱 es el conjunto finito de valores posibles de fitness. No se exige F(x) ≥ 0.'
    },
    {
      title: 'Prueba: dominación de cada posición y del promedio',
      paragraphs: ['Ordenemos los N = 100 fitness de los padres como r₁ ≥ ⋯ ≥ r_N. N es el tamaño de población; n es la cantidad de destinos. Llamemos zᵢ al i-ésimo mayor fitness de los supervivientes. Toda suma sobre Pₜ ⊎ Oₜ cuenta las ocurrencias con multiplicidad, incluidas las rutas repetidas.', 'Para cada i ya existen i padres con fitness ≥ rᵢ. Esos padres pertenecen a la lista combinada; por tanto, su i-ésimo mayor valor no puede ser menor que rᵢ. Esta prueba vale para cada realización de los hijos, sin suponer independencia ni una distribución particular.'],
      equations: [
        String.raw`r_1\ge\cdots\ge r_N,\quad P_{t+1}=\operatorname{Top}_N(P_t\uplus O_t)`,
        String.raw`\sum_{x\in P_t\uplus O_t}\mathbf1_{\{F(x)\ge r_i\}}\ge i\ \Longrightarrow\ z_i\ge r_i\quad(1\le i\le N)`,
        String.raw`\bar F_{t+1}-\bar F_t=\frac1N\sum_{i=1}^N(z_i-r_i)\ge0`,
        String.raw`b_{t+1}=\max(b_t,y_t),\qquad\Delta b_t=(y_t-b_t)_+`,
        String.raw`\Delta b_t>0\iff y_t>b_t,\quad\bar F_{t+1}>\bar F_t\iff y_t>c_t`
      ],
      conclusion: 'bₜ = r₁, cₜ = r_N y yₜ es el mejor hijo. (u)₊ = max(0,u). Si yₜ > cₜ, reemplazar al peor padre por ese hijo ya aumenta la suma y Top_N no puede hacerlo peor. Si yₜ ≤ cₜ, los N padres siguen siendo una selección óptima y la suma no cambia. El promedio puede mejorar sin que cambie el máximo; la identidad de las rutas también puede cambiar.'
    },
    {
      title: 'Esperanza: identidad exacta y condición de mejora',
      paragraphs: ['ℱₜ representa toda la información disponible antes de generar los hijos: población, matrices, presupuesto y tasa de mutación vigente. Yₜ es el mejor fitness de los hijos como variable aleatoria; yₜ es su valor observado. Condicionamos a ℱₜ para no suponer una probabilidad fija entre generaciones.', 'Como la ganancia es no negativa y toma valores en un conjunto finito, su esperanza es positiva exactamente cuando hay probabilidad positiva de una mejora estricta. Para ε > 0 fijado, qₜ(ε) mide la probabilidad de ganar al menos ε.'],
      equations: [
        String.raw`\mathbb E[\Delta b_t\mid\mathcal F_t]=\sum_{\substack{v\in\mathcal V\\v>b_t}}(v-b_t)\,P(Y_t=v\mid\mathcal F_t)`,
        String.raw`\mathbb E[\Delta b_t\mid\mathcal F_t]>0\iff P(Y_t>b_t\mid\mathcal F_t)>0`,
        String.raw`q_t(\varepsilon)=P(Y_t\ge b_t+\varepsilon\mid\mathcal F_t),\quad I_t=\mathbf1_{\{Y_t\ge b_t+\varepsilon\}}`,
        String.raw`\Delta b_t\ge\varepsilon I_t\ \Longrightarrow\ \mathbb E[\Delta b_t\mid\mathcal F_t]\ge\varepsilon q_t(\varepsilon)`
      ],
      conclusion: 'Iₜ vale 1 si ocurre ese evento y 0 en otro caso. La esperanza del indicador, condicionada a ℱₜ, es qₜ(ε). La cota es estrictamente positiva si qₜ(ε) > 0. El apartado del óptimo local muestra una situación en la que qₜ(ε) > 0; no vale para toda población. qₜ no es μ ni μⁿ.'
    },
    {
      title: 'Convergencia: qué se demuestra y qué queda abierto',
      paragraphs: ['Si prolongáramos el ciclo indefinidamente, el mejor valor sería no decreciente, acotado por F* y perteneciente al conjunto finito 𝒱. Por ello solo puede experimentar un número finito de aumentos estrictos. En cada trayectoria termina siendo constante, aunque no conocemos de antemano la generación de estabilización.', 'El límite de valores no implica que la población completa se vuelva constante. Tampoco implica b∞ = F*: pueden faltar transiciones capaces de generar una ruta superior. Cien generaciones no certifican ni estabilización definitiva ni optimalidad.'],
      equations: [
        String.raw`b_t\le b_{t+1}\le F^*,\quad b_t\in\mathcal V,\quad |\mathcal V|\le(n-1)!`,
        String.raw`\#\{t:b_{t+1}>b_t\}\le|\mathcal V|-1`,
        String.raw`\exists\,T<\infty:\quad b_t=b_\infty\le F^*\quad\forall t\ge T`
      ],
      conclusion: 'T puede depender de la trayectoria aleatoria. La cota cuenta aumentos estrictos, no generaciones de espera. Estas son deducciones para nuestro reemplazo; Goldberg p. 115 aporta el principio de conservación elitista, no una prueba específica de COX.'
    },
    {
      title: 'Óptimo local: por qué puede dar el paso que falta',
      paragraphs: ['Sea r la mejor ruta y supongamos que intercambiar las posiciones i e i + 1 la mejora, con 2 ≤ i ≤ n − 1. En una misma generación pueden coincidir tres eventos: r gana un torneo, los cortes son a = 2 y b = n − 1, y la mutación activa solo la fila i.', 'Con esos cortes el hijo es idéntico a r. El extremo izquierdo tiene el inicio y un destino, el derecho tiene un solo destino y el centro se copia: no queda nada que reordenar. La mutación hace entonces el intercambio que mejora.'],
      equations: [
        String.raw`P(a=2,\,b=n-1)=\frac1{(n-3)^2},\quad P(\text{solo fila }i)=\mu^n(1-\mu^n)^{n-3}`,
        String.raw`p=P(r\text{ gana})\cdot\frac1{(n-3)^2}\cdot\mu^n(1-\mu^n)^{n-3}>0`,
        String.raw`P(\text{no mejorar en }t\text{ generaciones})\le(1-p_{\min})^t\longrightarrow0`
      ],
      conclusion: 'pₘᵢₙ es el menor p entre los estados posibles, que son finitos. Con probabilidad 1 se llega a un óptimo local por intercambio vecino. Es una garantía a largo plazo: con n = 20 y μ = 0,1, μⁿ es 10⁻²⁰, y el camino solo es práctico cuando μ sube a 0,9. De las 90 réplicas guardadas, 89 terminaron en un óptimo local de este tipo. El óptimo global no está garantizado.'
    }
  ];
}
