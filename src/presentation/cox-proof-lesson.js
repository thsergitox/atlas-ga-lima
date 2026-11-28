export function coxProofLesson() {
  return {
    id: 'supervivencia-esquemas',
    label: 'Supervivencia de esquemas',
    title: 'Supervivencia de esquemas con COX',
    notes: 'En 1985, Goldberg y Lingle introdujeron esquemas que fijan elementos de una permutación en posiciones concretas. Para PMX, separaron tres casos: el esquema queda dentro del tramo, queda fuera o un corte lo atraviesa. Estimaron la supervivencia para cadenas largas dejando de lado el aporte del caso cortado. En AtlasGA seguimos el caso interior de ese argumento. Fijamos dos rutas válidas y seguimos al hijo que copia el centro del padre que cumple H. El segmento p[a:b] ocupa las posiciones a+1 a b. Si cubre de u a v, todas las posiciones que H exige se conservan. Llamamos W a esos cortes. W está contenido en el evento S de supervivencia, así que la probabilidad de S es al menos la de W. Los casos restantes pueden sumar supervivencia. El programa sortea a y luego b, con un rango para b que depende de a. Para cada a menor que u, contamos n−v valores favorables de b y sumamos sus probabilidades. En el ejemplo final podemos fijar las visitas 7 y 9 sin elegir los destinos. La cota describe el cruce antes de la mutación.'
  };
}
