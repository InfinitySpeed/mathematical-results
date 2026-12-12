# Three more one-high-vertex profiles at order 41

This excludes the order-41 profiles (d,t)=(12,1), (12,2), (14,5),
where d is the degree of the unique high vertex x and t counts edges
among its neighbors. It does **not** close the full one-high-vertex
case or the unrestricted order. See [the preceding dossier](../).

As before, put V=N(x) and U=V(G) outside the closed neighborhood of x.
C4-freeness makes the edges of V a matching, and each U vertex meets
at most one member of V. Mark a U vertex by that unique neighbor
when it exists. Each distinct label can occur at most twice, since
its vertex in V is cubic. There are 40-d vertices in U; exactly
2d-2t are marked, with degree two in U. The unmarked vertices have
degree three in U, and number 40-3d+2t.

Along a simple 4- or 12-edge path in U, marked endpoints must have
equal labels. Different labels would close through the hub to form
a C8 or C16, respectively. Along a simple 2- or 6-edge path, the
labels must differ: equality would close through the common label
vertex to form a C4 or C8. The two paths need only be individually
simple, not disjoint from one another.

A separate component with only marked vertices is a triangle:
there is no C4 or C8, and on any other cycle of length at least five,
advancing four positions forces three or more marks to be equal.
Nor can nine marked vertices lie on a simple path. Indeed their
positions 0, 4 and 8 would have equal labels. Inside every component
with unmarked vertices, suppress the marked degree-two vertices to
obtain a cubic multigraph on the unmarked vertices. Its edge paths
have length at most nine. Loop paths have length at least three,
and at most one path of length one can occur per parallel class.

## Completeness and exact checks

- (12,1) leaves six unmarked vertices. The exact JS prefix enumeration
  gives 31 core types and zero leaves after the first path rule. An
  independent expanded-graph C++ replay tested 40,498,075 length
  assignments (with possible redundant core automorphisms) and also
  gives zero survivors.
- The other two profiles each leave eight unmarked vertices. To
  generate every cubic multigraph on eight vertices from those on six,
  choose two distinct adjacent vertices and remove them. If they
  have three parallel edges, or both carry a loop and are joined by
  one edge, they form an isolated component. For two parallel edges,
  reconnect the two outside stubs. For one edge and one loop,
  reconnect the outside stubs of the nonloop vertex. For one edge
  and no loops, reconnect the two outside stubs at each vertex
  separately. Reversal of these moves gives the enumeration,
  allowing loops and repeated edge occurrences. Canonicalizing
  removes only vertex relabellings. From 1,736 raw expansions the
  program obtains 140 core types.
- Prefix search discards actual simple dyadic cycles and forced mark
  classes of size at least three. Neither obstruction can disappear
  as subdivision paths are added. It leaves exactly five profiles
  at (14,5), and two at (12,2). All seven have an explicit pair of
  paths imposing opposite conditions on the same pair of marked
  endpoints. The separate Python verifier checks those paths.
- As another independent check, the attached seven LRAT proofs
  exhaust all legal attachments in these profiles. The base CNFs
  fix the U profile and the matching on V. Ordering the matching
  pairs by their marks and the other labels by smallest mark
  is only relabelling. Only clauses forbidding actual simple dyadic
  cycles were added.

```sh
node trials/h1-prefix-d12t1-2147.mjs
node trials/h1-prefix-b8-2147.mjs
python3 trials/audit-h1-prefix-paths-2147.py
g++ -O3 -std=c++20 ../trials/h1-one-high-cubic-core.cpp -o check-core
./check-core 1 12
sha256sum -c SHA256SUMS
tar -xf last-seven-lrat.tar.xz
for p in trials/h1-prefix-survivors-2147/*; do
  python3 trials/audit_cycle_clauses.py "$p/base.cnf" "$p/augmented.cnf"
  lrat-trim "$p/augmented.cnf" "$p/proof.lrat"
done
```

Each LRAT checker invocation should print `s VERIFIED` and return 20.
