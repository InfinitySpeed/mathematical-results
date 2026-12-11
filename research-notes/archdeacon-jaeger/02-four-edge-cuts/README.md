# Signed boundary certificates for cyclic 4-edge cuts

This note concerns the orientable five-cycle double-cover conjecture, not the ordinary double-cover theorem.

## Finite reduction theorem

Let G be a simple, cyclically 4-edge-connected cubic graph. Suppose a cyclic 4-edge cut separates two connected shores, and one shore H has at most 18 vertices and contains no triangle or square. Then there is a strictly smaller simple bridgeless cubic graph G' such that an orientable 5-cycle double cover of G' lifts to one of G.

Consequently, a smallest simple bridgeless cubic counterexample that is cyclically 4-edge-connected cannot have such a shore. This result is conditional on the size and girth of the shore, not on the girth of the exterior. It does not settle the conjecture.

## Graph-theoretic argument

1. A cover with five colors is equivalent to assigning a root e_a-e_b, a != b, to each arbitrarily oriented edge, with outgoing sum zero at each vertex. The positive coordinate records the forward color, the negative coordinate the reverse color. For each color separately, the resulting directed subgraph is balanced and decomposes into directed cycles. Conversely the given directed double cover supplies the roots.
2. On each shore the four cut edges have distinct endpoints. Otherwise some vertex is incident to two cut edges and is a leaf of its connected shore; moving it across preserves the cycles on both sides and produces a cyclic 3-edge cut. Three cut edges at a vertex would isolate it inside its shore. Thus H has exactly four vertices of degree 2; all others have degree 3. It has even order by the degree sum. A simple such H cannot have order 2.
3. For each connected simple pole of this shape and girth >=5, the supplied certificate either exhibits a connected cyclic proper subset X with 3|X|-2|E(X)| <= 3, or gives a valid adjacent two-vertex cap. In the first case X is impossible: in the whole graph the opposite shore still has a cycle, and at most three edges cross X. If the definition requires two connected shores, pass to the component of G-X that contains the opposite shore and take the complementary shore. Both remain connected, both have a cycle, and the number of crossing edges cannot increase.
4. To replace H, add two adjacent new vertices and attach two exterior ports to each, using the pairing named in its certificate. This is cubic and simple because the exterior endpoints are distinct. It is bridgeless: the exterior and cap are connected. Each attachment edge and the cap's middle edge lies on a cycle. If an exterior edge separates its shore into two components when deleted, each component must contain a port (or that edge would have been a bridge in G); the connected cap then reconnects the components. Thus G' is bridgeless, and strictly smaller.
5. The four outgoing boundary roots on the cap must sum to zero. A tuple is realizable by the cap exactly when the sum of the two assigned to one cap vertex is itself a root (the middle edge has the opposite value there). Up to simultaneously renaming the five colors there are 24 balanced ordered boundary tuples; exactly 8 are realizable by a cap for each fixed pairing. The certificate gives a root flow on H for each of those 8. Use the same color renaming to realize the boundary of the actual cover, and leave the exterior unchanged.

## Independent check

The checker does not use or trust the candidate finder's int-encoded roots or search. It reads a root assignment for each cap case, and directly verifies all five signed conservation equations at every vertex, using integer vectors. The exclusion witnesses explicitly give the cyclic vertex subset and its cut size. The graph enumeration itself uses nauty's geng; the checker regenerates the entire graph list and enforces a one-to-one match, with no undocumented skipped graphs.

Download/unpack nauty 2.8.9 from https://pallini.di.uniroma1.it/nauty2_8_9.tar.gz (SHA-256 c97ab42bf48796a86a598bce3e9269047ca2b32c14fc23e07208a244fe52c4ee) and run ./configure && make geng there. From this directory:

    python3 verify.py /path/to/geng data16.txt data18.txt

The two numeric columns printed are exhibited caps and cut exclusions. Some poles with a cap may also have an internal small cut; these are counted by the certificate provided, not as a claim about their connectivity. certify.cpp is the optional C++17 finder, not a dependency of the verifier. Compile with g++ -O3 -std=c++17 certify.cpp -o certify and feed graph6 lines on standard input.

The limitation to girth at least five is substantive for the cap method: the 4-cycle's signed signature has 14/24 classes and does not contain any entire adjacent-cap signature. The limitation on the number of vertices is substantive too: the certificate is finite and proves no general theorem about larger shores.

## Result and next barrier

The check covers 129,606 nonisomorphic poles (126,544 cap certificates and 3,062 small-cut certificates). A pole of girth at least five with <=18 vertices does not obstruct gluing. A cyclically 4-edge-connected smallest counterexample of girth at least five, if it has a cyclic 4-edge cut, must therefore have at least 20 vertices on each shore.

The square is an explicit obstruction to the proof strategy, not a counterexample to the conjecture. Run `python3 obstruction.py` to enumerate its signed signature directly: each of the three possible caps allows four boundary classes that fail on the square. A general proof must use more than a fixed adjacent cap there. For girth-five shores of unbounded order, these computations suggest testing whether at least one of the three cap pairings always extends; they do not prove that assertion.

For background and distinction from the unbounded undirected theorem, see Sang-il Oum's exposition, section 9.3: https://arxiv.org/abs/2607.16356.

## Archive layout

The original `data16.txt` and `data18.txt` are stored in the split ZIP described in [Original reproducibility bundles](../original-bundles/README.md). Extract the ZIP and use this README's replay instructions in the extraction folder.
