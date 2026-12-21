#!/usr/bin/env python3
"""Read-only discovery and validation for CC's portable design-system collection."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]


def normalize(value):
    return re.sub(r'[\W_]+', '', value.casefold())


def inside(base, relative):
    if not isinstance(relative, str) or Path(relative).is_absolute():
        raise ValueError(f'Expected relative asset path: {relative!r}')
    path = (base / relative).resolve()
    if not path.is_relative_to(base.resolve()):
        raise ValueError(f'Asset path escapes its system: {relative}')
    return path


def registry():
    data = json.loads((ROOT / 'references/design-systems.json').read_text())
    ids = [item['id'] for item in data['items']]
    if len(ids) != len(set(ids)):
        raise ValueError('Duplicate design-system IDs')
    return data


def load_system(item):
    path = inside(ROOT, item['manifest'])
    manifest = json.loads(path.read_text())
    if manifest['id'] != item['id']:
        raise ValueError(f"Index and manifest IDs differ: {item['id']}")
    return path.parent, manifest


def matching(query):
    items = [item for item in registry()['items'] if not item.get('archived', False)]
    needle = normalize(query)
    exact = [item for item in items if needle in [normalize(value) for value in [item['id'], item['name'], *item.get('aliases', [])]]]
    if exact:
        return exact
    return [item for item in items if needle in normalize(' '.join([item['name'], item.get('summary', ''), *item.get('aliases', []), *item.get('tags', [])]))]


def choose(query):
    results = matching(query)
    if len(results) != 1:
        raise ValueError(f"Expected one system for {query!r}; matches: {[item['name'] for item in results]}")
    return results[0]


def resolve(query, target='overview'):
    item = choose(query)
    base, manifest = load_system(item)
    result = {'id': item['id'], 'name': item['name'], 'summary': item.get('summary'),
              'version': manifest['version'], 'kind': manifest.get('kind', 'implementation' if manifest.get('targets') else 'reference'),
              'system_root': str(base), 'guide': str(inside(base, manifest['guide'])),
              'manifest': str(inside(ROOT, item['manifest'])), 'target': target}
    if target == 'overview':
        result['available_targets'] = list(manifest.get('targets', {}))
        if manifest.get('shared'):
            result['available_targets'].append('foundations')
        result['downloads'] = {key: str(inside(base, value)) for key, value in manifest.get('downloads', {}).items()}
    else:
        branch = {'files': manifest.get('shared', {})} if target == 'foundations' else manifest.get('targets', {}).get(target)
        if branch is None:
            raise ValueError(f"{item['name']} has no {target} implementation. Available: {list(manifest.get('targets', {})) + (['foundations'] if manifest.get('shared') else [])}")
        result['files'] = {key: str(inside(base, value)) for key, value in branch.get('files', {}).items()}
        result['commands'] = branch.get('commands', {})
        result['summary'] = branch.get('summary', result['summary'])
    result['caveats'] = manifest.get('caveats', [])
    return result


def check(integrity=False):
    results = []
    for item in registry()['items']:
        base, manifest = load_system(item)
        paths = {'guide': manifest['guide'], **manifest.get('shared', {}), **manifest.get('downloads', {})}
        for target, branch in manifest.get('targets', {}).items():
            paths.update({f'{target}.{key}': value for key, value in branch.get('files', {}).items()})
        for key, value in paths.items():
            if not inside(base, value).exists():
                raise ValueError(f"Missing {item['id']} asset {key}: {value}")
        hashed = 0
        if integrity:
            snapshot = json.loads((base / 'integrity.json').read_text())
            if snapshot['algorithm'] != 'sha256':
                raise ValueError('Unsupported integrity algorithm')
            for relative, expected in snapshot['files'].items():
                file = inside(base, relative)
                actual = hashlib.sha256(file.read_bytes()).hexdigest()
                if actual != expected:
                    raise ValueError(f'Changed system asset: {file}')
                hashed += 1
        results.append({'id': item['id'], 'checked_paths': len(paths), 'hashed_files': hashed, 'status': 'ok'})
    return results


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest='action', required=True)
    listing = sub.add_parser('list'); listing.add_argument('--query')
    resolving = sub.add_parser('resolve'); resolving.add_argument('name'); resolving.add_argument('--target', default='overview')
    checking = sub.add_parser('check'); checking.add_argument('--integrity', action='store_true')
    args = parser.parse_args()
    if args.action == 'resolve':
        result = resolve(args.name, args.target)
    elif args.action == 'check':
        result = check(args.integrity)
    else:
        items = matching(args.query) if args.query else [item for item in registry()['items'] if not item.get('archived', False)]
        result = [resolve(item['id']) for item in items]
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    try:
        main()
    except (ValueError, OSError, KeyError, json.JSONDecodeError) as error:
        print(json.dumps({'error': str(error)}, ensure_ascii=False), file=sys.stderr)
        sys.exit(1)
