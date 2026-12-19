# Root prescriptions in tournament cycle factors

## Statement and scope

Let $f(k,s)$ have the meaning of Cheng–Wang, [§4, Conjecture 4.1](https://arxiv.org/html/2612.27675v1#S4). Here a cycle factor has exactly (k) labelled directed cycles of specified orders at least three, and (s) distinct specified vertices belong to their respective cycles. All clauses about arbitrary tournaments below require sufficiently large order for fixed (k).

1. For (k\ge 2) and (1\le s\le k), $f(k,s)\le k+10s-1$. If the specified vertices form a module (each outside vertex sees all marked vertices in the same direction), (k+9s) suffices. The latter remains true if at most (2^{-k}n/(1000k)) outside vertices have both an incoming and an outgoing arc to the marked set.
2. If (t) specified cycles have orders bounded by a constant fixed before (n), remove them first. If (k-t\ge 1), the sufficient connectivity is (k+\sum_{i\,\mathrm{short}}(n_i-1)+10(s-t)-\mathbf1_{s>t}). In particular, if all (s) rooted cycles are triangles, (k+2s) suffices. No comparison for the unbounded or unrooted cases is claimed from this clause.
3. In **every locally transitive tournament**, any feasible rooted packing of (k) vertex-disjoint directed triangles extends to every list of lengths. Feasibility is independent of the list. This admits an exact capacity and Hall test for transitive blow-ups of any locally transitive skeleton.
4. For the **five-block Cheng–Wang lower-bound construction** with the two adjacent middle bags (U,V) each of size at least (k), the exact criterion is
   $
   \max(0,k-|S|)\le\min\{|A|,|B|,|A|+|B|-r_A-r_B\}.
   $
   Here (r_A,r_B) count the designated vertices in the named bags. For this host class the worst-case connectivity threshold is **exactly** (k+\lfloor s/2\rfloor) for (k\ge2), with no asymptotic qualification on the criterion itself. The lower examples are the published ones, not claimed as new.

Clause 1 saves **one unit in general**, not a factor of ten. Clause 4 reaches the known general lower bound only on its extremal family. Neither proves the unrestricted (k+s) conjecture. The shortest-path, reservoir, and final gluing arguments are credited to Cheng–Wang; the change is in which separator losses are necessary and in their accounting. The locally transitive characterization by forbidden (W_4,L_4) is standard (see [Coregliano](https://arxiv.org/abs/1503.04124)); [Bang-Jensen–Guo–Yeo](https://www.sciencedirect.com/science/article/pii/S0012365X99001983) concerns two disjoint rooted triangles, without our exact spanning length claim.

See [proof](proofs/PROOF.md), [ledger](hypotheses.csv) and [replay](verification/check.js).
