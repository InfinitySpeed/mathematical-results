# Once-punctured polygon flip distances
See [literature gate](STATE-OF-THE-ART.md), [results and proof](RESULT.md), and [50-entry hypothesis ledger](hypotheses.md).

`verification/finite.js` contains the small-order exact crossing and shortest-path checks, independent pocket and fixed-arc replay, clone checks, and independent bracelet count. Run Node with arguments `small`, `nine`, `alt`, `clone`, or `bracelet`.

`verification/pockets.cc`: build with `g++ -std=c++17 -O3 pockets.cc -o pockets`. The command `./pockets 10 0 1 0 1000000` reproduces the complete native order-10 run in one process. Optional argument six skips interleavings no larger than that integer. Order 11 logs use exactly 1,200 source masks per type and do not give a complete answer. A geometric adjacency check is in `geometry.cc` (build likewise, run `./geometry 3 10`). Run logs are provided.
