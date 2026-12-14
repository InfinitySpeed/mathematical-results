# Sharp thin and wide boxes for 2-comparable triples

Two triples are 2-comparable when either is strictly larger in at least two coordinates. Let M(a,b,c) be the maximum size of a pairwise 2-comparable subset of [a]×[b]×[c]. See [BASELINE.md](BASELINE.md) for the dated primary-source gate. These are exact finite-box results, not an improvement to Sato's unrestricted asymptotic exponent.

## A thin-box classification

**Theorem 1.** For all b,c≥1,
$
M(2,b,c)=\min(2b,2c,\lfloor 2(b+c)/3\rfloor).
$
The same formula holds for ordered 2-increasing sequences, where each later triple must be larger than each earlier triple in at least two coordinates.

**Proof.** Each of the two first-coordinate slices is an increasing chain on the other two axes. A point cannot share both a row and a column with points in the other slice: if it lies in the lower slice, the other points would be strictly above it on the column and strictly right on the row, so their two-coordinate vectors cross. They cannot be in the same increasing chain. The upper-slice case is the reverse, and sharing both coordinates with a single point is already incompatible. Therefore shared-row edges and shared-column edges together form a matching between the slices. If S has m points, at least m−b rows and m−c columns are shared. Thus 2m−b−c≤m/2, in addition to the immediate upper bounds m≤2b,2c.

For the converse let m be the stated minimum, write m=2q+r with r∈{0,1}, and choose nonnegative integers X+Y=q with X+2Y+r≤b and 2X+Y+r≤c. Such integers exist because b,c≥q+r and b+c≥3q+2r: for example X=max(0,2q+r−b). Concatenate X diagonal blocks of shape 1×2 and Y of shape 2×1 in the last two coordinates, and a singleton if r=1. In each double block use one point in each slice, with the point in the higher slice larger in the axis of length two. Blocks are strictly ordered on both of the last axes. Listing block by block in increasing order and lower slice before upper inside each block gives a 2-increasing sequence, as claimed. ∎

## General slice bound and exact near-saturation window

**Theorem 2.** For all a,b,c≥1, with m=M(a,b,c), one has
$
m\le\min\left(ab,ac,bc,\left\lfloor\frac{2c+a(a-1)b}{a+1}\right\rfloor,
\left\lfloor\frac{2b+a(a-1)c}{a+1}\right\rfloor\right).
$
In particular M(a,b,c)=ab iff c≥ab. If a,b≥2, the following contiguous interval is exact, retaining only positive c:

| c | ab or more | ab−1 | ab−2 | ab−3 | ab−4 | ab−5 |
|---|---:|---:|---:|---:|---:|---:|
| M(a,b,c) | ab | ab−1 | ab−2 | ab−2 | ab−3 | ab−4 |

**Proof of the bound.** Write s_i for each slice size and d_i=b−s_i for its number of missing rows. For any two different slices, shared-row and shared-column edges form a matching by the proof of Theorem 1. The number of shared rows is at least s_i+s_j−b. Hence shared columns for that pair are at most min(s_i,s_j)−(s_i+s_j−b)=min(d_i,d_j). If a column is used t times, it contributes t−1 to excess beyond one use (if t>0) and binom(t,2) to pair coincidences. Summing yields
$
m-c\le\sum_{i<j}\min(d_i,d_j)\le\frac{a-1}{2}(ab-m).
$
Exchanging b and c gives the other inequality. Two-coordinate injections give the immediate others. Full size ab can therefore occur only when c≥ab, which is sufficient by using distinct columns in lexicographic order of (slice,row).

**Near-saturation upper bounds.** If the deficit ab−m is at most one, the pair bound shows no shared columns. If it is two, it shows at most one shared column. When the deficit is three, there are still at most one. Only the case of three slices each missing one row needs more argument. For two slices i<j sharing a column, let the rows of the shared points be r_i<r_j (strict increase is required at the common column). The lower slice must omit r_j: if it contained that row its column would exceed the shared one, contradicting the same-row comparison. By symmetry the upper slice must omit r_i. Thus if the slices each omit only one row d, each shared column uniquely identifies their cross-omissions, and a pair shares at most one column.

A single one-deficit slice cannot share columns with two other one-deficit slices. If both other slices are higher, the shared points in the lower slice must use distinct rows, each smaller than its omitted row. Take them in increasing order r<s, so their shared columns satisfy z_r<z_s. The higher slice partnering at r contains row s (it omits only r), and since s is below the lower slice's omitted row, its column at s is smaller than z_r. But it is higher than the original slice and must have column larger than z_s in row s, a contradiction. Both other slices lower are handled by simultaneous order reversal. If one is lower and one upper, the two outside slices both use the middle slice's omitted row. In the middle slice the shared point with the lower slice has higher row and hence higher column than the shared point with the upper slice. In the outside slices, at their common row, the column ordering must be the reverse, again impossible. Thus sharing edges between one-deficit slices form a matching, which gives at most one cross coincidence when there are three such slices. In particular any set of size ab−3 uses at least ab−4 columns.

**Near-saturation lower bounds.** Distinct columns suffice for the first two cases. For size ab−2 in ab−3 columns, use slices 0 and 1 and rows 0 and 1: retain only the points (0,0,0) and (1,1,0) on those four slice-row positions. In each subsequent row put the two corresponding slice points in fresh consecutive columns, increasing in slice order and after all prior rows. Fill every later slice fully in fresh columns in increasing row order, after both earlier slices and all preceding later slices. The common initial column uses points increasing in slice and row; at common rows columns increase in slice order. Within each slice the resulting chain is strict. Pairs without common coordinates are always 2-comparable. This uses precisely one duplicate column and loses two points. For c=ab−4 or ab−5, delete one or two points on distinct uniquely used columns, respectively, and compress columns preserving order. There are enough singleton columns in these cases. Together with the upper bounds this gives the displayed window. ∎

## Exact cubic order six

The cubic census reproduces the known G(6)=14; cubic values 14 and 19 at orders 6 and 7 are already tabulated in [OEIS A070214](https://oeis.org/A070214) and the tripod-packing literature (see the corrected baseline note). The maximum witness is included in the replay and its 91 pairs are checked directly. The generic clique search with greedy independent-set coloring processes 284,739 search nodes in descending-degree order. With the verified size-14 witness as its incumbent and the opposite initial vertex order, independent traversal proves the same cap in 10,682,948 nodes. These use the same graph formulation; the rectangular structural proof uses a different argument. A corner-normalized order-seven search found a directly checked size-18 witness but hit its cap before the upper bound. The size-18 order-seven witness is only a solver control and is below the public size-19 optimum. No new cubic record or asymptotic exponent is claimed.

## Reproducibility and limitation

Run `node replay.js`. It includes literal pair verification, symbolic-block witnesses, two deterministic graph orderings, and literal sectional controls. All extrema for infinite rectangular families rely on the analytic arguments, not enumeration. The 1,600 ordered thin-box witnesses are checked directly. Out of 52 small-width near-saturation clique controls, 48 completed and four capped; all completions matched the theorem. A capped result is never treated as an upper bound or as a new record.
