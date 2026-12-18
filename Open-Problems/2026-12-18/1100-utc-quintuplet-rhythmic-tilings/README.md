# The first quintuplet perfect rhythmic tiling

[Published baseline](STATE-OF-THE-ART.md): Grochowski–Grytczuk–Przybyło ask for the first nontrivial order in §8. Their stated heuristic crosses one at 37; it is not a lower bound.

[Exact exclusion](proofs/first-exclusions.md): no tiling exists for any order from 2 to 24. The least possible order is therefore **at least 25**; we did not find a witness or determine the minimum. Prime-length residue balance forces a unique step spectrum in the smallest range. Two exact search implementations establish the prefix and resolve later boundary cases by splitting on the largest multiple step.

[Refined heuristic](proofs/residue-heuristic.md): conditioning on exact residue balance moves the model's crossing to 31, but it still does not prove existence. [Ledger](hypotheses.md): four rounds, 20 tests or structural assessments, 30 not tested. Exact source and branch-level transcripts are in `verification/`.
