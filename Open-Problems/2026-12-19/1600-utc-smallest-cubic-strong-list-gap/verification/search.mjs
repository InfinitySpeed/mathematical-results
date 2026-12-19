import {enumerate} from "./graphs.mjs";
const G=enumerate();
function at(arg){
const p=1009, mod=x=>(x%p+p)%p;
const inv=x=>{for(let y=1;y<p;y++)if(mod(x*y)===1)return y;throw Error('zero');};
const fs=[1,1,2,6,24,120];
const wt=fs.map((_,d)=>fs.slice(0,d+1).map((_,a)=>mod((d-a)%2?-inv(fs[a]*fs[d-a]):inv(fs[a]*fs[d-a]))));
const bits=x=>{let v=[];while(x){v.push(31-Math.clz32(x&-x));x&=x-1;}return v;};
const perm=[];function go(S){if(S.length===6){perm.push(S);return;}for(let i=0;i<6;i++)if(!S.includes(i))go([...S,i]);}go([]);
let sumTests=0, results=[],seed=484;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;};
for(const x of arg.cand[12].filter(x=>x.pc<=90)){
 const n=x.B.length, ee=x.B.flatMap((m,i)=>bits(m).filter(j=>j>i).map(j=>[i,j]));
 const coords=x.p.map(pp=>{let q=Array(n);pp.forEach((v,j)=>bits(v).forEach(i=>q[i]=j));
  let C=Array.from({length:6},()=>Array(6).fill(0)),sign=1;for(const [i,j] of ee){if(q[i]>q[j])sign=-sign;C[Math.min(q[i],q[j])][Math.max(q[i],q[j])]++;}
  const vals=perm.map(t=>{let g=sign;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=0;k<C[i][j];k++)g=mod(g*(t[i]-t[j]));return g;});
  return {q,vals};
 });
 function coeff(d){let c=0;
 for(const {q,vals} of coords){let W=Array.from({length:6},()=>Array(6).fill(1));let limits=Array(6).fill(5);
   for(let i=0;i<n;i++){limits[q[i]]=Math.min(limits[q[i]],d[i]);for(let k=0;k<=d[i];k++)W[q[i]][k]=mod(W[q[i]][k]*wt[d[i]][k]);}
   for(let j=0;j<perm.length;j++){let t=perm[j];if(t.some((a,i)=>a>limits[i]))continue;let v=vals[j];for(let i=0;i<6;i++)v=mod(v*W[i][t[i]]);c=mod(c+v);}
 }return c;}
 let hit=null,r=90-x.pc,T=new Set();
 for(let it=0;it<240&&!hit;it++){
   let d=Array(n).fill(5);for(let z=0;z<r;){let i=rand(n);if(d[i]){d[i]--;z++;}}
   const kk=d.join('');if(T.has(kk))continue;T.add(kk);sumTests++;
   let c=coeff(d);if(c)hit={d,c};
 }
 results.push({id:x.id,e:x.pc,T:T.size,hit});
}
return {p, sumTests,results};
}
function twins(arg){
const p=1009, mod=x=>(x%p+p)%p;
const inv=x=>{for(let y=1;y<p;y++)if(mod(x*y)===1)return y;throw Error('zero');};
const fs=[1,1,2,6,24,120];
const wt=fs.map((_,d)=>fs.slice(0,d+1).map((_,a)=>mod((d-a)%2?-inv(fs[a]*fs[d-a]):inv(fs[a]*fs[d-a]))));
const bits=x=>{let v=[];while(x){v.push(31-Math.clz32(x&-x));x&=x-1;}return v;};
const perm=[];function go(S){if(S.length===6){perm.push(S);return;}for(let i=0;i<6;i++)if(!S.includes(i))go([...S,i]);}go([]);
let sumTests=0, results=[],seed=484;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;};
for(const x of arg.cand[12].filter(x=>[66,71,78,84].includes(x.id))){
 const n=x.B.length, ee=x.B.flatMap((m,i)=>bits(m).filter(j=>j>i).map(j=>[i,j]));
 const coords=x.p.map(pp=>{let q=Array(n);pp.forEach((v,j)=>bits(v).forEach(i=>q[i]=j));
  let C=Array.from({length:6},()=>Array(6).fill(0)),sign=1;for(const [i,j] of ee){if(q[i]>q[j])sign=-sign;C[Math.min(q[i],q[j])][Math.max(q[i],q[j])]++;}
  const vals=perm.map(t=>{let g=sign;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=0;k<C[i][j];k++)g=mod(g*(t[i]-t[j]));return g;});
  return {q,vals};
 });
 function coeff(d){let c=0;
 for(const {q,vals} of coords){let W=Array.from({length:6},()=>Array(6).fill(1));let limits=Array(6).fill(5);
   for(let i=0;i<n;i++){limits[q[i]]=Math.min(limits[q[i]],d[i]);for(let k=0;k<=d[i];k++)W[q[i]][k]=mod(W[q[i]][k]*wt[d[i]][k]);}
   for(let j=0;j<perm.length;j++){let t=perm[j];if(t.some((a,i)=>a>limits[i]))continue;let v=vals[j];for(let i=0;i<6;i++)v=mod(v*W[i][t[i]]);c=mod(c+v);}
 }return c;}
 let hit=null,r=90-x.pc,T=new Set();
 const twins=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if((x.B[i]>>j&1)&&(x.B[i]^(1<<j))===(x.B[j]^(1<<i)))twins.push([i,j]);
 for(let it=0;it<64&&!hit;it++){
   let d=Array(n).fill(5);for(const [i,j] of twins)d[j]--;for(let z=twins.length;z<r;){let i=rand(n);if(d[i]){d[i]--;z++;}}
   if(twins.some(([i,j])=>d[i]===d[j]))continue;
   const kk=d.join('');if(T.has(kk))continue;T.add(kk);sumTests++;
   let c=coeff(d);if(c)hit={d,c};
 }
 results.push({id:x.id,e:x.pc,T:T.size,hit});
}
return {p, sumTests,results};
}
function pools(arg){
const pop=x=>{let k=0;while(x){x&=x-1;k++;}return k;};
const bits=x=>{let v=[];while(x){v.push(31-Math.clz32(x&-x));x&=x-1;}return v;};
const sets=[63,455,504]; // pools 0..2,3..5,6..8; unions 0+1, 0+2,1+2
if(sets.some(m=>pop(m)!==6))throw Error('pools');
const P=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function solver(B,L){let domains=L.slice(),choice=Array(B.length).fill(-1),nodes=0;
 function dfs(todo){nodes++;if(!todo)return true;let k=-1,sz=10,maxd=-1;
 for(const i of bits(todo)){const z=pop(domains[i]), d=pop(B[i]&todo);if(!z)return false;if(z<sz||z===sz&&d>maxd){k=i;sz=z;maxd=d;}}
 for(const c of bits(domains[k])){let rr=B[k]&todo, changed=[];for(const j of bits(rr))if(domains[j]>>c&1){domains[j]^=1<<c;changed.push(j);}choice[k]=c;if(dfs(todo^(1<<k)))return true;choice[k]=-1;for(const j of changed)domains[j]|=1<<c;}
 return false;
 }return {yes:dfs((1<<B.length)-1),choice,nodes};
}
let report=[],found=[];
for(const x of arg.cand[12].slice().sort((a,b)=>b.pc-a.pc)){
 let pcs=x.p[0].map(bits),L=Array(x.B.length).fill(0), checked=0,nodes=0,w=null;
 function rec(j){if(j===6){checked++;const a=solver(x.B,L);nodes+=a.nodes;if(!a.yes){w=L.slice();return true;}return false;}
 for(const p of (j===0?[P[0]]:P)){pcs[j].forEach((v,k)=>L[v]=sets[p[k]]);if(rec(j+1))return true;}return false;
 }
 rec(0);report.push({id:x.id,e:x.pc,checked,nodes,found:!!w});if(w){found.push({id:x.id,w});break;}
}
return {report,found};
}
function mixed(arg){
function pop(v){v-=v>>>1&0x55555555;v=(v&0x33333333)+(v>>>2&0x33333333);return Math.imul((v+(v>>>4))&0x0F0F0F0F,0x01010101)>>>24;}
const mask=n=>(1<<n)-1;
const low=x=>31-Math.clz32(x&-x);
const bits=x=>{let a=[];while(x){a.push(low(x));x&=x-1;}return a;};
let nodes=0;
function solve(B,lists,cap=30000){
 const D=lists.slice(),n=B.length,H=B.map(pop);let z=0;
 function dfs(todo){if(!todo)return 1;if(++z>cap)return -1;
   let k=-1,sz=8,dg=-1;
   for(let p=todo;p;p&=p-1){const i=low(p),t=pop(D[i]);if(!t)return 0;if(t<sz||t===sz&&H[i]>dg){sz=t;dg=H[i];k=i;}}
   todo^=1<<k;
   for(let p=D[k];p;p&=p-1){let bit=p&-p,undo=0,dead=false;
    for(let b=B[k]&todo;b;b&=b-1){const i=low(b);if(D[i]&bit){D[i]^=bit;undo|=b&-b;if(!D[i]){dead=true;break;}}}
    const r=dead?0:dfs(todo);if(r)return r;
    for(let b=undo;b;b&=b-1)D[low(b)]|=bit;
   }
   return 0;
 }
 const r=dfs(mask(n));nodes+=z;return r;
}
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const patterns=[[126,125,123],[63,455,504],[63,207,243],[63,455,504]];
const result=[];
for(const x of [...arg.cand[12]].sort((a,b)=>b.pc-a.pc)){
 let pcs=x.p[0].map(bits),L=Array(x.B.length).fill(0), checked=0,start=nodes,w=null,to=0;
 for(let z=0;z<3&&!w;z++){
 const pats=patterns[z];
 if(pats.some(m=>pop(m)!==6))throw Error('pattern');
 function rec(j){if(j===6){checked++;const a=solve(x.B,L);if(a<0)to++;if(a===0){w=L.slice();return true;}return false;}
 for(const p of (j===0?[perms[0]]:perms)){pcs[j].forEach((v,k)=>L[v]=pats[p[k]]);if(rec(j+1))return true;}return false;
 }
 rec(0);
 }
 result.push({id:x.id,e:x.pc,checked,to,nodes:nodes-start,w});if(w)break;
}
return result;
}
function random(arg){
function pop(v){v-=v>>>1&0x55555555;v=(v&0x33333333)+(v>>>2&0x33333333);return Math.imul((v+(v>>>4))&0x0F0F0F0F,0x01010101)>>>24;}
const mask=n=>(1<<n)-1,low=x=>31-Math.clz32(x&-x);
let nodes=0;
function solve(B,lists,cap){
 const D=lists.slice(),n=B.length,H=B.map(pop);let z=0;
 function dfs(todo){if(!todo)return 1;if(++z>cap)return -1;
   let k=-1,sz=8,dg=-1;
   for(let p=todo;p;p&=p-1){const i=low(p),t=pop(D[i]);if(!t)return 0;if(t<sz||t===sz&&H[i]>dg){sz=t;dg=H[i];k=i;}}
   todo^=1<<k;
   for(let p=D[k];p;p&=p-1){let bit=p&-p,undo=0,dead=false;
    for(let b=B[k]&todo;b;b&=b-1){const i=low(b);if(D[i]&bit){D[i]^=bit;undo|=b&-b;if(!D[i]){dead=true;break;}}}
    const r=dead?0:dfs(todo);if(r)return r;
    for(let b=undo;b;b&=b-1)D[low(b)]|=bit;
   }
   return 0;
 }
 const r=dfs(mask(n));nodes+=z;return {r,z};
}
let seed=618863,rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;};
let outcomes=[];
for(const x of [arg.cand[10][0],...arg.cand[12].slice().sort((a,b)=>b.pc-a.pc).slice(0,12)]){
 let good=0,bad=0,time=0,w=null,best=0,tested=0,last=null;let sols=[];let n=x.B.length;
 for(let h=0;h<4800;h++){
  let C=7+h%4,L=[];
  if(h%17<7||!last){for(let i=0;i<n;i++){let b=0;while(pop(b)<6)b|=1<<rnd(C);L.push(b);}}
  else {L=last.slice();let i=rnd(n),g=[...Array(C).keys()].filter(j=>L[i]>>j&1),q=[...Array(C).keys()].filter(j=>!(L[i]>>j&1));if(!q.length||L.some(b=>b>=1<<C))continue;L[i]^=(1<<g[rnd(g.length)])|(1<<q[rnd(q.length)]);}
  const y=solve(x.B,L,50000);tested++;
  if(!y.r){bad++;w=L;break;}
  if(y.r<0){time++;continue;}
  good++;
  if(y.z>best||(h%23===0)){last=L;best=y.z;}
 }
 outcomes.push({id:x.id,n,tested,good,bad,time,best,w});if(w)break;
}
return {nodes,outcomes};
}
function weak(arg){
function pop(v){v-=v>>>1&0x55555555;v=(v&0x33333333)+(v>>>2&0x33333333);return Math.imul((v+(v>>>4))&0x0F0F0F0F,0x01010101)>>>24;}
const lo=x=>31-Math.clz32(x&-x);
let results=[];
for(const c of [...arg.cand[10],...arg.cand[12]]){
 const B=c.B,n=B.length,T=(1<<n)-1,F=Array(n).fill(6),S=[],memo=new Set(),C=185000;
 let calls=0,stopped=false;
 function rec(left){
   if(!left)return true;
   if(++calls>C){stopped=true;return false;}
   for(let p=left;p;p&=p-1){const i=lo(p);if(F[i]>pop(B[i]&left)){const a=F[i];F[i]=0;S.push([i,-1]);const yes=rec(left^(1<<i));if(yes)return true;S.pop();F[i]=a;return false;}}
   let key=F.join('');if(memo.has(key))return false;
   let states=[];
   for(let p=left;p;p&=p-1){const i=lo(p),d=B[i]&left, R=[];let M=0,sp=0;
     for(let q=d;q;q&=q-1){let j=lo(q);if(F[j]===1){M|=1<<j;sp++;}else if(F[j]<F[i])R.push(j);}
     if(sp>=F[i])continue;
     function sc(a,save,bg){
       let score=0,zeros=0,buffer=0;
       for(let q=d&~save;q;q&=q-1){const t=lo(q);buffer+=F[t]===2?3:F[t]===3?1:0;zeros+=F[t]===2;}
       for(let q=B[i]&left;q;q&=q-1){const t=lo(q);score+=pop(B[t]&left);}
       states.push([i,save, 10*pop(save)-16*zeros-3*buffer+4*F[i]-pop(d)+0.01*score]);
       for(let j=a;j<R.length;j++)if(F[R[j]]<bg)sc(j+1,save|(1<<R[j]),bg-F[R[j]]);
     }
     sc(0,M,F[i]-sp);
   }
   states.sort((a,b)=>b[2]-a[2]); 
   for(const [i,s] of states){const f=F[i],hit=B[i]&left&~s;F[i]=0;for(let p=hit;p;p&=p-1)F[lo(p)]--;S.push([i,s]);if(rec(left^(1<<i)))return true;S.pop();
     for(let p=hit;p;p&=p-1)F[lo(p)]++;F[i]=f;if(stopped)break;}
   if(!stopped)memo.add(key);
   return false;
 }
 let certified=rec(T);results.push({id:c.id,n,certified,calls,stopped,S:certified?S:null});
}
return results;
}
const tasks={at,twins,pools,mixed,random,weak};if(!tasks[process.argv[2]])throw Error("choose at, twins, pools, mixed, random or weak");console.log(tasks[process.argv[2]](G));
