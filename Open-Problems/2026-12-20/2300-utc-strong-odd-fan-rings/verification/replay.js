"use strict";
const core=(()=>{function make(q){
const out=[];
function rec(i,c,sum,e,o){if(i===q){if(sum===6)out.push([e,o,e|o]);return;}
for(let k=0;k<=2&&sum+k<=6;k++)rec(i+1,c,sum+k,e|(k===2?1<<i:0),o|(k===1?1<<i:0));
}rec(0,[],0,0,0);return out;
}
function fit(a,b){return !(a[0]&~b[1])&&!(b[0]&~a[1])&&!(a[1]&b[1]);}
function solve(q,k){
const P=make(q),A=P.map(p=>P.flatMap((r,j)=>fit(p,r)?[j]:[])),types=[...new Map(P.filter(p=>!(p[2]&3)).map(p=>[p[0].toString(2).replaceAll("0","").length,p])).values()];
let states=0;
for(const p of types){
 const j=P.indexOf(p),hist=[new Map([[j*q+1,null]])];
 for(let i=1;i<k;i++){const next=new Map();for(const [s] of hist[i-1]){const e=Math.floor(s/q),old=s%q;for(const f of A[e]){const F=P[f];if(F[2]>>old&1)continue;
 for(let h=0;h<q;h++)if(h!==old&&!(F[2]>>h&1)&&(i!==k-1||h===0&&fit(F,p))){const z=f*q+h;if(!next.has(z))next.set(z,s);}
 }}hist.push(next);states+=next.size;}
 if(hist[k-1].size){let s=hist[k-1].keys().next().value,edges=[],hubs=[];for(let i=k-1;i>=0;i--){edges.push(P[Math.floor(s/q)]);hubs.push(s%q);s=hist[i].get(s);}edges.reverse();hubs.reverse();hubs.unshift(hubs.pop());return {q,k,states,edges,hubs};}
}
return {q,k,states,none:true};
}
function word(p,q){
let a=[],b=[];
for(let i=0;i<q;i++){if(p[0]>>i&1)a.push(i);if(p[1]>>i&1)b.push(i);}
if(a.length===3)return [...a,...a];
if(a.length===2)return [a[0],a[1],b[0],a[0],a[1],b[1]];
if(a.length===1)return [a[0],b[0],b[1],a[0],b[2],b[3]];
return b;
}
function check(v){
const {q,k,hubs,edges}=v,E=[],C=hubs.slice();for(let i=0;i<k;i++){const W=word(edges[i],q);for(let j=0;j<6;j++){const pos=C.length;C.push(W[j]);E.push([i,pos],[(i+1)%k,pos]);if(j)E.push([pos-1,pos]);}}
const G=C.map(()=>[]);for(const [a,b] of E){if(C[a]===C[b])throw Error("improper");G[a].push(b);G[b].push(a);}
for(let i=0;i<C.length;i++){let f=Array(q).fill(0);for(const j of G[i])f[C[j]]++;if(f.some(x=>x&&x%2===0))throw Error("not strong odd");}
return C;
}
return {make,solve,check,word};
})();
const byColumn=(()=>{function byColumn(k,q,mask){
 const H=[],res={palettes:0,weights:0,transitions:0},R=Array.from({length:k},(_,i)=>7**i),GG=[];
 const total=6*R.reduce((a,b)=>a+b,0);
 function A(part){if(part.length===k){if(part[0]!==part[k-1])H.push(part);return;}for(let j=0;j<=1+Math.max(-1,...part)&&j<q;j++)if(part.at(-1)!==j)A([...part,j]);}
 A([]);
 const v=Array.from({length:total+1},(_,x)=>R.map((p)=>Math.floor(x/p)%7));
 function W(hubs,c){let out=[];function rec(b,s){
 if(b.length===k){for(let i=0;i<k;i++){const j=(i+k-1)%k,t=(i+1)%k,ct=b[j]+b[i]+Number((mask>>j&1)&&hubs[j]===c)+Number((mask>>i&1)&&hubs[t]===c);if(ct&&ct%2===0)return;}out.push({b,s});return;}
 const i=b.length,m=hubs[i]===c||hubs[(i+1)%k]===c?0:2;
 for(let j=0;j<=m;j++)rec([...b,j],s+j*R[i]);
 }rec([],0);return out;}
 for(const hubs of H){res.palettes++;const F=Array.from({length:q},(_,i)=>W(hubs,i));res.weights+=F.reduce((s,x)=>s+x.length,0);
 const hist=[new Map([[0,null]])];for(let c=0;c<q;c++){
 const Q=new Map();for(const [p] of hist[c])for(const w of F[c])if(w.b.every((a,k)=>a+v[p][k]<=6)){
  const s=p+w.s;if(!Q.has(s))Q.set(s,[p,w]);res.transitions++;
 }hist.push(Q);}
 if(hist[q].has(total)){const edges=Array.from({length:k},()=>[0,0,0]);let p=total;
 for(let c=q-1;c>=0;c--){const [now,w]=hist[c+1].get(p);w.b.forEach((v,i)=>{if(v===2)edges[i][0]|=1<<c;if(v===1)edges[i][1]|=1<<c;if(v)edges[i][2]|=1<<c;});p=now;}
 return {q,k,mask,hubs,edges,...res};}
 }
 return {q,k,mask,none:true,...res};
}
return byColumn;})();
const alternate=(()=>{function marked(make,q,k,mask){
const P=make(q),O=P.map(p=>Array.from({length:q},(_,c)=>(p[2]>>c&1)+(p[0]>>c&1)));
const init=[...new Map(P.filter(p=>!(p[2]&3)).map((p)=>[p[0].toString(2).replaceAll("0","").length,p])).values()];
function OK(i,h,a,b,c,d){for(let j=0;j<q;j++)if(h!==j){const t=O[a][j]+O[b][j]+Number(j===c)+Number(j===d);if(t&&t%2===0)return false;}return true;}
const X=Array.from({length:q},(_,h)=>P.flatMap((p,j)=>p[2]>>h&1?[]:[j]));let states=0;
for(const p of init){
 const z=P.indexOf(p),hist=[new Map([[z*q*q+1,null]])];
 for(let i=1;i<k;i++){const f=new Map();for(const [v] of hist[i-1]){
  const a=Math.floor(v/(q*q)),c=Math.floor(v/q)%q,h=v%q;
  for(const b of X[h])for(let t=0;t<q;t++)if(t!==h&&!(P[b][2]>>t&1)&&(i!==k-1||t===0&&OK(0,0,b,z,(mask>>(k-1)&1)?h:-1,(mask&1)?1:-1))&&OK(i,h,a,b,(mask>>(i-1)&1)?c:-1,(mask>>i&1)?t:-1)){
   const key=b*q*q+h*q+t;if(!f.has(key))f.set(key,v);
  }
 }hist.push(f);states+=f.size;if(!f.size)break;}
 if(hist.length===k&&hist[k-1].size){let v=hist[k-1].keys().next().value,edges=[],hubs=[];for(let i=k-1;i>=0;i--){edges.push(P[Math.floor(v/(q*q))]);hubs.push(Math.floor(v/q)%q);v=hist[i].get(v);}return {q,k,mask,states,edges:edges.reverse(),hubs:hubs.reverse()};}
}
return {q,k,mask,states,none:true};}
function directMarked(a,word){const {q,k,mask,hubs,edges}=a,cs=hubs.slice(),E=[];
for(let i=0;i<k;i++){const j=(i+1)%k;if(mask>>i&1)E.push([i,j]);for(const c of word(edges[i],q)){const v=cs.length;cs.push(c);E.push([v,i],[v,j]);if(v%6!==k%6)E.push([v,v-1]);}}
const G=cs.map(()=>[]);for(const [i,j] of E){if(cs[i]===cs[j])throw Error("improper");G[i].push(j);G[j].push(i);}
for(const N of G){const ct=Array(q).fill(0);for(const i of N)ct[cs[i]]++;if(ct.some(z=>z>0&&z%2===0))throw Error("not strong odd");}}
return {marked,directMarked};})();
const profile=w=>{let e=0,o=0;for(let i=0;i<10;i++){let c=[...w].filter(x=>+x===i).length;if(c===2)e|=1<<i;if(c===1)o|=1<<i;}return [e,o,e|o];};
const V=[[[0,1,5,2,5],["234234","023478","081086","160168","123467"]],[[0,1,0,2,4,3,5],["234235","452453","314356","560563","012056","260264","412436"]]], W=[[5,8,["012012","012567","673674","346347","012345"]],[7,7,["012013","301356","563564","345346","601634","142146","201245"]],[9,6,["012013","301345","452453","234235","501523","014015","450451","123145","230231"]]];
function literalPaths(w,k,q){
 const E=w.map(profile);
 if(E.length!==k||w.some(x=>x.length!==6||[...x].some((c,i)=>c!==x[i-1]&&c!==x[i-2]?false:true)))throw Error("path square");
 for(let i=0;i<k;i++){let a=E[i],b=E[(i+1)%k];if(a[0]&~b[1]||b[0]&~a[1]||a[1]&b[1])throw Error("hub counts");}
}
let literal=0;
for(let k=4;k<=101;k++){
 let r;if(k%2===0){r={q:6,k,hubs:Array.from({length:k},(_,i)=>i%2),edges:Array.from({length:k},(_,i)=>i%2?profile("452453"):profile("234235"))};}
 else if(k===5){r={q:9,k,hubs:V[0][0],edges:V[0][1].map(profile)};}
 else{const [hubs,words]=V[1];r={q:7,k,hubs:[hubs[0],...Array.from({length:(k-7)/2},()=>[hubs[1],hubs[0]]).flat(),...hubs.slice(1)],edges:[...Array.from({length:(k-7)/2},()=>[profile("234235"),profile("452453")]).flat(),...words.map(profile)]};}
 core.check(r);literal++;
}
for(const [k,q,w] of W)literalPaths(w,k,q);
for(let k=9;k<=101;k+=2){const [_,q,w]=W[2];const p=profile(w[0]),swap=core.word([p[1],p[0],p[2]],q).join("");literalPaths([...Array.from({length:(k-9)/2},()=>[w[0],swap]).flat(),...w],k,q);}
const out=[];
for(const [mask,target] of [[0,9],[1,9],[3,9],[5,10],[7,8],[11,10],[15,9],[31,8]]){
 const no=byColumn(5,target-1,mask),yes=byColumn(5,target,mask);
 if(!no.none||yes.none)throw Error("column mismatch");
 alternate.directMarked(yes,core.word);
 out.push([mask,target,no.palettes,no.transitions,yes.transitions]);
}
console.log(JSON.stringify({literal,marked:out},null,2));
// The second (slower) solver can independently test the eight marked exclusions.
if(typeof process!=="undefined"&&process.argv.includes("--both"))for(const [m,q] of out){
 const r=alternate.marked(core.make,q-1,5,m);
 if(!r.none)throw Error("row solver disagrees");
 console.log(JSON.stringify({m,q:q-1,states:r.states}));
}
