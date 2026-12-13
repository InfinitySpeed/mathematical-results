# Complete split Ehrhart interlacing through 120 singleton parts

Let E_(k,n) be the Ehrhart polynomial of the symmetric edge polytope of the complete multipartite graph K_(1^k,n). We certify **strict interlacing between E_(k,n) and E_(k+1,n), for every 1<=k<=120 and every n>=1**. Thus both polynomials have only simple zeros on Re z=−1/2, in strictly alternating order. The larger polynomial supplies the two exterior zeros.

The dated combined public baseline covers all n for k<=64: [Mingon Kim's uniform theorem](https://aixiv.online/abs/2612.04105) above the diagonal, and [the separate 2,950-pair result](https://aixiv.online/abs/2612.04092) below it and in scattered further ranges. This work adds 56 whole parameter strips (each with infinitely many n beyond its diagonal) and 4,708 previously unlisted below-diagonal pairs after removing all known clique controls. The unrestricted final clause of [Kölbl's Conjecture 4.8](https://arxiv.org/html/2404.02136) remains open, and no claim is made for graphs with several nonsingleton parts.

- [Proof and exact certificate design](PROOF.md)
- [Primary source gate, committed before experiments](STATE-OF-THE-ART.md)
- [Per-strip test ledger](hypotheses.csv)

## Four stages

1. Reconstruct the upper-triangle signed transfer determinants and exact Newton interpolation. In total 43,320 distinct within-strip parameter evaluations with coefficientwise comparison, and 7,260 positive Newton/Bernstein rows through k=120; of these, the new k=65–120 strips account for 30,968 evaluations and 5,180 Newton rows.
2. Independently generate ordinary Ehrhart polynomials via the binomial formula and certify strict interlacing by exact signed Euclidean remainders. This verifies 607 previously unlisted-in-Kim test pairs below the diagonal for k=65–74 (10 are older clique controls), plus 69 previously known cross-checks and 16 selected upper-triangle pairs at k=65,80,100,120.
3. Use the fixed anchor at degree zero below the diagonal. Recheck all 7,140 possible pairs below k<=120, using greater prior coverage only for the novelty tally, not for the proof. All pairs pass the two-neighbor determinant certificate. Of 4,764 outside Kim's two stated ranges, 56 are known analytic clique controls and 4,708 are outside all identified baselines.
4. Independently enumerate literal oriented-edge sums in 28 small graphs (five dilates each) and reproduce 140 exact lattice-point counts. The small exact edge count and direct Ehrhart check are controls for the input formula, not extra unbounded ranges.

No tests from an uncompleted scan are represented in this dossier.

## Reproduce

Requires GNU C++ and GMP; optionally Node.js for the small lattice replay.

```sh
g++ -std=c++20 -O3 verify.cpp -lgmpxx -lgmp -o verify
./verify upper 1 120
./verify below-all 2 120
./verify direct-below 65 74
./verify direct-upper 1 6 14
./verify direct-upper 65 65 69
./verify direct-upper 80 80 83
./verify direct-upper 100 100 103
./verify direct-upper 120 120 122
node lattice.js
```

All certificate arithmetic is integer arithmetic. The independent direct method uses the same published gamma formula as input, but no cross-polytope transfers, Bernstein subdivision, or interpolation, and the lattice controls independently test that formula. This is not a Lean formalization.
