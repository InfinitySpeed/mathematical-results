const A=(x,s)=>{if(!x)throw Error(s||'check')};let seed=132023;const R=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>8)%n;
function solveNetwork(k,m,v,w,h,q,H){
 // m is central clique size; v/w contain sizes of private sets at each distinguished head.
 const blocs=[...v.map(s=>[s,0]),...w.map(s=>[s,1]),[h,2]],N=m+h+v.reduce((a,b)=>a+b,0)+w.reduce((a,b)=>a+b,0);
 const x=Math.floor(N/q),larger=N%q;A(H.filter(Boolean).length===larger&&q>=m);
 const end=1+blocs.length+q,dst=end+1, G=Array.from({length:dst},()=>[]);
 function e(a,b,c){const x={b,c,r:G[b].length},y={b:a,c:0,r:G[a].length};G[a].push(x);G[b].push(y);}
 for(let i=0;i<blocs.length;i++){let [s,b]=blocs[i];e(0,i+1,s);for(let z=0;z<q;z++)if(z!==b)e(i+1,1+blocs.length+z,b===2?h:1);}
 for(let z=0;z<q;z++){const d=x+(H[z]?1:0)-(z<m?1:0);if(d<0)return false;e(1+blocs.length+z,end,d);}
 let F=0;
 for(;;){
   const D=new Int32Array(dst).fill(-1),Q=[0];D[0]=0;
   for(let i=0;i<Q.length;i++)for(let {b,c} of G[Q[i]])if(c&&D[b]<0){D[b]=D[Q[i]]+1;Q.push(b);}
   if(D[end]<0)break;
   const I=new Int32Array(dst);
   function go(p,w){if(p===end)return w;
    for(;I[p]<G[p].length;I[p]++){const a=G[p][I[p]];if(a.c&&D[a.b]===D[p]+1){let f=go(a.b,Math.min(w,a.c));if(f){a.c-=f;G[a.b][a.r].c+=f;return f;}}}return 0;}
   for(let d;(d=go(0,N));)F+=d;
 }
 return F===N-m;
}
function exact(k,m,v,w,h,q){
 if(q<Math.max(m,...v.map(x=>x+1),...w.map(x=>x+1)))return false;
 const N=m+h+v.reduce((a,b)=>a+b,0)+w.reduce((a,b)=>a+b,0),H=N%q;
 for(let mask=0;mask<8;mask++)for(let n=0;n<=m-3;n++){
   const L=Array(q).fill(false);for(let z=0;z<3;z++)L[z]=!!(mask>>z&1);
   for(let z=3;z<3+n;z++)L[z]=true;
   let r=H-L.filter(Boolean).length;if(r<0||r>q-m)continue;for(let z=m;z<m+r;z++)L[z]=true;
   if(solveNetwork(k,m,v,w,h,q,L))return true;
 }return false;
}
function direct(k,r){
 const N=(2*r+1)*k-r-1,b=3*r/2,q=Math.floor(N/(b+1))+1;
 const a=Math.floor(N/q),L=q-(N%q),cap=Array.from({length:q},(_,i)=>a+(i>=L));
 A(a>=r+1&&a<=b&&q>=k+1);
 const lea=[cap[0]-1-r,cap[1]-1-r],rest=r-1-lea[0]-lea[1];A(rest>=0&&rest<=r-1);
 const left=[],right=[],loads=Array.from({length:q},(_,i)=>i<k?1:0);loads[0]+=lea[0];loads[1]+=lea[1];loads[k]+=rest;
 for(let z=0;z<q;z++){
   const t=cap[z]-loads[z];A(t>=0);
   left[z]=z===0?0:z===1?r:Math.floor(t/2);right[z]=t-left[z];
 }
 for(let z=2;left.reduce((a,b)=>a+b,0)<r*(k-1)&&z<q;z++)if(right[z]>left[z]){left[z]++;right[z]--;}
 for(let W of [left,right]){
  A(W.reduce((a,b)=>a+b,0)===r*(k-1)&&W.every(x=>x>=0&&x<=r));
  let rows=Array.from({length:r},()=>[]),p=0;
  W.forEach((s,c)=>{for(let x=0;x<s;x++)rows[p++%r].push(c);});
  A(rows.every(x=>x.length===k-1&&new Set(x).size===k-1));
  W.forEach((s,c)=>{loads[c]+=s;});
 }
 A(left[0]===0&&right[1]===0&&loads.every((s,i)=>s===cap[i]));
 return {N,a,q,cap};
}
function edges(m,v,w,h){const E=[];let n=m;function K(S){for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++)E.push([S[i],S[j]]);}
 K(Array.from({length:m},(_,i)=>i));v.forEach(s=>K([0,...Array.from({length:s},()=>n++)]));w.forEach(s=>K([1,...Array.from({length:s},()=>n++)]));for(let j=0;j<h;j++)E.push([2,n++]);return {n,E};}
function enumeration(G,q){
 let {n,E}=G,A=Array.from({length:n},()=>[]);for(let [x,y] of E){A[x].push(y);A[y].push(x);}
 const order=Array.from({length:n},(_,i)=>i).sort((a,b)=>A[b].length-A[a].length);
 const X=Array(n).fill(-1),Y=Array(q).fill(0),b=Math.floor(n/q),z=n%q;
 function f(i,k){
  if(i===n)return Y.every(x=>x===b||x===b+1)&&Y.filter(x=>x>b).length===z;
  if(Y.reduce((s,x)=>s+Math.max(0,b-x),0)>n-i||Y.filter(x=>x>b).length>z)return false;
  const u=order[i];for(let c=0;c<=Math.min(q-1,k);c++)if(Y[c]<b+(z!==0)&&A[u].every(v=>X[v]!==c)){
    Y[c]++;X[u]=c;if(f(i+1,k+(c===k)))return true;X[u]=-1;Y[c]--;}return false;
 }
 return f(0,0);
}
function amin({n,E}){
 let a=Array(n).fill(0);
 for(let m=1;m<2**n;m++)if(E.every(([i,j])=>!(m>>i&1)||!(m>>j&1))){
  let s=0;for(let p=m;p;p&=p-1)s++;
  for(let i=0;i<n;i++)if(m>>i&1)a[i]=Math.max(a[i],s);
 }
 return Math.min(...a);
}
let grids=0,flow=0,brute=0,alpha=0;
for(let r=2;r<=40;r+=2)for(let k=3;k<=80;k++){
 const {q,N}=direct(k,r);A(q/k<=4/3);grids++;
 if(r<=12&&k<=30){let v=Array(r).fill(k-1);A(exact(k,k,v,v,r-1,q));A(!exact(k,k,v,v,r-1,q-1));flow+=2;
 if(N<=16){const g=edges(k,v,v,r-1);A(amin(g)===2*r);alpha++;for(let j=k;j<=q;j++){A(enumeration(g,j)===(j===q));brute++;}}
 }
}
for(let t=0;t<340;t++){
 const m=3+R(3),v=Array.from({length:R(3)},()=>1+R(3)),w=Array.from({length:R(3)},()=>1+R(3)),h=R(5),G=edges(m,v,w,h);
 if(G.n>16)continue;
 for(let q=Math.max(m,...v.map(x=>x+1),...w.map(x=>x+1));q<=Math.min(G.n,m+3);q++){
  A(exact(m,m,v,w,h,q)===enumeration(G,q));brute++;
 }
}
const tree={n:7,E:[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]]};
A(amin(tree)===3&&!enumeration(tree,2)&&enumeration(tree,3));
console.log(JSON.stringify({grids,flow,brute,alpha,treeRatio:'3/2'}));
