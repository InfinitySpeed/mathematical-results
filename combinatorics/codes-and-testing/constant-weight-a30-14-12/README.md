# A binary constant-weight code of size 39 for A(30,14,12)

**Construction.** A(30,14,12) ≥ 39. The attached code has 39 distinct
binary words of length 30, all of weight 12, with minimum Hamming distance
14. In particular this improves the lower bound of 36 listed in
[Brouwer's table](https://aeb.win.tue.nl/codes/Andw.html) (distance 14,
row 30, column 12, checked December 27, 2026) and the independently
machine-checked 37-word [Cairn Commons construction C-179](https://cairn-commons.com/claims/C-179)
of Kyle McCormick, December 14, 2026.

The construction was obtained by AI-assisted search. Direct verification of
all 741 unordered pairs gives the distribution:

| Distance | Pairs |
|---:|---:|
| 14 | 605 |
| 16 | 61 |
| 18 | 24 |
| 20 | 39 |
| 22 | 12 |

Run `python3 verify.py` in this directory; `code.txt` is the complete
explicit construction. The table maintainer has been sent the construction.
External adoption is pending. No optimality or universally exhaustive
priority claim is made. The independently published upper bound of 62 is
not changed by this construction.
