const assert = (x,m) => {if(!x)throw Error(m)};
const pop=x=>x.toString(2).replace(/0/g,'').length;
function listsColor(n,E,L) {const c=[];function go(v){if(v===n)return true;for(const x of L[v]){if(E.some(([a,b])=>b===v&&c[a]===x))continue;c[v]=x;if(go(v+1))return true;}return false;}return go(0);}
function sc(n,E) {
 let f=Array(n).fill(1);
 const D=f.map((_,i)=>E.filter(e=>e.includes(i)).length);
 function bad(v,k,L){if(v===n)return !listsColor(n,E,L);const taken=[];
   function row(a,j){if(j===f[v]){L[v]=taken.slice();return bad(v+1,Math.max(k,a-1),L);}for(let c=a;c<=k+1+j;c++){taken[j]=c;if(row(c+1,j+1))return true;}return false;}return row(1,0);}
 function gen(v,b){if(v===n)return b===0&&!bad(0,0,[]);for(let z=1;z<=Math.min(D[v]+1,b-(n-v-1));z++){f[v]=z;if(gen(v+1,b-z))return true;}return false;}
 for(let b=n;b<=n+E.length;b++)if(gen(0,b))return b;throw Error("SC");
}
function isc(n,E) {
 const L=Array.from({length:n},()=>[]),D=L.map((_,i)=>E.filter(e=>e.includes(i)).length),memo=new Map();
 function win(d,k){if(listsColor(n,E,L))return true;if(d<=0||L.filter(x=>!x.length).length>d)return false;
 const s=d+":"+L.map(row=>row.slice().sort((a,b)=>a-b).join(".")).join("|");if(memo.has(s))return memo.get(s);
 for(let v=0;v<n;v++){if(L[v].length>D[v])continue;let ok=true;
 for(let c=1;c<=k+1;c++){if(L[v].includes(c))continue;L[v].push(c);let good=win(d-1,Math.max(k,c));L[v].pop();if(!good){ok=false;break;}}
 if(ok){memo.set(s,true);return true;}}
 memo.set(s,false);return false;}
 for(let b=n;b<=n+E.length;b++)if(win(b,0))return b;throw Error("ISC");
}
const all=[];
for(let n=1;n<=4;n++){const pair=[];for(let j=1;j<n;j++)for(let i=0;i<j;i++)pair.push([i,j]);for(let m=0;m<2**pair.length;m++){let E=pair.filter((_,i)=>(m>>i)&1);all.push({n,E,s:sc(n,E),t:isc(n,E)});}}
function induced(G,S){let p=new Map(S.map((v,i)=>[v,i]));return all.find(H=>H.n===S.length&&H.E.map(e=>e.join()).join("|")===G.E.filter(e=>e.every(v=>p.has(v))).map(e=>e.map(v=>p.get(v)).join()).join("|"));}
let counts={graphs:all.length,disjoint:0,bridges:0,cutVertices:0,nonclique:0,profiles:0,leafFamilies:0};
for(let G of all){
 const V=Array.from({length:G.n},(_,i)=>i);
 if(!V.every(v=>{const seen=new Set([v]);while(true){let k=seen.size;for(const [a,b] of G.E)if(seen.has(a)||seen.has(b)){seen.add(a);seen.add(b);}if(k===seen.size)break;}return G.E.filter(e=>e.includes(v)).length===seen.size-1;})){assert(G.t<G.s,"strict");counts.nonclique++;}
 for(let m=1;m<(1<<G.n)-1;m++){let A=V.filter(v=>m>>v&1),B=V.filter(v=>!(m>>v&1));const e=G.E.filter(([a,b])=>((m>>a)^(m>>b))&1).length;
 if(e<=1){let a=induced(G,A),b=induced(G,B);assert(G.s===a.s+b.s+e,"static cut");assert(G.t<=a.t+b.t+e,"interactive cut");counts[e?"bridges":"disjoint"]++;}
 }
 for(let r of V){const W=V.filter(v=>v!==r);for(let m=1;m<(1<<W.length)-1;m++){const A=W.filter((v,i)=>m>>i&1),B=W.filter((v,i)=>!(m>>i&1));if(G.E.some(([a,b])=>(A.includes(a)&&B.includes(b))||(B.includes(a)&&A.includes(b))))continue;
 assert(G.s===induced(G,[...A,r].sort()).s+induced(G,[...B,r].sort()).s-1,"cut vertex");counts.cutVertices++;}}
 for(let v of V){const L=V.filter(u=>u!==v&&G.E.filter(e=>e.includes(u)).length===1&&G.E.some(e=>e.includes(u)&&e.includes(v)));if(L.length){const core=induced(G,V.filter(u=>!L.includes(u)));const q=Math.floor((Math.sqrt(8*L.length+1)-1)/2);assert(G.s===core.s+2*L.length&&G.t<=core.t+L.length+q,"leaf bound");counts.leafFamilies++;}}
}
for(let n=0;n<=36;n++){let max=-1;function parts(left,limit,A){if(!left){let s=Infinity;for(let k=0;k<=A.length;k++)s=Math.min(s,k+(A[k]??0));let b=0;while(A.slice(0,b+1).length===b+1&&A.slice(0,b+1).every((v,i)=>v>=b+1-i))b++;assert(b===s,"independent staircase check");max=Math.max(max,s);counts.profiles++;return;}for(let a=Math.min(left,limit);a>=1;a--)parts(left-a,a,[...A,a]);}parts(n,n,[]);assert(max===Math.floor((Math.sqrt(8*n+1)-1)/2),"staircase optimum");}
console.log(JSON.stringify(counts));
function bagISC(n,E){
 const conflict=Array(n).fill(0);for(const [a,b] of E){conflict[a]|=1<<b;conflict[b]|=1<<a;}
 const done=(1<<n)-1, independent=Array.from({length:done+1},(_,x)=>!conflict.some((m,i)=>(x>>i&1)&&(m&x)));
 function finish(bag){let reach=new Set([0]);for(const color of bag){let old=[...reach];for(let z=color;z;z=(z-1)&color)if(independent[z])for(const x of old)if(!(z&x))reach.add(z|x);}return reach.has(done);}
 const memo=new Map();function win(bag,d){
 if(finish(bag))return true;if(!d||pop(bag.reduce((a,b)=>a|b,0))+d<n)return false;
 const s=bag.join(".")+"|"+d;if(memo.has(s))return memo.get(s);
 for(let v=1;v<=done;v*=2){let ok=true;
 for(let j=-1;j<bag.length;j++){if(j>=0&&((bag[j]&v)||(j>0&&bag[j]===bag[j-1])))continue;
 const b=bag.slice();if(j<0)b.push(v);else b[j]|=v;b.sort((a,b)=>a-b);
 if(!win(b,d-1)){ok=false;break;}}
 if(ok){memo.set(s,true);return true;}}
 memo.set(s,false);return false;}
 for(let d=n;d<=n+E.length;d++)if(win([],d))return d;throw Error("bagISC");
}
let dual=0;for(const G of all){assert(bagISC(G.n,G.E)===G.t,"bag/original minimax mismatch");dual++;}
let attachments=0;for(const orders of [[1,1],[1,2],[2,2],[1,1,1,1],[1,3],[2,3]]){let offset=1,E=[],m=1;
 for(const d of orders){m+=d*(d+1)/2;E.push([0,offset]);for(let j=offset+1;j<offset+d;j++)for(let i=offset;i<j;i++)E.push([i,j]);offset+=d;}
 let q=Math.floor((Math.sqrt(8*orders.length+1)-1)/2);
 assert(isc(offset,E)<=m+q,"clique attachment");
 if(offset<=5)assert(bagISC(offset,E)===isc(offset,E),"clique attachment dual");
 attachments++;
}
console.log(JSON.stringify({dual,attachments}));
function bip(a,b){const E=[];for(let i=0;i<a;i++)for(let j=a;j<a+b;j++)E.push([i,j]);return {n:a+b,E};}
const target=bip(2,3); const targetS=sc(target.n,target.E), targetI=isc(target.n,target.E);
assert(targetS===10&&targetI===bagISC(target.n,target.E),"K23");
let rootProfiles=[];
for(let v=0;v<target.n;v++){
const D=target.E.filter(e=>e.includes(v)).length;
const e=target.E.filter(e=>!e.includes(v)).map(e=>e.map(a=>a-(a>v?1:0)));
const cutS=sc(target.n-1,e),cutI=isc(target.n-1,e);
assert(cutS+D+1===11&&cutI+D+1===10,"strictly adaptive root K23");
rootProfiles.push([D,cutS,cutI]);
}
let rootCuts=0;for(let G of all){let V=Array.from({length:G.n},(_,i)=>i);
for(let r of V){const W=V.filter(v=>v!==r);for(let m=1;m<(1<<W.length)-1;m++){const A=W.filter((v,i)=>m>>i&1),B=W.filter((v,i)=>!(m>>i&1));if(G.E.some(([a,b])=>(A.includes(a)&&B.includes(b))||(B.includes(a)&&A.includes(b))))continue;
const H=induced(G,[...A,r].sort()),J=induced(G,B);
const D=B.filter(v=>G.E.some(e=>e.includes(r)&&e.includes(v))).length;assert(G.t<=H.t+J.t+D,"dynamic rooted transfer");rootCuts++;}}
}
console.log(JSON.stringify({K23:{SC:targetS,ISC:targetI,rootProfiles},rootCuts}));
