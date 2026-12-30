# Stability of the globally optimal reticulation density and component structure

Let m=n-1, C_4=44^(1/4), and let W be the sum of w_v=a_v/2+b_v-1 over all components other than (a,b,j)=(4,1,1). Let H count external reticulations whose two endpoints have type (4,1,1) and do not belong to a four-parallel-edge bundle between those endpoints.

There exist absolute constants strictly less than 1; explicitly,

d(N) <= C_4^m (999/1000)^W (999/1000)^H.

In particular
d(N) <= C_4^m (999/1000)^((2/3)|r-3m/2|).

Any sequence of RV networks whose displayed-tree counts have asymptotically optimal exponential rate C_4 must therefore have r/m->3/2, W/m->0, H/m->0. Apart from o(m) resource, its components are type (4,1,1) and are paired via four parallel external reticulations. This is a stability statement about the normalized component skeleton, not a unique classification of the original network.

Proof. Repeat [SHARP_EXPONENT.md](SHARP_EXPONENT.md) with active meaning (a,b,j)=(3,1,1),(4,1,1),(5,1,1), and use theta_3=(104/105)^2, theta_4=(704/729)^(1/4), theta_5=1, sigma=481/500. The same edge comparisons hold: for the mixed 3/5 edge, its loss factor 104/105 equals sqrt(theta_3). Other row comparisons remain valid. The local nonactive means are <= sigma^w times the baseline; the only additional cases j=0 in degrees 3,4,5 have mean 1 and strictly stronger bounds. The tail maximum (8/9)^(1/3)<481/500. Put A=C_4/18^(1/3). The weighted active-type-4 ratio is exactly A^w; for a=3,5 the ratio is <=A^w*(999/1000)^w. The nonactive effective ratio, compensating missing active penalties by theta_3^{-a/2}, is at most (sigma/theta_3)^w <= A^w*(999/1000)^w. All comparisons are exact by raising to positive integer powers. Additionally every ordinary 4/4 edge not in a four-parallel bundle has penalty at most 832/841 <= (999/1000)*theta_4, by the earlier table. Multiply these refinements of the sharp-exponent proof to obtain the first bound.

For each component r_v=a/2+j, w=a/2+b-1>=1/2, and 0<=r_v<=w+1<=3w. Hence |r_v-3w/2|<=3w/2; the difference is zero for type (4,1,1). Summing gives |r-3m/2|<=3W/2, proving the second bound. The number of active degree-4 incidences meeting other component types is at most twice their resource W, while the H edges account for all remaining degree-4 incidences not belonging to four-edge bundles. Thus the vanishing normalized W,H has the stated structural implication.
