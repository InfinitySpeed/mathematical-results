# Adaptive hypothesis ledger
Each row is a separately assessed assertion, not a count of individual graph or seed trials. Analytical deductions and finite scopes are marked explicitly.

| ID | Stage | Hypothesis tested | Outcome |
|:---|:---|:---|:---|
|01|1 baseline controls|The equitable d-list is still open|No, Choi–Sieniawski v1; excluded as a new claim|
|02|1|The stronger Ore condition covers the connected question as stated|No, adjacent maximum-degree vertices exceed the Ore bound|
|03|1|Capacity refinement always works|No, four pairs do not fit capacities 3,3,2|
|04|1|A list of sizes 1,2 needs new structure when s=1|No, balanced-class splitting directly works|
|05|1|All pair lists come from splitting for s=2|No in general; ID03 obstruction to the method|
|06|1|Joined bipartite core and linked cliques give a direct counterexample|None in the 946 bounded menu checks|
|07|1|Dense path-augmented controls give a counterexample|None in the 14,195 bounded menu checks|
|08|2 local alteration|A direct cross-nonedge is sufficient irrespective of odd sizes|Proved|
|09|2|A single two-vertex relay can flip both odd parities|Proved|
|10|2|Failure with either endpoint-menu empty forces a full endpoint pair join|Proved|
|11|2|Two nonempty menus without a relay choose the same singleton|Proved|
|12|2|Nonuniform odd sizes admit the same normalized bound|Proved|
|13|2|Every cross-joined pair of odd classes is permanently blocked|False, explicit relay succeeds when its endpoints meet the two blocks in the complement|
|14|2|One-relay success matches unrestricted pairing for groups 3,3,2|Certified 2,097,152 graphs|
|15|2|Every negative small case has independent tight Tutte witness|Certified 225 graphs|
|16|2|The smaller proof needs every changed old pair to be reused in original form|False: relay explicitly splits it|
|17|3 counting|The sum over all blocked choices yields a per-pair charge of at least r|Proved|
|18|3|Internal complete joins consume enough degree to contradict the strict criterion|Proved|
|19|3|Strictness can be omitted from the theorem with no other assumptions|False, equal odd complete multipartite graph|
|20|3|Fusion preserves p+A/2|Proved|
|21|3|The same test can continue under K>d independently of previous successes|Proved|
|22|3|K=d still gives a step when r>=3|Proved|
|23|3|The technique supports odd singletons too|Proved and tested with mixed 1,3,5,7 sizes|
|24|3|Reaching a chosen count of remaining equal odd blocks requires guessing them before fusion|No, stop at the required parity/count|
|25|4 coverage|Arbitrary admissible size-3 lists at floor(n/d)=2 can be reached from balanced sizes|Proved constructively|
|26|4|Odd triples must be used only in pairs, so some parity of triple requests is lost|False; split the unretained remainder once fusions stop|
|27|4|Direct proof gives a partition without preassigning the frozen t triples|Yes; 17,325 direct literal partitions, 1,665 fusions|
|28|4|Cases n=0 mod 3 and highest t already refine balanced triples|Proved|
|29|4|Cases n=1 mod 3 and highest t require nonlocal alteration|No, split the unique quadruple|
|30|4|Cases n=2 mod 3 require another exceptional boundary|No, equitable (floor(n/3)+1)-coloring covers all|
|31|4|The public bound on the number of triples can simply be dropped near n=2d|False, K4,4 list (3,3,2)|
|32|4|The argument is genuinely independent of bounds on order and degree|Proved within the exact maximum-size-three scope|

33–50 **not tested**: all size-four lists; fixed prescribed triples; direct multiway relay for even blocks; universal weak-bound equality; strict-degree exact slack; classify mixed size four and five; circular swap components; improve number of relay moves; list-color setting; correspondence lists; directed independence; weighted host quotas; online version; stable partitions with random restrictions; all partitions under Ore equality; high-girth-only extension; obstruction characterization beyond the proved sizes; proof mechanization.

Replay: `node verification/fusion.js` for the local oracle, arithmetic and constructions. `node verification/initial.js` repeats the bounded counterexample screens from stage 1. All finite screening is diagnostic rather than a source of general quantifiers.
