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
      conclusion: 'Iₜ vale 1 si ocurre ese evento y 0 en otro caso. La esperanza del indicador, condicionada a ℱₜ, es qₜ(ε). La cota es estrictamente positiva si qₜ(ε) > 0. Esa accesibilidad no está demostrada para toda población; qₜ no es μ ni μⁿ.'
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
    }
  ];
}
