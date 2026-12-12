# Exact local certificate engine, version 2

This engine uses the 84-vertex outer-layer coordinates from the published rooted reduction and a canonical catalogue of the seven local axes. It combines matching constraints, sparse optional clique/codegree clauses, and direct or projected defect cores. The target parameter is the number of grids, not the graph order, which remains 99. [Proof and restriction details](PROOFS.md).

The accompanying certificate archive excludes 24 classes in the 102-class necessary catalogue used at the 117-grid endpoint. Those 24 archived core/projected-core exclusions only use local necessary constraints and are valid independently of the total grid count. They do not prove that the other classes occur.

    make
    python3 audit_v2.py /path/to/kissat
    tar -xf certificates.tar.xz
    python3 replay_all.py --target 117 --jobs 3 --verifier /path/to/drat-trim

Optional search uses [Kissat 4.0.4](https://github.com/arminbiere/kissat/tree/rel-4.0.4), or an incremental bridge built with `make incremental CADICAL=/path/to/cadical` against [CaDiCaL 2.1.3](https://github.com/arminbiere/cadical/tree/rel-2.1.3). `--target 117 --lazy` chooses the relaxed outer codegree encoding; `--axes BITS` fixes an axis profile. A timeout is not a certificate. `core.py --project` is a local necessary projection, so its SAT output is not a Conway graph.

Use version 2, not the prior v1 lazy search: a v1 excess-codegree rejection could use too few witnesses. Here the inconsistency clause requires two actual common neighbors for an edge, or three for a nonedge, and the original graph and certificate replays verify the controls. No v1 lazy-search result was retained as a proof.
