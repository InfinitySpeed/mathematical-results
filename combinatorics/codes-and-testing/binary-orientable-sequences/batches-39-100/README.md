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
| 40 | 549,745,353,730 | 549,745,353,730 | [Exact, upper and attaining witness](../order-40/). |
| 41 | 1,099,490,708,194 | 1,099,490,708,194 | [Exact: attaining witness and certified upper](../order-41/), 734 above the checked lift and 122 below the unmarked matching upper bound. |
| 42 | 2,199,001,272,144 | 2,199,001,272,144 | [Exact: attaining witness and independently checked integer upper certificate](../order-42/). |
| 43 | 4,398,002,549,166 | 4,398,002,549,166 | [Exact: attaining witness and independently checked integer upper certificate](../order-43/). |
| 44 | 8,796,044,790,549 | 8,796,048,009,782 | [Checked signed-path exchange construction](Order-44-triple-exchange-lower.zip) and [verified signed colors and Tutte upper bound](Order-44-signed-colors-and-tutte-upper.zip); width 3,219,233. |
| 45 | 17,592,089,581,082 | 17,592,096,017,145 | [Checked odd-weight XOR-lift construction](Order-45-odd-weight-exchange-lift.zip) and [verified signed colors and Tutte upper bound](Order-45-signed-colors-and-tutte-upper.zip); width 6,436,063. |
| 46 | 35,184,271,424,346 | 35,184,276,713,179 | Checked even necklace construction and [verified signed matching, Hall and Tutte upper bound](Order-46-signed-hall-and-tutte-upper.zip); width 5,288,833. |
| 47 | 70,368,542,848,692 | 70,368,553,551,061 | Constructive XOR lift of the checked order-46 sequence and [verified full signed upper bound](Order-47-full-signed-and-extended-upper-fffmmxxxx.zip); width 10,702,369. |
| 48 | 140,737,278,637,258 | 140,737,289,389,626 | [Checked even-necklace construction](Orders-48-49-even-necklace-and-lift-lower.zip) and [verified full signed upper bound](Order-48-full-signed-upper-ffmmm.zip); width 10,752,368. |
| 49 | 281,474,557,274,516 | 281,474,578,760,912 | [Constructive XOR lift of the checked order-48 sequence](Orders-48-49-even-necklace-and-lift-lower.zip) and [verified full signed overlap upper bound](Order-49-full-signed-upper-ffmmmmmmm.zip); width 21,486,396. |
| 50 | 562,949,517,209,514 | 562,949,538,693,678 | [Checked even-necklace construction](Order-50-even-necklace-lower.zip) and [verified full signed overlap upper bound](Order-50-full-signed-upper-ffmmmmmmm.zip); width 21,484,164. |

The original matching engine supports orders up through 43. The new
order 43–45 archives use an endpoint-distance bound and include the generator
and the independently replayable checker. A bound is not an optimum. Orders 41–43 use a
one-phase-at-a-time witness checker to limit memory; order 43 also uses four context slabs. The untiled attempt was killed; the tiled replay passed. The symbolic engine
does not materialize any exponentially long sequence.


### Historical order-40 interval replay

Download [part 0](Order-40-interval.zip.part0) and
[part 1](Order-40-interval.zip.part1). Concatenate the two files in numeric
order (on Unix: `cat Order-40-interval.zip.part0 Order-40-interval.zip.part1 > Order-40-interval.zip`).
The SHA-256 of the joined ZIP is
`cbdbbcbb3bf6bf6ea4ea2a03289db9590d2841dd9c49a896179c4287033e88c4`.
It includes both the upper-bound certificate and the lower witness, with
replay commands. Their difference was 20; the archived interval is superseded by the exact result above.

The numeric witnesses for 41–43 can be regenerated from these sources:
decode the exact order-40 witness and run `lift-even 40` for order 41;
replay the exact order-42 omission list and pipe it through
`lift-even 42` for order 43. The verification phases are `0011` for odd
and `01` for even orders. Use `check-witness-streaming 43 0011 4` for
order 43 (last parameter is the number of slabs), with omitted classes
on standard input. The first failing untiled run is not used as evidence.


### Order-44 construction replay

The [current construction](Order-44-triple-exchange-lower.zip) applies a checked signed-path delta to the even necklace base, improving the attainable period by 5,747 bits. The commands below regenerate the base only.

The unmodified base uses the even necklace construction independently
checked on the actual order-44 omission set. The streaming verifier
reports zero detached retained classes. The numerical upper certificate is
listed separately above; it does not meet the witness. No exact result or
publication priority is asserted.

```sh
g++ -O3 -std=c++17 even-necklace-reserve.cpp -o even-necklace
g++ -O3 -std=c++17 check-witness-streaming.cpp -o check-witness
./even-necklace 44 > omitted44.txt
./check-witness 44 01 4 < omitted44.txt
```

The decimal intermediate is roughly 618 MiB. The [verification
transcript](lower44.log) records the signed balance and connectivity
checks. The reserve-enabled generator implements the same construction
as `even-necklace.cpp` but avoids reallocating its large vectors.


The historical unmarked order-42 matching certificate improved the earlier upper by 48 bits but did not prove attainment. The exact result above supersedes it and the subsequent marked-class intervals.

The updated order-45 construction uses the [odd-weight lift replay](Order-45-odd-weight-exchange-lift.zip). To replay the older order-45 construction, run
the order-44 generator and pipe the omitted classes through lift-even
44 and check-witness-streaming 45 0011 8. For order 46, the first generator
attempt ran out of memory while appending the repair window set. The
merge-enabled generator keeps the two sorted sets separate and merges on
output. Build even-necklace-merge.cpp and run even-necklace-merge 46,
then check-witness-streaming 46 01 8. See lower45.log and lower46.log for
the resulting signed-balance and connectivity checks. The upper bounds
are numerical at order 45 and symbolic at order 46; see the table above.
