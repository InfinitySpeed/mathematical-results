# Worst-case consensus time on degree-bounded graphs

**Sharp:** \(\Theta(N^3\Delta^{|2\alpha-1|})\) attempted copies, for the neutral push–pull interpolation \(\alpha\in[0,1]\) on connected simple \(N\)-vertex graphs with maximum degree at most \(\Delta\). The theorem includes both endpoint rules and a common extremal-to-order graph family.

In particular, the unrestricted worst case is \(\Theta(N^4)\) for both push and pull. The 2025 paper states larger upper bounds and asks for both exponent gaps to be closed. The pull upper is also a classical corollary; the result here adds the uniform degree dependence and a family attaining the correct order simultaneously for all the rules. Exact leading constants and graph maximizers remain open in this pass.

- [Proof, definitions and scope](RESULT.md)
- [Primary sources and dated baseline](STATE-OF-THE-ART.md)
- [50-entry ledger](hypotheses.md) and [rounds](iterations/README.md)
- Verification: run `python3 verification/verify.py` and `python3 verification/escape_verify.py` (Python standard library only). These are exact independent controls; the graph-size-uniform theorem is analytic.
