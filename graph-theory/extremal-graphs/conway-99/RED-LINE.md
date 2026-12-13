# The exterior of a red line

13 December 2026 · Research note · Unrefereed · The existence problem remains open

A *red line* is a triangle L lying in six induced rook grids, the maximum.
Red lines drive the grid bounds ([114](BOUND-114.md), [112](BOUND-112.md)):
with no red line every vertex has zero red axes, so the charge 63g ≤ 7227 − 4Z of
[FROM-120-TO-112](FROM-120-TO-112.md) with Z = 99 would give **g ≤ 108**. This
note reduces the existence of a single red line to an exact finite design. It
does not decide that design.

## The forced shell

Let L = {a₀,a₁,a₂}. Two grids through L meet exactly in L, so the six grids
Q₀,…,Q₅ through L cover the 36 other neighbours of L. Write (b,f,s) for the
point of Q_b on the column through a_f and in the row s ∈ {0,1} parallel to L.
The 39-vertex closed neighbourhood is therefore determined up to isomorphism.

## Exterior types

Let r be one of the 60 vertices outside the shell. By perfect domination
(A·1_Q = 3·1_Q + 1) r has exactly one neighbour in each Q_b. It is not on L,
and it has two common neighbours with each a_f, so it uses each fibre twice. Thus r has a
**type** (f_b, s_b)_{b=0..5} with each fibre value used twice: 90 labelled
matchings times 2⁶ signs, 5760 types.

The [check script](red_line_check.py) builds the shell and derives the
exact number of exterior common neighbours of two shell points:

* 0 in the same grid,
* 1 in different grids and the same fibre,
* 2 in different grids and different fibres.

## Codegree cuts

The six shell neighbours of r are pairwise nonadjacent, because the triangles of shell
edges lie in the shell. So r's seven triangles pair each shell neighbour with
an exterior neighbour, and the seventh triangle lies inside the exterior R.
Hence R is partitioned by 20 triangles, and two exterior points share **at most
two** shell neighbours. Adjacent exterior pairs share one (180 edges, through a shell
tip) or none (60 edges, inside R).

## Forced spectrum

BᵀB has spectrum 60, 10¹⁸, 12¹⁰, 0⁷ for every design. The exterior adjacency
A_R satisfies A_R² + A_R = 12I + 2J − BBᵀ. The trace conditions
tr A_R = 0 and tr A_R³ = 6·20 force the full spectrum

    8, 1¹², (−2)⁶, (−1)¹⁰, 3¹⁸, (−4)¹³.

This is the case of six shell components in the spectral transfer of
[FROM-120-TO-112](FROM-120-TO-112.md) (18 eigenvalues 3 and 7 + 6 eigenvalues −4),
and it is consistent with A_R B = 2J − B − BU on every eigenspace (checked
exactly), so linear algebra alone gives no obstruction. It also gives 225 four-cycles in R and the exact
pair profile **n₀ = 510, n₁ = 900, n₂ = 360** for exterior pairs with 0, 1, 2
common shell neighbours.

## Computational status (not a proof)

* Sampled fibre designs (8 of them) all fail the sign stage within 10 s once the
  at-most-two cut is imposed. Without that cut, 5 fail and 3 stay undecided.
* The restriction to a single class S_{b,f} (20 exterior points) is feasible.
  Fibre designs do not stabilise below 1500 classes under S₆ × S₃. Monolithic CP-SAT
  and SAT models stay undecided at 150 s.
* A first "infeasible in 7 s" run was an encoding error (a one-sided
  reification). It was caught by relaxing the overlap bound and is withdrawn.

Run `python red_line_check.py` (NumPy only; exact rational ranks).
