#!/usr/bin/env python3
"""Offline tests for watch-permits.py (no DOE, no git, temp inbox).  python3 scripts/test_watch_permits.py"""
import contextlib, importlib.util, io, json, sys, tempfile
from pathlib import Path

spec = importlib.util.spec_from_file_location("wp", Path(__file__).with_name("watch-permits.py"))
wp = importlib.util.module_from_spec(spec)
spec.loader.exec_module(wp)
wp.time.sleep = lambda s: None
tmp = Path(tempfile.mkdtemp())
wp.INBOX, wp.STATE = tmp, tmp / "state.json"
SITE, PAGES, PDF = set(), {}, {"ok": True}
wp.on_site = lambda: set(SITE)


def fake_curl(url, out=None):
    if out:
        Path(out).write_bytes(b"%PDF" + b"x" * 2000 if PDF["ok"] else b"<html>")
        return b""
    body = PAGES.get(int(url.split("?page=")[1]) if "?page=" in url else 1)
    if body is None:
        raise RuntimeError("curl exit 7")
    return body.encode()


wp.curl = fake_curl


def page(titles, base):
    return "".join(f'<a href="/x/download_by_pool_file/{base - i}"><b>{t}</b></a>' for i, t in enumerate(titles))


def run(*args):
    sys.argv = ["watch-permits.py", *(args or ["--json"])]
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        code = wp.main()
    return code, (buf.getvalue() if args else json.loads(buf.getvalue()))


def state():
    return json.loads(wp.STATE.read_text())


def permits(rep):
    return sorted(p["permit"] for p in rep["new_jt2"])


SITE.update(f"{n}/2569" for n in range(101, 106))
old = [f"จต.2 {n}/2569 งาน (ไต้หวัน)" for n in range(105, 100, -1)]

PAGES[1] = page(["จต.2ข/185/2569 ก (ญี่ปุ่น)", "จต.2ข/ 175/2569 ข", "จต.2/190/2569 ค", "จต.2 173/2569พนักงาน", "ประกาศอื่น"] + old, 900)
code, rep = run()
assert code == 10 and permits(rep) == ["173/2569", "190/2569"], rep
assert [p["permit"] for p in rep["other_types"]] == ["185/2569", "175/2569"], "slash-style จต.2ข"
assert [u["title"] for u in rep["unparsed"]] == ["ประกาศอื่น"]
assert permits(run()[1]) == ["173/2569", "190/2569"], "repeats until published"

SITE.add("173/2569")
assert permits(run()[1]) == ["190/2569"], "published permit drops out"
assert run("--skip", "999/2569", "x")[0] == 2 and run("--skip", "190/2569")[0] == 2, "unknown permit / no reason refused"
assert run("--skip", "190/2569", "ended")[0] == 0 and run("--skip", "pool:896", "not a permit")[0] == 0
code, rep = run()
assert code == 0 and not rep["new_jt2"] and not rep["unparsed"], "skipped = quiet"
assert state()["skipped"]["190/2569"]["reason"] == "ended"
assert run("--unskip", "190/2569")[0] == 0 and permits(run()[1]) == ["190/2569"]

PAGES[1] = page(old, 800)
assert permits(run()[1]) == ["190/2569"], "still reported after it leaves the DOE list"

PAGES[1] = page([f"จต.2 {n}/2569 งาน" for n in range(230, 210, -1)], 1200)
PAGES[2] = page([f"จต.2 {n}/2569 งาน" for n in range(210, 207, -1)] + old, 1100)
assert len(run()[1]["new_jt2"]) == 24, "more than one page of new permits"

PDF["ok"] = False
PAGES[1] = page(["จต.2 240/2569 งาน"] + old, 1300)
run()
assert state()["seen"]["จต.2 240/2569"]["pdf_ok"] is False
PDF["ok"] = True
run()
assert state()["seen"]["จต.2 240/2569"]["pdf_ok"] is True, "bad PDF is fetched again"

before = state()
PAGES[1] = None
code, rep = run()
assert code == 2 and rep["ok"] is False and rep["consecutive_failures"] == 1
PAGES[1] = page(old[:2], 800)
code, rep = run()
assert code == 2 and rep["consecutive_failures"] == 2, "a nearly empty list is a failure"
assert state()["last_ok"] == before["last_ok"] and state()["seen"] == before["seen"]
print("watch-permits tests pass")
