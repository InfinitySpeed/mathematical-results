# Compressible amplification: bounded linear queries on cyclic words

This dossier studies a finite compression problem. The encoder sees a cyclic word of length n over q symbols and retains one state. Only afterward the decoder sees one real weight in [-1,1] per length-k block. It must return the weighted sum of the cyclic block counts within a prescribed worst-case absolute error r, using only the state and the weights. This is not a claim about text reconstruction, neural-model compression, or a universal method for proving inequalities.

## Results and scope

| Statement | Proof and replay |
| --- | --- |
| The exact minimum number of states is the chromatic number of the graph on realizable profiles where L1 distance greater than 2r gives an edge. This gives a terminating exact algorithm but not a generally efficient one. | [Proof and exact reference program](general/) · [Lean sources](formal/) |
| At zero error, all q, k and n are covered by a coefficient formula. For fixed q and k the count is a quasi-polynomial; for 100 binary symbols and k=3 the exact value is 348,822. | [Proof and checks](zero-error/) |
| At absolute error at most 2, the optimum for binary pairs is ceil((floor(n²/4)+6)/4) for n≥3 and 1 for n=1,2. In particular 627 states suffice at n=100 and 626 do not. The repeating tiling proof covers every length, not only the replayed lengths. | [Proof, templates, and verifier](pairs-error-two/) |
| At absolute error at most 1, all binary block sizes have a counting formula. For k=3 and n=100 the optimum is 178,722. At fixed q≥2, k and r the growth is a positive constant times n^(q^k−q^(k−1)). | [Formula and asymptotic proofs](fixed-error/) |
| For binary pairs, the fixed-error leading constant is explicit for all r; there are closed formulas in high-error ranges and an exact finite recurrence for every r. | [Density and high-error formulas](pairs-density/) · [Finite recurrence](pairs-universal/) |
| In the binary pair case n=101 and r=39, seven states are optimal: an independently checked cover and a seven-profile incompatibility witness. | [Solver and separate certificate](solver/) |

A uniform efficient closed formula for every finite n, q, k and r is not established. Mathematical proof notes are retained in French as supplied, and the Lean scope is limited to the generic reduction and results specified in [formal/README.md](formal/README.md), not all tiling or asymptotic proofs. This dossier reports scoped results, not a priority judgment; see the [public comparison and references](STATE-OF-THE-ART.md).

## Quick replay

```sh
(cd general && python3 exact_blocks.py --test)
(cd zero-error && python3 check.py)
(cd fixed-error && python3 check.py)
(cd pairs-error-two && python3 exact_r2.py)
(cd pairs-universal && node exact.mjs --audit)
(cd pairs-density && python3 check.py)
(cd solver && python3 validate.py && python3 validate_hybrid.py && python3 check_certificate_101.py)
```

[Verification details](VERIFICATION.md).

## Related preprint

[The Geometry of Memory under Partial Observation](geometry-of-memory/) studies hidden translations of subgroup masks, including exact asymptotic single-probe formulas and a multi-probe leakage criterion. This is a separate model from the cyclic block counts above.
