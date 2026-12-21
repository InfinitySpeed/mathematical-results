# A tightened uniform upper constant for the codegree deficit

For every \(0<c<1/4\), the upper asymptotic deficit satisfies
\[
  \limsup_{n\to\infty}(2/7-f_n(c))\ \le\ \frac{31963}{10000}c^2.
\]
Here \(f_n(c)\) has the definition in the literature gate. This is a small explicit refinement of \(16/5=3.2\) by [Song, Theorem 1.1 and §5](https://hexagonmath.org/2612.02910v1), not a new order bound, a claim of optimality, or a decision of the log-periodic nonconstancy question.

## 1. Use the same rule, with new probabilities

Use exactly Song's six classes, active arcs, inactive matching, template hypergraph \(J\), and deterministic rule for turning orientation patterns into edges. Its exclusion of three edges on four vertices is independent of the probabilities; the executable also checks all 8,064 four-vertex labelled-multiset orientation cases. Set \(a=13p,b=16p\) for \(0\le p\le1/128\). Conditional on a pair's orientation, the same-class codegree in units of one class size has limit
\[
 q(p)=\tfrac14+2a(1-a)+2b(1-b)=\tfrac14+58p-850p^2.
\]
Reversed active pairs have conditional limit at least \(1-b\) because of cyclic triangles using vertices from either endpoint class, and default or inactive pairs have limit at least \(2(1-b)^2\) from the two template completion classes. Both exceed \(q(p)\) on the relevant interval: \(b\le1/8\), and \(q(p)\le q(1/128)<7/8\). The conditional concentration and the density concentration follow as in Song §5.2: distinct third vertices use disjoint pairs of fresh independent orientations; one orientation affects at most \(n-2\) triples. The limiting codegree fraction is \(q(p)/6\).

With \(d(p)\) the limiting density the exact terminal defect times 36 is
\[
 G(p)=36(2/7-d(p))=\tfrac1{28}+174p-1989p^2+7787p^3.
\]
Indeed the edge-rule enumeration in units of the cube of one class size gives \(36d=\tfrac14+6a(1-a)+6b(1-b)+6(1-a)(1-b)+3((1-a)(1-b)^2+ab^2)+(1-a)^3+a^3+3(1-a)b^2+a^3\). Collect terms to get \(G=\tfrac1{28}+6(a+b)+3a^2-12ab+3ab^2-a^3\). The exact direct orientation enumeration checks the density formula at 64 distinct rational parameter values.

## 2. Certificate for all parameters, not a grid bound

Let \(M=31963/10000\). After positive denominator clearing, \(Mq(p)^2-G(p)\) has sign equal to that of
\[
 P(p)=734964-364256704p+50995507136p^2-1446780966400p^3+10345783840000p^4.
\]
Partition the interval into 128 equal pieces. For each \(i=0,\ldots,127\), substitute \(p=(i+x)/16384\) and compute the five Bernstein coefficients of \(12\cdot16384^4\,P((i+x)/16384)\) in degree four. These are integers; their minimum is exactly \(14687432109631021056>0\). To reproduce, for power coefficients \(u_k\) of the scaled polynomial the coefficient at index \(j\) is \(\sum_{k\le j}u_k\binom{j}{k}/\binom4k\). Bernstein basis functions on \(x\in[0,1]\) are nonnegative and sum to one. Hence the inequality covers the whole continuous interval. At the endpoint \(M q(1/128)^2>9/7\) by exact integer subtraction (numerator \(21015611118400\) with the normalizing denominators in the replay).

Take the largest \(k\) with \(x=6^k c<1/4\). Then \(x\ge1/24\). If \(x<q(1/128)/6\), pick \(p\) solving \(q(p)=6x\); \(q\) is increasing. For finite order, use a slightly larger parameter for slack, take the order to infinity, and then decrease the parameter. Otherwise use cyclic triangles of a fair random tournament, with limiting density and codegree fraction \(1/4\). Its deficit \(1/28\) is at most \(Mx^2\) by the endpoint check. Place the selected terminal in every leaf of the \(k\)-level balance construction of Song, allowing rounding of sizes. Crossing pairs have limiting codegree at least \(2\cdot6^{-k}>c\); each level divides the deficit by 36. This proves the claimed bound for all \(c\).

## 3. Exhausted alternative default orientations in one specified model

Keep the six-class template, exactly a perfect matching of inactive pairs, the same one- and two-class rules, and require every template triple to be eligible at zero active reversals: all-active template triples must be default cyclic, and the two active arcs of an inactive template triple must make a directed path. Of the 15 matchings and 4,096 orientations per matching, **20** satisfy these requirements. Under the 60 automorphisms of \(J\) they are a single orbit; a replay enumerates every matching, assignment and permutation.

For each of those 20 rules, retain the default template triples and the fixed one-/two-class rules. None admits any additional three-class orientation flag with exactly one active reversal: each such flag has a four-vertex orientation already containing enough mandatory triples to make that flag forbidden. This test permits both orientations of inactive pairs separately. The replay also verifies that Song's 84 flags admit no single added flag even without that one-reversal restriction. These are exact exclusions for the fixed local-rule model, not barriers to correlated random orientations, changing mandatory flags, larger templates or unrestricted hypergraphs.

Consequently under these mandatory rules the best first-order deficit change for a common same-class codegree increment has slope 3 in the normalized \(G\)-vs-\(q\) plane. Each active arc is in two template triples, lost to its first-order reversal, and contributes one first-order gain in the two-class terms. Thus the loss is the sum of rates to first order. The smallest incident-rate sum at a class is at most one third of the total (mean over six classes); equal incident sums attain the slope. This clarifies why merely changing small reversal rates gives a modest gain.

Run `node verification/replay.js` for the exact flag, algebra, degree and Bernstein checks. The best exact public comparator found remains Song's stated 3.2; the improvement is about 0.116%, and the actual optimum coefficient is unknown.
