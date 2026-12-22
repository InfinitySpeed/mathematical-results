// node verification/replay.js
"use strict";
const SIDE=[[0,1],[2,1],[3,1],[4,1],[6,7],[8,5],[7,5],[5,1]];
const MID=[[0,1],[2,1],[3,4],[5,4],[1,4],[6,7],[8,7],[7,4]];
function flower(k,p=1){
 const n=3*k;let parts=[],E=[];
 for(let b=0;b<p;b++){
  const o=b*n,blocks=[[o+1,o,o+2]];
  E.push([o,o+1],[o,o+2]);
  for(let i=1;i<k;i++){let x=o+3*i;blocks.push([x,x+1,x+2]);E.push([o,x],[x,x+1],[x+1,x+2]);}
  parts.push(blocks);
  if(b>0&&k>=2)E.push([o-n+2,o+4]);
  else if(b>0)throw new Error("chain requires k >= 2");
 }
 return {n:n*p,E,parts};
}
function adjacency(G){const g=Array.from({length:G.n},()=>new Set());for(let [x,y] of G.E){g[x].add(y);g[y].add(x);}return g;}
function moves(G,H){
 let out=[];
 for(const a of G.parts)for(const b of H.parts){
  const init=(i,j,ps,tr)=>{const k=z=>{let r=(z/3)|0,c=z%3;if(tr)[r,c]=[c,r];return [a[i][r],b[j][c]];};for(const [x,y] of ps)out.push([k(x),k(y)]);};
  init(0,0,MID,false);
  for(let j=1;j<b.length;j++)init(0,j,SIDE,true);
  for(let i=1;i<a.length;i++)for(let j=0;j<b.length;j++)init(i,j,SIDE,false);
  for(let j=0;j<b.length;j++){
    const v=b[j][j===0?1:0];
    for(let i=1;i<a.length;i++)out.push([[a[i][0],b[j][1]],[a[0][1],v]]);
    if(j>0)out.push([[a[0][1],v],[a[0][1],b[0][1]]]);
  }
 }
 return out;
}
function replay(G,H,seq,expected){
 let g=adjacency(G),h=adjacency(H),n=G.n*H.n,w=new Uint32Array(n).fill(1);
 const id=([x,y])=>x*H.n+y, adjacent=([x,y],[z,t])=>(x!==z||y!==t)&&(x===z||g[x].has(z))&&(y===t||h[y].has(t));
 for(const [x,y] of seq){
  const i=id(x),j=id(y);if(!adjacent(x,y)||!w[i]||w[i]>w[j])throw new Error("illegal weighted move");
  w[j]+=w[i];w[i]=0;
 }
 if(w.filter(Boolean).length!==expected||w.reduce((a,b)=>a+b,0)!==n)throw new Error("bad support or mass");
 return seq.length;
}
function proofCheck(G,k,p){
 let g=adjacency(G),markers=[];
 for(const block of G.parts)markers.push(block[0][0],...block.slice(1).map(a=>a[2]));
 if(markers.length!==k*p||G.E.length!==G.n-1)throw new Error("marker count or edge count");
 let seen=new Set([0]),todo=[0];for(let z=0;z<todo.length;z++)for(const j of g[todo[z]])if(!seen.has(j)){seen.add(j);todo.push(j);}
 if(seen.size!==G.n)throw new Error("not a tree");
 let pairs=0;for(let i=0;i<markers.length;i++){
   let x=markers[i],par=new Int32Array(G.n).fill(-1),q=[x];par[x]=x;
   for(let z=0;z<q.length;z++)for(const j of g[q[z]])if(par[j]<0){par[j]=q[z];q.push(j);}
   for(let j=i+1;j<markers.length;j++){
     let y=markers[j],ok=false;
     for(let v=par[y];v!==x;v=par[v])if(g[v].size===2&&!g[x].has(v)&&!g[y].has(v))ok=true;
     if(!ok)throw new Error("no degree-two barrier");
     pairs++;
   }
 }
 return pairs;
}
// Independent symbolic ancestry replay: components union at every listed move.
// A valid move requires positive endpoint masses, no split, older sources never reused.
function ancestry(G,H,seq,expected){
 let n=G.n*H.n,roots=Array.from({length:n},(_,i)=>new Set([i]));
 const has=(E,x,y)=>E.some(([s,t])=>s===x&&t===y||s===y&&t===x);
 for(const [[a,b],[c,d]] of seq){
   if(a===c&&b===d||a!==c&&!has(G.E,a,c)||b!==d&&!has(H.E,b,d))throw new Error("nonedge");
   const A=roots[a*H.n+b],B=roots[c*H.n+d];
   if(!A.size||B.size<A.size)throw new Error("illegal set merge");
   for(const v of A){if(B.has(v))throw new Error("duplicate token");B.add(v);}A.clear();
 }
 if(roots.filter(x=>x.size).length!==expected||roots.reduce((a,b)=>a+b.size,0)!==n)throw new Error("bad ancestry");
}
function paths(p,q,w,s){
 const path=n=>({n,E:Array.from({length:n-1},(_,i)=>[i,i+1])});
 let G=path(p*w),H=path(q*s),seq=[];
 for(let i=0;i<p;i++)for(let j=0;j<q;j++)for(const [x,y] of PATHS[w+","+s]){
  const cv=z=>[i*w+(z/s|0),j*s+z%s];seq.push([cv(x),cv(y)]);
 }
 return [G,H,seq,p*q];
}
function main(){
 let singleton=0,steps=0,chain=0,chainsteps=0,barriers=0,ancestrychecks=0,pathchecks=0;
 for(let a=1;a<=30;a++)for(let b=1;b<=30;b++){
   let G=flower(a),H=flower(b),s=moves(G,H);steps+=replay(G,H,s,1);singleton++;
   if(a<=9&&b<=9){ancestry(G,H,s,1);ancestrychecks++;}
 }
 for(let a=2;a<=8;a++)for(let p=1;p<=12;p++)barriers+=proofCheck(flower(a,p),a,p);
 for(let a=2;a<=6;a++)for(let b=2;b<=6;b++)for(let p=1;p<=5;p++)for(let q=1;q<=5;q++){
   let G=flower(a,p),H=flower(b,q),s=moves(G,H);chainsteps+=replay(G,H,s,p*q);chain++;
   if(a<=4&&b<=4&&p<=3&&q<=3){ancestry(G,H,s,p*q);ancestrychecks++;}
 }
 for(let [w,s] of [[5,5],[5,6],[6,6]])for(let p=1;p<=8;p++)for(let q=1;q<=8;q++){
   let [G,H,seq,result]=paths(p,q,w,s);replay(G,H,seq,result);if(p<3&&q<3){ancestry(G,H,seq,result);ancestrychecks++;}pathchecks++;
 }
 return {singleton,steps,chain,chainsteps,barriers,ancestrychecks,pathchecks};
}
const PATHS={"5,5":[[12,11],[19,18],[24,23],[21,15],[4,3],[20,16],[15,11],[2,6],[14,8],[0,5],[9,13],[5,11],[22,17],[23,17],[17,11],[1,7],[10,6],[3,7],[8,13],[18,13],[6,7],[16,11],[13,7],[11,7]],"5,6":[[0,7],[18,13],[3,10],[24,19],[22,15],[6,1],[23,16],[27,21],[2,8],[16,15],[25,26],[4,9],[13,8],[29,28],[26,21],[11,17],[17,10],[9,15],[20,14],[19,14],[12,7],[1,7],[5,10],[28,21],[8,14],[10,15],[7,14],[21,15],[14,15]],"6,6":[[19,20],[1,7],[3,8],[11,10],[2,9],[0,6],[23,16],[29,22],[31,26],[35,28],[26,20],[34,27],[28,27],[27,20],[12,13],[24,25],[7,13],[17,16],[4,9],[6,13],[13,20],[5,10],[30,25],[18,25],[10,16],[14,15],[33,32],[21,15],[8,9],[22,15],[32,25],[9,15],[16,15],[25,20],[15,20]]};
const B35=[[9,3],[4,3],[11,7],[10,5],[0,1],[2,6],[8,12],[14,13],[5,1],[12,6],[13,7],[3,7],[6,1],[7,1]], B55=[[0,6],[7,12],[9,14],[19,18],[10,6],[13,12],[8,2],[22,18],[1,6],[15,11],[21,17],[24,18],[20,16],[5,6],[4,3],[23,17],[3,2],[16,11],[14,18],[17,12],[2,6],[18,12],[11,6],[12,6]];
function thin(k){
 const S=flower(k), cv=x=>x-(x>2),a=S.parts[0];
 return {n:S.n-1,E:S.E.filter(x=>!x.includes(2)).map(e=>e.map(cv)),parts:[[[a[0][0],a[0][1],...a[1]].map(cv),...a.slice(2).map(p=>p.map(cv))]]};
}
function thinmoves(G,H){
 const a=G.parts[0],b=H.parts[0],seq=[];
 const init=(i,j,p,isTr)=>{const k=z=>{let r=(z/(isTr?a[i].length:b[j].length))|0,c=z%(isTr?a[i].length:b[j].length);if(isTr)[r,c]=[c,r];return [a[i][r],b[j][c]];};for(const [x,y] of p)seq.push([k(x),k(y)]);};
 init(0,0,B55,false);
 for(let j=1;j<b.length;j++)init(0,j,B35,true);
 for(let i=1;i<a.length;i++){init(i,0,B35,false);for(let j=1;j<b.length;j++)init(i,j,SIDE,false);}
 for(let j=0;j<b.length;j++){
    const v=b[j][j===0?1:0];
    for(let i=1;i<a.length;i++)seq.push([[a[i][0],b[j][1]],[a[0][1],v]]);
    if(j>0)seq.push([[a[0][1],v],[a[0][1],b[0][1]]]);
 }
 return seq;
}
function thinChecks(){
 let checks=0,steps=0,replays=0,markedPairs=0;
 for(let a=2;a<=30;a++)for(let b=2;b<=30;b++){
  let G=thin(a),H=thin(b),s=thinmoves(G,H);steps+=replay(G,H,s,1);checks++;
  if(a<=10&&b<=10){ancestry(G,H,s,1);replays++;}
 }
 for(let a=2;a<=100;a++){
  let G=thin(a),M=[G.parts[0][0][0],G.parts[0][0][4],...G.parts[0].slice(1).map(block=>block[2])],g=adjacency(G);
  if(G.n!==3*a-1||G.E.length!==G.n-1||M.length!==a||new Set(M).size!==a)throw new Error("thin counts");
  for(let i=0;i<M.length;i++){let x=M[i],d=new Int32Array(G.n).fill(-1),q=[x];d[x]=x;
   for(let z=0;z<q.length;z++)for(const v of g[q[z]])if(d[v]<0){d[v]=q[z];q.push(v);}
   if(q.length!==G.n)throw new Error("thin disconnected");
   for(let j=i+1;j<M.length;j++){let y=M[j],ok=false;
     for(let v=d[y];v!==x;v=d[v])if(g[v].size===2&&!g[x].has(v)&&!g[y].has(v))ok=true;
     if(!ok)throw new Error("thin barrier");markedPairs++;
   }
  }
 }
 return {checks,steps,replays,markedPairs}
}
console.log(JSON.stringify({standard:main(),vertexOptimal:thinChecks()}));
