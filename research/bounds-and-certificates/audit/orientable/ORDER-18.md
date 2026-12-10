# Exact maximum of an order-18 binary orientable sequence: 128,794

**Attribution:** Van den Berg already published the same exact value in his [2 November preprint](https://zenodo.org/records/23897688), now superseded by the [consolidated paper](https://doi.org/10.5281/zenodo.24717490). This dossier independently verifies the same value using a distinct SAT certificate; it is not a new optimum. The repository's earlier order-18 interval was [128,794, 128,796]. See the [archived order-17 proof and definitions](../../proofs/binary-orientable-sequences.md) and the [current sequence dossier](../../../../results/combinatorics/codes-and-testing/binary-orientable-sequences/).

There are 130,816 nonpalindromic word reversal orbits. A period of length at least 128,795 would remove at most 2,021. Let b be the 0/1 vector of removed orbits. The independently certified integer dual has scale D=2 and baseline L=4040. With reduced costs z, negative multipliers q and parity cuts Cb<=h, the exact identity is
```
2 sum(b) = L + sum_e (z_e b_e - min(z_e,0)) + sum_j (-q_j)(h_j - (Cb)_j).
```
Each residual term is nonnegative. For each cut, its Hamming distance m from the supplied odd baseline equals 1+h_j-(Cb)_j and must be positive odd. Hence the right-side residual is at most 2 for an alleged solution, making every reduced cost with absolute value >2 fixed at its preferred endpoint. Among the remaining terms there can be at most one deviation of weight two, and that excludes all weight-one deviations; otherwise at most two of weight one. If a cut multiplier has absolute value at least two, its mismatch count must equal one; for the remaining cuts at least one suffices as a relaxation. The CNF also imposes all signed balances at nonpalindromic classes and even degree at palindromic classes. Discarding some of the summed slack constraints only weakens the CNF: certified UNSAT still excludes every actual period of 128,795 or longer.

Replay (Python 3 with numpy and scipy for the generator; a separate drat-trim executable for the final certificate):
```sh
python3 verify.py
python3 threshold.py
sha256sum threshold18.cnf threshold18.drat
drat-trim threshold18.cnf threshold18.drat
```
CNF: 224806 variables, 939338 clauses; SHA-256 952cdc18ddc7221c0f865716c0d18705629559219840790cb81e9c7b45473cba.
DRAT SHA-256 d5ecd7935984f30fa0d14fef0511b486a2a78349d134f23fce7494440c4e8375.
The replay printed VERIFIED. The witness is checked directly by enumerating all cyclic windows, without trusting the solver. No new optimum at order 19 is shown.
