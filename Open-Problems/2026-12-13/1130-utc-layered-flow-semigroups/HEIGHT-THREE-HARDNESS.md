# Sharp boundary: membership is NP-complete at height three

**Theorem.** It is NP-complete to decide if a supplied map belongs to the arc-generated monoid of a DAG of height three. Hardness holds with one sink and maximum outdegree three. The same holds for nonempty words. Consequently the height-at-most-two polynomial membership theorem cannot extend to all graphs one layer deeper unless P=NP.

Here height is the number of arcs on a longest directed path. A word can be simulated in polynomial time. In a shortest realizing word every action moves an initial token (otherwise erase that action). Each initial token travels the DAG at most three times, so at most 3n nontrivial actions are necessary. This proves NP membership (with the empty-word convention immaterial to hardness).

## Reduction

Take a 3CNF formula whose clauses are nonempty. For every signed literal i, write bar(i) for its opposite. Introduce two vertices B_i,C_i. Each B_i has exactly two outgoing arcs, B_i→C_i and B_i→C_bar(i). Every C_i has the single outgoing arc C_i→t, where t is the only sink. Make one source A_Q for each clause Q, adjacent to the B_i for its literals i. The target transformation is

    A_Q ↦ t,   B_i ↦ C_i,   C_i ↦ t,   t ↦ t.

All paths go A→B→C→t, so the resulting DAG has height at most three (exactly three with a clause), maximum outdegree at most three, and every vertex other than t can reach t. The graph and map have linear size. The map is nonidentity for the hardness instances.

**A word implies a truth assignment.** Call the moment when the initial B_i token moves to C_i its evacuation time e_i. This moment must occur, and that B_i token must stay at C_i forever thereafter, since leaving C_i sends it irreversibly to t. Let a clause token go to some B_i; then i belongs to its clause. It has to enter B_i strictly after e_i. Otherwise it merges with the initial B_i token, but the two are prescribed different endpoints. It cannot then travel from B_i to C_i either, since the initial B_i token stays there. It must travel through C_bar(i), and must leave C_bar(i) before e_bar(i) for the same irreversible-merging reason. Thus e_i<e_bar(i). Declare a literal true exactly when its evacuation precedes its opposite's; this gives a consistent truth assignment and makes the chosen literal in every clause true.

**A truth assignment gives an explicit word.** First empty each C_i into t. For every true literal i, move its initial B_i to C_i, leaving the opposite C_bar(i) unoccupied. For each clause select a true literal i, send that source through B_i and C_bar(i) to t, and repeat as needed. None of these paths uses an already occupied C, and none moves a false B. Finally move each false B_i into its own C_i. This realizes the prescribed transformation. Hence the reduction is exact.

Repeated literals can be deduplicated. Unused variables and empty formulas do not affect the truth equivalence; for hardness use instances with at least one clause. A clause with complementary literals requires no exception, since one of its two complementary moves is necessarily available in a satisfying assignment. The reduction concerns mathematical transformation reachability, not the depth or quality of a puzzle solution. No claim follows for counting arbitrary reachable maps at height three.

The test script uses literal word replay on explicit satisfying witnesses and a separate exhaustive search of the finite transformation state space for small cases. That search prunes only steps that move a token away from all graph paths to its desired endpoint, or identify two tokens with different required endpoints; either condition makes all further words impossible. It does not impose the derived temporal-order condition on the independent search.
