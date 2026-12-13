# Shortest words attaining the maximum number of longest common subsequences

**08:30 UTC, 13 December 2026.** The problem of this rotation is the shortest possible witness for the known binomial LCS multiplicity bound, not an already-resolved larger-radius deletion-ball conjecture.

For two words with LCS length \(u\) and input lengths \(u+a,u+b\) where \(a,b>0\), the known upper bound on the number of **distinct** optimal common words is \(\binom{a+b}{a}\). The shortest possible \(u\) at equality is exactly:

| Alphabet | Least LCS length for equality | Shortest equal input length with deficit \(d\) |
| --- | ---: | ---: |
| Binary | \(a+b+\min(a,b)-2\) | \(4d-2\) |
| Three or more symbols | \(a+b-1\) | \(3d-1\) |

All shortest pairs are classified. On a binary alphabet, the word with the smaller deficit is alternating and the other word has opposite-starting alternating runs of lengths \(1,2,\ldots,2,1\), up to the stated exchange and alphabet symmetries. On three or more symbols, if both deficits are at least two, the shortest pairs are exactly the appropriate truncations of the opposite periodic orders \(ABC\) and \(BAC\); extra alphabet symbols cannot occur in a shortest pair. When one deficit equals one, a separate exact concatenation rule applies on all alphabets. The argument is deterministic and holds for all deficits; numerical verification is supplementary.

[Alon–Bourla–Graham–He–Kravitz, Theorem 3 and Appendix](https://arxiv.org/abs/2209.11882) give the binomial upper bound and equality at sufficiently large sizes. [Pham–Goyal–Kiah](https://arxiv.org/abs/2111.04255) use sufficient binary seeds of length \(4d-2\), also written explicitly in [Fang, §2](https://hexagonmath.org/pdf/2612.00024v1). The theorem shows that the old sufficient length is necessary in the binary case, determines the asymmetric deficits and the exact reduction from enlarging the alphabet, and classifies all minimizing pairs. No absolute novelty is inferred from a bounded literature search.

## Further checks and limits

- An exact Boolean equality recognizer uses local head-crossing and the two recursive suffix branches without counting the entire LCS set.
- Two independent exact pair enumerations give binary diagonal values \(N(11,4,4)=26\), \(N(12,4,4)=36\), and \(N(13,4,4)=50\); the bound 70 first becomes reachable at 14. They also independently reproduce 4 at \((n,d)=(5,2)\) and 15 at \((9,3)\).
- At binary length \(4d-3\) one explicit family has exactly \(\binom{2d}{d}-\binom{2d-2}{d-1}\) optimal words. This is a general construction, not an all-orders maximum (it is not optimal for \(d=3\)). The general exact off-threshold maximum is not determined here.
- The separate binary formula at radius at least five is not the subject of this result; see the [literature gate](STATE-OF-THE-ART.md) for the later counterexamples and exact radius-five analysis.

## Verification

[Proof](PROOF.md) · [Supplement](SUPPLEMENT.md) · [Test ledger](HYPOTHESES.md) · [Receipts](results.json)

~~~sh
node verify.js binary 10
node verify.js ternary 8
node verify.js quaternary 5
node verify.js witnesses 64
node verify-near.js
node verify-recognizer.js
~~~

The exhaustive controls use exact joint symbol-renaming symmetry on the first input, weighted by its orbit cardinality; they compare suffix counts with literal subsequence masks and an independent earliest-first-symbol recurrence. The near-threshold engines use different symmetry reductions, first-symbol processing, and one length prefilter only in the first engine. Long constructive checks use exact arbitrary-size integers and validate both exact recurrences. All verification is CPU-only.

