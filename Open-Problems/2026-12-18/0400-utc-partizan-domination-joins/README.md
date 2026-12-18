# A normal–misère separation on joins in the domination game

On every graph with disconnected complement, the **normal partizan** game has a polynomial-time winner test (even with an arbitrary set of vertices already dominated). In contrast, **impartial misère** domination is PSPACE-complete even with a universal vertex, and with any prescribed fixed fraction of universal vertices strictly below one. These conclusions concern a single board, not disjunctive sums of such boards. See the [literature baseline](STATE-OF-THE-ART.md).

## Normal partizan game

Let U be the undominated vertex set. Let A(x) be the closed neighborhood of x. A move x is available to the player if the player's colors permit it and U intersects A(x). The exact winning test for the player to move is:

* There is an eligible legal x for which R=U minus A(x) is empty; **or**
* there is an eligible legal x with nonempty R, and no opponent-eligible y has R contained in A(y).

For necessity, if neither applies, every legal first move has an immediate finishing reply (and if none is legal the mover loses). For sufficiency, partition into the nonempty components of the complement. These are join parts, with every possible edge between distinct parts. After x, R lies within x's part. By assumption the opponent cannot finish immediately, so in particular the opponent has no eligible vertex outside that part. Every vertex outside it is therefore eligible to the original mover: each vertex is A-only, B-only, or shared. If the opponent has no legal reply the mover wins; otherwise some subset of R remains, and the original mover finishes using any outside vertex. Thus a winning move guarantees victory within three plies; a losing move can always be answered by immediate victory. Test all x,y against U in cubic time using ordinary adjacency queries, or check masks in O(n² ceil(n/w)) word operations given the masks. This includes all nontrivial connected cographs and all complete multipartite graphs with at least two nonempty parts.

The join hypothesis is necessary for this rule as stated: on three isolated vertices colored B,A,A, Bob starts. His only move leaves two Alice-only vertices. Alice cannot finish in one move, but Bob has no second legal move and loses. The unrestricted recursion verifies this failure.

## Misère game with arbitrarily many universal vertices

In the impartial misère game a player unable to move wins. Given a nonempty input graph G, take its join with a clique of k>=1 new vertices. Any legal move on a new universal vertex immediately dominates the entire board and **loses**. Any original opening move dominates all the new vertices and otherwise has precisely its old effect. Thereafter original moves remain legal exactly when they newly dominate an original vertex. A universal move is either unavailable if none remains undominated, or still an immediate loss. On a nonterminal impartial position some original move is legal (play any undominated original vertex). Therefore adding all these immediate-loss options never changes the winner, on the initial board or after any original move.

This is a polynomial many-one reduction from the published [PSPACE-complete impartial misère game](https://doi.org/10.1016/j.jcss.2025.103751). Space membership follows by depth-first evaluation of at most |V| turns. For any fixed 0<c<1, choose k>=c|V(G)|/(1-c) to ensure at least fraction c of vertices are universal. The same proof with polynomial padding shows hardness with only O(N^epsilon) nonuniversal vertices for any fixed epsilon>0 (choose an integer padding exponent large enough). Since shared eligibility includes the impartial game, the restricted hardness also applies to the partizan misère game. It does **not** assert that adding shared universal vertices preserves arbitrary partizan misère colorings.

## Independent checks

The normal tester compares the formula with literal minimax at every dominated subset on all 327 labeled join graphs through order five, with all 74,151 colorings across these graphs, plus 120 larger random joins. Across all modes of the test harness, 4,812,816 position queries ran. For misère, a separate oracle checked apex invariance on all 33,867 labeled graphs through six vertices and all 2,131,018 post-opening dominated subsets, plus each initial board. Exhaustive finite tests are not the complexity proofs. No claim of priority beyond the literature search.
