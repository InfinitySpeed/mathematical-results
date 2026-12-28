# A binary constant-weight code of size 39 for A(30,14,12)

**Verified reproduction, not a new record.** The attached code has 39 distinct binary words of length 30, all of weight 12, with minimum Hamming distance 14.

[Brouwer's current table](https://aeb.win.tue.nl/codes/Andw.html) gives 39–62; the 39-word lower bound is attributed to Eli Krenzke (email of December 24, 2026). The construction in this directory is coordinate-equivalent to the [Krenzke code in the table](https://aeb.win.tue.nl/codes/cwc/d14/a30.14.12.39H), as verified by the explicit permutation in [equivalence.md](equivalence.md). The earlier 36 and [Cairn Commons 37-word construction C-179](https://cairn-commons.com/claims/C-179) are historical comparisons only. No independent record, novelty, optimum or priority is claimed.

Direct verification of all 741 unordered pairs gives the distribution:

| Distance | Pairs |
|---:|---:|
| 14 | 605 |
| 16 | 61 |
| 18 | 24 |
| 20 | 39 |
| 22 | 12 |

Run `python3 verify.py` to check the explicit code in `code.txt`. The upper bound 62 is unchanged.
