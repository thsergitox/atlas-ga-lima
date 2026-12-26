"""Comprobar las afirmaciones de la exposición; no guarda archivos.

Uso: python3 python/check_claims.py
"""
import csv
import random
from fractions import Fraction

from cases import FILES, ROOT, load_case
from dataset import evaluate
from operators import copy_order, crossover, mutate


def random_route(n):
    return [1] + random.sample(range(2, n + 1), n - 1)


def check_paper_example():
    first, second, _ = crossover([1, 7, 2, 4, 3, 6, 5], [1, 5, 3, 2, 6, 4, 7], [3, 5])
    assert first == [1, 2, 7, 4, 3, 5, 6]
    assert second == [1, 3, 5, 2, 6, 7, 4]


def check_children_are_valid():
    for _ in range(2000):
        n = random.choice((12, 20))
        for child in crossover(random_route(n), random_route(n))[:2]:
            mutated, _ = mutate(child, 0.9)
            assert sorted(mutated) == list(range(1, n + 1)) and mutated[0] == 1


def check_shared_order_survives():
    for _ in range(500):
        p1, p2 = random_route(12), random_route(12)
        child = crossover(p1, p2)[0]
        for a in p1:
            for b in p1:
                if p1.index(a) < p1.index(b) and p2.index(a) < p2.index(b):
                    assert child.index(a) < child.index(b)


def check_schema_bound():
    n, first, last = 20, 7, 9
    probability = sum(Fraction(1, (n - 3) * (n - 1 - a))
                      for a in range(2, n - 1) for b in range(a + 1, n)
                      if a < first and b >= last)
    assert round(float(probability), 4) == 0.2176


def check_child_can_equal_parent():
    for _ in range(2000):
        p1, p2 = random_route(20), random_route(20)
        assert copy_order(p1, p2, 2, 19) == p1


def check_best_never_decreases():
    for name in FILES:
        _, run = load_case(name)
        values = [run['initial']['fitness']] + [state['fitness'] for state in run['history']]
        assert all(after >= before for before, after in zip(values, values[1:]))


def is_local_optimum(route, matrices, budget):
    best = evaluate(route, matrices, budget)['fitness']
    for i in range(1, len(route) - 1):
        neighbour = route.copy()
        neighbour[i], neighbour[i + 1] = neighbour[i + 1], neighbour[i]
        if evaluate(neighbour, matrices, budget)['fitness'] > best + 1e-12:
            return False
    return True


def check_saved_replicas():
    cases = {name: load_case(name) for name in FILES}
    with (ROOT / 'docs/informe-latex/replicas.csv').open() as source:
        replicas = list(csv.DictReader(source))
    local = 0
    for replica in replicas:
        matrices, run = cases[replica['instancia']]
        route = [int(place) for place in replica['ruta'].split()]
        local += is_local_optimum(route, matrices, run['parameters']['budget'])
    assert (local, len(replicas)) == (89, 90)


CHECKS = [
    ('El ejemplo de COX del paper da los mismos dos hijos', check_paper_example),
    ('COX y mutación siempre dan rutas válidas', check_children_are_valid),
    ('El orden que comparten los dos padres se conserva', check_shared_order_survives),
    ('Esquema en las visitas 7 y 9: sobrevive al menos 21,76 %', check_schema_bound),
    ('Con cortes (2, n-1) el hijo sale igual a su padre', check_child_can_equal_parent),
    ('El mejor fitness nunca baja en los tres casos', check_best_never_decreases),
    ('89 de 90 réplicas terminan en un óptimo local', check_saved_replicas),
]

if __name__ == '__main__':
    for description, check in CHECKS:
        check()
        print('OK  ', description)
