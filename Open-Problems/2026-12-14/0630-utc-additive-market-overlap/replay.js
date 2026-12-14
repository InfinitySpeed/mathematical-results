function replay(){
let pol=1;function rnd(n){pol=(Math.imul(pol,1664525)+1013904223)>>>0;return ((pol>>>8)%n)}
function sum(w,M){let s=0;for(let i=0;i<w.length;i++)if(M>>i&1)s+=w[i];return s}
function tab(w){let a=[0];for(let x of w)a=a.concat(a.map(s=>s+x));return a}
function isCE(v,p,B,S,weak=false){
 let N=2**p.length-1, n=0;
 for(let j=0;j<2;j++){let U=j?N^S:S,wp=tab(p),wv=tab(v[j]);if(wp[U]>B[j])return false;
 for(let X=0;X<=N;X++){n++;if(wv[X]>wv[U]&&(weak?wp[X]<B[j]:wp[X]<=B[j]))return false}}
 return n
}
function allCE(w,B,G){let R=[],k=w[0].length;function go(p,t){if(p.length===k){for(let S=0;S<2**k;S++)if(isCE(w,p,B,S))R.push([p.slice(),S]);return}for(let a=0;a<=t;a++){p.push(a);go(p,t-a);p.pop()}}go([],G);return R}
function bitcount(s){let k=0;for(;s;s&=s-1)k++;return k}
function lift(v,p,b,S,rec,tail){
 let k=p.length,N=2**k-1,hold=[S,N^S],a=1-rec,q=p.slice(),idx=-1,k1=v[0].length;
 for(let i=0;i<k;i++)if((hold[a]>>i)&1){q[i]+=b[a]-sum(p,hold[a]);break}
 for(let i=0;i<k;i++)if((hold[rec]>>i)&1&&q[i]){idx=i;break}
 let D=k1-k+1;if(idx<0&&sum(p,hold[rec])>=b[rec])throw Error("budget");
 q=q.map(x=>D*x).concat(Array(k1-k).fill(1));if(idx>=0)q[idx]-=k1-k;return [q,b.map(x=>D*x),rec?S:S+2**k1-2**k]
}
function minGap(x){let z=tab(x).sort((a,b)=>a-b);return Math.min(...z.slice(1).map((a,i)=>a-z[i]))}
function frontier(v){let A=tab(v[0]),B=tab(v[1]),a=-1,F=[];for(let i of B.map((_,i)=>i).sort((i,j)=>B[i]-B[j]))if(A[i]>a){a=A[i];F.push(i)}return F}
let runs=0,priceWitnesses=0,full=0,checks=0,oneSide=0,cross=0,reverse=0,sharp=false,empties=0,bothNonempty=0,unwitnessed=0,hyp=Array(20).fill(0);
for(let k=1;k<=4;k++)for(let n=k+1;n<=10;n++){
 for(let z=0;z<4;z++){
  let h=Array.from({length:2},()=>Array.from({length:k},(_,i)=>(1<<i)*11+rnd(9)));
  if(!h.every(w=>minGap(w)>0))continue;
  if(z%2)h[1].reverse();
  let T=Array.from({length:2},()=>Array.from({length:n-k},(_,i)=>(1<<i)*50+rnd(4)));
  let v=h.map((w,j)=>w.map(x=>x*(1+T[j].reduce((a,b)=>a+b,0))).concat(T[j]));
  if(!v.every(x=>minGap(x)>0))throw Error("generic");
  let F=frontier(v),FH=frontier(h),FT=frontier(T);
  if(JSON.stringify(F)!==JSON.stringify(FH.flatMap(x=>FT.map(y=>x+(y<<k)))))throw Error("frontier fibre");
  cross+=FH.length-1;hyp[3]+=F.length;hyp[4]+=F.length-FH.length;hyp[5]+=FH.length-1;
  for(let B of [[1,2],[2,1],[2,3],[3,2],[3,4],[4,3]]){
    runs++;let R=allCE(h,B,B[0]+B[1]);if(!R.length){B=B.map(x=>3*x);R=allCE(h,B,B[0]+B[1]);}if(!R.length){unwitnessed++;continue;}
    for(let [p,S] of R.slice(0,8)){priceWitnesses++;hyp[0]++;
      let H=[S,2**k-1^S];
      for(let rec=0;rec<2;rec++)if(H[1-rec]){
        let [q,C,L]=lift(v,p,B,S,rec,T),c=isCE(v,q,C,L);if(!c)throw Error("lift");
        full++;checks+=c;
        hyp[1]++;hyp[2]+=isCE(h,q.slice(0,k),C,S)>0;if(!isCE(h,q.slice(0,k),C,S))throw Error("reverse");reverse++;
        if(H[rec]){bothNonempty++;hyp[7]++}else{empties++;hyp[8]++}
        let w=v.map(x=>x.slice());w[rec][k]+=17*w[rec][0];
        let cc=isCE(w,q,C,L);if(!cc)throw Error("one lex side");oneSide++;checks+=cc;hyp[9+rec]++;
        hyp[11+(Math.floor((n-k-1)/2))%5]++;
        if(B[1-rec]*k>=B[rec])hyp[16]++;
        if(bitcount(H[rec])<=1)hyp[17]++;
        if(n===10)hyp[18]++;
      }
    }
  }
 }
}
sharp=!!isCE([[10,1],[1,10]],[1,1],[1,1],1)&&!allCE([[10],[1]],[1,1],2).length;
if(!sharp)throw Error("nonlex converse");
hyp[19]=1;hyp[6]=cross;
return {runs,priceWitnesses,full,checks,oneSide,cross,reverse,sharp,empties,bothNonempty,unwitnessed,hyp}
}
if(typeof process!=="undefined"&&process.argv[1])console.log(JSON.stringify(replay()));
