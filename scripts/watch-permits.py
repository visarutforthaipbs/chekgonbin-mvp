#!/usr/bin/env python3
"""Watch the DOE list of overseas recruitment permits (จต.2 / จต.2ข) for ones not yet on /rounds.

Detect-only: downloads new permit PDFs + sha256 into scripts/permits-inbox/, prints a report.
It NEVER edits data/rounds.js — every permit is read by two readers and approved by the owner.

Run from a Thai IP (doe.go.th drops cloud IPs).  Exit codes: 0 nothing new · 10 new permits or unparsed titles · 2 fetch/parse failure.
  python3 scripts/watch-permits.py            # report + download new PDFs
  python3 scripts/watch-permits.py --json     # machine-readable
  python3 scripts/watch-permits.py --skip 190/2569 "reason"     # stop reporting a จต.2 we decided not to publish
  python3 scripts/watch-permits.py --skip pool:153194 "reason"  # same, for a title that cannot be parsed
  python3 scripts/watch-permits.py --unskip 190/2569
A จต.2 stays in the report until it is in data/rounds.js on origin/main or listed under "skipped" in state.json.
Read by others (thmw-web site_health.py, permit-verify.py): last_ok, failures, seen{kind,permit,first_seen,title,sha256}, skipped.
"""
import hashlib, html, json, os, re, subprocess, sys, time
from datetime import datetime, timezone, timedelta
from pathlib import Path

LIST_URL = os.environ.get("PERMIT_LIST_URL",  # env overrides are for tests only
                          "https://www.doe.go.th/prd/overseas/news/param/site/149/cat/9/sub/0/pull/category/view/list-label")
POOL = "https://www.doe.go.th/prd/download/download_by_pool_file/"
ROOT = Path(__file__).resolve().parent.parent
INBOX = Path(os.environ.get("PERMIT_INBOX", ROOT / "scripts" / "permits-inbox"))
STATE = INBOX / "state.json"
TZ = timezone(timedelta(hours=7))
MIN_ON_PAGE = 5  # fewer permits than this on the list page = layout changed / blocked, not "nothing new"
MAX_PAGES = 5
# DOE types both "จต.2ข 189/2569" and "จต.2ข/185/2569"
TITLE_RE = re.compile(r"(จต\.\s*2\s*ข?)\s*/?\s*(\d+\s*/\s*\d{4})")


def curl(url, out=None):
    cmd = ["curl", "-sL", "--max-time", "60", "-A", "Mozilla/5.0", url]
    if out:
        cmd += ["-o", str(out)]
    r = subprocess.run(cmd, capture_output=True)
    if r.returncode:
        raise RuntimeError(f"curl exit {r.returncode} for {url}")
    return r.stdout


def parse_list(page):
    """-> (permits, unparsed) in page order; unparsed = list entries whose title has no readable permit number."""
    found, unparsed = {}, []
    for m in re.finditer(r'href="[^"]*download_by_pool_file/(\d+)"[^>]*>(.*?)</a>', page, re.S):
        title = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", m.group(2)))).strip()
        if not title:
            continue
        p = TITLE_RE.search(title)
        if not p:
            unparsed.append({"pool_id": m.group(1), "title": title})
            continue
        kind = p.group(1).replace(" ", "")
        no = re.sub(r"\s", "", p.group(2))
        found.setdefault(f"{kind} {no}", {"kind": kind, "permit": no, "pool_id": m.group(1), "title": title})
    return list(found.values()), unparsed


def list_permits(known):
    """Page 1, then older pages while the oldest entry is still unknown (more than one page of new permits)."""
    permits, unparsed = {}, {}
    for n in range(1, MAX_PAGES + 1):
        got, bad = parse_list(curl(LIST_URL + (f"?page={n}" if n > 1 else "")).decode("utf-8", "ignore"))
        if n == 1 and len(got) < MIN_ON_PAGE:
            raise RuntimeError(f"only {len(got)} permits parsed from list page (expected >= {MIN_ON_PAGE})")
        for p in got:
            permits.setdefault(f'{p["kind"]} {p["permit"]}', p)
        for u in bad:
            unparsed.setdefault(u["pool_id"], u)
        if not got or f'{got[-1]["kind"]} {got[-1]["permit"]}' in known:
            break
    return list(permits.values()), list(unparsed.values())


def on_site():
    """Permits in data/rounds.js on origin/main (what is live); the local file if git cannot answer."""
    git = ["git", "-C", str(ROOT)]
    src = ""
    try:
        subprocess.run(git + ["fetch", "-q", "origin", "main"], capture_output=True, timeout=60)
        r = subprocess.run(git + ["show", "origin/main:data/rounds.js"], capture_output=True, timeout=30)
        src = r.stdout.decode("utf-8", "ignore") if r.returncode == 0 else ""
    except (OSError, subprocess.TimeoutExpired):
        pass
    src = src or (ROOT / "data" / "rounds.js").read_text(encoding="utf-8")
    return set(re.findall(r'permit:\s*"(\d+/\d{4})"', src))


