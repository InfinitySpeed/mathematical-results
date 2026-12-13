# Erdős–Straus: denominator restrictions and certified search barriers

These are scoped results about 4/p as a sum of three positive unit fractions. The conjecture remains open. The central computations reproduce particular candidate families, not a new verification record. Standard Type I and II parametrizations are due to earlier work; see [Elsholtz–Tao](https://arxiv.org/abs/1107.1010) and [Dahan, v2](https://arxiv.org/abs/2608.24035v2). The six classes in this dossier are 1, 121, 169, 289, 361, 529 modulo 840.

## Sharp Type II upper endpoint

In a Type II solution the two other denominators are multiples of p. Write the solution as (hab, p h a t, p h b t), with positive integers a≤b coprime. This follows by reducing the ratio of the two p-multiples. With x=hab and c=4x−p, the equation is equivalent to c=(a+b)/t: indeed coprimality from p/4<x<p/2 gives gcd(c,x)=1, and the original rational equality forces the two reduced factors to divide x and c to divide their sum. Conversely substituting these three denominators verifies the identity directly. Put P=hat; then (4P−1)b=pt+a and c=x/P+a/t.

If P≥T then c≤x/T+T. For a≤T this is direct; for a>T use c≤x/a+a, with a≤sqrt(x) and x/u+u decreasing for T≤u≤sqrt(x). Thus x≤(Tp+T²)/(4T−1). For P=1, p would be 2 modulo 3. For P=2, its possible residues modulo 7 are 3, 5 and 6. All are excluded in the six classes; T=3 proves x≤(3p+9)/11. Equality follows for primes p≡8401 (mod 9240) by taking (h,a,t)=(1,3,1), b=(p+3)/11. This progression has infinitely many primes by Dirichlet, and b is coprime to 3. For P=3, p is 7, 8 or 10 modulo 11. P=4 gives residues 7, 11, 13 or 14 modulo 15 after requiring gcd(a,t)=1; all are excluded in the six classes. If P=3 is also excluded then T=5 gives x≤(5p+25)/19.

By enumerating the small products P and directly checking all reconstructed fractions, there are exactly four of the 20,513 primes up to 10^7 in the six classes with no Type II solution at P≤128. Their exact first products are 624, 187, 180 and 129 for primes 2031121, 5214049, 5309329 and 9822409, respectively. All other primes in this sample have a witness at P≤128. Run `node type-ii-depth.mjs`.

## Candidate-family results

- [Binary shifts](binary-shifts/README.md): exact fixed-denominator quotient tests, with 15,484 of 20,513 hard primes covered up to 10^7.
- [Affine cover](affine-cover/README.md): binary shifts supplemented by divisors of Ap±1, A≤7, cover the tested hard primes through 50,000,000.
- [Exact obstruction to that cap](affine-cap-counterexample/README.md): the first prime that escapes this particular bounded recipe is 78,773,209. Its 33 tested denominators are all impossible, but the prime admits a decomposition at a different shift. Includes a complementary exact search with unbounded A.

An affine **shift** c is possible only when c divides p+εu, where u=(p+c)/s, s=Ac−ε divides p+c, and ε=±1. Consequently a family with c/p tending to a positive constant whose reciprocal is not an integer has affine-invisible c for all sufficiently large p: u is bounded, so (p+εu)/c cannot be integer. For example take p=7849+9240n, q=158+186n, x=14q and c=999+1176n. The identity (x,110q,385pq) is an exact Type I decomposition; the progression contains infinitely many primes, all from the six classes. No c in this progression is binary because c+1≡6 modulo 7. These are missed solutions, not missed primes: other denominators for the same p can still work.

## Upper endpoint for both types

The separate [upper-end gap](upper-end-gap.md) excludes a window of width about 0.49 sqrt(p) below p/2 for any decomposition in the six classes. It contains an equality witness and an analytic proof.
