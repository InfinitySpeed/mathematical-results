# Hypothesis ledger

10 tested in four adaptive stages, 40 untested. Graph and cycle checks are controls, not separate hypotheses. The asymptotic order threshold is not determined.

|ID|Stage|Test|Result|
|---|---|---|---|
|1|1|Count the join by the number of independent vertices|Proved exact polynomial in the order.|
|2|1|Count cycles through an edge using vertices adjacent to at most one endpoint|Proved a distinct-count lower bound after dividing by three.|
|3|1|Handle edges with large common neighborhoods without the preceding third-vertex supply|Proved a separate injection from missing pairs inside the common neighborhood.|
|4|1|Charge all edges to pentagons|Proved a standalone linear edge bound for minimizers.|
|5|2|Use a square-root degree cut to make most pairs admissible|Proved O(n^(3/2)) exceptions.|
|6|2|Distinguish exactly q common neighbors from larger common neighborhoods|Proved at least one extra cycle entirely on the same pair and three high vertices.|
|7|3|Force a linear-sized common neighborhood using a bounded-degree good-pair hub|Proved by two Markov estimates and finite pigeonhole.|
|8|3|Upgrade the linear common neighborhood to a near-spanning one|Proved by counting bad pairs over the external vertices and bounding their contact with the neighborhood.|
|9|4|Find an extra cycle via a missing edge into the clique, avoiding all baseline families|Proved the construction and bounded multiplicity, enough to force uniqueness.|
|10|4|Check the minimal clique size q=3 in a fully enumerated small control|Exact labelled n=5,6 census agrees with the formula and uniqueness up to isomorphism.|
|11|Deferred|Explicit q-dependent threshold from the proof|Not tested in this occurrence.|
|12|Deferred|Sharp first n for q=3|Not tested in this occurrence.|
|13|Deferred|Sharp first n for q=4|Not tested in this occurrence.|
|14|Deferred|All boundary n=q+2 uniformly|Not tested in this occurrence.|
|15|Deferred|Uniform threshold for growing q|Not tested in this occurrence.|
|16|Deferred|Gap to the second-smallest graph|Not tested in this occurrence.|
|17|Deferred|Classify second minimizers|Not tested in this occurrence.|
|18|Deferred|Finite stability under additive error|Not tested in this occurrence.|
|19|Deferred|Finite stability under relative error|Not tested in this occurrence.|
|20|Deferred|Edit-distance version of stability|Not tested in this occurrence.|
|21|Deferred|Limit distribution of bad pairs|Not tested in this occurrence.|
|22|Deferred|Improve the exceptional vertex exponent|Not tested in this occurrence.|
|23|Deferred|Exact edges-versus-pentagons Pareto frontier|Not tested in this occurrence.|
|24|Deferred|Saturation deficit under missing certificates|Not tested in this occurrence.|
|25|Deferred|A sharp universal edge-rooted pentagon count|Not tested in this occurrence.|
|26|Deferred|Optimize charge multiplicity for extra cycles|Not tested in this occurrence.|
|27|Deferred|Construct equality in the extra-cycle bound|Not tested in this occurrence.|
|28|Deferred|Simplify using neighborhood hypergraph covers|Not tested in this occurrence.|
|29|Deferred|Recover a direct compression proof|Not tested in this occurrence.|
|30|Deferred|Characterize when symmetrization reduces C5|Not tested in this occurrence.|
|31|Deferred|Nonadjacent clone monotonicity|Not tested in this occurrence.|
|32|Deferred|Induced C5 variant|Not tested in this occurrence.|
|33|Deferred|Rooted count for an arbitrary prescribed vertex|Not tested in this occurrence.|
|34|Deferred|Signed or weighted cycle counts|Not tested in this occurrence.|
|35|Deferred|Average-degree uniform variant|Not tested in this occurrence.|
|36|Deferred|Finite-order minimum with min-degree constraint|Not tested in this occurrence.|
|37|Deferred|K4-saturated variant|Not tested in this occurrence.|
|38|Deferred|Host restricted to bounded chromatic number|Not tested in this occurrence.|
|39|Deferred|Connected complement restriction|Not tested in this occurrence.|
|40|Deferred|Odd cycles with nonuniform vertex weights|Not tested in this occurrence.|
|41|Deferred|Small even cycles in the open range|Not tested in this occurrence.|
|42|Deferred|Sharp threshold for C4 in K5-saturated graphs|Not tested in this occurrence.|
|43|Deferred|Exact C6 in fixed larger clique saturation|Not tested in this occurrence.|
|44|Deferred|Asymmetric complete multipartite forbidden graph|Not tested in this occurrence.|
|45|Deferred|Delete a single clique-saturation witness rule|Not tested in this occurrence.|
|46|Deferred|Replace saturation by strong saturation|Not tested in this occurrence.|
|47|Deferred|Near-optimal graph enumeration through order 10|Not tested in this occurrence.|
|48|Deferred|Certify competing witnesses via structural enumeration|Not tested in this occurrence.|
|49|Deferred|Randomized enumeration under constrained degree sequence|Not tested in this occurrence.|
|50|Deferred|Formalize the analytic proof in Lean|Not tested in this occurrence.|
