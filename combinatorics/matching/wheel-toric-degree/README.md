# Quartic generation for matching polytopes of even-rim wheels

Let $W_d=K_1\vee C_{d-1}$ denote the wheel on $d$ vertices. The result proved here is

$$
\omega(I_{\mathcal M(W_d)})=4
\qquad\text{for every odd }d\ge5,
$$

where $\mathcal M(W_d)$ is its matching polytope and $\omega$ is the largest degree of a minimal homogeneous binomial generator of its toric ideal.

The new upper bound holds for every edge-replication multigraph of an even-rim wheel and every proper edge-coloring palette: any two colorings are connected by steps changing at most four color classes. It follows from a decomposition into two bipartite palettes, alternating-path transfers, and a duplicate-hub construction for full-cycle transfers.

This supplies the odd-order case of [Mori–Motomura–Ohsugi–Tsuchiya, Conjecture 6.7](https://doi.org/10.1112/mtk.70099), whose sharp lower bound was already known. Combining it with [Kuroki–Ohsugi, Theorem 1.1](https://arxiv.org/abs/2612.45005v1) gives degree two for even-order wheels and degree four for odd-order wheels. It also gives the exact degree for suspensions of graphs of maximum degree at most two.

- [Proof and references](PROOF.md)
- [Computational verification](verification/README.md)

The proof is analytical; the finite experiments are independent checks of its constructive steps, not substitutes for the proof. External mathematical review is welcome.
