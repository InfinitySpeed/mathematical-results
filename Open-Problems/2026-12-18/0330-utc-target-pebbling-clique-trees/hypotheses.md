# Adaptive ledger

Four completed passes, nine hypotheses tested; 41 of the 50 target not tested.
1. Directed pebbling balances can always be made acyclic: proved by canceling directed cycles.
2. A relay inside a clique is never needed when optimizing the net balance at its parent: proved by shortcutting.
3. A whole child block has a signed, exact one-vertex transfer offset: proved; checked on a genuine multi-block chain.
4. For one block, a minimum-demand donor yields the best mixed supply at any feasible fixed transfer: proved.
5. With several blocks, splitting positive supply among many sources is necessary to maximize an unsolvable state: refuted, a single source suffices (or no source).
6. The resulting closed formula applies to arbitrary integral demands, including zero entries: proved and compared against 488 literal demand cases.
7. It specializes to the positive stacking value without changing conventions: verified by the formula.
8. The Strong Target inequality holds across the windmill family: proved algebraically and checked in the literal replay.
9. The general block recurrence yields a pseudopolynomial exact worst-configuration algorithm via finite min-plus convolution: proved. No all-order polynomial-time binary-input claim for the larger conjecture.
