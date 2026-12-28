# Products of infinite continued fractions whose even digits are two

Explicit arithmetic families extending the known sufficient condition for positive rational targets. The unrestricted real problem is open.

## Source and priority

Richard Skarka and Ondřej Turek, [Representing numbers as sums and products of continued fractions with special partial quotients](https://arxiv.org/html/2612.39172v1), §5 third question, ask about fixed alternate digits r>1. [Matthew-Eucaristo, Q219](https://github.com/Matthew-Eucaristo/math-problems/blob/4f921c39127bb347a210658e1dc5337595db5ef0/problems/fixed-parity/README.md) already gives rational decidability, nonuniversality for other parities/parameters, a dense family at r=2 of positive reduced rationals with numerator not divisible by 8, and finite tests. We restrict new claims to explicit families extending that sufficient condition. Their finite-state solver and their quadratic pairing trick in §4 (a=1 in Lemma 2 below) are prior art, explicitly credited.

Let E consist of infinite simple continued fractions [a_0;a_1,2,a_3,2,...], a_0 any integer, all later digits positive integers. Let B be their fractional parts, hence E=Z+B. Let C be the numbers [0;2,n_1,2,n_2,...]. Their exact recursive descriptions are
    C={1/(2+b):b in B}, B={1/(n+c):n>=1,c in C}.
Both sets consist of positive irrationals in (0,1). The main new result is that every positive rational with reduced numerator 8 is a product of TWO POSITIVE elements of E. Other positive rational families cover all integers and infinitely many denominators at every numerator divisible by 8. All negative rational targets with reduced absolute numerator divisible by 8 are products of one positive and one negative element of E.

## 1. Shared quadratic tail

For u,v positive integers, put U_u(t)=1/(2+1/(u+t)). The fixed point c in (0,1) of U_u U_v belongs to C, with period 2,u,2,v. The matrices of U_u and U_v are [[1,u],[2,2u+1]] and [[1,v],[2,2v+1]]. Their product gives the equation
    c^2+v c-K=0, K=((2u+1)v+u)/(4(u+1))=(2v+1)/4-(v+1)/(4(u+1)).
For positive integral K we may take u=v=2K, namely c=[0;2,2K,2,2K,...].

Let p/q>0 be reduced and p≡sigma mod q, where sigma=+1 or −1. Put A=1, B=(p−sigma)/q, K=pq, n=q, m=Bq+2pq. With c as above define
    f=A+sigma/(m+c), g=B+sigma/(n+c).
For sigma=+1 these are positive E numbers. For sigma=−1 these are strictly positive magnitudes, while −f,−g are negative E numbers. In both cases their product is p/q. Indeed T=1/q and p/q=AB+sigma T. Expanding (f g−p/q)(m+c)(n+c) and dividing by −sigma T gives
    c^2+[m+n−(A+B)/T]c+mn−(A m+B n+sigma)/T.
The coefficient is 2pq and constant −pq by n=q,A=1 and ABq+sigma=p. This proves the identity. All positive integers have positive factors by taking q=1,sigma=+1. The minus case is not asserted to produce positive factors.

### Positive arithmetic families with numerator divisible by 8

Write p=8s, q odd, gcd(p,q)=1. Suppose odd d≥1,M'≥3 satisfy
    kappa=2s d M'−q>0, kappa divides s(d+M'), s(d+M')/kappa≥2.
Put n=(M'−1)/2,h=(d−1)/2,v=n+h,m=q+h,u=s(d+M')/kappa−1. These are integers with u,v,m,n≥1. The preceding fixed point has K=q/p−nh: indeed 2v+1−4K=d M'−4q/p=kappa/(2s), and the defining fraction (v+1)/(2v+1−4K)=u+1. Then
    (1/(m+c))(p+1/(n+c))=p/q,
by expansion using c^2+v c−K=0, m=q+h and v=n+h. Both are positive E. Choosing d=1,M'=2n+1,q=4sn+2s−1 gives kappa=1,u=2s(n+1)−1. Thus for every numerator p=8s, an entire arithmetic progression q=4sn+2s−1, n≥1, works. These denominators are odd and coprime to p. The criterion is sufficient, not necessary.

## 2. Reciprocal quadratic pairing and another positive family

Let M≥2 be an integer, delta=M−sqrt(M^2−1). Then 0<delta<1/M, delta^2−2M delta+1=0 and 1/delta=2M−delta. Fix rational a>0 and a'=1/(4a). Assume M/(2a) and 2aM are integers ≥2. Set n_a=M/(2a)−1,n_a'=2aM−1, and
    w_a=1/2−a delta, w_a'=1/2−a' delta.
Both w are in (0,1/2) since M≥4a,4a'. Now
    1/(1/w_a−2)=1/(4a delta)−1/2=n_a+w_a'.
The symmetric identity holds after exchanging a,a'. Therefore w_a=U_{n_a}(w_a') and w_a'=U_{n_a'}(w_a), so both are in C with alternating periodic digits. This generalizes the a=1 trick of the existing Q219 note.

