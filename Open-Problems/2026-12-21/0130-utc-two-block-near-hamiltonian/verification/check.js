'use strict';
// Node.js, no packages. Two join checks and three structural controls.
const first=(()=>{

function detector(n,k,l,A){
 const pool=new Uint16Array(n*(1<<n));
 for(let s=0;s<n;s++){
   const sm=1<<s;
   const by=Array.from({length:n},()=>[]);
   function dfs(u,M,d){
    if(d>=l){
      const o=M^sm^(1<<u),P=by[u];
      for(const [w,e] of P)if(!(o&w)&&Math.max(d,e)>=k)return true;
      P.push([o,d]);
    }
    for(let b=A[u]&~M;b;b&=b-1){const m=b&-b,v=31-Math.clz32(m);if(dfs(v,M|m,d+1))return true;}
    return false;
   }
   if(dfs(s,sm,0))return true;
 }
 return false;
}
function reps(){
 const out=[];
 for(let m=0;m<32;m++){
  const shifts=Array.from({length:5},(_,i)=>((m<<i)|(m>>(5-i)))&31);
  const flip=((~m)&31).toString(2).padStart(5,'0').split('').reverse().join('');
  const q=parseInt(flip,2);
  shifts.push(...Array.from({length:5},(_,i)=>((q<<i)|(q>>(5-i)))&31));
  if(Math.min(...shifts)===m)out.push(m);
 }
 return out;
}
function sweep(){
 const A=new Uint16Array(8),all=[],examples=[];
 for(const rim of reps())for(let c=0;c<2;c++){
  const misses=[0,0,0],n=8;
  for(let m=0;m<32768;m++){
   A.fill(0);const arc=(u,v)=>A[u]|=1<<v;
   for(let i=0;i<5;i++){const j=(i+1)%5;rim>>i&1?arc(i,j):arc(j,i);}
   arc(5,6);arc(6,7);c?arc(7,5):arc(5,7);
   for(let i=0;i<5;i++)for(let j=5;j<8;j++)m>>(i*3+j-5)&1?arc(i,j):arc(j,i);
   for(let l=1;l<=3;l++){
    if(!detector(n,6-l,l,A)){misses[l-1]++;if(examples.length<8)examples.push([rim,c,m,l,[...A]]);}
   }
  }
  all.push({rim,c,misses});
 }
 return {all,examples,reps:reps()};
}
return sweep();
})();
const second=(()=>{

function rimOrbits(){const covered=new Set(),reps=[];
function apply(m,s,rev){let q=0;for(let i=0;i<5;i++){const j=rev?(s-i+9)%5:(i+s)%5,b=(m>>i&1)^+rev;q|=b<<j;}return q;}
for(let m=0;m<32;m++)if(!covered.has(m)){reps.push(m);for(let t=0;t<5;t++)for(const r of [false,true])covered.add(apply(m,t,r));}
if(covered.size!==32)throw Error('rim count');return reps;}
const P=Array.from({length:256},(_,x)=>x.toString(2).replaceAll('0','').length);
const masks=Array.from({length:8},(_,s)=>Array.from({length:8},(_,t)=>{
 const R=Array.from({length:7},()=>[]);if(s!==t)for(let m=0;m<256;m++)if(!(m&((1<<s)|(1<<t))))R[P[m]].push(m);return R;
}));
function verify(){
 const counts=[0,0,0],extended=[0,0,0],B=new Uint8Array(8),memo=new Int8Array(2048),stamp=new Uint16Array(2048);
 function check(){
  let found=0,moment=0;
  for(let s=0;s<8;s++){
    ++moment;
    function reach(t,m){const key=t*256+m;if(stamp[key]===moment)return memo[key];
       stamp[key]=moment;let ok=0;
       if(m===0)ok=(B[s]>>t)&1;
       else for(let j=0;j<8&&!ok;j++)if((m>>j&1)&&(B[j]>>t&1))ok=reach(j,m^(1<<j));
       return memo[key]=ok;
    }
    for(let t=0;t<8;t++)if(t!==s){
     const R=masks[s][t];
     for(let l=1;l<=3;l++)if(!(found>>(l-1)&1)){
      const k=6-l;
      outer:for(let a=k-1;a<=6;a++)for(let b=l-1;b<=6-a;b++)for(const X of R[a])if(reach(t,X))for(const Y of R[b]){
        if(!(X&Y)&&reach(t,Y)){found|=1<<(l-1);if(a+b>4)extended[l-1]++;break outer;}
      }
     }
     if(found===7)return true;
    }
  }
  return false;
 }
 for(const p of rimOrbits())for(let c=0;c<2;c++)for(let x=0;x<32768;x++){
  B.fill(0);stamp.fill(0);
  for(let i=0;i<5;i++){const j=(i+1)%5;p>>i&1?B[i]|=1<<j:B[j]|=1<<i;}
  B[5]|=64;B[6]|=128;if(c)B[7]|=32;else B[5]|=128;
  for(let j=0;j<15;j++){const v=j%5,w=5+(j/5|0);if(x>>j&1)B[v]|=1<<w;else B[w]|=1<<v;}
  if(!check())throw Error([p,c,x]);counts[0]++;counts[1]++;counts[2]++;
 }
 return {counts,extended,orbits:rimOrbits()};
}
return verify();
})();
const third=(()=>{

function paths(A,s,t){const n=A.length,seen=[];function go(u,V,d){if(u===t){seen.push([V^((1<<s)|(1<<t)),d]);return;}for(let v=0;v<n;v++)if(!(V>>v&1)&&(A[u]>>v&1))go(v,V|(1<<v),d+1);}go(s,1<<s,0);return seen;}
function forbidden(A,k,l){for(let s=0;s<A.length;s++)for(let t=0;t<A.length;t++)if(s!==t){const P=paths(A,s,t);for(const [x,a] of P)if(a>=k)for(const [y,b] of P)if(b>=l&&!(x&y))return true;}return false;}
function tournaments(){
 let exceptional=0;
 const histogram={};
 for(let m=0;m<32768;m++){
  const A=new Uint8Array(6);let j=0;
  for(let u=0;u<6;u++)for(let v=0;v<u;v++,j++)m>>j&1?A[u]|=1<<v:A[v]|=1<<u;
  if(forbidden(A,4,2))continue;exceptional++;
  const R=[...A].map((x,i)=>x|(1<<i));
  for(let v=0;v<6;v++)for(let u=0;u<6;u++)if(R[u]>>v&1)R[u]|=R[v];
  const sizes=[];let cover=0;
  for(let v=0;v<6;v++)if(!(cover>>v&1)){let z=0;for(let u=0;u<6;u++)if((R[u]>>v&1)&&(R[v]>>u&1))z|=1<<u;cover|=z;sizes.push(z.toString(2).replaceAll('0','').length);}
  const tag=sizes.sort().join(',');histogram[tag]=(histogram[tag]||0)+1;
  if(tag!=='3,3')throw Error('wrong exception');
 }
 return{exceptional,histogram};
}
function crosses(){
 let witness=0,all=0;
 for(let k=5;k<=25;k++){
  const g=[k-2,1,k-2,k-3], n=g.reduce((a,b)=>a+b), A=Array.from({length:n},(_,i)=>[(i+1)%n]);A[0].push(g[0]+g[1]); A[g[0]].push(n-g[3]);
  let max=0, pairs=0; 
  for(let s=0;s<n;s++){
   const ps=Array.from({length:n},()=>[]);
   function dfs(u,M,d){const list=ps[u];const x=M^(1n<<BigInt(s))^(1n<<BigInt(u));
    if(u!==s)for(const [y,e] of list)if(!(x&y)){max=Math.max(max,d,e);pairs++;}
    if(u!==s)list.push([x,d]);for(const v of A[u]){const m=1n<<BigInt(v);if(!(M&m))dfs(v,M|m,d+1);}
   }dfs(s,1n<<BigInt(s),0);
  }
  if(max!==k-1||pairs!==4)throw Error([k,max,pairs]);witness++;
  for(let a=1;a<k;a++)for(let b=1;a+b<k;b++)for(let c=1;b+c<k;c++)for(let d=1;d+2<k;d++){
   all++;if(a+b+c+d>3*k-6)throw Error('gap bound');
  }
 }
 return{witness,integerGapCases:all};
}
function forest(){
 let pm=932578, rnd=m=>((pm=(Math.imul(pm,1664525)+1013904223)>>>0)%m), N=0,distinct=0;
 for(let trial=0;trial<2100;trial++){
  const k=3+rnd(22),l=2+rnd(k-1),n=2*k-1+rnd(22);if(k+l<6)continue;
  const E=[],start=[];
  for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(Math.min(v-u,n-v+u)>=l)E.push([u,v]);
  for(let i=E.length-1;i>0;i--){const j=rnd(i+1);[E[i],E[j]]=[E[j],E[i]];}
  function conflict([u,v],[p,q]){
   const X=[[u,0],[v,0],[p,1],[q,1]].sort((a,b)=>a[0]-b[0]);const a=X[0][0],b=X[1][0],c=X[2][0],d=X[3][0];
   if(a===b||b===c||c===d||X[0][1]!==X[2][1])return false;
   return [[b-a,d-c],[c-b,n+a-d]].some(([x,y])=>Math.min(x,y)>=l&&Math.max(x,y)>=k);
  }
  for(const e of E)if(!start.some(f=>conflict(e,f)))start.push(e);
  const FF=[0,1].map(()=>Array.from({length:2*n},(_,i)=>i));
  for(let [a,b] of start){if(2*(b-a)>n)[a,b]=[b,a];const d=(n+b-a)%n,h=+(2*d>n+l-k);if(h)[a,b]=[b,a];b+=n;
   const f=FF[h];function root(j){while(j!==f[j])j=f[j];return j;}const x=root(a),y=root(b);if(x===y)throw Error('forest cycle');f[x]=y;}
  N++;distinct+=start.length;
 }
 return {checks:N,longEdges:distinct};
}
return {tournaments:tournaments(),crosses:crosses(),forest:forest()};
})();
if(first.all.length!==8||first.all.some(r=>r.misses.some(x=>x))||second.counts.some(x=>x!==262144)||third.tournaments.exceptional!==80||third.forest.checks!==2100)throw Error('wrong totals');
console.log(JSON.stringify({first,second,third},null,2));
