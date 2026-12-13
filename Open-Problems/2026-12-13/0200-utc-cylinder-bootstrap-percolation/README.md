# Three-neighbor bootstrap percolation on cylinders

Let $f(m,n)$ be the smallest number of initially infected vertices that eventually infect all vertices of the simple graph $C_m\square P_n$ under the deterministic threshold-three rule, for circumference $m\ge3$. This is the cylinder, not a torus or a random percolation threshold. It is [Bushaw–Clifton, Question 3.2](https://arxiv.org/html/2608.06133v2#S3).

## Results

- **All circumferences:** $f(m,1)=m$, $f(m,2)=m+[m\text{ odd}]$, $f(m,3)=\lceil3m/2\rceil$, $f(m,4)=\lceil(5m+2[m\text{ odd}])/3\rceil$, and $f(m,5)=2m+[4\nmid m]$.
- **All lengths:** exact formulas for circumferences 3 through 9 below. Circumference 4 has slope $3/2$, strictly above the elementary counting slope $4/3$; its formula and those for lengths at most three have elementary proofs. The other lines are supported by exact finite certificates.
- **Two unbounded dimensions:** the ordinary counting lower bound is exact for every circumference divisible by 6 and every even path length. It is also exact for circumferences divisible by 8 when the length is 2 modulo 6, or is 5 or 11.
- **Every fixed circumference:** the exact sequence of minima is eventually affine-periodic, with an explicit finite algorithm to find a certificate. This is not a single closed formula in both dimensions; arbitrary circumference and length together remain open.
- **Universal lower bound for $n\ge2$:** $f(m,n)\ge\lceil (m(n+1)+2[m\text{ odd}])/3\rceil$.

Brackets indicate 0 or 1. The following table is for $n\ge2$; $n=1$ is the trivial separate case.

| Circumference | Exact number |
| --- | --- |
| 3 | $n+2$ |
| 4 | $\lfloor3n/2\rfloor+1+[n=3]$ |
| 5 | $\lceil(5(n+1)+2)/3\rceil$ |
| 6 | $2n+2+[n\text{ odd}]$ |
| 7 | $\lceil(7(n+1)+2)/3\rceil+[n=3]$ |
| 8 | $\lceil8(n+1)/3\rceil+[n=3]+[n\ge17\text{ and }n\equiv5\pmod6]$ |
| 9 | $3n+4+[n=3]$ |

Scope and prior art: [dated literature check](STATE-OF-THE-ART.md), [hypothesis ledger](HYPOTHESES.md). The comparison is against the open question and the elementary counting baseline, not a claim about registered publication priority.
