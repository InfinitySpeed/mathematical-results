# Binary orientable sequences

A binary orientable sequence is a circular binary word whose windows of a specified length do not repeat, even when read backwards, and are not palindromes.

**Exact results for orders 21–43:** [Published preprint and certificate archive (Zenodo)](https://doi.org/10.5281/zenodo.25087704). The largest order with a certified exact maximum in this release is [order 43](order-43/): **4,398,002,549,166 bits**.

| Order | Exact maximum period | Attribution and scope |
|---:|---:|---|
| 1–4 | None | No positive period is possible; [exhaustive check](#orders-1-to-4). |
| 5 | 6 | Mitchell; see the independent certificates in [van den Berg, Table 2](https://doi.org/10.5281/zenodo.24717490). |
| 6 | 16 | Mitchell; see the independent certificates in [van den Berg, Table 2](https://doi.org/10.5281/zenodo.24717490). |
| 7 | 36 | Mitchell; see the independent certificates in [van den Berg, Table 2](https://doi.org/10.5281/zenodo.24717490). |
| 8 | 92 | Mitchell; see the independent certificates in [van den Berg, Table 2](https://doi.org/10.5281/zenodo.24717490). |
| 9 | 194 | Mitchell; see the independent certificates in [van den Berg, Table 2](https://doi.org/10.5281/zenodo.24717490). |
| 10 | 426 | Mitchell; see the independent certificates in [van den Berg, Table 2](https://doi.org/10.5281/zenodo.24717490). |
| 11 | 860 | Mitchell; see the independent certificates in [van den Berg, Table 2](https://doi.org/10.5281/zenodo.24717490). |
| 12 | 1,856 | Mitchell; see the independent certificates in [van den Berg, Table 2](https://doi.org/10.5281/zenodo.24717490). |
| 13 | 3,728 | Mitchell; see the independent certificates in [van den Berg, Table 2](https://doi.org/10.5281/zenodo.24717490). |
| 14 | 7,738 | Mitchell; see the independent certificates in [van den Berg, Table 2](https://doi.org/10.5281/zenodo.24717490). |
| 15 | 15,504 | Mitchell; see the independent certificates in [van den Berg, Table 2](https://doi.org/10.5281/zenodo.24717490). |
| 16 | 31,776 | Mitchell; see the independent certificates in [van den Berg, Table 2](https://doi.org/10.5281/zenodo.24717490). |
| 17 | 63,578 | Published by [van den Berg](https://zenodo.org/records/23897688); independently reproduced here. |
| 18 | 128,794 | Published by [van den Berg](https://zenodo.org/records/23897688); independently reproduced here with a DRAT certificate. |
| 19 | 257,650 | Published by [van den Berg](https://doi.org/10.5281/zenodo.24717490). The earlier repository construction of 257,588 is weaker. |
| 20 | 519,284 | Published by [van den Berg](https://doi.org/10.5281/zenodo.24717490); used as the starting order for the lift. |
| 21 | **1,038,614** | [Exact result, witness and two checkable certificates](order-21/). The best earlier public construction located is 1,037,322. |
| 22 | **2,086,042** | [Exact result, witness and checkable upper certificate](order-22/). The best earlier public construction located is 2,084,626. |
| 23 | **4,172,220** | [Exact result, witness and checkable upper certificate](order-23/). The best earlier public construction located is 4,169,792. |
| 24 | **8,364,461** | [Exact result, witness and checkable upper certificate](order-24/). The best earlier public construction located is 8,361,474. |
| 25 | **16,729,014** | [Exact result, witness and checkable upper certificate](order-25/). The best earlier public construction located is 16,723,980. |
| 26 | **33,501,736** | [Exact result, witness and checkable upper certificate](order-26/). The best earlier public construction located is 33,496,470. |
| 27 | **67,003,746** | [Exact result and replayable proof](order-27/). |
| 28 | **134,104,292** | [Exact result and replayable proof](order-28/). |
| 29 | **268,208,744** | [Exact result and replayable proof](order-29/). |
| 30 | **536,626,864** | [Exact result and replayable proof](order-30/). |
| 31 | **1,073,254,294** | [Exact result and replayable proof](order-31/). |
| 32 | **2,146,962,967** | [Exact result and replayable proof](order-32/). |
| 33 | **4,293,926,168** | [Exact result and replayable proof](order-33/). |
| 34 | **8,588,825,508** | [Exact result and replayable proof](order-34/). |
| 35 | **17,177,652,102** | [Exact result and two replayable upper certificates](order-35/). |
| 36 | **34,357,388,844** | [Exact result and replayable proof](order-36/). |
| 37 | **68,714,778,136** | [Exact result and replayable proof](order-37/). |
| 38 | **137,433,986,454** | [Exact result and replayable proof](order-38/). |
| 39 | **274,867,975,284** | [Exact result and replayable proof](order-39/). |
| 40 | **549,745,353,730** | [Exact result and replayable proof](order-40/). |
| 41 | **1,099,490,708,194** | [Exact result and replayable proof](order-41/). |
| 42 | **2,199,001,272,144** | [Exact result and replayable proof](order-42/). |
| 43 | **4,398,002,549,166** | [Exact result, attaining witness and replayable upper certificate](order-43/). |

The earlier public construction lengths for orders 21–31 are from [van den Berg, Table 1](https://doi.org/10.5281/zenodo.24717490). That table does not list orders 32 and above. The exact results in this repository have reproducible computer-assisted proofs. No peer review or external acceptance is claimed here.

## How the bounds are found

The solver starts without a supplied witness or a list of marked classes. It first allows physical window reuse in the matching relaxation, then enforces single use where the relaxed candidate actually repeats a window. An exact upper bound can be certified before the solver finds a valid sequence. At orders 36–39 a separate repair pass produced connected witnesses meeting the bounds. At order 38 the upper proof itself guided the witness search. Replaying a proof does not run either optimizer.

The [fast upper-bound engine](upper-bound-engine/) includes the source, paired benchmarks, and the independent checker. It does not replace the per-order proof archives.

## Extended certificate archive

See the [orders 39–100 certificate archive](batches-39-100/) for rigorous intervals and numerical updates. An interval is not an exact result.

## Archived independent checks

- [Order-18 proof](../../reference/cross-family-evidence/research/bounds-and-certificates/audit/orientable/ORDER-18.md) · [order-18 replay ZIP](../../reference/cross-family-evidence/research/bounds-and-certificates/audit/Orientable-order-18-proof.zip)
- [Order-17 proof and historical bounds](../../reference/cross-family-evidence/research/bounds-and-certificates/proofs/binary-orientable-sequences.md) · [order-17 replay ZIP](../../reference/cross-family-evidence/research/bounds-and-certificates/certificates/Orientable-Sequences-Exact-Order-17.zip)

The archived order-17 and order-18 checks do not claim priority or count as new records.

## Orders 1 to 4

There are at most `(2**n - 2**((n+1)//2))//2` nonpalindromic reversal classes, so it suffices to enumerate circular words up to that length. This standard-Python check excludes every positive period:

```python
from itertools import product

for n in range(1, 5):
    cap = (2**n - 2**((n + 1)//2))//2
    for p in range(1, cap + 1):
        for bits in product("01", repeat=p):
            w = ["".join(bits[(i+j) % p] for j in range(n)) for i in range(p)]
            assert len(set(w + [x[::-1] for x in w])) < 2*p
```
