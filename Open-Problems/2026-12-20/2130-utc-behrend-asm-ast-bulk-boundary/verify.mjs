const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify({a,b}));};
const approachA=(()=>{function enumerate(n,tri){
const lim=tri?2*n-1:n, dict=new Map(), profile=new Map(), P=Array.from({length:1<<lim},(_,i)=>i.toString(2).replaceAll('0','').length);
const masks=Array.from({length:n+1},(_,k)=>P.flatMap((p,m)=>k===p?[m]:[]));
function opts(i,old){
const key=i*(1<<lim)+old;if(dict.has(key))return dict.get(key);
const lo=tri?i-1:0,hi=tri?2*n-1-i:n-1,W=(1<<(hi+1))-(1<<lo),opts=[];
for(const cur of masks[i]){
const change=cur^old;if(change&~W)continue;
let pref=0,inv=0,minus=0,l=n-1,r=n-1;
for(let j=0;j<lim;j++){const v=(cur>>j&1)-(old>>j&1);pref+=v;if(pref<0||pref>1)break;
if(v){if(v<0)minus++;l=Math.min(l,tri?j:i+j-1);r=Math.min(r,tri?lim-j-1:n-1-j+i-1);}
if(pref)inv+=(old>>j&1);
if(j===lim-1)opts.push([cur,inv,minus,l,r]);
}}
dict.set(key,opts);return opts;
}
function dfs(i,C,t,z,l,r){
if(i>n){if(!tri&&C!==(1<<n)-1)throw Error("state");const key=[l,r,z,t].join();profile.set(key,(profile.get(key)||0)+1);return;}
for(const [D,inv,b,x,y] of opts(i,C))dfs(i+1,D,t+inv,z+b,Math.min(l,x),Math.min(r,y));
}
dfs(1,0,0,0,n-1,n-1);
return {profile,states:dict.size,num:[...profile.values()].reduce((a,b)=>a+b,0)};
}
return enumerate;})();
const approachB=(()=>{function boundaries(n,l,r){return [n-1-l,n-1-r];}
function encode(n,l,r,x){
 const [L,R]=boundaries(n,l,r),S=new Set(x),remain=new Set(S),out=Array(n).fill(0);let E=[];
 if(!S.has(0)||x[0]!==0||S.size!==n)throw Error('AST');
 remain.delete(0);
 for(let t=1;t<n;t++){
 const z=x[t];if(S.has(-t))E.push(0);if(S.has(t))E.push(t);E.sort((a,b)=>a-b);
 const rr=[...remain].filter(u=>-Math.min(t,L)<=u&&u<=Math.min(t,R)&&u>z).length;
 if(!remain.delete(z)||E[rr]===undefined)throw Error('rank');
 const digit=E[rr];out[n-1-t]=digit;E=E.flatMap((u,i)=>i===rr?[]:[i<rr?u+1:u]);
 }
 if(E.length)throw Error('leftover');return out;
}
function decode(n,l,r,digits){
 const [L,R]=boundaries(n,l,r),Q=new Set([0]),rr=Array(n).fill(0);let E=[];
 for(let t=n-1;t>0;t--){
 const j=digits[n-1-t],A=E.map(z=>z<=j?z-1:z).concat(j).sort((a,b)=>a-b);
 rr[t]=A.indexOf(j);
 E=A.filter(z=>{if(z===0&&t<=L){Q.add(-t);return false;}if(z===t&&t<=R){Q.add(t);return false;}return true;});
 }
 if(E.length||Q.size!==n)throw Error('reverse slots');
 const result=[0];Q.delete(0);
 for(let t=1;t<n;t++){
 const q=[...Q].filter(v=>v>=-Math.min(t,L)&&v<=Math.min(t,R)).sort((a,b)=>b-a)[rr[t]];
 if(!Q.delete(q))throw Error('reverse rank');result.push(q);
 }
 return result;
}
function fromDigits(n,d){const a=Array.from({length:n},(_,i)=>i+1);return d.map(k=>a.splice(k,1)[0]);}
function toDigits(n,p){const a=Array.from({length:n},(_,i)=>i+1);return p.map(k=>{const i=a.indexOf(k);a.splice(i,1);return i;});}
function inv(x){return x.reduce((s,a,i)=>s+x.slice(0,i).filter(b=>b>a).length,0);}
function tally(m,k){m[k]=(m[k]||0)+1;}
function check(){
 let tests=0,fwd=0,bwd=0;
 for(let n=1;n<=7;n++)for(let l=0;l<n;l++)for(let r=0;r<n;r++){
 const [L,R]=boundaries(n,l,r),A={},B={},written=[];
 function mat(i,used){
 if(i>n){const p=written.slice(),d=toDigits(n,p),x=decode(n,l,r,d);
 if(String(fromDigits(n,encode(n,l,r,x)))!==String(p)||inv(x.slice().reverse())!==inv(p))throw Error('matrix inverse');
 bwd++;tally(A,inv(p));return;}
 for(let j=Math.max(1,l+2-i);j<=Math.min(n,n-r+i-1);j++)if(!(used>>j&1)){written.push(j);mat(i+1,used|1<<j);written.pop();}
 }
 function ast(t,used){
 if(t===n){const x=written.slice(),d=encode(n,l,r,x),p=fromDigits(n,d);
 if(String(decode(n,l,r,d))!==String(x)||inv(p)!==inv(x.slice().reverse()))throw Error('triangle inverse');
 if(p.some((j,k)=>j<Math.max(1,l+1-k)||j>Math.min(n,n-r+k)))throw Error('corner');
 fwd++;tally(B,inv(p));return;}
 for(let x=-Math.min(t,L);x<=Math.min(t,R);x++){let k=x+n-1;if(!(used>>k&1)){written.push(x);ast(t+1,used|1<<k);written.pop();}}
 }
 mat(1,0);ast(0,0);
 if(JSON.stringify(A)!==JSON.stringify(B))throw Error('counts');tests++;
 }
 return {tests,fwd,bwd};
}
return {check,encode,decode};})();
const approachC=(()=>{function evaluator(N){
 let tests=0;
 for(let n=1;n<=N;n++)for(let l=0;l<n;l++)for(let r=0;r<n;r++){
 const L=n-1-l,R=n-1-r;
 for(const q of [2n,3n]){
 const pow=[1n];for(let i=1;i<=n*(n-1)/2+1;i++)pow.push(pow.at(-1)*q);
 let f=[1n];for(let k=1;k<n;k++){
 if(k<=L){let g=f.concat(0n);for(let i=0;i<f.length;i++)g[i+1]+=f[i];f=g;}
 if(k<=R){let g=f.concat(0n);for(let i=0;i<f.length;i++)g[i+1]+=f[i]*pow[k];f=g;}
 f=f.slice(1).map((v,i)=>v*(pow[i+1]-1n)/(q-1n));
 }
 let expect=l+r>=n?0n:pow[l*(l+1)/2];
 for(let k=0;k<n&&expect;k++){let d=1+Math.min(k,L)+Math.min(k,R)-k;expect*=(pow[d]-1n)/(q-1n);}
 if((f[0]??0n)!==expect)throw Error('q derivative');tests++;
 }
 }
 return tests;
}
return evaluator;})();
const expected={"small":[[1,1,1,1,1,1,1,[]],[2,2,2,3,4,2,2,[]],[3,7,7,7,15,7,7,[]],[4,42,42,15,56,29,29,[]],[5,429,429,31,210,111,111,[]],[6,7436,7436,63,792,365,365,[]],[7,218348,218348,127,3003,1030,1030,[]]],"both":{"tests":140,"fwd":43567,"bwd":43567},"evaluate":15428,"exact":46233};
let signed=[];
for(let n=1;n<=7;n++){
 const a=approachA(n,false),b=approachA(n,true),bad=[...new Set([...a.profile.keys(),...b.profile.keys()])].filter(k=>a.profile.get(k)!==b.profile.get(k));
 signed.push([n,a.num,b.num,a.states,b.states,a.profile.size,b.profile.size,bad.slice(0,20)]);
}
eq(signed,expected.small);
eq(approachB.check(),expected.both);
eq(approachC(28),expected.evaluate);
let sum=0;
for(let n=1;n<=8;n++){
 function f(t,x){
  if(t===n){
   const d=approachB.encode(n,0,0,x),p=[],a=Array.from({length:n},(_,i)=>i+1);
   for(const z of d)p.push(a.splice(z,1)[0]);
   eq([Math.min(...x)+n-1,n-1-Math.max(...x)],[Math.min(...p.map((v,i)=>v+i-1)),Math.min(...p.map((v,i)=>n-v+i))]);sum++;return;
  }
  for(let v=-t;v<=t;v++)if(!x.includes(v))f(t+1,x.concat(v));
 }f(0,[]);
}
eq(sum,expected.exact);console.log(JSON.stringify(expected,null,2));
