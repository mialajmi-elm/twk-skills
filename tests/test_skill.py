"""Run with python -m unittest discover -s tests from the source checkout."""
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import unittest
import zipfile

ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / "skills" / "twk-dev"
CHECK = SKILL / "scripts" / "inspect_package.py"


class Guides(unittest.TestCase):
    def test_discovery(self):
        self.assertEqual(list((ROOT / "skills").rglob("SKILL.md")), [SKILL / "SKILL.md"])
        entry = (SKILL / "SKILL.md").read_text(encoding="utf-8")
        metadata = entry.split("---", 2)[1]
        self.assertIn("name: twk-dev\n", metadata)
        self.assertRegex(metadata, r"description: .+Tawakkalna")
        for guide in (SKILL / "references").rglob("*.md"):
            self.assertIn("(" + guide.relative_to(SKILL).as_posix() + ")", entry)

    def test_links(self):
        for md in ROOT.rglob("*.md"):
            if ".git" in md.parts:
                continue
            content = md.read_text(encoding="utf-8")
            for href in re.findall(r"\]\(([^)]+)\)", content):
                if href.startswith(("https://", "#")):
                    continue
                target = (md.parent / href.split("#")[0]).resolve()
                self.assertTrue(target.is_file(), f"{md} -> {href}")
                if SKILL in md.parents:
                    self.assertIn(SKILL, target.parents)

    def test_javascript_examples(self):
        examples = []
        for md in (SKILL / "references").rglob("*.md"):
            examples.extend(re.findall(r"```js\n(.*?)```", md.read_text(encoding="utf-8"), re.S))
        harness = (ROOT / "tests" / "examples.mjs").read_text(encoding="utf-8")
        subprocess.run(["node", "--input-type=module"], input="\n".join(examples + [harness]),
                       text=True, check=True)


class Build(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.app = Path(temp.name) / "site"
        self.app.mkdir()
        (self.app / "index.html").write_bytes(b'<script src="./app.js"></script>')
        (self.app / "app.js").write_bytes(b"document.body.append('Ready')")
        self.archive = self.app.with_suffix(".zip")
        with zipfile.ZipFile(self.archive, "w") as output:
            for file in self.app.iterdir():
                output.write(file, file.name)

    def inspect(self, path, *options, code=0):
        result = subprocess.run([sys.executable, str(CHECK), str(path), *options],
                                capture_output=True, text=True)
        self.assertEqual(result.returncode, code, result.stderr + result.stdout)
        if code != 2:
            return json.loads(result.stdout)

    def test_inventory(self):
        data = self.inspect(self.app, "--require", "app.js")
        self.assertEqual(data["files"], 2)
        self.assertIsNone(data["bytes"]["archive"])
        self.assertEqual(data["bytes"]["expanded"], self.inspect(self.archive)["bytes"]["expanded"])
        self.assertIn("Missing: APP.js", self.inspect(self.archive, "--require", "APP.js", code=1)["issues"])

    def test_limits(self):
        data = self.inspect(self.archive)
        for metric, size in data["bytes"].items():
            args = ("--metric", metric, "--limit-bytes")
            self.inspect(self.archive, *args, str(size))
            self.inspect(self.archive, *args, str(size - 1), code=1)
        self.inspect(self.app, "--limit-bytes", "1", code=2)
        self.inspect(self.app, "--metric", "archive", "--limit-bytes", "1", code=2)

    def test_bad_artifacts(self):
        self.inspect(self.app / "index.html", code=2)
        with zipfile.ZipFile(self.archive, "w") as output:
            output.writestr("outer/index.html", "wrong level")
            output.writestr("../outside.txt", "unsafe")
            output.writestr("empty.js", "")
        findings = self.inspect(self.archive, "--require", "empty.js", code=1)["issues"]
        self.assertEqual(findings, ["Empty: empty.js", "Missing: index.html",
                                    "Unsafe path: ../outside.txt"])
        self.assertFalse((self.app.parent / "outside.txt").exists())
