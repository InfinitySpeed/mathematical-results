# Adjacent square reductions for orientable five-cycle double covers

This is a finite computational result for the [House of Graphs weak-snark census](https://houseofgraphs.org/meta-directory/snarks), not a proof of the Archdeacon–Jaeger conjecture or a general square-reduction theorem.

Every marked 4-cycle in the census graphs of girth exactly 4 and order at most 32 admits an orientable five-cycle double cover compatible with at least one of the two adjacent pairings of its four boundary edges. Covers may depend on the chosen square; no simultaneous compatibility is claimed.

| Orders | Census graphs with 4-cycles | Marked squares | Adjacent pairing in first witness | Adjacent pairing verified in an alternative witness |
|---|---:|---:|---:|---:|
| through 28 | 10,762 | 16,505 | 11,073 | 5,432 |
| 30 | 111,455 | 184,762 | 126,466 | 58,296 |
| 32 | 1,471,891 | 2,550,175 | 1,710,402 | 839,773 |
| Total | 1,594,108 | 2,751,442 | 1,847,941 | 903,501 |

## Certificates

Each edge has a fixed reference orientation (small to large vertex label) and carries two distinct color labels: one forward, one backward. Equal in/out degree for each color at every vertex gives a decomposition into directed cycles. Every undirected edge is used exactly twice, in opposite directions and in different colors. In a cubic graph each color has at most one incoming and one outgoing incidence at a vertex. The certificate checker counts the in/out incidences separately. It finds squares by intersecting neighborhoods, independently of the search code.

For each square, orient the four boundary edges outwards from it. Adjacent compatibility means the labels on one pair of consecutive edges are reversals of each other and the same holds for the other pair, for at least one of the two adjacent pairings. Deleting the square and joining each paired pair therefore leaves a cover on the reduced multigraph. This does **not** show that arbitrary covers of the reduced graph lift, nor does it imply that any graph with a square admits a compatible cover. The census inference uses the published catalogue's coverage; this kit does not independently regenerate the graph census.

## Replay

Run `./replay.sh 18` for a small example. For a full independent replay, run it once for each of 18, 20, 22, 24, 26, 28, 30 and 32. The script downloads the original catalogue files and checks their SHA-256 digests. It solves, retries timeouts separately, and checks every cover and marked square. It aborts on an unresolved case. The logs in `logs/` show the original verified grouped counts; first-witness counts can differ if the search budget changes. Larger replays require several minutes, RAM for the alternate certificates, and several hundred megabytes of disk space. Source requires Bash, GCC/OpenMP, curl, awk, gzip, and sha256sum. Leave assertions enabled.

The script can also replay the basic cover search for order 34 with `./replay.sh 34 no`; the result for that order is not asserted here. No large input datasets or witness archives are embedded.
