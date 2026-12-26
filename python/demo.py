"""Ejecutar el algoritmo genético y mostrar un resumen; no guarda archivos.

Uso: python3 python/demo.py [lima] [paper] [istanbul]
"""
from cases import load_case, nearest_neighbour, requested_cases
from dataset import evaluate
from evolution import execute


def describe(label, state):
    print(f'{label:<24} F = {state["fitness"]:8.4f}   {state["distance"]:7.2f} km   {state["time"]:7.2f} min   costo {state["cost"]:8.2f}')


def run_case(name):
    matrices, saved = load_case(name)
    budget = saved['parameters']['budget']
    initial = saved['selection']['pool']
    start = initial[0][0]
    result = execute(matrices, budget=budget, start=start, initial=initial)
    final = result['history'][-1]
    print(f'\n{name.upper()} · {len(initial[0])} lugares · presupuesto {budget}')
    describe('Mejor ruta inicial', result['initial'])
    for generation in (1, 10, 25, 50, 100):
        describe(f'Generación {generation}', result['history'][generation - 1])
    describe('Vecino más cercano', evaluate(nearest_neighbour(matrices['distance'], start), matrices, budget))
    print('Ruta final:', ' → '.join(map(str, final['route'])))


if __name__ == '__main__':
    for case in requested_cases():
        run_case(case)
