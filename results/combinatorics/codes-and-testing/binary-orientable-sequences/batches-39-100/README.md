# Orders 39–100: batch ledger

This directory separates **symbolic intervals**, calculated for all 62
orders, from order-specific numerical certificates. A symbolic interval is
not an exact optimum, and no sequence of length near 2^99 was enumerated.

## A sharper analytical upper bound

Write n=2h and let P_d be the set of length-2h binary palindromes with
period 2d. The period need not divide 2h. In [van den Berg's preprint,
Lemma 3.2 and Proposition 3.4](https://doi.org/10.5281/zenodo.24717490),
the minimum distance from a palindrome p to the next palindrome is
`delta(p)=min{d:p is in P_d}`, and an orientable cyclic period is at most
`2^(2h-1) - (sum_p delta(p))/2`. This last inequality follows by tracing
the deleted cycles between consecutive palindromes. The flow potential
in the proof of Theorem 3.1 gives the same upper bound for the fractional
relaxation; its two-sheeted Lempel lift gives twice the bound for order
2h+1. This is a statement about upper bounds, not a recurrence for the
integer optimum.

The closed bounds in that preprint upper-bound the sizes of unions of
P_d. Here those union sizes are evaluated **exactly**:

```text
sum_p delta(p) = h*2^h - sum_{d=1}^{h-1} |P_1 union ... union P_d|.
```

A palindrome is determined by its first h bits. A period imposes equalities
on those coordinates. The intersection of any collection of period sets
therefore corresponds to the transitive closure of their combined
equalities; a partition with k free blocks has exactly 2^k assignments.
Maintain the inclusion–exclusion sum as a signed map from canonical
partitions to integer coefficients. On adding P_d, use
`1_(union P_d) = 1_union + 1_P_d - 1_union*1_P_d`, and merge equal
partitions. At h=50 the largest map has only 785 terms. A separate
implementation based on bit masks reproduces the table, and exhaustive
enumeration also agrees up to h=14.

The CSV compares against **W_n from Remark 3.6**, not against all
published or computed upper bounds. The lower column is the construction
of Dai et al., as stated in [Gabrić–Sawada, CPM 2024, §1.1 and §3](https://doi.org/10.4230/LIPIcs.CPM.2024.15).
It is a proven existence bound, not a materialized sequence. All 62
intervals are non-singletons.

## Replay

```sh
g++ -O3 -std=c++17 palindrome_exact.cpp -o palindrome_exact
./palindrome_exact 2 50 > exact-palindromes.tsv
python3 check_symbolic.py exact-palindromes.tsv --brute-through 14
python3 make_batches.py exact-palindromes.tsv replayed-batches
```

## Batches
- [Orders 39-43](batch-39-43.csv)
- [Orders 44-48](batch-44-48.csv)
- [Orders 49-53](batch-49-53.csv)
- [Orders 54-58](batch-54-58.csv)
- [Orders 59-63](batch-59-63.csv)
- [Orders 64-68](batch-64-68.csv)
- [Orders 69-73](batch-69-73.csv)
- [Orders 74-78](batch-74-78.csv)
- [Orders 79-83](batch-79-83.csv)
- [Orders 84-88](batch-84-88.csv)
- [Orders 89-93](batch-89-93.csv)
- [Orders 94-98](batch-94-98.csv)
- [Orders 99-100](batch-99-100.csv)

## Order-specific numerical progress

| Order | Verified lower | Certified upper | Status |
|---:|---:|---:|---|
| 39 | 274,867,975,284 | 274,867,975,284 | [Exact, upper and attaining witness](../order-39/). |
| 40 | 549,745,353,710 | 549,745,353,734 | Width 24; [upper-bound certificate](Order-40-upper-certificate.zip). |
| 41 | 1,099,489,606,236 | 1,099,492,374,312 | Checked lift of the order-40 necklace construction; symbolic upper. |
| 42 | 2,199,000,184,374 | 2,199,002,954,323 | Checked even necklace construction; symbolic upper. |

The upper solver and proof checker support orders up through 43; this is
an input limit, not a feasibility guarantee. Orders 41–42 use a
one-phase-at-a-time witness checker to limit memory. The symbolic engine
does not materialize any exponentially long sequence.
