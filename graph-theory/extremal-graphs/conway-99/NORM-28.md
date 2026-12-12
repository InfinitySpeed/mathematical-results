# Forced shells of integer eigenvectors

**Signed supports.** [The second identity](#5-at-least-557-pairs-with-unit-entries) forces at least **557 antipodal pairs** of integer $-4$ eigenvectors with entries in $\{0,1,-1\}$ and 9, 12, 13 or 14 vertices of each sign. Every sign support induces a triangle-free graph.

**Theorem.** Suppose a strongly regular graph with parameters (99,14,1,2) exists, with adjacency matrix $A$. There are at least **238** distinct $x\in\mathbb Z^{99}$ with
$$Ax=-4x,\qquad x^T x=28.$$
Both signs count. One can choose all these vectors in one lattice where every mutual inner product is divisible by seven. The statement has no hypothesis on the automorphisms, the number of grids, or the rank modulo seven.

The proof uses the maximal extension and the nine translates in Cinna Davis's [level-seven construction](https://github.com/1337isnot1337/conway-99/blob/main/research/eigenlattices/level_seven.md) and [nine-coset argument](https://github.com/1337isnot1337/conway-99/blob/main/research/eigenlattices/nine_cosets.md). We give the needed lattice facts below. The coefficient identity comes from two auxiliary binary forms and residues at the two cusps. Run `python norm28_check.py` for the integer arithmetic in the identity. The existence question remains open here.

## 1. Lattices

The matrix equation $A^2+A=12I+2J$ and the trace give multiplicities 1, 54 and 44 at 14, 3 and $-4$. Write $E$ for the last eigenspace and $P$ for its orthogonal projection. Then
$$7P=3I-A+J/9,\qquad p_i=\sqrt7 P e_i,\qquad w_i=\sqrt7 p_i.$$
Put $K=\sqrt7 P\{b\in\mathbb Z^{99}:3\mid\sum b_i\}$, $H=\sqrt7 K^*$. Testing against coordinate differences and $3e_i$ gives $H=E\cap(\mathbb Z^{99}+\tfrac13\mathbb Z\mathbf1)$. The formula for $7P$ shows $K$ even. The norm of $x=b+t\mathbf1\in H$ is $b^Tb-99t^2$, an integer, even since $3x$ is integral with sum zero. Also $x=P b$ with $3\mid\sum b_i$ gives $7K^*\subseteq K$.

Hence the discriminant of $K$ is a quadratic space over $\mathbb F_7$. Enlarge $K$ by a maximal totally isotropic subspace to an even lattice $V$. Its discriminant is anisotropic of dimension at most two. The dimension cannot be one by a determinant congruence. An even Gram matrix of size $2m$ and odd determinant has determinant $(-1)^m\pmod4$. Indeed split off odd off-diagonal pairs over $\mathbb Z/4$, whose determinants are $-1\pmod4$, and repeat on the even orthogonal complement. Here $m=22$, excluding 7. Determinant one is impossible for a positive definite even unimodular lattice of rank 44 by the signature congruence modulo eight. Thus $\det V=49$. Put $U=\sqrt7 V^*$. Then $\det U=7^{42}$, $\sqrt7 V\subseteq U\subseteq H$ and $U$ is even (alternatively use evenness of $H$).

Define
$$U_0=U\cap\mathbb Z^{99},\quad V_0=\{y\in V:\sqrt7 y\in\mathbb Z^{99}\},\qquad U_j=U_0+jw_i,\quad V_j=V_0+jp_i.$$
The choice of $i$ is immaterial by the coordinate differences in the definition of $K$. Both sublattices have index three because $3p_i\in K$ and $3w_i$ has residue $1/3$. The translates have period nine, and the original lattices are the unions of classes $0,3,6$. Write $N_{d,j}$ for the number of $x\in U_j$ with $d=9\|x\|^2/2$. Negation allows representatives $0\le j\le4$. The corresponding indices in $U_j,V_j$ have residues $8j^2,5j^2\pmod9$ by pairing with $w_i,p_i$. For $U_0$, the pairing with $w_i$ is $7x_i$. For $V_0$, the pairing with $p_i$ is $\sqrt7 y_i$.

The $V_j$ coefficient at index $d$ equals $N_{7d,j}$. In fact $\sqrt7 V_j\subset U_j$, and subtracting $jw_i$ does not change divisibility of the index by seven. For $x\in U_0$ with index divisible by seven, $x/\sqrt7\in V^*$ has even norm, hence vanishes in the anisotropic discriminant group. In particular vectors counted by $N_{126,0}$ are in $\sqrt7 V_0$.

For $1\le j\le4$ the coordinates in $U_j$ lie in $\mathbb Z+j/9$ and sum to zero. Rounding them as evenly as possible gives the index lower bounds $44,77,99,110$. For $U_0$ the first positive index is at least 63. Indeed a coordinate of absolute value at least two demands opposite mass at least eight, hence squared norm at least 18. Otherwise both signs occur $s$ times, and each positive site sees at least four negatives. Counting common neighbors of negative pairs gives $6s\le 2\binom{s}{2}$.

## 2. Two binary gluings

For $Q(X,Y)=aX^2+bXY+cY^2$ put $B=\begin{pmatrix}2a&b\\b&2c\end{pmatrix}$ and $T=(\mathbb Z^2,B)$. Use either row.

| Auxiliary | $a$ | $b$ | $c$ | $v$ |
|---|---:|---:|---:|---|
| 1 | 1 | 1 | 16 | $(2,-4)$ |
| 2 | 4 | 1 | 4 | $(1,1)$ |

Here $\det B=63$, $Bv\equiv0\pmod9$ and $Q(v)\equiv9\pmod{81}$. Define $S=\{s\in T:Bs\equiv0\pmod7\}$. This has index seven. Glue
$$L=\bigcup_{j\bmod9} U_j\oplus(T+jv/9),\qquad
M=\bigcup_{j\bmod9} V_j\oplus(S/\sqrt7+4j\sqrt7 v/9).$$
The residues of half-norms cancel on each side, so these lattices are even. For the second side use $Q(s)\equiv0\pmod7$ for $s\in S$. The determinants are $7^{43}$ and $7^3$. We have $M=\sqrt7 L^*$ by determinants and pairing. Indeed the only possible fractional terms in the pairing divided by $\sqrt7$ come from the two translating vectors. They sum to $28/9+8Q(v)/81$, an integer. In particular the levels divide seven. We also use the unaugmented pair $(L,M)=(U,V)$ as auxiliary 0.

Write $F$ for the theta series of $L$, with weight polynomial 1 for degree $h=0$. In degree $h=2$ on the two binary gluings take the harmonic polynomial
$$D(X,Y)=2(2aX+bY)^2-4aQ(X,Y)$$
at **nine times** the auxiliary coordinates. Harmonicity follows by taking the Laplacian in the metric $B$. Use $G$ for the corresponding series of $M$, evaluating $D$ at **nine times $\sqrt7$** times the auxiliary coordinates. Thus all the polynomial evaluations are integral.

## 3. The residue computation

Use $q=\exp(2\pi iz)$ and $W_k f(z)=(\sqrt7 z/i)^{-k} f(-1/(7z))$. By the standard harmonic theta transformation and Poisson summation, $F$ is holomorphic on $\Gamma_0(7)$ of weight $w=22+\mathbf1_{\{\mathrm{aux}>0\}}+h$ and character $\chi_{-7}^w$, with
$$ W_w F=(-1)^{h/2}7^{-10-h/2}G.$$
The factor $7^{-10}$ is $7^{\operatorname{rank}(L)/4}/\sqrt{\det L}$ in both cases. The additional $7^{-h/2}$ accounts for the chosen scaling of the mark in $G$.

Put $k=2-w=3g+t$ with $0\le t<3$, $D_0=2g$. Write $\theta=\sum_{a,b\in\mathbb Z}q^{a^2+ab+2b^2}$. For a pole order $p$ use
$$f_{-p}=\theta^t\eta(z)^{7g+4p}\eta(7z)^{-4p-g}.$$
This is a weakly holomorphic form of weight $k$ and character $\chi_{-7}^k$ by the eta quotient criterion. The two exponent sums weighted by the cusp widths are $-24p$ and $24(D_0+p)$, and $\theta$ is the weight-one theta series of determinant seven fixed by $W_1$. The eta inversion formula gives $W_k f_{-p}=7^{D_0+2p}f_{D_0+p}$.

Now $F f_{-p}\,dz$ is a differential with possible poles only at the two cusps. The zero sum of its residues gives
$$[q^0]F f_{-p} - (-1)^{h/2}7^{D_0+2p-10-h/2}[q^0]G f_{D_0+p}=0.$$
The minus sign uses $W_2 f(z)=-f(-1/(7z))/(7z^2)$. Only orders up to 14 on the first side and up to 2 on the second side occur. Combine these equations with the multipliers below and divide by 2592.

| Auxiliary | $h$ | $p=14$ | $p=13$ | $p=12$ |
|---|---:|---:|---:|---:|
| 0 | 0 | 0 | -288 | 0 |
| 1 | 0 | -72 | -648 | -2088 |
| 1 | 2 | 1 | 0 | 0 |
| 2 | 0 | -36 | -324 | -612 |
| 2 | 2 | 2 | 0 | 0 |

For a binary auxiliary mark $(X,Y)$ the index contribution is $Q(X,Y)/9$ on the first side and $Q(X,Y)/63$ on the second. Negated classes give a factor two except at class zero. In the unaugmented pair retain classes $0,\pm3$. The script [norm28_check.py](norm28_check.py) expands the series, sums these terms and checks the following identity by integer arithmetic. Write $R=N_{63,0}$.

$$\begin{aligned}
N_{126,0}+356+32R={}&62N_{44,1}+36N_{53,1}+28N_{62,1}+16N_{71,1}\\
&+9N_{72,0}+8N_{77,2}+11N_{80,1}+5N_{81,0}\\
&+6N_{86,2}+4N_{89,1}+2N_{90,0}+4N_{95,2}\\
&+6N_{98,1}+N_{99,0}+2N_{99,3}+N_{104,2}\\
&+N_{108,3}+N_{110,4}.
\end{aligned}$$

## 4. Counting the compulsory points

The 99 distinct $w_i$ contribute to $N_{98,1}$. Each $r$ counted by $R$ has seven positive and seven negative unit entries. At every positive site $i$, $w_i-r$ also contributes to $N_{98,1}$, since $w_i\cdot r=7$ and $r^2=14$. Its unique maximum coordinate is $19/9$ at $i$, whereas the maximum of $w_i$ is $28/9$. Thus all $7R$ additional vectors are distinct and recover their ordered input $(r,i)$. The identity gives
$$N_{126,0}\ \ge\ 6(99+7R)-356-32R=238+10R.$$

All vectors on this shell are in $\sqrt7 V_0$, proving the claimed mutual divisibility. This also supplies at least 119 antipodal pairs.

## 5. At least 557 pairs with unit entries

There is a second consequence which excludes all large coordinate magnitudes. Write $S_s$ for the number of $x\in U_0$ with $s$ positive ones, $s$ negative ones and all other coordinates zero. Then
$$2S_{14}+S_{13}+S_{12}+2S_9\ \ge\ 2228+52R.$$
In particular there are at least 557 antipodal pairs with $s\in\{9,12,13,14\}$, regardless of $R$.

Use exactly the residue calculation of §3 with the following replacement multipliers, still dividing by 2592.

| Auxiliary | $h$ | $p=14$ | $p=13$ | $p=12$ |
|---|---:|---:|---:|---:|
| 0 | 0 | 0 | -144 | 0 |
| 1 | 0 | -117 | -1053 | -5013 |
| 1 | 2 | 5 | 0 | 0 |
| 2 | 0 | -18 | -162 | -306 |
| 2 | 2 | 1 | 0 | 0 |

This gives the second identity checked by the script.

$$\begin{aligned}
2N_{126,0}+N_{117,0}+N_{108,0}+2N_{81,0}+544+60R
={}&168N_{44,1}+84N_{53,1}+98N_{62,1}+56N_{71,1}\\
&+8N_{72,0}+32N_{77,2}+42N_{80,1}+14N_{89,1}\\
&+3N_{90,0}+28N_{98,1}+8N_{99,3}+4N_{108,3}\\
&+2N_{110,4}+4N_{119,4}.
\end{aligned}$$

For any of the four shells on the left, $|x_i|\le\sqrt{28P_{ii}}=\sqrt{112}/3<4$. If $x_i=3$, then $w_i-x\in U_1$ has index $d+98-63x_i=d-91\le35$, impossible. Negation deals with $-3$. Hence a vector which fails the unit condition has at least one entry of magnitude two.

A flag $(x,i)$ with $x_i=2$ corresponds bijectively to a flag $(y,i)$ with $y=w_i-x\in U_1$, index $d-28$ and $y_i=10/9$. Write $y=a+\mathbf1/9$. Then $\sum a_i=-11$ and its index is
$$44+9\sum_i a_i(a_i+1)/2.$$
Every $10/9$ entry uses one unit of the sum and every summand is nonnegative. For $d=81,108,117$, allowing both signs therefore discards at most $2N_{53,1},8N_{80,1},10N_{89,1}$ vectors respectively. For $d=126$, write $N_{98,1}=99+7R+F$ as in §4. The 99 distinguished points have no $10/9$ entries. Each of the $7R$ translates consumes three units at its $19/9$ entry, leaving at most three. The $F$ others have at most six. Thus at most $42R+12F$ vectors are discarded from $N_{126,0}$.

After subtracting these upper bounds with their respective weights, all remaining terms on the right are nonnegative apart from the constant and root corrections. The lower bound is
$$28(99+7R+F)-544-60R-2(42R+12F)=2228+52R+4F.$$
Dividing by four accounts for the largest weight and for opposite signs.

For each resulting pair, call its supports $P_+$ and $P_-$. They have the same size $s$. Each vertex of either support sees four more vertices of the opposite sign than of its own. Every vertex outside sees equal numbers of both. Within one support a triangle is impossible. Indeed for a positive triangle $T$ the vector $\sum_{i\in T}w_i-x$ belongs to $U_3$ and has index $126+d-189=d-63<99$. The same argument applies after negation. These constraints do not require locating an automorphism or a rook grid.

