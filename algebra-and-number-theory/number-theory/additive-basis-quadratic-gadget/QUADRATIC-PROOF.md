# Exact quadratic-graph classification and peak bounds

For an odd finite field $K$ of size $q$, let $U$ be the union of at most three full graphs $y=f_i(x)$ with distinct polynomials of degree at most two, and let $r_U(h,t)$ count **ordered pairs of actual points**, not branch-labeled copies. A graph may be shifted independently in either summand: if $U_c=U+(0,c)$, then $r_{U_c,U_{c'}}(h,t)=r_U(h,t-c-c')$.

## The result

If $q\ge10100$, the minimum of $\max r_U$ among such sets satisfying $U+U=K^2$ is 16 when the characteristic is not 3 and 14 when it is 3.

More explicitly, for families with no linear branch and no opposite leading coefficients, coverage holds precisely when there are three distinct leading coefficients and, on writing $f_i(x)=a_i(x-u_i)^2+v_i$, the three vectors $(1/a_i,u_i,v_i)$ are in arithmetic progression with endpoint coefficients of opposite quadratic character. Every such cover has the stated sharp peak and a line containing six points. If there is a linear branch or an opposite pair, some target already has at least $q$ ordered representations; this cannot beat the optimum.

## Character patterns with exclusions

Let $\chi$ be the quadratic character, zero at zero. For distinct centers $c_1,\ldots,c_m$ and desired signs $\epsilon_i\in\{-1,1\}$, expand $\prod_i(1+\epsilon_i\chi(t-c_i))$ and sum over $t\in K$. For a squarefree monic product of odd degree $k$, the bound for the character sum is $(k-1)\sqrt q$; for even degree $k$ the bound is $(k-2)\sqrt q+1$. These follow from [Weil's bound](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/) on the curve $y^2=\prod(t-c_i)$: its smooth projective model has genus $\lfloor(k-1)/2\rfloor$, and one rational point at infinity for odd degree or two for even degree because the polynomial is monic. The singleton sums vanish. For $m\le6$ the total error is bounded by $98\sqrt q+31$, and for $m\le5$ it is bounded by $34\sqrt q+15$. Indeed for six centers the degrees 2,3,4,5,6 contribute $15,40\sqrt q,30\sqrt q+15,24\sqrt q,4\sqrt q+1$; the five-center version is analogous.

At the at most $m$ roots each integrand is at most $2^{m-1}$, and each additional forbidden target costs at most $2^m$. Outside roots the product is exactly $2^m$ on the desired pattern and zero elsewhere. Hence at $q\ge10100$ all six-center patterns occur with no additional exclusions; all five-center patterns also occur after excluding any 18 targets. For the first bound, $q-223>98\sqrt q$ at $q=10100$ and thereafter; the second follows immediately since $q>34\sqrt q+15+80+576$. The same conclusion with six exclusions is more than enough for three centers.

## Centers and the necessity of a complementary pair

For a branch pair $(i,j)$ with $A_{ij}=a_i+a_j\ne0$, completing the square for $f_i(x)+f_j(h-x)$ gives center
$$
C_{ij}(h)=v_i+v_j+\frac{a_i a_j}{a_i+a_j}(h-u_i-u_j)^2.
$$
This branch pair contributes $1+\chi(A_{ij})\chi(t-C_{ij}(h))$ solutions. A mixed unordered branch index pair is counted with weight 2 in the ordered count and a diagonal pair with weight 1. Labeled counts only overcount at intersection points and never lose a genuine representation. A linear branch alone has a constant sum for every $x$ at each fixed horizontal total; a pair of opposite quadratic coefficients likewise has a horizontal total at which the quadratic and the linear terms both cancel, yielding $q$ distinct ordered pairs at that target.

Choose $h$ outside accidental coincidences of nonidentical center polynomials. There are at most 30 bad $h$ values among the pairs of the at most six quadratics. If no equal-center group contains both character signs, choose one sign per center to kill every type; by the character-pattern lemma there is an uncovered target. Thus coverage forces an identically equal pair of centers with opposite character signs.

Equal leading coefficients cannot produce such a pair. If all coefficients equal, every type has coefficient $2a$; if two equal $a$ and the other is $b\ne a$, the three sets of types have distinct center leading terms $a/2,ab/(a+b),b/2$, and constant character within each group. Two branches cannot have a complementary pair either. With three distinct nonzero coefficients and no opposite pair, different diagonals have different leading terms; different mixed types have different leading terms by injectivity of $x\mapsto ax/(a+x)$; and a mixed center cannot have the same leading term as the diagonal of one of its own branches. Therefore only $C_{ij}=C_{kk}$ with all indices distinct can give a complementary pair. Equating coefficients in the displayed formula says exactly
$$
1/a_i+1/a_j=2/a_k,\qquad u_i+u_j=2u_k,\qquad v_i+v_j=2v_k.
$$
The ratio $(2a_k)/(a_i+a_j)=4a_i a_j/(a_i+a_j)^2$ shows the signs are opposite iff $\chi(a_i a_j)=-1$. Conversely, a complementary identity ensures coverage for every $h,t$; the two underlying quadratic branches provide the two character classes, including the shared center.

## Sharp peak, and sharp line intersection

Outside characteristic three, at most one of the three possible progression identities can hold, since two harmonic identities on distinct reciprocals would imply $3(1/a_i-1/a_j)=0$. The complementary mixed/diagonal pair has weighted contribution at most 4: off-center it is 2 or 4, at the center it is 3. The other four types contribute at most 12 in total. In characteristic three the progression identities either all hold or none holds; once coverage holds, exactly two pairs are complementary because the product of all three endpoint character products is $+1$. The remaining pair has equal signs and contributes at most 6, giving $4+4+6=14$.

Fix a generic horizontal total as above. At a target where no summand is a graph intersection, every labeled representation corresponds to exactly one actual representation. There are at most six graph intersection points, and each excludes at most three vertical targets at fixed $h$; the same excluded set handles either summand by symmetry. There are at most five distinct centers in a cover. Choose the sign realizing the maximum for each group independently, and avoid these at most 18 targets using the character-pattern lemma. This realizes exactly the stated peak.

At most six points of any affine line can lie on three quadratic graphs: each branch intersects a nonvertical line at most twice and a vertical line once. For the converse on any large nondegenerate covering triple, use a line $y=sx+t$. For each branch the line-intersection discriminant is $(b_i-s)^2-4a_i(c_i-t)$ when $f_i(x)=a_ix^2+b_ix+c_i$. Its center as a polynomial in $s$ has leading coefficient $-1/(4a_i)$, so choose $s$ where the three centers are distinct. Choose $t$ so all three discriminants are nonzero squares, avoiding the at most six intercepts making the line pass through a pairwise graph intersection. This realizes six distinct points.

## The explicit construction and the twist

Choose a nonsquare $w$ outside $\{-1,-3,-1/3\}$, omitting $-1/3$ from this exclusion in characteristic three. For $q\ge11$ a choice exists (also for $q=9$ in characteristic three). Tang's slopes, in the December paper's normalization, are
$$
a=1,\qquad b=w,\qquad c=2w/(1+w).
$$
They are distinct, nonzero, pairwise nonopposite and their reciprocals form an arithmetic progression; $a,b$ have opposite characters. This proves the peak bounds constructively independent of the large-field threshold. Take the same slopes with $u_i=0$ and $v_i=\lambda/a_i$ for a fixed $\lambda\ne0$. The center identities persist and there is no triple graph intersection: the $i,j$ graphs meet precisely when $x^2=\lambda/(a_i a_j)$, inconsistent with meeting a third slope at the same abscissa. Off the shared complementary center, an active diagonal type has two distinct ordered representations, or an active mixed type has two different first abscissae. At the center there is a diagonal pair and a mixed pair, and these cannot collapse to one without a triple graph intersection. Hence $r_U\ge2$.

In characteristic three take $\lambda$ to be a nonzero square. Write $a$ for the slope of the exceptional character, with $b,c$ of the other character. The branch of slope $a$ is disjoint from both other branches, and the latter meet only at the two points with abscissae $\pm r$, where $r^2=\lambda/(bc)$. The two complementary groups are diagonal $b$ plus mixed $a,c$, and diagonal $c$ plus mixed $a,b$. If either favorable mixed type has nonzero discriminant, it gives four ordered pairs: two different first abscissae and their reversals, which are distinct because the exceptional branch is disjoint. Otherwise each group supplies either a noncentral diagonal (two ordered pairs) or, at its center, a diagonal pair and a mixed unordered pair (three ordered pairs). A central group and a noncentral diagonal group are disjoint, since the central diagonal has equal summands and the central mixed pair uses the disjoint branch $a$. If both groups are central, the mixed pairs cannot coincide: the horizontal target must be $h=\pm2r\ne0$ for the shared diagonal, whereas the two mixed partners have abscissae $ah/(a+b)$ and $ah/(a+c)$, which differ for $h\ne0$. If there is no shared diagonal, it already supplies at least two pairs in addition to any one mixed pair. Finally, the two noncentral diagonal pairs can share ordered representations only at the sum of the two common points at $\pm r$. Their common ordinate is $-\lambda/a$ (using $1/a+1/b+1/c=0$); that target has $h=0,t=\lambda/a$ in characteristic three. Its $a,a$ discriminant character sees $(2a)(\lambda/a-2\lambda/a)=\lambda$ in characteristic three, hence it has two more ordered pairs on the disjoint branch. In every case $r_U\ge4$. These uniform lower bounds preserve the independent-shift property.
