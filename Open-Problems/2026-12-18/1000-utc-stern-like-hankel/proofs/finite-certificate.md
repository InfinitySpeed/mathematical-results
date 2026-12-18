# Finite nonvanishing certificates from polynomial Euclid

We test an integer Hankel determinant by good reduction modulo a prime p. The method below needs quadratic rather than quartic aggregate work for all initial orders. It does not require the leading minors at preceding orders to be nonzero.

Fix N and put L=2N−1. If a_k=[x^k]xG₁(x), set F(y)=Σ_{k=0}^{L−1} a_k y^{−k−1} in F_p(y). For each n≤N the first 2n−1 moments of F are exactly the required coefficients, before any optional further truncation. Compute polynomial Euclid starting with y^L and y^L F(y) (the latter is polynomial). Whenever the current second remainder has degree e, the next nonzero partial quotient has degree d−e, d being the degree of the first remainder. Thus the corresponding continued-fraction denominator has degree L−e, the sum of all the successive quotient degrees. Every such order n=L−e≤N is certified.

**Why this suffices.** Write P/Q for the convergent of degree n, with gcd(P,Q)=1 from the continuant determinant identity. Its error QF−P is zero for the final exact convergent, or has Laurent degree −s, where s>n is the next denominator degree. This follows by expressing F through its next complete quotient θ and using the same determinant identity: the denominator of QF−P is θQ+Q_prev, of degree s. If H_n(F) were singular, there would be a nonzero polynomial v of degree <n for which the coefficients y^−1,…,y^−n of vF all vanish, since these coefficients are exactly the Hankel matrix times the coefficient vector of v. Let r be the polynomial part of vF; then
$$
 vP-Qr=Q(vF-r)-v(QF-P).
$$
The right side has strictly negative Laurent degree while the left side is polynomial, so both are zero. Coprimality gives Q|v, impossible. Nonvanishing modulo p implies integer nonvanishing. This proof only uses the normal-index sufficiency direction, not any inference of integer vanishing from an absent index.

The verifier independently generates the coefficients by the product and the Mahler recurrence, and takes the union of certified orders across primes. There is also a separate determinant-based validation of direct congruences at small orders.

## Independent minimal-recurrence test

The verifier can also use Berlekamp–Massey on the original coefficient stream, without polynomial Euclidean division. For the prefix of length 2n−1, its minimal linear complexity equals n if and only if H_n is nonsingular. If H_n is nonsingular, there is no recurrence of degree d<n (it would yield a nonzero kernel vector), while the n−1 equations for a recurrence of degree n have full row rank because their coefficient rows lie in H_n. Conversely a kernel polynomial of degree d<n defines a proper rational completion of degree at most d agreeing with the first n+d coefficients. If a degree-n minimizing recurrence exists for all 2n−1 coefficients, it also defines a proper rational completion of degree at most n agreeing with those first n+d coefficients. Their difference over a common denominator of degree at most n+d has Laurent degree ≤−(n+d+1), forcing equality. This would give a smaller recurrence on the entire prefix, contradiction. Here a degree-d recurrence corresponds to a monic denominator of degree d (equivalently a backward recurrence of length d with leading coefficient 1), including the case d=0 for the zero series.
