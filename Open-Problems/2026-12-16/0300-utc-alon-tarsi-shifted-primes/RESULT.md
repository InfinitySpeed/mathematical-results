# Two shifted-prime certificate ranges

**Computational result, 2026-12-16.** Using Juenemann's sufficient criteria, the classical even-order Alon–Tarsi conjecture holds for every order \(n=p+3\) with prime \(10^6<p\le1\,200\,000\), and every order \(n=p+5\) with prime \(300\,000<p\le330\,000\). These are **14,440** and **2,407** exact nonzero certificates, respectively, beyond the two source scan cutoffs. The general conjecture, the first remaining orders in our baseline ledger, and the known \(p+3\) exception at order 59,732 are not settled. No literature priority is inferred. Of the orders certified, 10,393 and 1,352 respectively are not covered by the explicitly compared older lanes (p±1, the practical 2p range, and for p+5, the published p+3 range). Other results could cover some of them.

## Three-layer replay
Use Theorem 1.1 of [Juenemann](https://hexagonmath.org/2611.01286v1). For \(n=p+3\), Wilson's theorem gives the normalized digit
\[
D_n/p^3\equiv -72(4K_6(p)-5)\pmod p.
\]
The two complete scans choose primes by sieve and trial division respectively, and compute \(K_6\) by backward Horner and forward factorial accumulation. They match byte-for-byte, with no exception in either new subinterval. A third route follows from
\[
K_6(p)=-\sum_{k=0}^{p-1}\frac{(-6)^k}{k!}\pmod p
\]
by Wilson's theorem: replace \(j\) by \(p-1-k\) in the defining sum. The third route agrees on 1,227 controls below 10,001 and at 59,729. The latter remains exceptional: \(K_6(59729)=44798\bmod 59729\). The raw sum's value modulo \(59729^2\) is 707176429, but the paper's criterion does not identify that lift with the next determinant digit. For example, \(D_{1000006}/1000003^3\equiv841866\).

## Five-layer replay
Theorems 7.13–7.14 in the same paper give the ordinary series \(H\), the nonzero condition \(S_5(p)\), and \(D_{p+5}/p^3\equiv24S_5(p)/5\). For verification, one evaluator uses the author's polynomial ODE for \(H\). The other starts at the closed form, not its derivative elimination. Let \(G(u)=\Phi_0(u/(1+6u)^3)\), \(T=G/(1+6u)^{15}\), and \(B=(1-12u)/(1+6u)^{12}\). From the coefficient identity \(\Phi_0-x(\theta+5)\Phi_0=24\) one derives
\[
u^2(1+6u)T'=(1+u-138u^2-1080u^3-2592u^4)T-24B.
\]
Indeed \(x'/x=(1-12u)/(u(1+6u))\), and differentiating the denominator adds the term \(-90u^2T\). With coefficients of negative index zero, this yields
\[
T_k=(k-2)T_{k-1}+(6(k-2)+138)T_{k-2}+1080T_{k-3}+2592T_{k-4}+24B_k.
\]
The known polynomials \(N_A,N_B\) then give \(H_i=[u^{i+10}](N_AT+N_B/(1+6u)^{15})/48\). No divisions by an index divisible by \(p\) occur; the binomial arrays for the fixed inverse powers use Pascal addition. The evaluators agree for **every** coefficient required at every prime in the extension. A separate literal binomial expansion agrees on all 27 Table 2 controls, including residues \(41\bmod89\) and \(20\bmod113\). The older zero at 4787 is reproduced, not removed; \(4792\) was already covered by Glynn. For example, \(D_{300012}/300007^3\equiv101715\). Both five-layer routes rely on the same public pairing theorem and do not independently prove it.

## Reproduction
See [verification instructions](verification/README.md) and [the hypothesis ledger](hypotheses.md). Nonvanishing suffices for the stated orders; no broader claim about the full sequence or the novelty of the original criteria is made.
