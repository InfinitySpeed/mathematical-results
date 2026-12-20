# Ledger
Four adaptive rounds; 20 assessed, 30 explicitly untested.

## 1. Seed mechanism
H01 one-coordinate opposite face at r−1: valid, prior binary mechanism.
H02 q−1 opposite layers with one external help: valid extension by direct adjacency.
H03 one diagonal seed frees two coordinates at r=2: valid, with q-ary axis closure tested.
H04 the diagonal can be at (0,1): rejected even on Q2 (adjacent pair cannot percolate).
H05 any diagonal nonzero pair works: valid by coordinate symmetry and literal replay.
H06 odd final step needs q−1 seed witnesses at r=2: false; one other layer gives the two necessary full layers.

## 2. Rare-event seed costs
H07 threshold-one cost is asymptotically (L−i)_+: valid with uniform bounded error.
H08 using all dimensions rather than even ones is free in the two-coordinate mechanism: false; such a chain does not have the same probabilities and doubles the triangular cost.
H09 the tail can be bounded uniformly using the threshold-one exponential failure: valid.
H10 the exact r=2 C=1/4 is situated correctly: yes, known sharp via Chen–Yang; no novelty claimed at r=2.
H11 taking only max rather than summing profiles would preserve the rare-event exponent: false as deduction, since the low-dimension costs accumulate.

## 3. Amplification
H12 independence across different growth chains: false already for overlapping faces; use the Z≤X estimate.
H13 independent base parallel faces: correct.
H14 arbitrary q transfer via per-chain disjoint batches: correct.
H15 entropy term n improves the uniform rare profile: correct via μ/(1+μ).
H16 fixed startup dimension alone yields exponential-in-n high-dimension failure: not from this bound (tail floor); replace by m proportional to n.
H17 proportional startup bootstraps the true tail uniformly: correct.

## 4. General recurrence
H18 integrated positive-part profile gives squared coefficient and a factor 1/2: proved.
H19 extra q−1 factor survives for thresholds ≥3: proved for this sufficient construction.
H20 recurrence yields claimed binary r=3 coefficient and ratio to the explicit Lemma 5.2 guarantee: checked; not the sharp constant.
H21–H50 not tested: no lower bound, no claim of a sharp limit, and no claim uniformly in a growing alphabet or threshold.
