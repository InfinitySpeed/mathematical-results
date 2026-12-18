# Structural reductions for Conjecture 8.3

Use Sikora–Kuc Corollary 4.5, Theorem 1.6, and the usual Fibonacci recurrence, with phi=(1+sqrt(5))/2.

## Proper strong components
A regular tournament of positive order is strongly connected: if a cut has all arcs from its first side to its second, the mean outdegree within the whole tournament on the first side exceeds that on the second by exactly half its order. Thus every regular set stays inside one strong component. For a root in a proper strong component of size s<n, the public rooted bound gives R_v(T)<=phi^(s-1)<=phi^(n-2)<=F_n. For totals at even n, take any nontrivial all-arcs ordered partition, sizes a<=b. Their parity agrees. For a=1, R(T)<=1+L_b<=2F_(b+1) since F_b>=1. For both odd with a>=3, R(T)<=2L_b<=2F_(b+3)<=2F_(a+b). For a=2 use 2+sqrt(5)F_b<=2F_(b+2) (direct at b=2, and F_(b+2)>=2F_b at b>=4). For both even with a>=4, use 2 sqrt(5) F_b<=2F_(b+4)<=2F_(a+b). Hence neither conjectural bound can fail on nonstrong tournaments.

## Transitive modules
Let M be a k-vertex transitive module (each outside vertex has the same relation to all of M), and let S result by replacing it by one representative w, so m=n-k+1. Every regular set uses at most one vertex of M: within its intersection with M, all vertices get the same contribution from outside, while their internal outdegrees are distinct. Therefore R(T)=R(S)+(k-1)R_w(S); for any root in M, R_v(T)=R_w(S). For an outside root v, the exact formula is R_v(T)=R_v(S)+(k-1)R_(v,w)(S), using the doubly rooted count.

For even n and k>=3 these identities give a strict total bound R(T)<2F_n: R(T)<=phi^(m-1)(phi+k-1). For k>=3, (2/sqrt(5))phi^k-(phi+k-1)>=4/sqrt(5)-phi>0.17, since the left side strictly increases as k increases. The correction (2/sqrt(5))phi^(-n-m+1) is at most (2/sqrt(5))phi^(-4)<0.14. Use Binet's formula at even n. The inside-root claim follows for k>=2 from phi^(m-1)<=phi^(n-2)<=F_n. For an outside root and k>=6, use R_v(T)<=k phi^(m-1)<=phi^(n-2)<=F_n (k<=phi^(k-2) by the base k=6 and induction). If k=2 and the rooted conjecture holds at m=n-1 odd, the total bound follows from L_m+F_m=2F_(m+1).

## Largest nontrivial size
For even n, at most two deletions leave a regular (n-1)-tournament. In fact when deleting v gives one, each other vertex of outdegree n/2 points to v, and every vertex of outdegree n/2-1 receives an arc from v. Therefore two deletable vertices cannot have the same original degree, and in the presence of two such vertices each has one of those two degrees. (Each is present when deleting the other.) A carousel attains two, as follows from the cycle matching formula or by deleting two endpoints of a matching edge in the odd carousel completion.

These arguments use only published bounds and elementary decompositions; no priority claim is made for them. They do not settle any unrestricted all-order assertion.
