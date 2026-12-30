# Dense multiset transversals

For finite abelian groups of sufficiently large order, this dossier proves a prescribed-target matching theorem with sharp asymptotic frontier s + k = 3n/2 in even cyclic groups, where s is the number of distinct labels in a k-term multiset. The unrestricted-target theorem gives distinct sums for every dense multiset with support greater than (1/2 + ε)n in cyclic groups, addressing Conjecture 8.13 of Lu–Wang–Zhang, arXiv:2612.44549.

- [Theorem and proofs](THEOREM.md)
- [Verification and prior art](AUDIT.md)
- [Exact finite replay](verify.py)

The proof of the near-full regime reuses the universal absorption construction of Lu–Wang–Zhang, with an explicit asymmetric host and repeated-occurrence adaptation. The results are asymptotic, not a finite-n or efficient-algorithm claim. Finite tests are diagnostics and not a substitute for proof. Priority and peer review are not claimed.

Run `python verify.py` for the fast exact checks or `python verify.py --full` for the larger exhaustive replay.

