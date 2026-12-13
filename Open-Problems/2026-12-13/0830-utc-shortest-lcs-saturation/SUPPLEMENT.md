# Two consequences and exact near-threshold controls

## A local decision certificate for equality

One need not count or enumerate LCS outputs to certify that a given pair saturates. For a state of two tails \(x',y'\) and proposed LCS length \(r\), set \(a'=|x'|-r,\ b'=|y'|-r\). Reject negative parameters. If a deficit is zero, accept precisely if the whole shorter tail embeds in the other (including the empty word). Otherwise reject \(r=0\). Strip equal leading symbols, lowering \(r\) by one per match. At a leading mismatch require the crossed next symbols \(x'_0=y'_1,\ x'_1=y'_0\), and recursively require both branches that make the corresponding one deletion and one forced match. Memoize suffix states.

The necessity is the saturated mismatch and common-head argument in [the main proof](PROOF.md). For sufficiency, both recursively accepted branches have exactly the desired maximal length and their accepted optimal outputs start with different forced symbols. Thus the usual mismatch union contains exactly the Pascal sum of their multiplicities, and cannot contain a longer word. The base case is trivial. Optionally a conventional LCS-length table can reject a proposed suffix length before the Boolean test and allow caching only by the two suffix indices. This is a separate equality recognizer rather than a numerical evaluation of a count that may be exponentially large.

## An explicit large family one letter below the binary threshold

For \(d\ge2\) take equal input length \(4d-3\) and designate the target common length \(u=3d-3\). Take \(x\) alternating from 0, and let \(y\) start with 1 and have \(2d-1\) alternating runs of lengths \(1,2,\ldots,2\) (the **last** run is now double). This pair has LCS length exactly \(u\) and precisely
\[
 {2d-1\choose d}+{2d-2\choose d-2}
       ={2d\choose d}-{2d-2\choose d-1}
\]
distinct LCSs.

Indeed \(g(y)=2d-1\) for the function \(g\) in the main proof. After \(d-1\) deletions, \(g\ge d\), incompatible with the slack \(d-1\) in \(x\) for an output of length \(u+1\). After \(d\) deletions, an embeddable output needs \(g\le d\). All deletion sets choosing one symbol from each of \(d\) distinct runs satisfy this and yield \(\binom{2d-1}{d}\) distinct outputs. Deleting the final double run in full and then deleting once from each of \(d-2\) other distinct runs reduces \(g\) by only one on the final double run rather than by two, but still attains \(g=d\). These give another \(\binom{2d-2}{d-2}\) distinct outputs. Within either type the changed run lengths and endpoint symbols recover the choices; the two types have different final symbols.

No embeddable output can delete an entire internal double run. Perform the two deletions in that run first; with both original neighbors still present, the first deletion lowers \(g\) by one and the second joins two equal symbols, raising \(g\) by one. The other \(d-2\) deletions can then lower \(g\) by at most \(d-2\), leaving \(g\ge d+1\). Thus the two enumerated types are the only possibilities for the displayed pair. This is a general lower bound on the best pair, not a proof of its global optimality.

## Exact binary finite values one or more letters below saturation

Let \(I\) be the largest number of distinct longest common subsequences of two binary words of equal length \(n\) and deficit exactly \(d\). Two complete enumeration engines agree at the following targets:

| \(d\) | \(n\) | \(I\) | Universal binomial at eventual saturation |
|---:|---:|---:|---:|
|2|5|4|6|
|3|9|15|20|
|4|11|26|70|
|4|12|36|70|
|4|13|50|70|

The first engine uses a binary bit-parallel LCS-length filter and then an exact suffix-count union recursion with overlap subtraction. The second uses a deterministic earliest-symbol extension on every pair and independently obtains both its length and multiplicity, with no bit-length filter. Common complementation and reversal preserve both counts and levels; the second engine additionally permits exchanging the inputs and explicitly chooses the lexicographically least first member under these symmetries. Each engine considers a representative of every orbit. Exact-length reconstruction at radius \(d\) and admissibility distance at least \(d\) have the same maximum: distance above \(d\) contributes zero outputs. At \(d=4,n=13\) the displayed alternating construction is globally optimal by these finite checks; it is not globally optimal at \(d=3,n=9\), where it gives 14 rather than 15. The data also disprove a first tempting Catalan-gap extrapolation: the losses one letter below threshold are \(2,5,20\), not \(2,5,14\).

These controls are independent of the all-parameter theorem about first saturation.

