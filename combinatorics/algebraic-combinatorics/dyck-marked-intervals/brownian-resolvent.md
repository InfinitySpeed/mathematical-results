# Independent Brownian proof via a step-potential resolvent

We prove the continuous occupation-independence statement directly, without using the lattice result or an invariance principle. This is also an exact joint Laplace transform identity at arbitrary bridge length.

Let V(x)=a for x≥0 and V(x)=b for x<0, where a,b≥0. Write K_t^V(x,y) for the Feynman–Kac kernel of Brownian motion with potential V, i.e. the Gaussian transition density times the Brownian-bridge expectation of exp(-int V). The density depends continuously on t>0,x,y: couple the bridges by linear endpoints plus sqrt(t) times a fixed standard bridge, whose zero-level crossing set has Lebesgue measure zero almost surely for each fixed pair of endpoints; use dominated convergence. We use only bounded potentials. For r,t>0 define the nonnegative marked density
    M^V_{r,t}(d) = int_0^r int_R K_s^V(0,x) K_t^V(x,x+d) K_{r-s}^V(x+d,0) dx ds.
The three factors are the weighted prefix, marked interval and suffix. Dividing by r g_{r+t}(0) gives the weighted density of increment d over a uniform nonwrapping interval of duration t in a Brownian bridge of total duration r+t. This is just the Markov property and Feynman–Kac weighting. In the unweighted case the convolution of the prefix and suffix is g_r(d), independent of s, so
    M^0_{r,t}(d)=r g_t(d)g_r(d).
Here g_t is the normal density of variance t.

We will show for every r,t>0,d∈R,
    M^V_{r,t}(d) = M^0_{r,t}(d) * (1/(b−a)) int_a^b exp(−c(r+t)) dc.    (1)
If a=b use the continuous limit. Once (1) holds, take a=0 and b≥0. If A_- is the amount of time the bridge spends below zero, the Laplace transform exp(-b A_-) inside the marked increment density is the Laplace transform of an independent uniform random variable on [0,r+t]. Uniqueness of Laplace transforms proves independence and uniformity. The increment itself is normal with variance tr/(r+t).

## Resolvent computation

For positive Laplace parameters z,w let R_z^V(x,y)=int_0^infty e^{-zv} K_v^V(x,y) dv. Then the double Laplace transform of M with respect to r,t is
    Phi(d)=int_R R_z^V(0,x) R_w^V(x,x+d) R_z^V(x+d,0) dx.
This is Tonelli's theorem followed by convolution over the two unmarked lengths. By symmetry in x,y it suffices to treat d≥0.

Define positive square roots
    rho=sqrt(2(z+a)), sigma=sqrt(2(z+b)),
    gamma=sqrt(2(w+a)), delta=sqrt(2(w+b)),
    K_z=2/(rho+sigma), K_w=2/(gamma+delta),
    A=rho+gamma, B=sigma+delta.
On each open half-line the Green function obeys the constant-coefficient ordinary differential equation for (z+V−(1/2)∂²)R. The decaying solution, continuity across zero and the unit delta derivative jump give
    R_z^V(0,x)=K_z exp(−rho x) for x≥0,
    R_z^V(0,−x)=K_z exp(−sigma x) for x≥0.
For i,j≥0,
    R_w^V(i,j)= (exp(−gamma |i−j|)−exp(−gamma(i+j)))/gamma
                  + K_w exp(−gamma(i+j)).
Indeed the first term is the killed half-line Green function by reflection, the last term restores the required boundary value. Analogously for both points negative use delta; across zero use K_w exp(−delta i−gamma j), i,j≥0. These elementary Green functions can also be verified by applying the differential operator and derivative jump (bounded decaying solutions are unique).

Integrate for x≥0, x≤−d, and −d<x<0. Put
    P_a=1/(2 rho gamma)+(K_w−1/gamma)/(2(rho+gamma)),
    P_b=1/(2 sigma delta)+(K_w−1/delta)/(2(sigma+delta)).
The cross integral is (exp(−Bd)−exp(−Ad))/(A−B). Thus
    Phi(d)=K_z² [exp(−Ad)(P_a−K_w/(A−B))
                       +exp(−Bd)(P_b+K_w/(A−B))].
This formula holds at d=0 as well: the single common point of the half-lines has measure zero and the cross term cancels. Assume a≠b for algebraic manipulations. We claim
    K_z² [P_a−K_w/(A−B)] = 1/[(b−a)rho(rho+gamma)].
To verify, combine terms in P_a:
    P_a=(2rho+gamma+delta)/[2rho(gamma+delta)(rho+gamma)].
Using (sigma²−rho²)/2=b−a, multiplying the claimed identity by K_z^{-2} and 2rho(gamma+delta)(rho+gamma) reduces to
    2rho+gamma+delta+4rho(rho+gamma)/(B−A)
      =(rho+sigma)(gamma+delta)/(sigma−rho),
or equivalently
    2(rho+gamma)/(B−A)=(gamma+delta−sigma+rho)/(sigma−rho).
Since delta²−gamma²=sigma²−rho², we have
    B−A=(sigma−rho)(gamma+delta+sigma+rho)/(gamma+delta).
After substituting, the last equation is
    2(rho+gamma)(gamma+delta)=(gamma+delta+rho)^2−sigma².
Expansion proves it, again using delta²−gamma²=sigma²−rho². The coefficient of exp(−Bd) is the corresponding swapped version with minus sign. Therefore
    Phi(d)=[Q(b)−Q(a)]/(b−a),
where for c≥0, rho_c=sqrt(2(z+c)), gamma_c=sqrt(2(w+c)) and
    Q(c) = −exp(−(rho_c+gamma_c)d)/[rho_c(rho_c+gamma_c)].

For homogeneous potential V≡c, direct integration over the line gives
    Phi_hom(c) = exp(−(rho_c+gamma_c)d)(d+1/rho_c)/(rho_c² gamma_c).
By differentiating Q(c) observe that Q'(c)=Phi_hom(c): rho_c'=1/rho_c, gamma_c'=1/gamma_c, and
    [1/{rho_c(rho_c+gamma_c)}]' = −1/(rho_c³ gamma_c).
The latter follows from 1/[rho_c(rho_c+gamma_c)]=(gamma_c/rho_c−1)/(2(w−z)) for w≠z and continuity for w=z. Thus
    Phi(d) = (1/(b−a)) int_a^b Phi_hom(c) dc.
For homogeneous constant c the kernel is just e^{-ct}g_t, so Phi_hom is the double Laplace transform of e^{-c(r+t)} M^0_{r,t}(d). Apply uniqueness of the double Laplace transform on nonnegative locally integrable functions to obtain (1) almost everywhere in positive r,t for each d.

For exact pointwise scope, M^V_{r,t}(d) is continuous for r,t>0: rescale s/r into (0,1); on an interior compact split range continuity follows from the continuous kernels with integrable Gaussian domination, and near either split endpoint the contribution is bounded by its s-length times g_t(d)g_r(d) since K≤g. Hence the almost-everywhere identity is everywhere. The case a=b is immediate, and negative d follows by reversing the bridge (same potential-time integral and negated increment). This establishes (1) for all stated parameters. ∎

The discrete proof therefore provides an all-finite combinatorial result and the continuous Brownian theorem has two independent routes (the discrete scaling limit and the direct Feynman–Kac argument).
