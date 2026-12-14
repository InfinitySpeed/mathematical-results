const phi=["01","0020","034","00224","03220"];
let w="0";while(w.length<2400)w=[...w].map(x=>phi[x]).join("");w=w.slice(0,2400);
const gcd=(a,b)=>b?gcd(b,a%b):a;
function pts(w,bit){let p=[0,0,0],out=[p.slice()];for(let j=0;j<w.length;j++){
 const x=+w[j], d=x===0||x===2?0:1;
 if(x>=2){const a=bit(x,j)?d:2,b=bit(x,j)?2:d;p[a]++;out.push(p.slice());p[b]++;}
 else p[d]++;
 out.push(p.slice());}return out;}
function first(P){
 let bound=P.length, ans=null;
 for(let a=0;a<bound-5;a++){
 const x=P[a], M=new Map;
 for(let b=a+1;b<bound;b++){
  const y=P[b],u=y[0]-x[0],v=y[1]-x[1],w=y[2]-x[2],g=gcd(gcd(u,v),w),code=(u/g)+","+(v/g)+","+(w/g);
  const a1=M.get(code)||[];a1.push(b);M.set(code,a1);
  if(a1.length===5){bound=b;ans=[a,...a1];break;}
 }}
 return ans;
}
function colorCNF(w,d,key=null){
 const pool=[],start=[0,0,0];let vars=0;
 pool.push([start.slice(),0]);
 const labels=new Map;let j=-1;for(const x of w.slice(0,d)){j++;
  const a=+x===0||+x===2?0:1;
  if(+x>=2){const k=key?key(j,w):String(j);if(!labels.has(k))labels.set(k,++vars); const variable=labels.get(k);for(const [r,s] of [[2,-1],[a,1]]){const p=start.slice();p[r]++;pool.push([p,s*variable]);}start[2]++;}
  start[a]++;pool.push([start.slice(),0]);
 }
 const all=new Map;let lines=0;
 for(let a=0;a<pool.length;a++){
  const p=pool[a][0],D=new Map;
  for(let b=a+1;b<pool.length;b++){
   const q=pool[b][0].map((x,i)=>x-p[i]);if(q.some(x=>x<0))continue;
   const g=gcd(gcd(q[0],q[1]),q[2]);if(!g)continue;
   const k=q.map(x=>x/g).join(),bins=D.get(k)||[a];bins.push(b);D.set(k,bins);
  }
  for(const z of D.values())if(z.length>=6){
   lines++;
   function sel(i,k,c){
    if(k===6){const y=[...new Set(c)].sort((a,b)=>a-b);all.set(y.join(),y);return;}
    for(let j=i;j<=z.length-6+k;j++){
      const v=-pool[z[j]][1];if(v&&c.includes(-v))continue;
      sel(j+1,k+1,v?c.concat(v):c);
    }
   }sel(0,0,[]);
  }
 }
 return {vars, clauses:[...all.values()],pool,lines,labels};
}
function SAT(n,C){
 let nodes=0;const stat=new Uint8Array(n+1);
 function rec(A){nodes++;let best;
 while(true){let change=false;best=null;
 for(const q of C) {let alive=true,und=[];for(const x of q){const z=A[Math.abs(x)];if(z===(x>0?1:2)){alive=false;break;}if(!z)und.push(x);}
 if(!alive)continue;if(!und.length)return false;
 if(und.length===1){const x=und[0];A[Math.abs(x)]=x>0?1:2;change=true;}
 if(!best||und.length<best.length)best=und;
 }if(!change)break;}
 if(!best)return A;
 const j=Math.abs(best[0]);for(const x of [1,2]){const B=A.slice();B[j]=x;const w=rec(B);if(w)return w;}return false;
 }
 const r=rec(stat);return {sat:!!r,r,nodes};
}
const bits=[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,1,0,1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,1,0,1,1,1,0,0,1,0,0,0,0,0,1,1,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,1,0,1,0,1,0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,1,0,0,1,0,1,0,1,1,0,0,1,0,1,1,0,0,0,1,0,1,0,0,0,1,0,0,0,0,1,0,0,1,0,1,1,1,1,1,0,1,1,0,0,1,1,1,0,1,1,0,1,1,1,0,0,1,0,1,1,0,0,1,1,1,0,1,1,0,1,1,0,1,1,0,1,1,1,0,0,0,1,1,0,1,1,0,0,0,0,1,1,1,0,1,1,0,0,0,1,1,0,1,1,0,1,0,0,1,1,0,1,1,1,0,0,0,1,1,0,1,1,1,0,0,0,1,1,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,1,0,1,1,1,1,0,0,1,0,1,1,0,0,0,0,0,0,1,1,0,1,0,1,0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,1,0,1,0,0,1,0,0,0,1,1,1,0,0,1,0,1,1,0,1,1,1,0,0,1,1,1,0,0,1,1,1,1,1,1,1,0,1,1,1,1,1,0,1,1,0,0,1,1,1,0,1,1,0,0,0,0,0,1,0,1,1,1,0,0,1,1,1,0,1,1,0,1,1,1,0,1,0,1,1,1,0,0,1,1,1,0,1,1,0,0,0,0,1,1,0,1,0,1,0,0,1,1,1,0,1,1,1,1,0,1,0,1,0,1,0,1,1,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,1,0,1,0,1,0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,1,0,0,1,0,1,0,1,1,0,0,1,0,1,1,0,0,0,1,0,1,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,1,1,0,0,0,1,1,0,1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,1,0,1,1,1,0,0,1,0,0,0,0,0,1,1,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,1,0,1,0,1,0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
for(let b=0;b<8;b++){const P=pts(w,(x)=>(b>>(x-2))&1),ans=first(P);if(!ans||ans[5]>110)throw Error('fixed-order obstruction');console.log(JSON.stringify({b,ans}));}
for(const k of [(i,w)=>w.slice(i-1,i+1),(i,w)=>w.slice(i,i+2),(i,w)=>w.slice(i-1,i+2)]){const F=colorCNF(w,600,k);if(SAT(F.vars,F.clauses).sat)throw Error('context unexpectedly SAT');}
for(const p of [1,2,3,4,5,6,7,9,12]){const F=colorCNF(w,1100,(i,w)=>w[i]+":"+i%p);if(SAT(F.vars,F.clauses).sat)throw Error('period unexpectedly SAT '+p);}
let j=0;const mm=new Map;
for(let i=0;i<1800;i++)if(+w[i]>=2)mm.set(i,bits[j++]);
const P=pts(w.slice(0,1800),(x,i)=>mm.get(i));
if(j!==bits.length||P.length!==2367)throw Error('witness length');
let checks=0;
for(let i=0;i<P.length;i++){
 const R=new Map;
 if(P[i].reduce((a,b)=>a+b)!==i)throw Error('nonmonotone');
 for(let j=i+1;j<P.length;j++){
  const t=j-i,x=P[j][0]-P[i][0],y=P[j][1]-P[i][1],a=gcd(t,x),b=gcd(t,y),s=[x/a,t/a,y/b,t/b].join();
  const c=(R.get(s)||0)+1;if(c===5)throw Error('six collinear');R.set(s,c);checks++;
 }
}
console.log(JSON.stringify({unitSteps:P.length-1,adaptivePairChecks:checks,excludedFixedPolicies:8,excludedContextClasses:3,excludedPeriods:[1,2,3,4,5,6,7,9,12]}));
