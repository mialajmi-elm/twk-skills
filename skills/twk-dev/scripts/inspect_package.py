"""Read-only inventory and explicit size checks for a static directory or ZIP."""
import argparse
from collections import Counter
import json
import os
from pathlib import Path
import stat
import sys
import zipfile


def valid(name):
    return (name and "\\" not in name and ":" not in name
            and all(part not in ("", ".", "..") for part in name.split("/")))


def inventory(path):
    files, issues = [], []
    if path.is_symlink():
        raise ValueError("Use a real directory or ZIP file")
    if path.is_dir():
        def fail(error):
            raise error
        for root, dirs, names in os.walk(path, onerror=fail):
            for child in dirs + names:
                item = Path(root) / child
                name = item.relative_to(path).as_posix()
                if item.is_symlink() or getattr(item, "is_junction", lambda: False)():
                    issues.append("Link: " + name)
                    if child in dirs:
                        dirs.remove(child)
                elif item.is_file():
                    files.append((name, item.stat().st_size))
        archive = None
    else:
        archive = path.stat().st_size
        with zipfile.ZipFile(path) as package:
            for info in package.infolist():
                if stat.S_ISLNK(info.external_attr >> 16):
                    issues.append("Link: " + info.filename)
                elif info.is_dir():
                    if not valid(info.filename[:-1]):
                        issues.append("Unsafe directory: " + info.filename)
                else:
                    files.append((info.filename, info.file_size))
                    if info.flag_bits & 1:
                        issues.append("Encrypted: " + info.filename)
    return files, issues, archive


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("path", type=Path)
    parser.add_argument("--entry", default="index.html")
    parser.add_argument("--require", action="append", default=[])
    parser.add_argument("--metric", choices=("archive", "expanded", "largest"))
    parser.add_argument("--limit-bytes", type=int)
    args = parser.parse_args()
    if (args.metric is None) != (args.limit_bytes is None) or (
            args.limit_bytes is not None and args.limit_bytes < 1):
        parser.error("Specify both --metric and a positive --limit-bytes, or neither")
    required = {args.entry, *args.require}
    if not all(valid(name) for name in required):
        parser.error("Use relative package paths with forward slashes")
    try:
        files, issues, archive = inventory(args.path)
    except (OSError, ValueError, zipfile.BadZipFile) as error:
        parser.error(str(error))
    if args.metric == "archive" and archive is None:
        parser.error("The archive metric requires a ZIP")
    counts = Counter(name for name, _ in files)
    for name, count in counts.items():
        if not valid(name):
            issues.append("Unsafe path: " + name)
        if count > 1:
            issues.append("Duplicate: " + name)
    for name in required - counts.keys():
        issues.append("Missing: " + name)
    for name, size in files:
        if name in required and not size:
            issues.append("Empty: " + name)
    files.sort(key=lambda row: (-row[1], row[0]))
    sizes = dict(archive=archive, expanded=sum(size for _, size in files),
                 largest=files[0][1] if files else 0)
    if args.metric and sizes[args.metric] > args.limit_bytes:
        issues.append(f"{args.metric} exceeds {args.limit_bytes} bytes")
    print(json.dumps(dict(files=len(files), bytes=sizes, largest_files=files[:5],
                          metric=args.metric, limit_bytes=args.limit_bytes,
                          issues=sorted(issues)), indent=2))
    return int(bool(issues))


if __name__ == "__main__":
    sys.exit(main())
