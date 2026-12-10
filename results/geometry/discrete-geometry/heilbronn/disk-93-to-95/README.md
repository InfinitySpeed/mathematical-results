# Heilbronn lower bounds for 93–97 points in a disk of area 1

| Points | Historical catalogue comparator | Certified minimum triangle area | Gain at submission |
|---:|---:|---:|---:|
| 93 | 0.0006721550792 | **0.00068068765** | +1.269% |
| 94 | 0.0006759423998 | **0.00067885914** | +0.432% |
| 95 | 0.0006752606116 | **0.00067838803** | +0.463% |
| 96 | 0.0006754237654 | **0.00067656520** | +0.169% |
| 97 | 0.0006754012054 | **0.00067601871** | +0.091% |
| 98 | [0.0006758216971](https://math.tejstead.com/heilbronn/circle/98/) | 0.00067567370 (archived) | Superseded; not submitted |

At 95 points, deleting one point from the historical 96-point arrangement in the included baseline snapshots gave a stronger comparator, about 0.0006754237656. The improvement against it is about **0.439%**. The exact subset check against the included baseline snapshots is distinct from the current public comparison. A separate pre-merge check against the then-public 96–100 point catalogue coordinates ruled out matching the submitted 96- and 97-point bounds simply by deletion. These are feasible lower bounds, not optimality proofs.

The five constructions were included in [merged catalogue PR #403](https://github.com/tejstead/heilbronn-site/pull/403) and are listed on the live record pages for [93](https://math.tejstead.com/heilbronn/circle/93/), [94](https://math.tejstead.com/heilbronn/circle/94/), [95](https://math.tejstead.com/heilbronn/circle/95/), [96](https://math.tejstead.com/heilbronn/circle/96/), [97](https://math.tejstead.com/heilbronn/circle/97/). The gains above compare with the historical entries, not the live pages now showing these results.

The coordinates are integer numerators at a shared denominator in the disk of radius 1. Two checks evaluated every triangle using exact integer determinants. To check containment and area with a rational upper bound on pi, run `python3 verify.py`. Add `--compare` to test the included public snapshots and their subsets.
