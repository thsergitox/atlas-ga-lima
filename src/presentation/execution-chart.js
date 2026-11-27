import { format } from './components.js';

export function executionChart(history) {
  if (!history.length) return '<p class="execution-chart-empty">La curva aparecerá al evaluar la población inicial.</p>';
  const values = history.flatMap(point => [point.fitness, point.mean]);
  const minimum = Math.min(...values), maximum = Math.max(...values);
  const margin = (maximum - minimum || Math.abs(maximum) || 1) * 0.08;
  const lo = minimum - margin, hi = maximum + margin;
  const x = generation => 65 + generation / 100 * 560;
  const y = value => 105 - (value - lo) / (hi - lo) * 85;
  const points = key => history.map(point => `${x(point.generation)},${y(point[key])}`).join(' ');
  const last = history.at(-1);
  return `<svg class="execution-chart" viewBox="0 0 650 140" role="img" aria-label="Fitness calculado: mejor y promedio desde la generación cero hasta ${last.generation}"><path class="chart-axis" d="M65 15V105H625"/><text x="60" y="24" text-anchor="end">${format(maximum, 3)}</text><text x="60" y="105" text-anchor="end">${format(minimum, 3)}</text><text x="65" y="126">0</text><text x="604" y="126">100</text><text x="310" y="126">Generación</text><polyline class="execution-mean" points="${points('mean')}"/><polyline class="execution-best" points="${points('fitness')}"/><circle cx="${x(last.generation)}" cy="${y(last.fitness)}" r="3" fill="var(--blue)"/></svg><p class="execution-chart-key"><span>Mejor ${format(last.fitness, 5)}</span><span>Promedio ${format(last.mean, 5)}</span></p>`;
}
