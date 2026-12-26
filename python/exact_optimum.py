"""Certificar el óptimo con programación dinámica (Held y Karp); no guarda archivos.

Uso: python3 python/exact_optimum.py [paper] [istanbul] [lima]

Para una ruta candidata de fitness f, toda ruta cumple F(r) <= f si y solo si
C(r) + B·f·A(r) >= B, con A(r) = D/Dmax + T/Tmax. El lado izquierdo es una suma
por tramos, así que su mínimo se obtiene con programación dinámica. Se usan
enteros para que la igualdad sea exacta.
"""
from cases import load_case, requested_cases
from dataset import evaluate

CANDIDATES = {
    'paper': [6, 12, 4, 8, 10, 9, 11, 7, 5, 1, 2, 3],
    'istanbul': [6, 12, 4, 8, 10, 9, 11, 7, 5, 1, 2, 3],
    'lima': [1, 4, 5, 6, 13, 3, 2, 16, 15, 19, 14, 7, 20, 18, 17, 11, 12, 8, 9, 10],
}
SCALES = {'distance': 10_000, 'time': 600, 'cost': 100_000}


def to_integers(matrices):
    scaled = {}
    for metric, scale in SCALES.items():
        scaled[metric] = [[round(value * scale) for value in row] for row in matrices[metric]]
        assert all(abs(value * scale - round(value * scale)) < 1e-6 for row in matrices[metric] for value in row)
    return scaled


def leg_sum(matrix, route):
    return sum(matrix[i - 1][j - 1] for i, j in zip(route, route[1:]))


def effort_matrix(data):
    distance, time = data['distance'], data['time']
    longest, slowest = max(map(max, distance)), max(map(max, time))
    return [[d * slowest + t * longest for d, t in zip(*rows)] for rows in zip(distance, time)]


def shortest_open_route(weights, start):
    places = [i for i in range(len(weights)) if i != start]
    n = len(places)
    best = [None] * (1 << n)
    for visited in range(1, 1 << n):
        members = [j for j in range(n) if visited >> j & 1]
        row = [None] * n
        for j in members:
            previous = best[visited ^ (1 << j)]
            column = places[j]
            row[j] = weights[start][column] if previous is None else min(
                previous[i] + weights[places[i]][column] for i in members if i != j)
        best[visited] = row
    return min(best[-1])


def is_optimal(matrices, budget, route):
    data = to_integers(matrices)
    effort = effort_matrix(data)
    scaled_budget = budget * SCALES['cost']
    route_effort = leg_sum(effort, route)
    margin = scaled_budget - leg_sum(data['cost'], route)
    weights = [[cost * route_effort + margin * leg for cost, leg in zip(*rows)]
               for rows in zip(data['cost'], effort)]
    return shortest_open_route(weights, route[0] - 1) == scaled_budget * route_effort


if __name__ == '__main__':
    for case in requested_cases():
        matrices, run = load_case(case)
        budget = run['parameters']['budget']
        optimum = evaluate(CANDIDATES[case], matrices, budget)['fitness']
        found = run['history'][-1]['fitness']
        assert is_optimal(matrices, budget, CANDIDATES[case])
        print(f'{case:<9} óptimo {optimum:.5f}   encontrado {found:.5f}   diferencia {100 * (1 - found / optimum):.2f} %', flush=True)
