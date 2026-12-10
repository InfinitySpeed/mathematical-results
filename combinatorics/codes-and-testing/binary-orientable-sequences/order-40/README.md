# Binary orientable sequences: order 40

**Exact maximum period: 549,745,353,730.** The dual certificate requires
at least 9,935,870 omitted reversal classes. The supplied connected witness
omits exactly that many.

The two checkers found 424,161 blocked raw contexts, 80 exceptional
quotient contexts and zero detached edge-bearing components. The witness
was found by [dual-slack-guided repair](../upper-bound-engine/SLACK-GUIDED.md)
from a connected construction twenty below the bound.

Download the [first](Binary-orientable-order-40-exact.zip.part0),
[second](Binary-orientable-order-40-exact.zip.part1), and
[third](Binary-orientable-order-40-exact.zip.part2) archive parts. Concatenate
the three files in order; the assembled ZIP must have SHA-256
`6648d2e71e9781b7e11675f586f4ede51fae6724a255605307fb0888efca68fb`
. Extract it and run `bash replay.sh`
 with GNU C++17/C++20, OpenMP, Python 3 and sha256sum. No matching library
or network access is needed for replay.

This is a computer-assisted equality proof, not a claim of prior publication
or external acceptance.
