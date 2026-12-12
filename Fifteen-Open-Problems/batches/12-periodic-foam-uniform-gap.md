# A uniform lower bound for periodic Kelvin foams

Not a new world record or a proof of global Kelvin optimality. One structural idea tested: convert quantitative cell roundness to a sphere packing constraint for the density of nearly round cells. The 90-bin evaluation below is one parameter grid, not 90 structural ideas.

## Proposition
Consider a lattice-periodic partition into bounded Lebesgue-measurable cells of volume 1, finitely many per period up to translation, with each cell of finite perimeter and interfaces counted once (i.e. half the sum of cell perimeters per period volume). Write B for a three-dimensional volume-one ball. Let c3 > 0 be any constant such that P(C)/P(B) − 1 ≥ c3 A(C)^2 for all volume-one finite-perimeter C, with A(C) = inf_x |C △ (x+B)|. Then the interface-area density is at least (36π)^(1/3)/2 · (1 + 8·10^−6 c3). Stronger certified coefficient: strictly greater than 8.222615707970·10^−6.

## Derivation
Take e in (0,0.09]. Two volume-one balls at center distance 2(1−e) times the radius overlap in volume L(e)=e²(3−e)/2, by the volume formula for two spherical caps of height eR. If disjoint cells C,D each have A<L(e), choose balls with symmetric-difference volumes <L(e). Their missing portions each have volume <L(e)/2 since the two sets have equal volume; any shared ball volume must lie in at least one of the two missing portions (apart from a null set). The overlap therefore has volume <L(e). The centers have mutual distance >2(1−e)R. Translating comparison balls with the period lattice, the smaller concentric balls of radius (1−e)R are a periodic packing. There are finitely many cell representatives each of volume one, so the period volume equals their number, by integrating the translated cell indicators over a fundamental region. The fraction of representatives with A<L(e) is at most δ_K/(1−e)^3, where δ_K=π/√18<3/4 by Kepler’s sphere-packing theorem. Thus the fraction with A≥L(e) is at least 1−3/[4(1−e)^3].

For i=0,...,90 set e_i=i/1000. On t∈(L(e_{i−1})²,L(e_i)²], the fraction of cells satisfying A²≥t is at least 1−3/[4(1−e_i)^3]. Integrate over those disjoint bins, bounding from below by the right endpoints. The exact integer-scaled sum below certifies mean A²≥8.222615707970·10^−6. Averaging the quantitative isoperimetric inequality and dividing by 2 yields the proposition. This gives a uniform gap over the spherical bound for this class, in contrast to a separate strict inequality for each individual foam. No closeness to the best candidate is claimed.

Inputs: quantitative isoperimetry, Fusco–Maggi–Pratelli, https://annals.math.princeton.edu/2008/168-3/p06. Sphere packing, Hales, https://arxiv.org/abs/math/9811078. Current candidate comparison and constrained local certificates, https://hexagonmath.org/2612.00384v1.

## Exact replay
Flooring each individual nonnegative summand at denominator 10^18 preserves a certified lower bound. JavaScript snippet (Node or browser console):
```js
console.log(Function("const unit=10n**18n;\nconst L=i=>i*i*(3000n-i);\nlet lower=0n, positive=0;\nfor(let i=1n;i<=90n;i++){\n  const w=(1000n-i)**3n;\n  const numerator=4n*w-3n*1000n**3n;\n  if(numerator<=0n) continue;\n  positive++;\n  const delta=L(i)**2n-L(i-1n)**2n;\n  lower+=unit*numerator*delta/(4n*w*(2n*1000n**3n)**2n);\n}\nif(lower<=8n*unit/10n**6n)throw Error('failed exact target');\nreturn {positive,floorLowerScaled:lower.toString(),scale:unit.toString()};")());
```

Actual result:
```json
{"positive":90,"floorLowerScaled":"8222615707970","scale":"1000000000000000000"}
```

## Sharper rational packing-density bound

Using `δ_K < 741/1000` (which follows from `π < 355/113` by squaring the positive rational bounds for `π/√18`) gives a stronger certified coefficient. The exact lower sum below is 10,268,852,426,007,432,222 / 10^24, so the multiplicative factor can be taken as `1 + 1.02688e−5 c3`.

```js
const unit=10n**24n, Q=100000n, D=741n, dd=1000n;
if (!(355n**2n*1000000n < D**2n*18n*113n**2n)) throw Error('packing bound');
const L=i=>i*i*(3n*Q-i);
let lower=0n,k=0;
for(let i=1n;i<=9600n;i++){
  const w=(Q-i)**3n, num=dd*w-D*Q**3n;
  if(num<=0n) break;
  k++;
  lower+=unit*num*(L(i)**2n-L(i-1n)**2n)/(dd*w*(2n*Q**3n)**2n);
}
if(k!==9508 || lower!==10268852426007432222n) throw Error('replay failed');
console.log(k,lower.toString());
```
