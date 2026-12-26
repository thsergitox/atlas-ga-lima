"""Leer los casos guardados sin modificarlos."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FILES = {'lima': 'experiment.json', 'paper': 'paper/experiment.json', 'istanbul': 'istanbul/experiment.json'}


def load_case(name):
    payload = json.loads((ROOT / 'data' / FILES[name]).read_text())
    return payload['matrices'], payload['run']


def requested_cases():
    names = sys.argv[1:] or list(FILES)
    unknown = set(names) - set(FILES)
    if unknown:
        raise SystemExit(f'Casos disponibles: {", ".join(FILES)}')
    return names


def nearest_neighbour(distance, start):
    route = [start]
    pending = set(range(1, len(distance) + 1)) - {start}
    while pending:
        nearest = min(pending, key=lambda place: (distance[route[-1] - 1][place - 1], place))
        route.append(nearest)
        pending.remove(nearest)
    return route
