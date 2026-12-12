# LEH01–LEH50: fifty new reciprocal two-pair templates

This is separate from the [prior 100 Lehmer tests](46-lehmer-100-hypotheses.md), which examined one symmetric pair in their higher-degree bank. Here all candidates have two pairs:
    x^(2m)+1+x^a+x^(2m−a)+ε(x^b+x^(2m−b))+c x^m
with m=28,…,36, odd a, a<b<m and primitive exponent gcd. The five distinct support relations use b=a+1, 2a, m−1, m−a, and 2a+1, assigning a candidate only to its earliest matching family. Within each family ε∈{−1,+1} and c∈{−2,−1,0,1,2} give ten different signed support classes. This yields exactly 50 discrete hypotheses. Each asks whether its bounded class contains a noncyclotomic polynomial of Mahler measure ≤49/40. These are structural variant checks using one method, not fifty unrelated algorithms.

**All 50 classes are closed at the stated threshold:** 4,260 exact candidates of even degrees 56–72; 176 cyclotomic products and 4,084 certificates with M>49/40=1.225, no unknowns in these classes. At the stronger trial threshold 5/4, 4,026 could already be rejected and 58 remained unclassified at the chosen depth; those are not counterexamples or claims of small measure. The exact method applies the [Graeffe coefficient bound and cyclotomic proof](46e-lehmer-high-degree-sparse.md), using up to 12 root-squaring steps and no approximate roots. This does not improve the unrestricted conjecture or its known exhaustive even-degree benchmark of [Mossinghoff–Rhin–Wu](https://doi.org/10.1080/10586458.2008.10128872).

Three entire cyclotomic pattern cases also have elementary factorizations. If b=2a, ε=+1,c=0, factor as (1+x^a+x^(2a))(1+x^(2m−2a)); if b=m−a, ε=+1,c=2, factor as (1+x^m)(1+x^a)(1+x^(m−a)); if b=m−a, ε=−1,c=−2, factor as (x^m−1)(x^a+1)(x^(m−a)−1).

```csv
id,support_type,second_pair_sign,central_coefficient,candidates,certified_above_49_40,cyclotomic
LEH01,0,-1,-2,137,135,2
LEH02,0,1,-2,137,137,0
LEH03,0,-1,-1,137,137,0
LEH04,0,1,-1,137,137,0
LEH05,0,-1,0,137,137,0
LEH06,0,1,0,137,125,12
LEH07,0,-1,1,137,137,0
LEH08,0,1,1,137,137,0
LEH09,0,-1,2,137,137,0
LEH10,0,1,2,137,135,2
LEH11,1,-1,-2,48,48,0
LEH12,1,1,-2,48,48,0
LEH13,1,-1,-1,48,48,0
LEH14,1,1,-1,48,48,0
LEH15,1,-1,0,48,48,0
LEH16,1,1,0,48,0,48
LEH17,1,-1,1,48,48,0
LEH18,1,1,1,48,48,0
LEH19,1,-1,2,48,48,0
LEH20,1,1,2,48,48,0
LEH21,2,-1,-2,131,122,9
LEH22,2,1,-2,131,131,0
LEH23,2,-1,-1,131,131,0
LEH24,2,1,-1,131,131,0
LEH25,2,-1,0,131,131,0
LEH26,2,1,0,131,129,2
LEH27,2,-1,1,131,131,0
LEH28,2,1,1,131,131,0
LEH29,2,-1,2,131,131,0
LEH30,2,1,2,131,122,9
LEH31,3,-1,-2,46,0,46
LEH32,3,1,-2,46,46,0
LEH33,3,-1,-1,46,46,0
LEH34,3,1,-1,46,46,0
LEH35,3,-1,0,46,46,0
LEH36,3,1,0,46,46,0
LEH37,3,-1,1,46,46,0
LEH38,3,1,1,46,46,0
LEH39,3,-1,2,46,46,0
LEH40,3,1,2,46,0,46
LEH41,4,-1,-2,64,64,0
LEH42,4,1,-2,64,64,0
LEH43,4,-1,-1,64,64,0
LEH44,4,1,-1,64,64,0
LEH45,4,-1,0,64,64,0
LEH46,4,1,0,64,64,0
LEH47,4,-1,1,64,64,0
LEH48,4,1,1,64,64,0
LEH49,4,-1,2,64,64,0
LEH50,4,1,2,64,64,0
```

```js
function seven327(Rnum,Rden) {
 const N=72, maxOrder=2*N*N,maxRounds=12;
 const leh=[1n,1n,0n,-1n,-1n,-1n,-1n,-1n,0n,1n,1n], abs=x=>x<0n?-x:x;
 const gcd=(a,b)=>{while(b){let c=a%b;a=b;b=c}return a};
 const ph=Array.from({length:maxOrder+1},(_,i)=>i),mu=Array(maxOrder+1).fill(1);
 for(let p=2;p<=maxOrder;p++)if(ph[p]===p){
   for(let j=p;j<=maxOrder;j+=p){ph[j]-=ph[j]/p;mu[j]=-mu[j];}
   for(let j=p*p;j<=maxOrder;j+=p*p)mu[j]=0;
 }
 const cyclo=[];
 for(let q=1;q<=maxOrder;q++)if(ph[q]<=N){
   let d0=ph[q],a=Array(d0+1).fill(0n);a[0]=1n;
   for(let d=1;d<=d0;d++)if(!(q%d)){
    if(mu[q/d]===1)for(let j=d0;j>=d;j--)a[j]-=a[j-d];
    if(mu[q/d]===-1)for(let j=d;j<=d0;j++)a[j]+=a[j-d];
   }
   if(a[d0]===-1n)a=a.map(x=>-x);
   if(a[d0]!==1n)throw Error(`cyclotomic ${q} coefficient error`);
   cyclo.push([q,a]);
 }
 cyclo.sort((a,b)=>a[1].length-b[1].length||a[0]-b[0]);
 function div(P,Q){const a=P.slice(),n=Q.length-1,d=a.length-Q.length, out=Array(d+1).fill(0n);
 for(let j=d;j>=0;j--){let c=a[j+n];if(!c)continue;out[j]=c;for(let i=0;i<n;i++)if(Q[i])a[i+j]-=c*Q[i];}
 return a.slice(0,n).some(Boolean)?null:out;
 }
 function strip(P){let pro=[];for(let [q,F] of cyclo){if(F.length>P.length)break;let D;while(F.length<=P.length&&(D=div(P,F))){P=D;pro.push(q);}}return {P,pro};}
 function graeffe(P){const n=P.length-1,out=Array(n+1).fill(0n),ss=[[],[]];
 for(let i=0;i<=n;i++)if(P[i])ss[i&1].push([i>>1,P[i]]);
 for(let parity=0;parity<2;parity++){let k=(n+parity)&1?-1n:1n,L=ss[parity];
 for(let i=0;i<L.length;i++)for(let j=i;j<L.length;j++)out[L[i][0]+L[j][0]+parity]+=L[i][1]*L[j][1]*k*(i===j?1n:2n);}
 if(out[n]!==1n)throw Error("Nonmonic Graeffe");return out;
 }
 const thresholds=Array(N+1).fill(null), rr=[Rnum],dd=[Rden];for(let j=1;j<=maxRounds;j++){rr[j]=rr[j-1]**2n;dd[j]=dd[j-1]**2n;}
 function getThresh(n){
  if(thresholds[n])return thresholds[n];const c=[1n];for(let j=1;j<=n;j++)c[j]=c[j-1]*BigInt(n-j+1)/BigInt(j);
  return thresholds[n]=rr.map((r,i)=>c.map(x=>x*r/dd[i]));
 }
 function passes(P,kmax){let th=getThresh(P.length-1);
  for(let k=0;k<=kmax;k++){
   let l=th[k];if(P.some((v,i)=>abs(v)>l[i]))return k;
   if(k<kmax)P=graeffe(P);
  }return -1;
 }
 const tests=[];
 for(let type=0;type<5;type++)for(let c=-2;c<=2;c++)for(let sgn of [-1,1])tests.push({type,sgn,c});
 const output=[];
 for(let t of tests){
   let cand=0,rej=0,kron=0,le=0,U=[],depth={};
   for(let m=28;m<=36;m++)for(let a=1;a<m;a+=2){
    const bs=[a+1,2*a,m-1,m-a,2*a+1];
    const b=bs[t.type];if(b<=a||b>=m||bs.indexOf(b)!==t.type)continue;
    if(gcd(gcd(gcd(2*m,a),b),t.c?m:2*m)!==1)continue;
    cand++;let P=Array(2*m+1).fill(0n);P[0]=P[2*m]=1n;P[a]=P[2*m-a]=1n;P[b]=P[2*m-b]=BigInt(t.sgn);P[m]=BigInt(t.c);
    let st=passes(P,4);if(st>=0){rej++;depth[st]=(depth[st]||0)+1;continue;}
    const D=strip(P);if(D.P.length===1){kron++;continue;}
    if(D.P.length===leh.length){
      if(D.P.every((x,j)=>x===leh[j])||D.P.every((x,j)=>x===leh[j]*(j%2?-1n:1n))){le++;continue;}
    }
    st=passes(D.P,maxRounds);if(st>=0){rej++;depth[st]=(depth[st]||0)+1;continue;}
    U.push({m,a,b,factors:D.pro,core:D.P.map(String)});
   }
   output.push({...t,cand,rej,kron,le,U,depth});
 }
 return {minDegree:56,maxDegree:72,cyclo:cyclo.length,output};
}
const r=seven327(49n,40n);
const sums=["cand","rej","kron"].map(k=>r.output.reduce((z,x)=>z+x[k],0));
if(r.output.length!==50||r.output.some(x=>x.U.length||x.le)||sums.join(",")!=="4260,4084,176")throw Error("replay discrepancy");
console.log({sums,rows:r.output});
```
