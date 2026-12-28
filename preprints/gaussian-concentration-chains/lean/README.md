# Lean proofs for "Gaussian concentration for chains with non-summable memory"

Lean 4.37.1 with mathlib tag v4.37.1.

    lake update            # fetches mathlib
    lake exe cache get     # downloads the compiled mathlib (skips a very long build)
    lake build
    lake env lean Check.lean

`Check.lean` prints the main statements and the axioms they use. The expected
axioms are `propext`, `Classical.choice` and `Quot.sound` only.

| Paper | Lean name (namespace `AR`) | File |
|---|---|---|
| Theorem A | `gaussian_concentration` | AR/Main.lean |
| Tail bound | `tail_bound` | AR/Corollaries.lean |
| Stationary windows | `stationary_concentration` | AR/Corollaries.lean |
| Theorem B | `parallel_decoding` | AR/TheoremB.lean |
| Law of the sequential sample | `output_law` | AR/TheoremB.lean |
| Theorem C | `counterexample`, `exponent_half_optimal` | AR/TheoremC.lean |

Definitions to read when checking that the statements say what the paper claims:
`Good`, `E` (AR/Basic.lean); `Lip`, `Bound` (AR/Main.lean); `Cls`, `Ep`
(AR/Words.lean); `PA`, `run`, `rounds`, `width`, `seqFrom` (AR/Decoder.lean);
`prob`, `uni` (AR/TheoremB.lean).
