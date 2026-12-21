// Execute with Node.js. Finite corroboration only.
function lab(){
 const P=n=>Array.from({length:1<<n},(_,i)=>i).filter(x=>x&&!(x&(x-1))||x&&(x&(x-1))&&!((x&(x-1))&((x&(x-1))-1)));
 function rect(n,C){
  let A=new Int32Array(1<<n);A[0]=1;
  for(const c of C){const B=A.slice();for(let s=0;s<A.length;s++)if(A[s])for(let x=c&~s;x;){let b=x&-x;x^=b;B[s|b]+=A[s];}A=B;}
  return A[A.length-1];
 }
 const cap=n=>n===1?2:(n%2?4:3)*2**(n>>1);
 const result=[];
 for(let n=1;n<=5;n++){
  let V=P(n),c=[],mx=0,all=0,w=null;
  function go(i){if(c.length===n+1){const a=rect(n,c);if(a>mx){mx=a;w=c.slice();}all++;return;}for(let j=i;j<V.length;j++){c.push(V[j]);go(j);c.pop();}}
  go(0);if(mx!==cap(n))throw [n,mx,cap(n)];result.push({n,all,mx,w});
 }
 for(let n=6;n<=12;n++){
  const c=[];let j=0;if(n%2){c.push(3,3,6,6);j=3;}
  else{c.push(3,3,3);j=2;}
  for(;j<n;j+=2)c.push(3<<j,3<<j);
  let mx=rect(n,c);if(mx!==cap(n))throw "sharp";result.push({n,w:c,mx});
 }
 let controls=[];
 for(let n=1;n<=6;n++){
  const q=n+1, B=Array.from({length:n},(_,i)=>Array.from({length:q},(_,j)=>(i>>1)*q+j));
  let cur=[],sets=new Set,ordered=0;
  function dfs(i){
   if(i===n){ordered++;sets.add(cur.slice().sort((x,y)=>x-y).join(","));return;}
   for(const c of B[i])if(!cur.includes(c)){cur.push(c);dfs(i+1);cur.pop();}
  }dfs(0);
  let pred=(q*(q-1)/2)**(n>>1)*(n%2?q:1);if(sets.size!==pred||ordered!==sets.size*2**(n>>1))throw "SDR";
  let pc=0;for(const s of sets){const S=s.split(",").map(Number),A=[...S,10000+pc];const rem=A.filter(x=>!S.includes(x));if(rem.length!==1||rem[0]!==10000+pc)throw "private";pc++;}
  controls.push({n,q,pred,ordered,pc});
 }
 return {result,controls};
}
function minAssignments(n){
 const q=n+1,V=Array.from({length:n},()=>[]),M=Array.from({length:n},()=>new Int8Array(n)),d=Array(n).fill(q);let best=Infinity,at=null,cases=0;
 const edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);
 const ps=Array.from({length:n+1},(_,i)=>q**i);
 function rec(k){
  if(k===edges.length){
   // Recursive weighted matching expansion after removing a fixed first row.
   function ev(mask){if(!mask)return 1;const l=mask&-mask,i=31-Math.clz32(l),s=mask^l;let x=q*ev(s);
    for(let b=s;b;){const z=b&-b,j=31-Math.clz32(z);b^=z;if(M[i][j])x-=M[i][j]*ev(s^z);}return x;
   }
   const v=ev((1<<n)-1);cases++;if(v<best){best=v;at=M.map(a=>[...a]);}return;
  }
  const [i,j]=edges[k];const c=Math.min(d[i],d[j]);for(let a=0;a<=c;a++){M[i][j]=M[j][i]=a;d[i]-=a;d[j]-=a;rec(k+1);d[i]+=a;d[j]+=a;}
 }
 rec(0);
 let cur=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let i=0;i<at[a][b];i++){V[a].push(cur);V[b].push(cur++);}
 for(let a=0;a<n;a++)while(V[a].length<q)V[a].push(cur++);
 let c=[],actual=0;function df(i){if(i===n){actual++;return;}for(let z of V[i])if(!c.includes(z)){c.push(z);df(i+1);c.pop();}}
 df(0);if(best!==actual)throw "literal";
 return {n,q,cases,best,at};
}
const out={rectangular:lab(),minimumInjective:[1,2,3,4,5].map(minAssignments)};
for(let i=0;i<5;i++)if(out.minimumInjective[i].best!==[2,6,40,384,4746][i])throw Error("exact minimum");
globalThis.output=out; console.log(JSON.stringify(out,null,2));
