# Path ladders: asymptotic equidistant dimension and exact reduction

## Theorem
For every n≥2, put L_n=P_2 □ P_n, and let r_3(t) be the largest size of a subset of [t] with no nonconstant three-term arithmetic progression. Then
```
n + ceil((n-1-r_3(n-1))/2) ≤ ξ(L_n) ≤ n + floor(n/2).
```
In particular ξ(L_n)/n tends to 3/2, i.e. the asymptotic selected fraction is 3/4. The exact finite excess remains open here. The bound on r_3 from [Raghavan, Theorem 1.1](https://arxiv.org/abs/2603.27045v3) can be substituted; even qualitative Roth suffices for the limit.

**Proof.** Opposite colors in a bipartite graph cannot be equidistant from any vertex, so one whole color must be selected (also published as Proposition 1.1). By a row flip use the color with vertex x_i=(i,i mod 2) as the potentially unselected color. Write O for its unselected indices, using 0-based columns. Direct Manhattan distance gives the exact criterion
```
{i,j,floor((i+j)/2),ceil((i+j)/2)} is not contained in O
whenever i<j, j-i ≡ 3 (mod 4).
```
To see it, for targets in the same row one can use the opposite color at the midpoint column, because both rows at that column give equal distances. For targets in different rows, with odd separation d>1, equidistance on each row gives one midpoint column, (i+j−1)/2 on the row of the right endpoint and (i+j+1)/2 on the row of the left endpoint. There are no further columns, because outside the interval the absolute-distance difference has magnitude d. Both candidates are of the same color as the endpoints exactly when d≡3 (mod 4); otherwise the already selected color suffices. For d=1, the right-endpoint row at the left column is already selected and balances the pair. This proves both directions.

Let A be the starts of pairs of consecutive indices in O. If a,m,b form a three-term progression in A with gap s, then m,m+1 are outside. For odd s take targets at a,b+1; their gap 2s+1≡3 (mod 4). For even s≥2 take targets at a+1,b; their gap 2s−1≡3 (mod 4). In each case the midpoint columns are m,m+1, giving a forbidden quadruple. Thus |A|≤r_3(n−1). Decomposing O into runs gives |A|=|O|−number_of_runs≥2|O|−n−1. There are 2n−|O| selected vertices, proving the lower bound. An alternating O of size ceil(n/2) contains no adjacent indices and proves the upper bound.

## Exact periodic obstruction
For a periodic candidate O on the integer line to be valid on every finite interval it is necessary and sufficient that it have no adjacent indices. Sufficiency follows from the criterion. Necessity: a single adjacent pair gives a set of starts containing a full arithmetic progression by periodicity, which is impossible. Thus every period p needs at least ceil(p/2) selected columns in addition to its full color class. For even p, the two alternating patterns are the only minimum-density choices; for odd p, minimum-density choices have exactly one double-selected gap and otherwise alternate, so there are p choices (with p=1 interpreted separately). This rules out constant-period improvements to the asymptotic coefficient, not a finite-length saving.

## Scope, tests and reproducibility
- Round 1 (four hypotheses): equidistant opposite colors impossible (known); equal-row pairs never obstruct (proved); opposite-row obstructions occur exactly at gaps 3 modulo 4 (proved); the two central indices are the only alternatives (proved). Direct distances generated the same obstruction sets through 16 columns, and the full graph predicate was checked on every subset through 11.
- Round 2 (four hypotheses): the pair-start set is AP-free for odd gaps (proved) and even gaps (proved); the run-count bound suffices for a sharp first-order lower bound (proved); AP-freeness alone might suffice (false: outside indices 0,3,4,7 in length 8). Independent direct-distance edges and run predicates tested 131,068 masks through n=16.
- Round 3 (three hypotheses): finite-width hitting formulation yields exact n≤35 minima (proved by exhaustive hitting independent of literal witness checks; two branch orders); the 1/2 extra-column density may be beaten by fixed periodic patterns (refuted for all periods); minimum periods have the predicted even/odd pattern counts (proved and checked for 1≤p≤18).
- Eleven materially distinct hypotheses were assessed (one reproduces existing literature); 39 were not tested. Individual instances are not additional hypotheses. No all-length exact finite formula or general rectangular solution is claimed. Novelty assessment is limited to the public sources in README; no publication priority claim. Related cycle-prism midpoint computations in the published paper are credited, not recast as new.

Run `python check.py`, `python controls.py`, and `python period.py` (Python 3). Results give n, minimum additional selected columns, and one witness in increasing column order (1 means selected).
