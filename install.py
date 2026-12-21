#!/usr/bin/env python3
"""Install this directory-based Skill, preserving an existing copy as a backup."""
import argparse
from datetime import datetime
import os
from pathlib import Path
import shutil
import sys


def install(source, target, replace=False):
    source = source.resolve()
    target = target.expanduser().resolve()
    if source == target or source in target.parents or target in source.parents:
        raise ValueError('Source and destination must be separate directories.')
    if not (source / 'SKILL.md').is_file():
        raise ValueError('Run the installer from a complete cc-inspiration checkout.')
    backup = None
    if target.exists():
        if not replace:
            raise FileExistsError(f'Already installed: {target}. Use --replace to back it up and update.')
        backup = target.with_name(target.name + '.backup-' + datetime.now().strftime('%Y%m%d-%H%M%S-%f'))
        target.rename(backup)
    target.parent.mkdir(parents=True, exist_ok=True)
    try:
        shutil.copytree(source, target, ignore=shutil.ignore_patterns('.git', 'node_modules', '__pycache__', '.DS_Store'))
    except Exception:
        if target.exists():
            shutil.rmtree(target)
        if backup:
            backup.rename(target)
        raise
    return target, backup


def main():
    codex_dir = Path(os.environ.get('CODEX_HOME') or Path.home() / '.codex')
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--target', type=Path, default=codex_dir / 'skills' / 'cc-inspiration')
    parser.add_argument('--replace', action='store_true', help='Back up an existing installation before replacing it.')
    args = parser.parse_args()
    try:
        target, backup = install(Path(__file__).resolve().parent, args.target, args.replace)
    except (OSError, ValueError) as error:
        print(str(error), file=sys.stderr)
        return 1
    print(f'Installed: {target}')
    if backup:
        print(f'Backup: {backup}')
        print('Merge your saved references and design systems from the backup as needed.')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