def save(state):
    tmp = STATE.with_suffix(".tmp")
    tmp.write_text(json.dumps(state, ensure_ascii=False, indent=2), encoding="utf-8")
    tmp.replace(STATE)


def edit_skip(state, argv):
    """--skip <permit|pool:id> <reason> / --unskip <permit|pool:id>"""
    add = argv[0] == "--skip"
    if len(argv) != (3 if add else 2) or not argv[-1].strip():
        print('usage: --skip <190/2569|pool:153194> "reason"  |  --unskip <190/2569|pool:153194>')
        return 2
    key = argv[1]
    if not key.startswith("pool:") and f"จต.2 {key}" not in state["seen"]:
        print(f"{key} is not a จต.2 the watcher has seen")
        return 2
    skipped = state.setdefault("skipped", {})
    if add:
        skipped[key] = {"reason": argv[2], "date": f"{datetime.now(TZ):%Y-%m-%d}"}
    elif skipped.pop(key, None) is None:
        print(f"{key} was not skipped")
        return 2
    save(state)
    print(f'{argv[0][2:]}ped {key}')
    return 0


def main():
    as_json = "--json" in sys.argv
    INBOX.mkdir(parents=True, exist_ok=True)
    state = json.loads(STATE.read_text(encoding="utf-8")) if STATE.exists() else {"seen": {}, "failures": 0}
    if len(sys.argv) > 1 and sys.argv[1] in ("--skip", "--unskip"):
        return edit_skip(state, sys.argv[1:])
    seen, skipped = state["seen"], state.get("skipped", {})
    site = on_site()
    try:
        listed, unparsed = list_permits(set(seen) | {f"จต.2 {p}" for p in site})
    except Exception as e:  # noqa: BLE001
        state["failures"] = state.get("failures", 0) + 1
        state["last_error"] = f"{datetime.now(TZ):%Y-%m-%d %H:%M} {e}"
        save(state)
        print(json.dumps({"ok": False, "error": str(e), "consecutive_failures": state["failures"]}, ensure_ascii=False))
        return 2

    for p in listed:
        key = f'{p["kind"]} {p["permit"]}'
        rec = seen.get(key)
        if (p["kind"] == "จต.2" and p["permit"] in site) or (rec and rec["pdf_ok"]):
            continue
        pdf = INBOX / f'{p["kind"].replace(".", "")}-{p["permit"].replace("/", "-")}-{p["pool_id"]}.pdf'
        try:
            curl(POOL + p["pool_id"], pdf)
        except RuntimeError:
            pass  # recorded as pdf_ok false, retried on the next run
        ok = pdf.exists() and pdf.stat().st_size > 1000 and pdf.read_bytes()[:4] == b"%PDF"
        seen[key] = {**p, "first_seen": rec["first_seen"] if rec else f"{datetime.now(TZ):%Y-%m-%d}",
                     "pdf": os.path.relpath(pdf, ROOT),
                     "sha256": hashlib.sha256(pdf.read_bytes()).hexdigest() if ok else None, "pdf_ok": ok}
        time.sleep(1)

    # จต.2 = recruitment by licensed agency (what /rounds shows). จต.2ข is a different permit type — reported separately.
    # From everything seen, not just today's list: a held permit stays reported after it scrolls off the page.
    new = [r for r in seen.values() if r["kind"] == "จต.2" and r["permit"] not in site and r["permit"] not in skipped]
    other = [seen[k] for k in (f'{p["kind"]} {p["permit"]}' for p in listed if p["kind"] != "จต.2") if k in seen]
    unparsed = [u for u in unparsed if f'pool:{u["pool_id"]}' not in skipped]

    state.update(failures=0, last_ok=f"{datetime.now(TZ):%Y-%m-%d %H:%M}", listed=len(listed), skipped=skipped)
    save(state)
    report = {"ok": True, "listed": len(listed), "on_site": len(site), "new_jt2": new, "other_types": other,
              "unparsed": unparsed}
    if as_json:
        print(json.dumps(report, ensure_ascii=False, indent=2))
    else:
        print(f"DOE list: {len(listed)} permits · on /rounds: {len(site)} · new จต.2 not on site: {len(new)}")
        for r in new:
            print(f'  NEW จต.2 {r["permit"]}  first seen {r["first_seen"]}  pdf {"OK" if r["pdf_ok"] else "FAILED"}  {r["title"][:90]}')
        if other:
            print(f"  (+{len(other)} จต.2ข permits — different permit type, not shown on /rounds)")
        for u in unparsed:
            print(f'  UNPARSED title, pool {u["pool_id"]}: {u["title"][:90]}')
    return 10 if new or unparsed else 0


if __name__ == "__main__":
    sys.exit(main())
