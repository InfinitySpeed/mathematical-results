// Replay in Node.js: node replay.js
const assert=require("node:assert/strict");
const choose=(m,k)=>{const a=[];function go(x,j,B,s){if(!j){a.push([B,s]);return;}for(let y=x;y<=m-j+1;y++)go(y+1,j-1,B|(1<<(y-1)),s+y)}go(1,k,0,0);return a};
const low=b=>b*(b+1)/2,high=(m,a)=>a*(2*m-a+1)/2;
function predict(m,a,b){
 if(a>b)[a,b]=[b,a];if(!a)return !b;if(a===1&&b===1)return false;
 return low(b)<=high(m,a)&&(m>a+b||low(m)%2===0);
}
let n=0, exceptions=0;
for(let m=1;m<=15;m++){
 let L=Array.from({length:m+1},(_,k)=>choose(m,k).reduce((r,[B,s])=>{if(!r.has(s))r.set(s,[]);r.get(s).push(B);return r},new Map));
 for(let a=0;a<=m;a++)for(let b=a;b+a<=m;b++){
 let t=false;for(let [x,z] of L[a]){if(t)break;const w=L[b].get(x)||[];for(let u of z){if(w.some(v=>!(u&v))){t=true;break;}}}
 assert.equal(predict(m,a,b),t,`m=${m}, a=${a}, b=${b}`);n++;
 if(low(b)<=high(m,a)&&!t)exceptions++;
 }}
// Independent bitset difference recurrence: assign each label plus, minus, or neither.
let p=0;for(let m=1;m<=37;m++){
 let T=low(m), q=Array.from({length:m+1},()=>Array(m+1).fill(0n));q[0][0]=1n<<BigInt(T);
 for(let e=1;e<=m;e++){for(let a=e;a>=0;a--)for(let b=e-a;b>=0;b--){
    if(a)q[a][b]|=q[a-1][b]<<BigInt(e);
    if(b)q[a][b]|=q[a][b-1]>>BigInt(e);
 }}
 for(let a=0;a<=m;a++)for(let b=a;b+a<=m;b++){
 assert.equal(Boolean(q[a][b]&(1n<<BigInt(T))),predict(m,a,b));p++;
 }}
console.log(JSON.stringify({literal_pairs:n,extrema_only_false_positives:exceptions,independent_difference_pairs:p}));

console.log((()=>{
function g(m,r){
 let d=Math.floor((Math.sqrt(1+8*m)-1)/2)+1,ds=[d], total=d;
 for(let j=1;j<r;j++){
  const z=(d-1)*(2*m-d+2);
  if(d>=m)return null;
  d=Math.floor((1+Math.sqrt(1+4*z))/2)+1;
  while(d*(d-1)<=z)d++;
  while((d-1)*(d-2)>z)d--;
  total+=d;if(total>m+r-1)return null;ds.push(d);
 }
 ds[r-1]+=m+r-1-total;return ds;
}
let a=[];for(let r=2;r<=4;r++){
 let m;for(m=2*r-1;m<=5000000;m++){let ds=g(m,r);if(ds){a.push({r,m,ds});break}}
 if(m>5000000)a.push({r,cap:5000000});
}
return a;
})());
console.log((()=>{
function assert(x){if(!x)throw Error('check failed')}
const L=d=>d*(d+1)/2,U=(m,d)=>d*(2*m-d+1)/2;
let t=0, g=0, ev=0,good=0;
function tree(P,n){
 const e=[],a=Array(n).fill(1);for(const x of P)a[x]++;
 for(const x of P){const y=a.indexOf(1);e.push([x,y]);a[x]--;a[y]--}
 e.push(a.flatMap((k,i)=>k===1?[i]:[]));return e;
}
function direct(n,e) {
 const s=Array(n).fill(0);
 function visit(i,used){
  if(i===n-1){ev++;return new Set(s).size===n;}
  const [a,b]=e[i];
  for(let k=1;k<n;k++)if(!(used>>k&1)){
    s[a]+=k;s[b]+=k;const ok=visit(i+1,used|1<<k);s[a]-=k;s[b]-=k;if(!ok)return false;
  }return true;
 }return visit(0,0);
}
function profile(n,e) {
 const m=n-1,d=Array(n).fill(0);for(const [a,b] of e){d[a]++;d[b]++;}
 if(d.includes(m))return true;
 if(d.some(x=>x>1&&L(x)<=m))return false;
 for(let a=0;a<n;a++)if(d[a]>1)for(let b=a+1;b<n;b++)if(d[b]>1){
  const k=+e.some(([x,y])=>x===a&&y===b||x===b&&y===a);
  if(L(Math.max(d[a],d[b])-k)<=U(m,Math.min(d[a],d[b])-k))return false;
 }return true;
}
for(let n=3;n<=7;n++){
 const P=[];
 function rec(){if(P.length===n-2){const e=tree(P,n),x=direct(n,e);assert(x===profile(n,e));t++;if(x)good++;return;}
 for(let i=0;i<n;i++){P.push(i);rec();P.pop();}}
 rec();
}
// Independent minima at r=2/3: for each d1 (and d2 if r=3), fix the last degree by total size.
for(let r of [2,3]){
 let stop=r===2?19:1308;
 for(let m=2*r-1;m<=stop;m++){
  let ok=false;
  for(let a=2;a*r<=m+r-1;a++)if(L(a)>m){
   for(let b=a+1;b<=(r===2?m+1-a:Math.floor((m+2-a)/2));b++){
    let c=m+r-1-a-b;
    if(r===2&&c)continue;
    g++;
    if(L(b-1)<=U(m,a-1))continue;
    if(r===3&&(c<=b||L(c-1)<=U(m,b-1)||L(c)<=U(m,a)))continue;
    ok=true;
   }
  } assert(ok===(m===stop));
 }
}
// Separate integer, compression-by-recursion check for r=4; no sqrt.
let first=0,budget=0;
for(let m=7;m<=3756787;m++){
 const R=m+3;
 let lo=2,hi=Math.floor(R/4);
 while(lo<=hi){const d=(lo+hi)>>1;if(L(d)>m)hi=d-1;else lo=d+1;}
 let a=lo,S=a; if(4*a>R||L(a)<=m)continue;
 for(let r=3;r>=1;r--){
  let z=U(m,a-1);
  let u=a+1,v=Math.floor((R-S)/r);
  while(u<=v){const d=(u+v)>>1;if(L(d-1)>z)v=d-1;else u=d+1;}
  a=u;S+=a;budget++;
  if(S+(r-1)*a>R||L(a-1)<=z)break;
  if(r===1)first=m;
 }if(first)break;
}
assert(first===3756787);
return {literal_labeled_trees:t,always_good:good,actual_permutations_checked:ev,independent_degree_lists:g,integer_bound_updates_r4:budget,r4_first_m:first};
})());
