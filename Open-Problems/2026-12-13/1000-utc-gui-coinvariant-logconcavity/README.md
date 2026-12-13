# Gui's equivariant log-concavity: exact higher ranks and a larger stable range

**10:00 UTC, 13 December 2026.** [Gui's original conjecture](https://arxiv.org/abs/2205.05408) is a diagonal comparison for the \(S_n\)-coinvariant algebra. This dossier strengthens the **adjacent** comparison in several verified ranges. The all-ranks, all-degrees conjecture remains open.

| Scope | Previous primary baseline located | This dossier |
| --- | --- | --- |
| Type-A full strong ranks | All degrees for \(n\le22\) | All degrees for \(n\le30\) |
| Original type-A diagonal, all degrees | All degrees for \(n\le22\) | All degrees for \(n\le35\) |
| Type-A fixed total degree, every rank | \(a+b\le20\) | \(a+b\le26\) |
| Type-A rank-dependent total degree | \(a+b\le\lceil n/2\rceil+1\) | Direct proof \(a+b\le\lceil n/2\rceil+2\) for \(n\ge4\), and exact finite-to-rank-uniform certificate \(a+b\le\lceil n/2\rceil+10\) for every \(n\ge23\) |
| Type-B and type-D full strong ranks | All degrees for B3–12 and D4–12 | All degrees for B3–15 and D4–15 |
| Type-B and type-D analytical degree ranges | \(n+1\) | \(n+2\) for \(B_n\), \(n\ge3\), and \(D_n\), \(n\ge4\), including the mixed corner and shifted adjacent monotonicity |

See [primary-source gate](STATE-OF-THE-ART.md) for precise scope (especially the recent [Alderliefste report](https://hexagonmath.org/pdf/2612.00476v1)). Priority checks were bounded. The degree column is the **sum** \(a+b\), not a bound on each degree separately.

## Why this goes beyond a larger computation

The [type-A proof](STABLE-GAP.md) absorbs the first missed irreducible for arbitrary labels, proves the next uniform degree directly, and then gives a finite mathematical reduction for **any fixed extra gap**: at-risk shapes stabilize under increasing the first two rows, so checking both parities through a proven cutoff suffices for every larger rank. An exact skew-character certificate uses this reduction, not a statistical extrapolation. Both \(N_\nu\) and its modification \((1-qt)N_\nu\) have genuine homogeneous \(\mathrm{GL}_2\) characters in the stated type-A ranges, extending the mixed and monotonic statements too. A separate [type-B and type-D proof](TYPES-B-D.md) handles the colored boundary and the exceptional restriction endpoints.

The [full-rank check](FINITE.md) uses exact character inner products and a proven signed-CRT reconstruction, testing every irreducible and every adjacent degree pair up to an exact grading duality. Geometric rim-strip removals, cyclotomic polynomial multiplication and rational character weights provide implementation-independent controls on the component formulas. An explicitly diagonal-only continuation verifies Gui's original comparison through \(n=35\), separate from the strong scope. A largest-cycle dependency cutoff makes the top diagonal rank fit memory without changing any character entries.

## Reproduction

[Receipt](results.json) · [Test ledger](HYPOTHESES.md)

~~~sh
GUI_THREADS=2 python verify-rank.py 2 30
python verify-stable.py 10 23 1
python verify-cross.py 29 17
python verify-diagonal.py 31 34
python verify-diagonal-compact.py 35 35
python verify-signed.py 3 9 range
python verify-signed.py 13 15 full
~~~

The optional gap 11 search was not used for a claim; the certified endpoint is gap 10. An unpruned fixed-gap control is also archived as verify-unpruned.py. NumPy only accelerates exact bounded-integer matrix products in the full-rank and orthogonality checks; the dot-product bound and centred CRT proof rule out numerical sign errors.
