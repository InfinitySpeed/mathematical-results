# Three certified lateral-pair configurations for six-input weighted spectral sensitivity

## Claim

Let f be a total Boolean function of six inputs. At a root with exactly one inclusion-minimal sensitive singleton, the following are sufficient for the weighted inequality that the optimal fractional packing of sensitive blocks is at most the squared spectral radius of the weighted sensitivity graph: at least one optimum is supported on that singleton and one of the three lateral triples of blocks below, up to permuting the five remaining coordinates. The three support types (masks in the lateral coordinates ordered as 1, 2, 4, 8, 16) are

- `[10,12,19]` = {2,8}, {4,8}, {1,2,16};
- `[10,12,25]` = {2,8}, {4,8}, {1,8,16};
- `[10,13,17]` = {2,8}, {1,4,8}, {1,16}.

In the first two types the pair blocks have a common coordinate 8. The third block either meets one pair away from the common coordinate and is disjoint from the other, or contains the common coordinate and neither outside pair element. In the third type the pairs are disjoint, and the triple meets one vertex of each and the fifth coordinate. Any additional unselected sensitive blocks are allowed. The assertions are for arbitrary real nonnegative capacities. These are local results, not a general arity-six theorem and not a universal bound in light of [Meiburg’s 2026 counterexample](https://arxiv.org/abs/2608.00851).

## Proof and checks

Flip root coordinates and the output so the root and its output are zero. Assign masses m_0,m_1,m_2,m_3 to the singleton and three lateral blocks. On normalized capacities w_i equal to the sum of masses using axis i, prove λ_w²≥T=Σm_j; restoring unused capacity can only increase the weighted spectral radius. The proof therefore applies to any assigned masses on these supports, not only an optimal one.

Write f=f_0+Xh with X the singleton coordinate and h=f_1−f_0. If a nonzero monomial of h meets all three block masks, its weighted support in f has total capacity at least T. Weighted multilinear degree is a lower bound for λ_w²: restrict to the coordinates of a nonzero monomial, where the sign of f multiplied by cube parity has nonzero sum; one sign class H has more than half the vertices, and every cube edge inside H is sensitive. The signed coordinate flips (prefix parity signs) are symmetric, trace-zero, pairwise anticommuting involutions. The signed weighted sum squares to (Σ_i w_i)I and its positive eigenspace has dimension half. Its intersection with vectors supported on H contains a nonzero vector; taking absolute values in the Rayleigh quotient yields λ_w²≥Σ_i w_i on that support. Zero total support weight is trivial. This is the weighted signed-cube argument in the spirit of [Huang](https://arxiv.org/abs/1907.00847) and [Aaronson et al.](https://arxiv.org/abs/2010.12629).

Enumerate only derivative-degree survivors by the exact Möbius recursion c(S)=h(S)−Σ_{U proper subset S}c(U), forcing zero at every transversal support. The lower slice values are fixed to zero at the root and its lateral singletons, and are one at each chosen block and zero on every proper subset of it. No constraints on other nonsingleton blocks are imposed. The upper slice has value one at zero. For each survivor, a scalar or principal minor of B=T I−A_w² whose coefficients are all nonpositive proves λ_w²≥T, since positive definiteness would force such a minor to be strictly positive. Its diagonal at x is T minus the sum of sensitive incident capacities. For vertices at distance two, each off-diagonal entry is −h√(w_i w_j), h the exact number of sensitive two-walks. Every determinant of order two or three is a polynomial: squares contain w_iw_j; a triangle in the distance-two graph uses three coordinates twice in its product. Ordering the packed masses and substituting cumulative sums of nonnegative increments gives exhaustive cones, including all ties and zero coordinates.

| Lateral masks | Degree survivors | Global stars | Global 2×2 | Remaining tables |
|---|---:|---:|---:|---:|
| [10,12,19] | 4,695,237 | 4,634,016 | 61,221 | 0 |
| [10,12,25] | 5,689,360 | 5,454,565 | 232,087 | 2,708 |
| [10,13,17] | 7,952,742 | 7,489,644 | 442,604 | 20,494 |

In the second row, all 24 mass orders were tested (64,992 table/cone pairs). Exact ordered scalar/pair checks leave 5,460 cones across 2,184 tables; exact ordered monomial bounds leave 4,812 cones. All 4,812 are certified by order-three determinants. In the third row, every one of the 20,494 ×24=491,856 remaining cones is already covered by exact ordered weighted degree. The weighted support of a fixed monomial has linear weight in the packed masses; all coefficients in cumulative nonnegative increments are checked for weak domination of T. No case remains in any row. The cumulative project ledger now stands at 12/15 proved exactly-two-pair support orbits with ≥3 active lateral blocks spanning all five axes. This is not a percentage of the overall spectral conjecture. The [previous archived pass](64-six-input-singleton-two-pairs.md) covered two different support types.

## Replay (plain JavaScript / Node.js)

The following standalone implementation reconstructs the derivative-degree residuals from scratch, computes all counts exactly, and aborts on a mismatch. It does not depend on prior saved truth tables, sample weights, or numerical eigenvalues. The determinant expansion only needs small integers.

Run `node 67a-six-input-three-pairs-replay.js` alongside this file. [Standalone code](67a-six-input-three-pairs-replay.js).

Verification record: a clean re-execution from the saved predecessor code rebuilt the two delayed profiles from scratch, checked both global counts, and reproduced `before=5460, after=4812, fail=0`. Separately, the full third-orbit scan initially rebuilt all 7,952,742 survivors, and a fresh exact ordered-degree pass over its full stored residual set covered all 491,856 remaining cones. The included standalone replay reconstructs all three without stored residuals.
