# Adaptive hypotheses ledger

Four passes; nine distinct statements tested, 41 of the target 50 not tested.

1. A first move leaves all remaining demand (undominated vertices) inside its join part: proved for arbitrary join and pre-dominated set.
2. An opponent able to play outside that part can finish immediately: proved.
3. If no such opponent action is available, any nonfinishing reply allows the opening player to finish outside: proved from the eligibility masks.
4. Checking the absence of an opponent finishing reply works on arbitrary graphs: refuted by three colored isolated vertices.
5. Joins thus have bounded outcome remoteness under optimal normal play: proved at most three plies with the stated winning strategy. Exact bitset predicate compared with literal minimax.
6. The same normal winning predicate works under misère: refuted, e.g. a nonempty all-shared complete graph has only an immediate finishing move and hence is losing under misère.
7. Adding one universal vertex preserves any nonempty impartial misère initial outcome and the post-opening outcomes: proved and exhaustively checked.
8. The reduction permits a whole clique of universal vertices with no change to the proof: proved.
9. Padding gives PSPACE-completeness for graphs with universal fraction arbitrarily near one, and extends to the partizan misère problem by shared colors: proved. No extension to arbitrary partizan input preservation asserted.
