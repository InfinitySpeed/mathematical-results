# Heilbronn lower bounds for 93–98 points in a disk of area 1

| Points | Public catalogue | Certified minimum triangle area | Gain versus same-size entry |
|---:|---:|---:|---:|
| 93 | [0.0006721550792](https://math.tejstead.com/heilbronn/circle/93/) | **0.00068068765** | +1.269% |
| 94 | [0.0006759423998](https://math.tejstead.com/heilbronn/circle/94/) | **0.00067885914** | +0.432% |
| 95 | [0.0006752606116](https://math.tejstead.com/heilbronn/circle/95/) | **0.00067838803** | +0.463% |
| 96 | [0.0006754237654](https://math.tejstead.com/heilbronn/circle/96/) | **0.00067656520** | +0.169% |
| 97 | [0.0006751146903](https://math.tejstead.com/heilbronn/circle/97/) | **0.00067601871** | +0.134% |
| 98 | [0.0006750640979](https://math.tejstead.com/heilbronn/circle/98/) | **0.00067567370** | +0.090% |

At 95 points, deleting one point from the [public 96-point arrangement](https://math.tejstead.com/heilbronn/circle/96/) gives a stronger comparator, about 0.0006754237656. The improvement against it is about **0.439%**. The second exact check rules out any subset of the supplied public arrays from each target size up to 100 matching the new construction at that target size. These are feasible lower bounds, not optimality proofs or independently accepted records.

The coordinates are integer numerators at a shared denominator in the disk of radius 1. Two checks evaluated every triangle using exact integer determinants. To check containment and area with a rational upper bound on pi, run `python3 verify.py`. Add `--compare` to test the included public snapshots and their subsets.
