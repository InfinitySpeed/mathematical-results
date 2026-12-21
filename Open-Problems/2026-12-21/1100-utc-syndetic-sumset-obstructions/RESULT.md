# Locally balanced obstructions to large summands

## Theorems

Let \(0<\varepsilon<1\) and \(H(N)\to\infty\). For any integer \(k\ge2\) satisfying
$$
 \rho_k=1-(1-1/k)k^{-1/(k-1)}<\varepsilon,
$$
there is an \(A\subseteq\mathbb N\) of **uniform interval density** \(1-\varepsilon\), with bounded additive discrepancy on all intervals, such that for every \(B\subset\mathbb N\) of size at least \(k\) and every \(C\subseteq\mathbb N\) with \(B+C\subset A\),
$$
 \liminf_{N\to\infty}\frac{|C\cap[1,N]|}{H(N)}=0 .
$$
This answers [Moreira–Versteegen Question 9.3](https://arxiv.org/html/2612.30790v1#S9). If \(H=o(N)\), the **least possible** cardinality \(k=k_{\min}(\varepsilon,H)\) in this question satisfies
$$
 k_{\min}(\varepsilon,H)\sim \varepsilon^{-1}\log(1/\varepsilon)
 \qquad(\varepsilon\downarrow0).
$$
The asymptotic lower bound holds even if only lower asymptotic density \(1-\varepsilon\) is demanded. Natural logarithms are used.

Question 9.5 also has an affirmative answer with **both parts syndetic, each of uniform interval density \(1/2\)**: neither colour has a run of three consecutive points, every interval has count discrepancy at most two, and for each two-point \(B\), the two maximal allowed sets of \(C\)-points have a simultaneous subsequence on which both ratios tend to zero. This does not resolve Questions 9.1, 9.2 or 9.4.

## 1. A span-independent local covering bound

Fix a \(k\)-point shape \(B\subset\mathbb Z\), a finite interval \(I\) split into blocks \(J\) of length \(L\), and consider translates \(c+B\subset I\). Choose each seed point in \(I\) independently with probability \(p\). Independently choose one uniform point in each translate. If a translate is not hit by a seed, add its chosen point. The resulting set \(D\) hits every translate, with no conditioning needed for coverage.

For a fixed block \(J\), let \(Z_J\) be the number of seeds in \(J\) plus the number of repair choices that land in \(J\) for missed translates, counting with multiplicity. Then \(|D\cap J|\le Z_J\). By linearity and independence of a repair choice from the seeds, and because every point of \(J\) lies in at most \(k\) considered translates,
$$
 \mathbb E Z_J\le L\,[p+(1-p)^k].
$$
The minimizer is \(p=1-k^{-1/(k-1)}\), with value \(\rho_k\).

The random inputs influencing \(Z_J\) are the choices \(c\) with \((c+B)\cap J\ne\emptyset\) (at most \(kL\)) and the seeds in \(J\) or any of those translates (at most \((1+k^2)L\)). Changing one choice affects \(Z_J\) by at most one; changing one seed bit affects it by at most \(k+1\), as a point lies in at most \(k\) translates. By the bounded-differences inequality, for every \(\eta>0\),
$$
 \Pr(Z_J>(\rho_k+\eta)L)
 \le \exp\left(-\frac{2\eta^2 L}{(1+k^2)(k+1)^2+k}\right).
$$

A given seed at \(y\) occurs only in blocks containing some element of \(\{y\}\cup(y+B-B)\), hence in at most \(1+k^2\) block events. A particular repair choice occurs in at most \(k\) events. Thus an event shares an input with at most \(L[(1+k^2)^2+k^2]\) other events (overcounting is fine). This dependency bound has **no dependence on the span of \(B\)** or on the number of blocks. Choose one \(L\) sufficiently large in terms of \(k,\eta\) so that the exponential bound times \(e(1+L[(1+k^2)^2+k^2])\) is at most one. The symmetric finite Lovász local lemma gives a hitting set \(D\) with \(|D\cap J|\le(\rho_k+\eta)L\) in **every** block. The ingredients are the standard [bounded-differences inequality](https://doi.org/10.1017/CBO9781107359949.008) and [local lemma](https://arxiv.org/abs/0903.0544); the repair coupling and uniform local application are the steps used here.

## 2. Pasting and the matching necessary scale

Take \(\eta=(\varepsilon-\rho_k)/2\) and also \(L\) sufficiently large that \((\rho_k+\eta)L\le\lfloor\varepsilon L\rfloor\). Partition the positive integers into consecutive blocks of length \(L\); prescribe global block \(j\) exactly
\(\lfloor j\varepsilon L\rfloor-\lfloor (j-1)\varepsilon L\rfloor\) marks. Enumerate all \(k\)-element sets of positive integers, each infinitely often. At stage \(s\) use the next shape \(B_s\) and a finite interval \([P_s,T_s]\) made of whole blocks. Choose its end large enough that \(N_s=T_s-\max B_s\ge P_s\) and \(H(N_s)>sP_s\). In this stage use §1 to hit all translates of \(B_s\) contained in it, then fill arbitrarily up to the prescribed quota in each block. Let \(D\) be the union of the marks and \(A=\mathbb N\setminus D\).

On any interval the complete blocks have discrepancy less than one by telescoping, and the two partial blocks cost at most \(2L\). Thus the complement has the required uniform density. If \(B+C\subset A\) and \(|B|\ge k\), select a \(k\)-subset \(B_0\subseteq B\). On any stage with \(B_s=B_0\), every \(c\in[P_s,N_s]\) is blocked. So \(|C\cap[1,N_s]|/H(N_s)<1/s\) along infinitely many stages.

For the other direction, recall from [Bollobás–Janson–Riordan §6, Theorem 6.6](https://arxiv.org/html/0910.3815#S6) that for some \(k\)-point shape \(-B\), the asymptotic minimum density \(\tau(-B,\mathbb Z)\) of translating centres of a cover of the integer line is \((1-o(1))\log k/k\). One may take \(B\subset\mathbb N\) by translating the shape. Let \(D=\mathbb N\setminus A\), and let \(C=\{c\in\mathbb N:c+B\subset A\}\). Among shifts \([1,N]\), the ones outside \(C\) are covered by \(-B\) translated from \(D\cap[1,N+\max B]\); cover the remaining shifts with one additional centre apiece. Consequently
$$
 |C\cap[1,N]|
 \ \ge\ \tau(-B,[1,N])-|D\cap[1,N+\max B]|.
$$
The ratio of the first term to \(N\) tends to \(\tau(-B,\mathbb Z)\) by their definition. If \(\tau(-B,\mathbb Z)>\varepsilon\), \(C\) has strictly positive lower density and does not obey the required conclusion for \(H=o(N)\). Hence \(\varepsilon k\ge(1-o(1))\log k\) is necessary. Counting all covered shifts already requires \(k\ge1/\varepsilon\); the bound thus implies the claimed leading lower constant. Since \(\rho_k\sim\log k/k\), the upper construction gives the matching constant.

## 3. Two balanced colours

For a fixed gap \(d\), use a length-\(d\) alternating word followed by its bitwise complement, repeated. It has antiperiod \(d\), discrepancy in signed counts at most one in each prefix, and no run of length three. (For even \(d\) a two-run may occur at a join; for odd \(d\) it stays alternating.) Enumerate all positive gaps, each infinitely often. At each stage use a whole number of periods with the next gap \(d\), complementing the full stage if needed so that its first bit differs from the previous stage's last bit. All stages are exactly balanced; partial ends of any interval give total colour-count discrepancy at most two. The run property survives all joins.

Choose the end \(T_s\) of stage start \(P_s\) so that \(H(N)>sP_s\) for **all** \(N\ge T_s-s\), possible since \(H\to\infty\). For fixed \(B=\{b,b+d\}\), take the stages for \(d\) with \(s\ge b+d\), and use \(N_s=T_s-b-d\). For every \(c\in[P_s,N_s]\), the pair \(c+B\) lies within that stage and sees opposite colours. Thus for either colour the eligible \(C\)-points up to \(N_s\) number less than \(P_s\); the same subsequence works for both. The same proof applies to any \(B\) with at least two points by choosing a pair.

## Verification and novelty boundary

The \((\log k)/k\) covering lower bound and seed-plus-patch expectation are classical; the new upper step is **uniform local balance with a bound independent of the span**, enabling the Banach-density pasting. The two-colour argument does not rely on allowing either colour to have unbounded gaps. [Replay](replay.js) verifies literal dependency footprints, coverage after patching, both Lipschitz bounds, and exact antiperiodicity/discrepancy on finite controls. The infinite conclusions are analytic and do not depend on sampling. No claim is made about exact \(k_{\min}\) at finite \(\varepsilon\), the boundary case \(\varepsilon=\rho_k\), or Banach-density-one obstructions with infinite \(B\).
