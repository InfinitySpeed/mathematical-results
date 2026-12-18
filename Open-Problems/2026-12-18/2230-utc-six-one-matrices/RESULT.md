# Exact thin rectangular functions for the two exceptional six-one patterns

Let e_i(r,n) be the maximum number of ones in an r × n matrix avoiding S_i in the (non-induced) ordered submatrix sense. Encode the top, middle and bottom bits as 1, 2, 4; the four columns of S0 and S1 are (3,4,1,6) and (3,4,2,5).

| Rows | Pattern | Values at widths 1,2,… strictly before the tail | Exact tail |
|---:|---|---|---|
| 3 | either | 3, 6 | 2n+3 for n≥3 |
| 4 | S0 | 4, 8, 12, 14, 16, 19, 22, 25 | 2n+10 for n≥9 |
| 4 | S1 | 4, 8, 12, 14, 17, 19, 22 | 2n+9 for n≥8 |
| 5 | S0 | 5, 10, 15, 17, 20, 22, 25, 28, 31, 34, 37, 40, 43, 46, 49, 51, 53, 56 | 2n+21 for n≥19 |
| 5 | S1 | 5, 10, 15, 17, 20, 23, 26, 29, 31, 34, 37, 40, 42, 45, 47 | 2n+18 for n≥16 |

The two patterns first separate for width five with four rows. The identity e=2n+3(r−2) is already false at four rows, although the witness of three full columns followed by columns supported on the top two rows does give that lower bound for n≥3.

## Exact method and eventual slope for any fixed height

For each triple of rows maintain the length of the longest prefix of the forbidden four-column word already embedded. A new column advances that length by one precisely when it contains all required ones in the next symbol. Greedy earliest embeddings are without loss: later embeddings of the same prefix cannot enable a future occurrence that the earliest cannot. Use all column masks, reject any advance to four, and keep the best score for each vector of lengths. This gives the exact recurrence, including its start vector and rejecting transitions.

Every strict step in this directed state graph increments at least one length; there are at most L=3·binom(r,3) strict steps in any walk. Every column supporting at least three rows increments a triple if it is accepted, so all loops have weight at most two. For fixed r≥3, the eventual optimal intercept is the maximum of sum(weight−2) over strict paths visiting a state with a weight-two loop. Indeed, remove all loops from any path. Since a column with w≥3 increments at least binom(w,3) triples, total positive excess on any path is at most L (use w−2≤binom(w,3)). If a path does not visit a weight-two loop, all its loop time costs at least one unit of excess per column. At width n≥2L this gives excess ≤ L−(n−L) ≤0. If it visits such a state, its excess cannot exceed the maximum stated, and any maximizing strict path can be padded to any n≥L. The start state already supports a repeated column with exactly two ones, giving excess at least zero. Consequently the slope is exactly two, and the formula holds by n=2L; for r≤2, simply fill all rn entries. This does not give a square asymptotic improvement.

For the table, once two successive full forward score vectors normalized by −2n coincide, the deterministic update implies equality at every larger width. The first detected equality widths were 4/4, 10/11, 21/22, respectively. The entries above also certify all earlier width values. A second exact oracle processes columns right-to-left and represents each reachable prefix length by nested Boolean masks, not by a greedy prefix digit. It independently agrees on all overlapping width values and exhausts its reachable DAG to recover the same strict-path upper intercepts. The forward reachable-state counts for heights three to five are 4/4, 138/129, 40,737/35,179; backward counts are 4/4, 138/127, 40,737/30,330. [Replay](verification/replay.cjs).

## Scope
The best known square bounds in the baseline are unchanged. In height six the exact pilot hit its state-cap policy (40,026 S0 states at n=3; 489,480 S1 states at n=4); it does not establish an all-width height-six formula. No global novelty or first-proof claim.