Let N=M−1,z=1−delta. Then z^2=2N(1−z) and 1/z=1+z/(2N). Thus v=z/N=[0;N,2,N,2,...] in B, and g=z/2=1/(2+v) in C.

Take p divisible by 8, q odd coprime to p. If N≥1 satisfies
    a=pq/(4N) a positive integer, 2a divides N+1, N+1≥4a,
use M=N+1 in the lemma. The second integrality condition is automatic. Put K=p/2 (even),
    b=1/(q+g) in B,
    b'=1/(Kq+K/2+a−1+w_a) in B,
    c=1/(2+b') in C.
Writing e=1−q b=z/(2q+z), we have
    1/b'=Kq+(K−1)/2+a z=Kq/z+(K−1)/2=p/(4e)−1/2.
Hence c=1/2−e/p and q b−p c=1−K. Use gcd(p,q)=1 to choose m≥1,i≥0 with p m−q i=1−K (increase by q,p). Then (i+b)/(m+c)=p/q; i+b,1/(m+c) are both positive E. This is a further sufficient condition, not a general positive theorem.

### Complete numerator-eight row

For p=8 and q odd:
- q=1: all-integer theorem.
- q≡1 mod4, q≥5: first family with s=1,n=(q−1)/4.
- q≡3 mod4, q≥7: second family with N=q,a=2,M=q+1 multiple4 and M≥8.
- q=3: the preceding M≥4a inequality fails, so use the following exact positive periodic witness.

Let L(t)=t/(1+t),R(t)=t+1. First positive factor: prefix RLLL, period RRLLLLLLRRLLRRLLRRLLLLLL. Second: prefix RRL, period LLLLLLLLLLLLLRRLLLRRLRRLLLRR. All R-runs after the initial integer prefix have length two, both letters recur, so these are positive infinite E numbers. Prefix acts first on the outside. Their period matrices are [[6209,968],[2880,449]] and [[209,480],[2808,6449]], prefix matrices [[4,1],[3,1]] and [[3,2],[1,1]]. For a period [[a,b],[c,d]], its positive fixed point is the derivative-positive root of c t^2+(d−a)t−b=0. Applying prefix transformations and clearing the squared denominator yields
    P(X)=11448 X^2−22848 X+10432,
    Q(Y)=−3912 Y^2+22848 Y−30528,
with both selected roots derivative-positive (determinant-one Möbius transformation). Direct identity:
    9 X^2 Q(8/(3X))=−24 P(X).
At the chosen positive X the derivative on the left is negative, forcing Q'(8/(3X))>0. Hence 8/(3X) is the chosen Y and the product is 8/3. This establishes the endpoint independently of finite-state search. The four cases prove every positive reduced rational with numerator 8 has positive factors.

## 3. Negative rational products: every absolute numerator divisible by eight

Separate signed-target theorem, not a positive answer. Write p=8s,q odd coprime to p. Set a=s/q,M=4sq, so M/(2a)=2q^2,2aM=8s^2; the quadratic pairing applies. Choose n≥1 with q | 2n+1 and a(2n+1)≥2, e.g. n=(q−1)/2+2q. Put
    b=1/(n+g) in B,
    b'=1/(a(2n+1)−1+w_a) in B,
    c=1/(2+b') in C.
Then 1/b'=a(2n+z)−1/2=p/(4q b)−1/2. This implies b'=4q b/(p−2q b) and c=1/2−q b/p, i.e. q b+p c=p/2. Set m=(q−1)/2+q≥1,I=3p/2; qI−pm=p/2, so
    (-I+b)/(m+c)=−p/q.
The numerator is negative E, reciprocal of m+c positive E. Thus all negative rationals with reduced absolute numerator divisible by eight are attained, with no finite restriction. The source emphasizes positive products, so this signed extension is not a substitute for the unresolved positive universality question.


## Verification and limits

Run `node explicit-quadratic-check.js` for 1,933 exact products, 22,217 digit checks and 27,469 recurrence steps. Run `node independent-period-check.js` to check 84 explicit rational witnesses by exact period polynomial identities (252 proportionality checks, 2,890 grammar checks). Both scripts were independently rerun. These finite cases overlap prior tests and are not claimed as individually new; the general statements follow from the analytic identities.

The source's unrestricted problem remains open at r=2. Matthew-Eucaristo's prior theorem for 8 not dividing p and rational decision algorithm are credited above, including the finite-state technique and reciprocal pairing. See [Dong, Dupont, O'Dorney and Waitkus](https://arxiv.org/pdf/2409.15480v1#page=8) for related finite transducers, as cited by that prior work, and [Turek's publication list](https://prf.osu.eu/kma/ondrej-turek/78083/) for earlier research on bounded/equal even digits. Targeted searches by source ID, author, exact numerator condition and GitHub/Zenodo did not reveal the same general families; priority remains provisional.
