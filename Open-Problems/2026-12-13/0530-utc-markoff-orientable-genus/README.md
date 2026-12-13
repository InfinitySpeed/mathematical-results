# Exact genus of the Markoff graph modulo 5

The 40-vertex cubic Markoff graph modulo 5 has **orientable genus 4** and **non-orientable genus 4** (four handles versus four crosscaps). The two values happen to agree numerically, but the surfaces differ.

- The orientable maximum is **14 faces**. An exact dynamic program ranges over all rotations; an independent reverse-order count validates all 2^40 labeled systems. Exactly 80,576 attain genus 4, giving 3,432 graph-automorphism orbits, or 1,740 if reversing all local orientations also counts as equivalent.
- The arbitrary-surface maximum is **18 faces**. A small corner-weight inequality rules out 19 or more, and fixed Vieta port order with a half-twist on every band attains 18. Two independent signed dynamic programs also give 18.
- The non-orientable genus remains 4 after every single edge or vertex deletion. The orientable genus drops to 3 on 36 vertex deletions and 36 edge deletions, and remains 4 on the others.
- The assertion in Section 13 of the 2024 non-planarity paper about a drawing with three crosscaps is not valid for this graph. The same section's claimed absence of 7-cycles fails; the proof includes an explicit 7-cycle and an exact short-cycle ledger. Neither correction concerns the paper's main general non-planarity theorem.

Use `node verify.js` to reproduce `expected.json` from the field equation, with no packages. Use `node verify-deletions.js` for the two independent audits of all seven deletion classes. The main routine also cross-checks small orientable and signed embeddings, including all orientable rotations of the planar mod-7 control after deleting its harmless self-loops.

[Primary literature and scope](STATE-OF-THE-ART.md) · [Proofs](PROOF.md) · [Hypothesis ledger](HYPOTHESES.md).
