# Exact global maximizing endpoints in 27 cases of Erdős 692

For each indicated n, the following is the **unique integer open endpoint m** maximizing the density of integers having exactly one positive divisor in (n,m), compared with **every** integer m≥n+2.

| n | m | n | m |
|---:|---:|---:|---:|
|2|6|3|8|
|26|54|39|80|
|27|54|40|80|
|28|54|41|84|
|29|62|42|84|
|30|62|43|90|
|31|64|44|90|
|32|68|45|92|
|33|68|46|93|
|34|74|47|98|
|35|74|48|98|
|36|74|49|104|
|37|75|50|104|
|38|80|||

For example, the maxima for n=2 and 3 are 13/30 and 38/105. Cambie already computed 38/105 and showed nonunimodality; the certificate here addresses global maximality. For n=50 the peak is 32574777858500930502406251541954560/130020185010707584825210178558531243 at m=104. The general optimum remains open. See [the dated literature gate](STATE-OF-THE-ART.md); Duong's prior reported classification through 25 is credited, not counted here. Searches for a prior global n=26…50 classification did not surface one. This is not a categorical priority claim.

## Exact decomposition
Pass to the closed integer cap M=m−1. For a random residue, the required capped p-adic valuations are independent by CRT. Split potential divisors into those composed of primes ≤n and those with a larger prime. In the small-prime part let S0,S1 be the probabilities of exactly zero or one divisor in (n,M], and S0,d be the mass contributing to S0 with least present small prime d (d=∞ if none). Put
[
 P(M)=\prod_{n<p≤M}(1-1/p),\qquad
 R_d(M)=\sum_{\substack{n<p≤M\\pd>M}}\begin{cases}1/p,&p^2≤M,\\1/(p-1),&p^2>M.\end{cases}
]
Then δ0=P(M)S0 and δ1=P(M)[S1+Σ_d S0,d R_d(M)]. Indeed two present large primes already give two divisors. When exactly one p is present and the small-prime count is zero, p is allowable alone iff no second p-power fits as a divisor (if p²≤M require valuation one) and no p times a small-prime divisor fits (iff pd>M). If the small-prime count is one, no large prime can be present. The displayed summands are the appropriate probabilities divided by 1−1/p. For finite M, to recover S0,d, subtract successive probabilities of avoidance with the first j small primes absent. Each is a small-prime product times an exact avoidance calculation on the remaining divisors.

If M≥n², S0,d is constant: the full small-prime part s of the sampled integer has no divisor >n in the range iff s≤n, since the first member >n of a prime-multiplication chain is ≤n². Its mass at a fixed s is K/s, K=∏_{p≤n}(1−1/p). In that range S1 cannot increase. If M≥n³ it is also constant: along a chain a second divisor >n, if necessary, occurs by n³ (when the full core is at most n³ it is already entirely in range). Exactly one divisor >n is equivalent to s>n and s/P⁻(s)≤n. Thus S1=K times the sum of 1/s over that finite set, evaluated by writing s=p t with least prime p, t≤n and p t>n.

## All-endpoint certificates
1. For n=2,3 scan through m=44,282 respectively. At those endpoints the exact δ0+δ1 bound is already strictly below the candidate. Verify each density by capped prime valuation and an independent one-power-at-a-time recurrence, with direct periodic counting on the short controls. Exactly 319 endpoint values compared, no tie.
2. For n=26…35 exact sweep through m=100; for n=36…50 through m=150; 2,275 densities and both kernels agree. Then use 281 closed blocks joining the sweep to m=n²+1. For a block [a,b] use Duong's inclusion bound δ1(n,m)≤δ1(n,a)+δ0(n,a)−δ0(n,b), since any single hit at m either was a hit at a or arose from no hit at a and a hit by b. Both exact kernels reproduce the bound's endpoint inputs.
3. For closed cap blocks [A,B] with n²≤A≤B, use P(A)[S1(n²)+Σ_d S0,d Σ_{max(n,floor(A/d))<p≤B}1/(p−1)]. Increasing M only decreases P and S1; replacing 1/p by 1/(p−1) is an upper bound. There are 924 such blocks ending at T=2,000,000 or 8,500,000, according to n. Everything is rounded upward with integer arithmetic. A second dyadic fixed-point method uses a separately generated prime list and the quotient of a global product prefix by an exact small-prime product.
4. For all M≥T, δ1(n,M+1)≤δ0(n,T+1)+δ1(n,T+1): a later single hit implies at most one hit at T. Bound the right-hand side by the same prime bound at A=B=T, adding S0, and optionally use the exact stabilized S1 since T>n³. Every certified tail is strictly below the corresponding peak. The smaller trial cap 5,000,000 did not certify n=47; no claim was inferred from that failure.
5. The three closed ranges share endpoints; strict bounds after the initial sweep make every listed maximum unique, not just locally maximal. For real m the corresponding result concerns the open/closed plateau (m−1,m], not a unique real number.

Reproduce with Node: `node verify.js`. It prints the exact winning fraction and coverage counters. `node verify.js --small` checks the 2 and 3 cases only. All coefficient and density comparisons are integral. No reliance on floating-point timing, random trials, or derivative sign extrapolation.
