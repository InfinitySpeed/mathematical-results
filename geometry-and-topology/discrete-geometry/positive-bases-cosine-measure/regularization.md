# Main generalized result: exact regularization and finite-defect decision

This extends the facet-group structural theorem. The convex-predecessor special lemma is already in EvidencePress Section 8, and is NOT claimed as new. Main candidate novelty lies in the kernel-facet grouping, exact regularization, and finite-defect compression. Priority provisional.

## 1. Exact regularization, every n+k positive basis

For each facet group G_j and core W from core-reduction.md, define d'_i = c_j + sqrt(1-||c_j||^2) e_ji, where e_ji are vertices of a unit regular simplex in a new mutually orthogonal m_j-dimensional block E_j, each orthogonal to W. Keep the ungrouped normals d_i unchanged. This uses n=h+sum m_j dimensions and N=s+sum (m_j+1) vectors. All vectors are unit. Original c_j has norm strictly below 1 since it is a strict convex average of distinct unit normals.

The coarse family C={c_j} plus S positively spans W: it spans by definition, and the original strictly positive dependence projects to a strictly positive dependence with group coefficients (coordinate ratios fixed). Its ungrouped d_i are essential in the coarse family: if removing one still positively spans W, a strictly positive dependence of all remaining coarse normals lifts via p_ji to a dependence on all remaining original normals; these have full linear rank (the omitted d_i is in their span via original positive dependence). Contradiction. Hence there exists a witness l_i in W with l_i.d_i>0, l_i.d_t<=0 for other S, l_i.c_j<=0 for every group. Existence is strict separation from the closed finitely generated cone of other normals.

Any group vector in the new family is essential because removing it makes strictly positive dependence on its remaining regular-simplex directions impossible (their coefficients must all equal, because block projection has exactly one relation). Any ungrouped vector essential by projecting positive combinations to W. Thus the new family is a positive basis. The dimension and cardinality stay identical. In every core fiber x in Q the new polar is an orthogonal product of scaled regular polar simplices, with each fiber vertex norm contribution m_j^2(1-c_j.x)^2/(1-||c_j||^2). Consequently
  R(D')^2 = max_{x in Q}[ ||x||^2 + sum_j m_j^2 (1-c_j.x)^2/(1-||c_j||^2) ] <= R(D)^2.
Inequality follows the exact conditional variance calculation in core-reduction.md. Thus for maximal cosine measure one may restrict to this special regular-coupled family, without loss, for every dimension/size. This is stronger than direct-sum / convex-predecessor restrictions: it permits arbitrary admissible core coupling. In the construction one may choose any core data with q_j=||c_j||^2<1, unit shared d_i essential (witnesses), coarse positive span, and integers m_j>=1, subject to n=h+sum m_j and k=s+f-h>=1. Original facet incidence not needed for reverse; group vectors and shared ones are essential by the exact same argument.

## 2. Finite reduction for all fixed deficits r=n-k >=1

For n>=2r, the conjectured extremal squared radius is k+3r (r blocks of dimension2 and k-r of dimension1). Put q=f-k=h-s>=0, e_j=m_j-1, E=sum e_j=r-h-q>=0. So h<=r, s<=h, q<=r, #heavy m_j>1 <=E<=r. The constant
  B=k+3r-sum m_j^2 =3h+2q+E-sum e_j^2 <=3r
depends only on this discrete core profile, not n. (If h=0, direct sum bound already known; if B<=1 and h>=1, H at 0 or antipodal unit points suffices.) Define g_c(x)=(1-c.x)^2/(1-||c||^2)-1,
 H(x)=||x||^2+sum m_j^2 g_{c_j}(x).
A strict counterexample exists iff some legal regular-core model has max_Q H < B. In particular Q contains the unit ball. Set C=sum m_j^2 q_j/(1-q_j) >=0 and v=sum m_j^2 c_j/(1-q_j). Evaluation at a unit x opposite v gives
  1+C+2||v|| <= max H < B.
For all x in Q, with y=||x||,
 H(x)>=y^2-2||v||y+C.
For y>=B, y^2-(B-1)y>=B, impossible. Therefore Q is contained in the open ball radius B. Each distinct active crossing constraint (nonredundant facet of Q, duplicates counted once) has norm >1/B, so contributes >1/(B^2-1) to C; C<B-1. Hence fewer than (B-1)(B^2-1) active crossings; retain one representative per such facet, plus all heavy groups. This gives fewer than (3r-1)((3r)^2-1)+r retained groups. The core Q is unchanged by dropping inactive m=1 groups.

Let L=sum c_j over dropped groups. For every c of norm<1,
 g_c(x)+2c.x=[(c.x-||c||^2)^2+||c||^2(1-||c||^2)]/(1-||c||^2)>=0.
Thus strict counterexample implies
  Hred(x)=||x||^2+sum_ret m_j^2 g_{c_j}(x)-2L.x < B for all x in Q.
Shared witnesses l_i also satisfy l_i.L<=0. This is a finite real-algebraic system for h<=r, s=h-q, E=r-h-q, heavy e_j partition E, retained count bounded above, vectors d_i,c_j,L and separation witnesses. Unit constraints, norm constraints, strictly positive coarse dependence and span, witness inequalities, and universal inequality Hred<B on Q are semialgebraic (positive denominators). Use quantifier elimination, or finite vertex checks for convex Hred.

Conversely suppose this finite system has a solution with legal retained counts, B as above and all shared witnesses including L. Add M new m=1 groups with c=L/M. For sufficiently large integer M, the new constraints are redundant on compact Q, and c norms <1. Shared witnesses stay valid and coarse positive span persists; all new pairs have independent block directions. The dimension and cardinality increase with M, keeping r=n-k=h+q+E fixed (k=f'-q), and n>=2r can be ensured. Uniformly on Q,
  M g_{L/M}(x) -> -2L.x.
Because max_Q Hred<B strictly and Q compact, choose M sufficiently large to preserve strict inequality. More explicitly for R=max_Q||x||, delta=B-max Hred>0, choose integer M greater than max(2||L||,2R||L||, 6||L||^2(R^2+1)/delta, r+q+1); then added residual is bounded by 3||L||^2(R^2+1)/M using the displayed square identity and ||L||/M<1/2. This constructs genuine finite-dimensional positive basis contradicting the balanced bound. If L=0 add zero crossings. 

Hence for each fixed r, the infinite family of conjectures over every n with n-k=r is *decidable* by a finite semialgebraic feasibility problem bounded in size by r (plus finitely many n<2r, handled by standard finite-dimensional QE). No QE has actually been run to closure. This is not a proof of the full conjecture as r varies. There is an algorithm to compute a finite counterexample bound N(r): run QE on finite profile systems; if no solutions output 2r (and direct check lower n); if a solution exists obtain algebraic witness, compute exact maximum and radius of Q via its vertices, choose M above, and output n constructed. This is not an explicit practical bound.

For r=2, h<2 and all discrete types other than s=2,f=k are already settled by low-core theorem. For the exceptional h=2 type, all groups pairs, shared d1,d2 independent. Simplicial cone ray argument gives c_j=-a_j d1-b_j d2 with a,b>=0; thus core Q in z=(d1.x,d2.x) given z_i<=1, a_j z1+b_j z2>=-1. A single parameter rho=d1.d2 in (-1,1) specifies geometry. The exact special reduction is developed in the [deficit-two theorem](deficit-two.md).
