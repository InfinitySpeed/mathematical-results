# Adaptive hypothesis ledger

S1–S4 are four rounds. 12 hypotheses were examined; H13–H50 are deferred and are not claimed as tested. Numeric replay cases are controls, not hypotheses.

| ID | Stage | Target and dependency | Test and outcome |
|---|---|---|---|
| H01 | S1 | Heredity for induced subgraphs | Restrict order and colors; proved. |
| H02 | S1 | WQO settles existence on trivially perfect inputs given H01 | Apply Damaschke and take minimal nonmembers; affirmative, literature consequence. |
| H03 | S1 | Same existence on all cographs given H02 | Same theorem, strictly wider ambient class; affirmative. |
| H04 | S2 | Fixed patterns can be matched on binary cotrees using subset state | Induction on join and union; 40,125 independent injection comparisons. |
| H05 | S2 | Matching can return the obstruction, not only a Boolean | Store one accepting left/right split and backtrack; proved. |
| H06 | S2 | H02/H04 give linear time for each fixed threshold | Hard-code finite table. Proved nonuniformly, not an algorithm with k part of the input. |
| H07 | S3 | True twins can be duplicated without changing value | Consecutive insertion, 5,405 comparisons. Proved. |
| H08 | S3 | Three false twins of one color have no same-color neighbor | Two consecutive intervals conflict; literal witnesses independently checked. |
| H09 | S3 | False twin saturation at 2k+1 after H08 | Consecutive duplication, 13 oracle and 888 insertion controls; proved. |
| H10 | S4 | Saturation can drop to 2k for all k | Refuted for k=1 by the claw and its induced three-vertex path. |
| H11 | S4 | Twin type count d can cap the unknown optimum | Construct consecutive blocks by type. Combined reductions give explicit neighborhood-diversity kernel. |
| H12 | S4 | The two reductions preserve each threshold when composed | Reverse reconstruction and 5,405 decisions plus 12 star controls; proved. |

H13–H50 were not tested. No experimental claims are made for explicit k=3 obstruction completeness, the full cograph recursion, an effective bound on B_k, or sharpness of the false-twin cap for k>1.
