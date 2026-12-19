function catalogue(){
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const lcm=(a,b)=>a/gcd(a,b)*b;
function det(A){let M=A.map(r=>r.slice()), sign=1, last=1;
for(let i=0;i<A.length-1;i++){let p=i;while(p<A.length&&!M[p][i])p++;if(p===A.length)return 0;if(p!==i){[M[i],M[p]]=[M[p],M[i]];sign=-sign;}let v=M[i][i];for(let j=i+1;j<A.length;j++)for(let k=i+1;k<A.length;k++)M[j][k]=(M[j][k]*v-M[j][i]*M[i][k])/last;for(let j=i+1;j<A.length;j++)M[j][i]=0;last=v;}return sign*M.at(-1).at(-1);}

let supports=0,tuples=0,raw=0,counts={},positive={};let sample=[];
function cat(w,lo){if(w.length<6){for(let q=lo;q<=6;q++)cat([...w,q],q);return;}tuples++;
 if(w.reduce((g,x)=>gcd(g,x),0)!==1)return;
 for(let d=1;d<=9;d++){
 const b=[];for(let mask=1;mask<64;mask++)if(w.reduce((z,x,i)=>z+((mask>>i)&1)*x,0)===d)b.push(mask);
 if(b.length<6)continue;supports++;
 function go(v,a){if(v.length===6){raw++;counts[d]=(counts[d]??0)+1;let C=v.map(x=>w.map((_,j)=>x>>j&1));if(!det(C))return;positive[d]=(positive[d]??0)+1;sample.push({d,w:w.slice(),v:v.slice()});return;}for(let i=a;i<=b.length-(6-v.length);i++)go([...v,b[i]],i+1);}go([],0);
 }}
cat([],1);return {supports,tuples,raw,counts,positive,sample};
}
function one(arg){
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const lcm=(a,b)=>a/gcd(a,b)*b;
function det(A){let M=A.map(r=>r.slice()), sign=1, last=1;
for(let i=0;i<A.length-1;i++){let p=i;while(p<A.length&&!M[p][i])p++;if(p===A.length)return 0;if(p!==i){[M[i],M[p]]=[M[p],M[i]];sign=-sign;}let v=M[i][i];for(let j=i+1;j<A.length;j++)for(let k=i+1;k<A.length;k++)M[j][k]=(M[j][k]*v-M[j][i]*M[i][k])/last;for(let j=i+1;j<A.length;j++)M[j][i]=0;last=v;}return sign*M.at(-1).at(-1);}

let cases=0, quotientLanes=0, maxByD={}, found={};
for(const {d,w,v} of arg){
 if(d===1)continue;
 const C=v.map(x=>w.map((_,j)=>x>>j&1));const delta=det(C), B=Math.abs(delta);
 const J=C.map((_,i)=>C.map((_,j)=>Math.sign(delta)*(-1)**(i+j)*det(C.filter((_,k)=>k!==j).map(r=>r.filter((_,k)=>k!==i)))));
 const W=w.map(x=>x*B/d), V=Array.from({length:64},(_,i)=>J.map(r=>r.reduce((s,x,k)=>s+((i>>k&1)?x:0),0)));
 const code=(v)=>v.map(x=>(x%B+B)%B).join(), R=new Map(Array.from({length:d},(_,r)=>[code(W.map(x=>r*x)),r]));
 for(let i=1;i<64;i++){
  const a=V[i], ord=a.reduce((q,x)=>lcm(q,B/gcd(x,B)),1);
  for(let m=1;m<ord;m++){
   cases++;const Z=a.map(x=>x*m);const r=R.get(code(Z));if(!r)continue;quotientLanes++;
   for(let s=r;Z.some((x,j)=>x>s*W[j]);s+=d){
     maxByD[d]=Math.max(maxByD[d]??0,s);
     if(found[s])continue;const L=Array.from({length:9},(_,i)=>i+1).filter(x=>s%x).reduce(lcm,1);
     if(L<s)continue;
     const x=Z.map((x,j)=>((s+L)*W[j]-x)/B);
     if(x.every(t=>Number.isInteger(t)&&t>=0))found[s]={s,L,d,w,v,i,m,x};
   }
 }
}
}
return {cases,quotientLanes,maxByD,found};}
function pair(arg){
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const lcm=(a,b)=>a/gcd(a,b)*b;
function det(A){let M=A.map(r=>r.slice()), sign=1, last=1;
for(let i=0;i<A.length-1;i++){let p=i;while(p<A.length&&!M[p][i])p++;if(p===A.length)return 0;if(p!==i){[M[i],M[p]]=[M[p],M[i]];sign=-sign;}let v=M[i][i];for(let j=i+1;j<A.length;j++)for(let k=i+1;k<A.length;k++)M[j][k]=(M[j][k]*v-M[j][i]*M[i][k])/last;for(let j=i+1;j<A.length;j++)M[j][i]=0;last=v;}return sign*M.at(-1).at(-1);}

const K=arg, witness={}, n=6,sTargets=[32,35,36,42,43,44,45,48,49,50];
let tests=0,fits=0,menus=0;
for(const {d,w,v} of K.slice().reverse()){
 if(d<5||sTargets.every(s=>witness[s]||s%d===0))continue;
 const C=v.map(x=>w.map((_,j)=>x>>j&1));const delta=det(C), B=Math.abs(delta);
 const J=C.map((_,i)=>C.map((_,j)=>Math.sign(delta)*(-1)**(i+j)*det(C.filter((_,k)=>k!==j).map(r=>r.filter((_,k)=>k!==i)))));
 const W=w.map(x=>x*B/d), V=Array.from({length:64},(_,i)=>J.map(r=>r.reduce((s,x,k)=>s+((i>>k&1)?x:0),0)));
 const code=(v)=>v.map(x=>(x%B+B)%B).join(), R=new Map(sTargets.filter(s=>s%d&&!witness[s]).map(s=>[code(W.map(x=>s*x)),[]]));
 for(const s of sTargets)if(s%d&&!witness[s])R.get(code(W.map(x=>s*x))).push(s);
 const match=(s,z)=>z.every((x,j)=>(s*W[j]-x)%B===0&&s*W[j]>=x);
 const Q=V.map(a=>{const ord=a.reduce((q,x)=>lcm(q,B/gcd(x,B)),1);return Array.from({length:ord},(_,m)=>a.map(x=>x*m));});
 for(let i=1;i<64;i++)for(let j=i+1;j<64;j++){
  const A=Q[i],Bv=Q[j];if(A.length<2||Bv.length<2)continue;
  for(let m=1;m<A.length;m++)for(let k=1;k<Bv.length;k++){
   const Z=A[m].map((x,l)=>x+Bv[k][l]);
   if(!Z.some((x,l)=>x>32*W[l]))continue;
   tests++;const ss=R.get(code(Z));if(!ss)continue;
   for(const s of ss){
    if(witness[s]||match(s,Z))continue;
    fits++;let sub=false;
    for(let a=0;a<=m&&!sub;a++)for(let b=0;b<=k&&!sub;b++){
     if(a===m&&b===k)continue;menus++;sub=match(s,A[a].map((x,l)=>x+Bv[b][l]));}
    if(sub)continue;
    let L=Array.from({length:9},(_,i)=>i+1).filter(x=>s%x).reduce(lcm,1);
    if(L<2*s)L*=Math.ceil(2*s/L);
    const x=Z.map((z,j)=>((s+L)*W[j]-z)/B);
    if(!x.every(t=>t>=0))continue;
    witness[s]={s,L,d,w,v,menu:[...Array(m).fill(i),...Array(k).fill(j)],x,flavor:'multiplicities'};
   }
  }
 }
}
return {tests,fits,menus,witness};}
function first(){
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const lcm=(a,b)=>a/gcd(a,b)*b;
function det(A){let M=A.map(r=>r.slice()), sign=1, last=1;
for(let i=0;i<A.length-1;i++){let p=i;while(p<A.length&&!M[p][i])p++;if(p===A.length)return 0;if(p!==i){[M[i],M[p]]=[M[p],M[i]];sign=-sign;}let v=M[i][i];for(let j=i+1;j<A.length;j++)for(let k=i+1;k<A.length;k++)M[j][k]=(M[j][k]*v-M[j][i]*M[i][k])/last;for(let j=i+1;j<A.length;j++)M[j][i]=0;last=v;}return sign*M.at(-1).at(-1);}
const n=6, es=[1,2,3,4,5,6,7,8,9];
const bases=[[15,23,27,39,61,62],[7,11,19,35,61,62],[7,27,43,51,61,62],[7,11,29,45,51,62]];
let seed=845381;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed^(seed>>>16))>>>0<n?seed%n:((seed^(seed>>>16))>>>0)%n;};
let pos=0, tests=0, qualifying=0, found={};
function run(rows,trial){
const C=rows.map(r=>Array.from({length:n},(_,i)=>(r>>i)&1));const delta=det(C), B=Math.abs(delta);if(!B)return;
const J=C.map((_,i)=>C.map((_,j)=>Math.sign(delta)*(-1)**(i+j)*det(C.filter((_,k)=>k!==j).map(r=>r.filter((_,k)=>k!==i)))));
const W=J.map(r=>r.reduce((s,x)=>s+x,0));if(W.some(x=>x<=0))return;pos++;
const d=B/W.reduce((g,x)=>gcd(g,x),B);
const V=Array.from({length:64},(_,i)=>J.map(r=>r.reduce((s,x,k)=>s+((i>>k&1)?x:0),0)));
const check=(sel,s)=>sel.every((x,j)=>x%B===0&&x<=s*W[j]);const z0=Array(n).fill(0);
for(let s=8;s<=35;s++)if(s%d&&!found[s]){
  let L=es.filter(x=>s%x).reduce(lcm,1);if(L<2*s)L*=Math.ceil(2*s/L);
  function tryX(seq){
    tests++;let Z=z0.slice();for(const id of seq)Z=Z.map((x,j)=>x+V[id][j]);if(!Z.every((x,j)=>(s*W[j]-x)%B===0&&(s+L)*W[j]>=x))return false;
    qualifying++;
    for(let b=0;b<1<<seq.length;b++){let Y=z0.slice();for(let i=0;i<seq.length;i++)if(b>>i&1)Y=Y.map((x,j)=>x+V[seq[i]][j]);
      if(Y.every((x,j)=>(s*W[j]-x)%B===0&&s*W[j]>=x))return false;
    }
    found[s]={s,L,rows:rows.slice(),d,seq,counts:Z.map((x,j)=>((s+L)*W[j]-x)/B),trial};return true;
  }
  for(let p=1;p<64&&!found[s];p++)tryX([p]);
  for(let a=1;a<64&&!found[s];a++)for(let b=a;b<64&&!found[s];b++)tryX([a,b]);
  for(let q=0;q<192&&!found[s];q++)tryX(Array.from({length:3+q%3},()=>1+rand(63)));
}}
bases.forEach((v,i)=>run(v,i));
for(let t=0;t<2700;t++)run(Array.from({length:6},()=>1+rand(63)),t+4);
return {pos,tests,qualifying,found};}
if(process.argv[2]==="first")console.log(first());else {const {sample,...meta}=catalogue(); console.log(meta); console.log(process.argv[2]==="two"?pair(sample):one(sample));}
