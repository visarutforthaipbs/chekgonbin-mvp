"""Lighthouse (mobile) summary for key pages. usage: lh.py <base-url> <outdir>"""
import json
import os
import subprocess
import sys
from pathlib import Path

base, out = sys.argv[1].rstrip("/"), Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
env = dict(os.environ, CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
PAGES = {"home": "/", "rounds": "/rounds", "israel": "/countries/israel", "agencies": "/agencies"}

for name, path in PAGES.items():
    f = out / f"lh-{name}.json"
    subprocess.run(
        ["npx", "-y", "lighthouse", base + path, "--quiet", "--chrome-flags=--headless=new",
         "--output=json", f"--output-path={f}"],
        env=env, check=True, capture_output=True,
    )
    d = json.loads(f.read_text())
    a = d["audits"]
    refs = [r["id"] for r in d["categories"]["accessibility"]["auditRefs"]]
    print(name,
          "perf", round(d["categories"]["performance"]["score"] * 100),
          "a11y", round(d["categories"]["accessibility"]["score"] * 100),
          "CLS", round(a["cumulative-layout-shift"]["numericValue"], 3),
          "a11y_fails", [i for i in refs if a[i]["score"] == 0])
