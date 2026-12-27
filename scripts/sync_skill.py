#!/usr/bin/env python3
"""Keep the portable skill package derived from the canonical root skill."""
import argparse
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / "skills/ux-redesign-video-skill"

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    files = [ROOT / "SKILL.md", ROOT / "LICENSE", *sorted((ROOT / "references").glob("*.md"))]
    for source in files:
        relative = source.relative_to(ROOT)
        target = DEST / relative
        content = source.read_bytes()
        if args.check:
            if not target.is_file() or target.read_bytes() != content:
                raise SystemExit(f"Stale portable skill: {relative}. Run python3 scripts/sync_skill.py")
        else:
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(content)
    expected = {source.relative_to(ROOT) for source in files}
    actual = {path.relative_to(DEST) for path in DEST.glob("references/*.md")}
    extra = actual - expected
    if extra:
        raise SystemExit(f"Remove obsolete generated reference files: {extra}")
    print("Portable skill matches canonical root files")

if __name__ == "__main__":
    main()
