# Type-B two-fault locating-domination on the infinite square grid: improved row stripes

A type-B code must distinguish all subsets of at most two noncode vertices, including
the empty set, by their unions of closed Manhattan radius-r neighborhoods intersected
with the code.

## Independent benchmark and result

The public paper is Das, Lehtilä, Nandi and Sen, Discrete Mathematics 349, 115311,
https://doi.org/10.1016/j.disc.2026.115311. No newer directly comparable primary
upper bound was found in the December 9 search. The tighter direct comparators
below are from the project repository (proofs/two-fault-stripes.md), where spacing
3 was already proved for all r≥2, and spacings 4 and 5 were checked at selected r.

| r | Period P | Sensor-row residues mod P | Direct baseline | New upper bound | Relative reduction |
|---:|---:|:---|---:|---:|---:|
| 3 | 10 | 0,2,6 | 1/3 | 3/10 | 10.00% |
| 4 | 8 | 0,3 | 1/3 | 1/4 | 25.00% |
| 5 | 9 | 0,3 | 1/4 | 2/9 | 11.11% |
| 7 | 17 | 0,5,10 | 1/5 | 3/17 | 11.76% |
| 8 | 19 | 0,6,12 | 1/3 | 3/19 | 52.63% |
| 9 | 7 | 0 | 1/3 | 1/7 | 57.14% |
| 10 | 13 | 0,6 | 1/3 | 2/13 | 53.85% |
| 11 | 7 | 0 | 1/3 | 1/7 | 57.14% |
| 12 | 27 | 0,3,10,20 | 1/3 | 4/27 | 55.56% |
| 13 | 20 | 0,2,11 | 1/3 | 3/20 | 55.00% |
| 14 | 27 | 0,3,10,20 | 1/3 | 4/27 | 55.56% |
| 15 | 13 | 0,6 | 1/3 | 2/13 | 53.85% |
| 16 | 7 | 0 | 1/3 | 1/7 | 57.14% |
| 17 | 5 | 0 | 1/3 | 1/5 | 40.00% |
| 18 | 7 | 0 | 1/3 | 1/7 | 57.14% |
| 20 | 6 | 0 | 1/3 | 1/6 | 50.00% |

These are upper bounds for unrestricted codes and global optima only within
the full-row-stripe class where noted below. All rows listed are instances
of one problem family and should not be counted separately as distinct
problems. The r=1 lower bound is not improved by this construction.

## Why the finite certificate suffices

Suppose unequal fault sets have equal signatures. Connect two of their union's
vertices if they are at Manhattan distance at most 2r. The signatures of
different connected components are disjoint, since a sensor common to two
would provide such an edge. On some component the two fault subsets still
differ and have equal signatures. This component has at most four vertices
and diameter at most 6r. Thus it suffices to check singletons and pairs whose
two faults are at distance at most 6r, and empty signatures. Normalize fault
sets by integer horizontal shifts and vertical shifts by multiples of the
period P. Choose the first point by (x,y) lexicographic order and move it
to (0,y0) with y0 in {0,...,P-1}. This covers all pairs by construction.

To compare signatures across these representatives, normalize each by
shifting its leftmost sensor x to zero and shifting its least sensor row y to
y mod P, applying the identical translation to the fault set. If two
signatures are equal at any translate, their normalized signatures are
equal and their normalized fault sets must be checked for equality. The
independent checkers encode signatures as exact merged row intervals (JS) or
exact untruncated integer bitsets (Python).

## Sharp lower bound within the full-row-stripe class (even aperiodic)

Fix arbitrary integer r≥1. Suppose a valid C consists of complete horizontal
sensor rows at the levels in S⊆Z. For an integer y, assume none of
y, y+1, y+2 is in S. If no sensor lies in either the deleted rows
{y-r,y-r+1} or the added rows {y+r+1,y+r+2}, the sensor-row lists of
the balls centered at rows y and y+2 are identical. The list is nonempty
by singleton-vs-empty separation, and consists only of exterior rows.
An exterior row in any of the three balls is in both extreme balls: the
two endpoint lists agree, and any row of the middle ball is in at least
one extreme ball. For a common exterior row the ball centered at (0,y+1)
has interval [-d,d] of integer points with d≥1. The horizontal fault pair
{(-1,y+1),(1,y+1)} contributes [-d-1,d+1] because the two intervals overlap.
The vertical pair {(0,y),(0,y+2)} contributes the same interval since its
two centered intervals have halfwidths d-1 and d+1. Both distinct fault
pairs therefore have equal signatures, a contradiction.

Consequently every y must see a sensor in one of seven positions
{y,y+1,y+2,y-r,y-r+1,y+r+1,y+r+2}. Sum these necessary seven-term inequalities
over y=-N,...,N. Each count is a bounded translate of the number of sensor
rows in [-N,N], with O(r) boundary error. Thus even the lower asymptotic
density of sensor rows is at least 1/7. This equals vertex density for
full-row codes. The exact period-seven witnesses above show equality at
r=9,11,16,18. The theorem does not apply to codes with partly occupied rows.

## Reproduction
`python verify_stripes_bits.py` checks all listed witnesses, plus the old
r=6 spacing-five result as sanity control. Example for the independent
interval checker: `node verify_stripes_intervals.js 4 8 0 3`.

