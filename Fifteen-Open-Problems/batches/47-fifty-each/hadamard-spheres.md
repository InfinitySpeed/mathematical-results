# HAD01–HAD50 and SPH01–SPH50: exact completion and two-distance tests

## Hadamard, 50 structural instances (order 20)

A partial 20-column sign matrix with pairwise orthogonal rows need not admit a full completion. The proposition for each ID is whether that specified partial matrix completes. Generate pairwise orthogonal anchored rows, normalizing the constant row to all plus and the first coordinate of every row to plus. Two partials are **guaranteed inequivalent** when their signature differs: number of rows, number of antipodal candidate completion rows, and multiplicity histograms of absolute four-row and six-row coordinatewise product sums. Even products make those histograms invariant under column sign changes, while absolute values remove row sign choices. Row and column permutations preserve the signatures. A fixed seed only proposes candidates; signature exclusion and the actual completion issue define the 50 structural hypotheses.

Test each partial by an exhaustive exact clique search over all normalized sign vectors orthogonal to its rows. Pairwise Hamming distance 10 is orthogonality; anchoring one sign loses no feasible antipodal pair. Positive witnesses are all pairwise checked. **41 complete and 9 do not**. This concerns specified partial matrices at an already solved order, not the general existence problem or any novelty claim. For context on current open orders, see [Egan et al.](https://arxiv.org/abs/2610.27175).

```csv
id,initial_rows,individually_compatible_sign_vectors,verdict,search_nodes,partial_masks,added_masks
HAD01,5,1092,extends,15,0 1023 429738 48852 318281,31791 118130 189849 210762 219795 240421 250092 342456 354017 365959 385566 415540 420294 438387 461917
HAD02,6,332,extends,43,0 1023 236181 350098 415971 308807,32053 64456 105594 189595 208326 225838 247649 339625 379151 385268 413276 431532 437042 471385
HAD03,7,106,extends,13,0 1023 161101 347737 500051 335302 250580,48369 96050 113167 184195 223466 232764 320670 322404 381353 408472 415799 431722 468645
HAD04,8,20,refuted,1,0 1023 62675 218677 302898 405145 385566 367301,
HAD05,9,13,extends,11,0 1023 500145 341340 443846 461931 408292 159569 317657,89509 112323 125046 160954 178447 233116 250728 302898 321069 355210 479767
HAD06,10,18,extends,10,0 1023 335750 483731 62646 118059 381133 322332 110289 404653,154965 178634 219832 222798 242469 293475 341368 431643 444384 493686
HAD07,11,9,extends,9,0 1023 365795 381213 354216 110405 177550 342678 219620 32051 321646,57048 225867 239801 247350 400941 419029 439152 445315 462170
HAD08,12,8,extends,8,0 1023 218984 364216 232787 381238 154782 432909 223797 63377 341085 48742,125388 241835 290091 350915 408048 443621 451162 468870
HAD09,13,7,extends,7,0 1023 171366 161943 500502 379301 112291 356462 290627 248522 317140 335258 218893,64312 109661 222704 405164 438729 443451 465521
HAD10,5,1101,extends,17,0 1023 111703 247990 416071,31915 57116 175970 211416 223109 250473 322257 335588 357170 370989 378314 418940 431537 438926 462363
HAD11,6,340,extends,14,0 1023 146765 435854 293052 290579,56934 105627 124325 192978 208624 225835 248604 350152 371050 373333 433057 443513 464182 477383
HAD12,7,98,extends,13,0 1023 235791 183961 120421 339591 225962,31838 125364 146913 239442 318402 320811 335672 372953 422677 431286 436844 476620 477299
HAD13,8,28,extends,12,0 1023 211591 216397 422753 63549 247473 355032,95658 112468 175722 186834 302985 320711 334963 379686 404916 415262 495852 499995
HAD14,9,14,extends,11,0 1023 63033 121430 238871 446821 355085 240353 378786,32195 171916 216440 225454 306286 335029 373208 408370 419540 444571 464459
HAD15,10,2,refuted,0,0 1023 184232 154966 309044 240220 234555 408331 95886 422136,
HAD16,11,9,extends,9,0 1023 450924 479913 370855 93641 347764 247686 112234 291998 64432,162375 183355 210229 235740 302861 381267 400866 435921 469786
HAD17,6,338,extends,14,0 1023 379555 232914 496213 186765,32465 109629 120680 177830 223822 225587 310042 320839 342500 349342 400491 413492 450808 468873
HAD18,7,106,extends,13,0 1023 239398 159186 429688 124569 64228,56619 203957 211531 250204 308311 341480 347973 354366 367506 415374 422705 436621 508131
HAD19,8,32,extends,12,0 1023 306459 158838 96427 447034 465230 408273,56909 113460 177640 216984 234647 254787 292742 349553 364258 385244 444837 468525
HAD20,9,19,extends,11,0 1023 438981 415278 171858 95857 370022 246935 379467,48299 97158 159053 240188 250344 317749 321432 335068 420082 462753 471323
HAD21,10,10,extends,10,0 1023 175390 371497 407757 353934 477587 443499 438962 61137,96378 105639 155560 210755 250397 254436 292149 318278 366040 462452
HAD22,11,9,extends,9,0 1023 378469 60761 209999 408177 302294 446826 373532 89658 254674,96740 175910 187021 234929 292739 370859 419004 462792 477463
HAD23,12,0,refuted,0,0 1023 112876 219843 483446 462245 146463 381199 290250 185812 322197 471960,
HAD24,6,336,extends,14,0 1023 64300 208186 184272 500577,48355 95573 218793 236055 254158 321051 342744 347750 363917 381362 407430 416075 420021 431228
HAD25,7,98,extends,13,0 1023 61240 413223 335764 370253 240515,48358 89419 161489 211005 246942 250724 323863 357034 379121 420300 431529 432730 468338
HAD26,8,54,extends,12,0 1023 277806 349928 211906 462363 127503 89493,48753 183974 185690 223356 239017 322456 369878 379235 419653 422067 432333 496436
HAD27,9,19,extends,11,0 1023 93287 405172 371154 254380 349342 113181 496230,57284 186547 190042 204152 210819 293674 308457 378673 422229 429327 477897
HAD28,10,10,extends,10,0 1023 178002 220080 366373 385430 469347 210094 436796 94028,61091 127097 186639 232661 277913 285814 367306 422597 443880 476699
HAD29,6,364,extends,14,0 1023 416043 483893 189785 308999,31862 90001 113257 186028 208015 242098 248646 322202 356812 363836 378083 405472 432341 464474
HAD30,9,6,refuted,0,0 1023 464550 412885 381300 339245 32534 240580 161256,
HAD31,10,10,extends,10,0 1023 308509 162126 89276 185555 127531 420505 464778 208179,113616 190372 233037 286561 306410 353878 379271 432694 471269 508280
HAD32,8,32,extends,12,0 1023 493779 210262 316622 190797 419427 342543,48547 89209 124565 186934 216970 242408 293840 364388 385338 404668 431897 479653
HAD33,9,14,extends,11,0 1023 120436 354846 159096 439122 248262 239373 401100,81826 112857 160919 186923 306279 315281 324012 349515 465205 484065 492730
HAD34,10,10,extends,10,0 1023 234682 109940 364173 211873 444838 286009 381904 483900,32406 127247 185957 190681 216906 309866 353507 406988 435987 464983
HAD35,12,8,extends,8,0 1023 175588 364248 483452 292577 210582 309806 381382 32090 234603 444210,124685 125107 186965 220072 335157 412815 438681 469827
HAD36,13,7,extends,7,0 1023 477666 238998 317106 81510 218968 373105 494140 93369 419621 192748 171307,121733 191059 293150 307144 377935 400597 471691
HAD37,7,106,extends,13,0 1023 357033 366908 494306 476277 315209,48357 89306 93990 186288 190523 211793 235023 254412 324182 370067 405148 406890 416135
HAD38,9,6,refuted,0,0 1023 154717 378476 223802 339185 125325 435993 48842,
HAD39,10,18,extends,10,0 1023 339125 431588 210138 278286 127292 178773 366699 219527,57010 60873 216684 239395 350033 385734 420210 422569 443423 494488
HAD40,13,7,extends,7,0 1023 321194 95389 408229 468563 293720 479531 431228 89702 379121 48435 208360,186305 190543 236186 254772 364301 373190 413078
HAD41,7,90,refuted,43,0 1023 370831 508499 493032 223589 367412,
HAD42,9,13,extends,11,0 1023 415805 216532 316762 112758 95928 106253 436020,161351 175259 187298 254313 277985 322252 355091 378023 462442 471438 496337
HAD43,11,1,refuted,0,0 1023 64178 120170 187205 371139 308825 443825 241837 93301 349831,
HAD44,9,19,extends,11,0 1023 483415 95596 355209 465514 183885 146715 492942,89750 109795 193474 240436 250041 309468 317735 321082 366417 407205 413168
HAD45,11,9,extends,9,0 1023 247189 364047 323645 95566 404825 186571 373697 61352 286420,81075 178966 223845 235128 379250 415523 435430 465324 483994
HAD46,7,106,extends,13,0 1023 189924 278465 500426 431289 187224,48686 95642 125617 207965 218723 235911 323671 350444 363890 378637 413334 420139 471860
HAD47,8,28,extends,12,0 1023 407490 366380 413020 113108 385355 302235,32039 61160 193054 210041 220041 233031 247218 350834 353941 437041 446693 469166
HAD48,10,2,refuted,0,0 1023 339239 239281 190803 309818 219945 422324 500556 127119,
HAD49,8,36,extends,12,0 1023 211305 379746 438614 127155 235428 190219,32720 109774 183413 219678 278055 317837 353596 366169 414954 436920 462227 484037
HAD50,10,2,refuted,0,0 1023 254745 96716 207934 218759 370378 493781 471395 48531,
```

```js
function partialHad50(){
 const n=20, top=1<<(n-1), pc=new Uint8Array(top);for(let i=1;i<top;i++)pc[i]=pc[i>>1]+(i&1);
 const B=[];for(let i=0;i<top;i++)if(pc[i]===n/2)B.push(i);
 const match=(x,y)=>pc[x^y]===n/2;
 let seed=3417583;const draw=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n};
 const used=new Set(),out=[];
 for(let t=0;t<5000&&out.length<50;t++){
  const R=[0, B[0]];let left=B.filter(a=>match(a,R[1]));
  const k=5+(t%9);
  while(R.length<k&&left.length){let b=left[draw(left.length)];R.push(b);left=left.filter(x=>match(x,b));}
  if(R.length<k)continue;
  const four=Array(n+1).fill(0),six=Array(n+1).fill(0);
  for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)for(let a=j+1;a<k;a++)for(let b=a+1;b<k;b++){
   let x=R[i]^R[j]^R[a]^R[b];four[Math.abs(n-2*pc[x])]++;
   for(let c=b+1;c<k;c++)for(let d=c+1;d<k;d++)six[Math.abs(n-2*pc[x^R[c]^R[d]])]++;
  }
  const key=[k,left.length,four,six].join("|");if(used.has(key))continue;used.add(key);
  let nodes=0;
  function fit(C,k){
    if(!k)return [];if(C.length<k)return null;nodes++;
    // Pass through every lexicographically possible first additional row.
    for(let i=0;i<=C.length-k;i++){let p=C[i],D=[];for(let j=i+1;j<C.length;j++)if(match(p,C[j]))D.push(C[j]);let t=fit(D,k-1);if(t)return [p,...t];}
    return null;
  }
  const got=fit(left,n-R.length);
  if(got){let M=R.concat(got);if(M.some((a,i)=>M.slice(i+1).some(b=>!match(a,b))))throw Error("bad output");}
  out.push({id:`HAD${String(out.length+1).padStart(2,"0")}`,k,partial:R,extensions:left.length,status:got?"extends":"refuted",nodes,added:got,fingerprint:[four,six]});
 }
 return {n,tested:out.length,pass:out.filter(x=>x.status==="extends").length,nonExtendible:out.filter(x=>x.status==="refuted").length,out};
}
const h=partialHad50();
if(h.tested!==50||h.pass!==41||h.nonExtendible!==9)throw Error("replay discrepancy");
console.log(h);
```

## Spherical codes, 10 exact graph patterns × five angle constraints

For each of 10 nonisomorphic labeled graph patterns of size 16, ask whether one of five genuinely different rational two-inner-product profiles is realizable by unit vectors. Adjacent pairs must have inner product a/d, nonadjacent b/d, diagonal 1; each tested positive angle is ≤1/2. The ten graph patterns are distinguished by regularity degree, connectivity and triangle counts. The five angle prescriptions are independent constraints; the 50 rule/profile combinations are not 50 unrelated directions. A positive semidefinite Gram matrix is necessary and sufficient, and its exact rank is the minimum dimension. No floating-point spectrum is used: at each symmetric Schur step reject a negative diagonal or a zero diagonal with a nonzero row, remove zero rows, eliminate a positive pivot, and multiply by a positive scale to stay integral.

**17 feasible, 33 impossible.** The smallest rank in the bank is six, for the rook graph with a/d=1/3 and b/d=−1/3. It also has a direct construction: take the normalized direct sums of vertices of two independent regular tetrahedra, giving sixteen points in R⁶. Agreement in one coordinate gives inner product (1−1/3)/2=1/3; in neither it gives −1/3. This is a scope and method check, not an improvement to published kissing bounds. See [Cohn's spherical code tables](https://cohn.mit.edu/spherical-codes/) and [Cohn–Li](https://arxiv.org/abs/2411.04916).

```csv
id,graph,adjacent_numerator,nonadjacent_numerator,denominator,status,minimum_rank,obstruction
SPH01,cycle,1,0,2,PSD,15,
SPH02,cycle,2,-1,4,indefinite,,negative Schur diagonal
SPH03,cycle,1,-1,2,indefinite,,zero diagonal, nonzero row
SPH04,cycle,1,0,3,PSD,16,
SPH05,cycle,1,-1,3,indefinite,,zero diagonal, nonzero row
SPH06,Möbius ladder,1,0,2,indefinite,,zero diagonal, nonzero row
SPH07,Möbius ladder,2,-1,4,indefinite,,negative Schur diagonal
SPH08,Möbius ladder,1,-1,2,indefinite,,zero diagonal, nonzero row
SPH09,Möbius ladder,1,0,3,PSD,16,
SPH10,Möbius ladder,1,-1,3,indefinite,,zero diagonal, nonzero row
SPH11,hypercube,1,0,2,indefinite,,zero diagonal, nonzero row
SPH12,hypercube,2,-1,4,indefinite,,negative Schur diagonal
SPH13,hypercube,1,-1,2,indefinite,,zero diagonal, nonzero row
SPH14,hypercube,1,0,3,indefinite,,zero diagonal, nonzero row
SPH15,hypercube,1,-1,3,indefinite,,zero diagonal, nonzero row
SPH16,square rook,1,0,2,PSD,7,
SPH17,square rook,2,-1,4,indefinite,,negative Schur diagonal
SPH18,square rook,1,-1,2,indefinite,,zero diagonal, nonzero row
SPH19,square rook,1,0,3,PSD,16,
SPH20,square rook,1,-1,3,PSD,6,
SPH21,complete bipartite,1,0,2,indefinite,,zero diagonal, nonzero row
SPH22,complete bipartite,2,-1,4,indefinite,,negative Schur diagonal
SPH23,complete bipartite,1,-1,2,indefinite,,zero diagonal, nonzero row
SPH24,complete bipartite,1,0,3,indefinite,,negative Schur diagonal
SPH25,complete bipartite,1,-1,3,indefinite,,zero diagonal, nonzero row
SPH26,crown,1,0,2,indefinite,,zero diagonal, nonzero row
SPH27,crown,2,-1,4,indefinite,,negative Schur diagonal
SPH28,crown,1,-1,2,indefinite,,zero diagonal, nonzero row
SPH29,crown,1,0,3,indefinite,,negative Schur diagonal
SPH30,crown,1,-1,3,indefinite,,zero diagonal, nonzero row
SPH31,four cliques,1,0,2,PSD,16,
SPH32,four cliques,2,-1,4,indefinite,,negative Schur diagonal
SPH33,four cliques,1,-1,2,indefinite,,negative Schur diagonal
SPH34,four cliques,1,0,3,PSD,16,
SPH35,four cliques,1,-1,3,indefinite,,negative Schur diagonal
SPH36,two cliques,1,0,2,PSD,16,
SPH37,two cliques,2,-1,4,PSD,16,
SPH38,two cliques,1,-1,2,PSD,16,
SPH39,two cliques,1,0,3,PSD,16,
SPH40,two cliques,1,-1,3,PSD,16,
SPH41,complete minus matching,1,0,2,PSD,9,
SPH42,complete minus matching,2,-1,4,indefinite,,zero diagonal, nonzero row
SPH43,complete minus matching,1,-1,2,indefinite,,zero diagonal, nonzero row
SPH44,complete minus matching,1,0,3,PSD,16,
SPH45,complete minus matching,1,-1,3,PSD,9,
SPH46,cycle square,1,0,2,indefinite,,zero diagonal, nonzero row
SPH47,cycle square,2,-1,4,indefinite,,negative Schur diagonal
SPH48,cycle square,1,-1,2,indefinite,,zero diagonal, nonzero row
SPH49,cycle square,1,0,3,PSD,16,
SPH50,cycle square,1,-1,3,indefinite,,zero diagonal, nonzero row
```

```js
function sphereGram50(){
 const n=16,po=Array.from({length:n},(_,i)=>i),wt=x=>{let c=0;while(x){x&=x-1;c++}return c};
 const build=[
 ["cycle",(u,v)=>[1,15].includes((u-v+16)%16)],
 ["Möbius ladder",(u,v)=>[1,8,15].includes((u-v+16)%16)],
 ["hypercube",(u,v)=>wt(u^v)===1],
 ["square rook",(u,v)=>(u>>2)===(v>>2)||(u&3)===(v&3)],
 ["complete bipartite",(u,v)=>(u>>3)!==(v>>3)],
 ["crown",(u,v)=>(u>>3)!==(v>>3)&&(u&7)!==(v&7)],
 ["four cliques",(u,v)=>(u>>2)===(v>>2)],
 ["two cliques",(u,v)=>(u>>3)===(v>>3)],
 ["complete minus matching",(u,v)=>(u^v)!==8],
 ["cycle square",(u,v)=>[1,2,14,15].includes((u-v+16)%16)]
 ];
 const q=[[2,1,0],[4,2,-1],[2,1,-1],[3,1,0],[3,1,-1]];
 const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let c=a%b;a=b;b=c}return a};
 function exact(B){let rank=0;
 while(B.length){
  if(B.some((v,i)=>v[i]<0n))return {psd:false,stage:rank,reason:"negative Schur diagonal"};
  if(B.some((v,i)=>v[i]===0n&&v.some(x=>x!==0n)))return {psd:false,stage:rank,reason:"zero diagonal, nonzero row"};
  B=B.filter((v,i)=>v[i]!==0n).map(v=>v.filter((x,j)=>B[j][j]!==0n));if(!B.length)break;
  const p=B[0][0];let d=0n;
  const C=B.slice(1).map((row,i)=>row.slice(1).map((v,j)=>{const a=p*v-B[0][i+1]*B[0][j+1];d=gcd(d,a);return a;}));
  B=d>1n?C.map(row=>row.map(x=>x/d)):C;rank++;
 }return {psd:true,rank};
 }
 const out=[];
 for(const [name,G] of build){
  const A=po.map(i=>po.map(j=>i!==j&&G(i,j)));
  const degree=po.map(i=>A[i].filter(Boolean).length);
  let tri=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(A[i][j]&&A[i][k]&&A[j][k])tri++;
  const connected=new Set([0]);for(const v of connected)for(let u=0;u<n;u++)if(A[v][u])connected.add(u);
  for(const [d,a,b] of q){
   let B=po.map(i=>po.map(j=>BigInt(i===j?d:A[i][j]?a:b)));
   out.push({id:`SPH${String(out.length+1).padStart(2,"0")}`,name,degree:[...new Set(degree)],tri,connected:connected.size===n,d,a,b,...exact(B)});
  }
 }
 return out;
}
const s=sphereGram50();
if(s.length!==50||s.filter(x=>x.psd).length!==17)throw Error("replay discrepancy");
console.log(s);
```
