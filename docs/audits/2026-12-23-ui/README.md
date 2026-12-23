# UI audit, 23 Dec 2026 (thaimigrantwatch.org)

Branch `ui/audit-20261223`. Not deployed until the owner approves.

## Method
10 routes, phone and desktop, before (live site) and after (local production build):
HIG audit matrix (contrast, text size, tap targets), viewport screenshots (`shots.py`),
click test of the new controls (`click-test.py`). Images stay local, not in git.

## Fixed
| Problem | Fix |
|---|---|
| Permit footnote showed bot and server names (thmw-pm, thmw-qa, gpu01) | Stripped at display time (`publicVerified`); data unchanged |
| Permit list: no job visible on the first phone screen | Country filter is one scrolling row; eligibility check folds on phones |
| Permit page: pay and contact far down | Pay, who can apply and a contact button at the top |
| Israel page: 10 full permit cards in one column | 3 ending soonest, rest behind a button (applies above 4) |
| 14 low-contrast text hits (light mode) | 0 after |
| Home "3 checks" rows squeezed on phones | Label and action stacked on narrow screens |
| Thai words split across lines | `เส้นทาง`, `100 อัตรา` kept together |
| Permit list hotline named 1506 as the DOE line | 1694 = DOE, 1506 กด 2 = Ministry of Labour |

## Not fixed
- Country pages: "ถึงแล้วต้องรู้" and "กลับบ้าน" are empty placeholders for every country (needs content).
- Agencies page is a long single list on phones.
- One 22 px checkbox; 12 px tab labels and captions left as is.
