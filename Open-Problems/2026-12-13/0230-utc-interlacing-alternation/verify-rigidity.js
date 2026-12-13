const ck=x=>{if(!x)throw Error("verification failed");};
function rigid(s){
 const n=s.length+1,lo=[],hi=[],mid=[];
 for(let i=1;i<n-1;i++){
  let p=s[i-1]+s[i];if(p==="DU")lo.push(i);else if(p==="UD")hi.push(i);else mid.push(i);
 }
 const a=Array(n).fill(-1);let k=0;for(let i of lo)a[i]=k++;
 for(let i of mid)a[i]=k++;
 let L=k++,R=k++;
 if(s[0]==="D"&&s.at(-1)==="D")[L,R]=[R,L];
 a[0]=L;a[n-1]=R;for(let i of hi)a[i]=k++;
 return a;
}
function dominating(a){
 const n=a.length,mins=a.slice(1).map((v,i)=>Math.min(a[i],v)),maxs=a.slice(1).map((v,i)=>Math.max(a[i],v));
 const masks=mins.map((x,i)=>Array.from({length:n},(_,j)=>j<=x?((1<<n)-1)^((1<<maxs[i])-1):j>=maxs[i]?(1<<(x+1))-1:0));
 const full=(1<<n)-1,visited=Array.from({length:n},()=>new Map);let nodes=0;
 function go(M,k,j){
  nodes++;if(M===full)return 1;const m=visited[j];if(m.has(M))return m.get(M);
  let q=masks[k][j]&~M,ans=0;
  while(q){const b=q&-q;ans+=go(M|b,k+1,31-Math.clz32(b));if(ans>1){ans=2;break}q^=b;}
  m.set(M,ans);return ans;
 }
 let ans=0;for(let i=0;i<n;i++){ans+=go(1<<i,0,i);if(ans>1){ans=2;break;}}
 return {ans,nodes};
}
function witnessCheck(limit=20){
 let count=0,nodes=0,rows=[];
 for(let n=3;n<=limit;n++){
  let N=0,m=0;
  function go(s){if(s.length===n-1){
    if(s.length>1&&s.at(-1)===s.at(-2))return;
    const a=rigid(s),w=a.slice(1).map((y,i)=>a[i]<y?"U":"D").join("");ck(w===s);const p=dominating(a);ck(p.ans===1);N++;m+=p.nodes;return;}
    for(let z of "UD")if(!(s.length===1&&s===z)&&!s.endsWith(z+z))go(s+z);
  }go("");rows.push([n,N,m]);count+=N;nodes+=m;
 }return {count,nodes,rows};
}
const perms=(n)=>{let A=[];function f(a,p){if(a.length===n)A.push(a);else for(let i=0;i<n;i++)if(!(p>>i&1))f([...a,i],p|1<<i);}f([],0);return A;};
const word=a=>a.slice(1).map((x,i)=>a[i]<x?'U':'D').join('');
const contain=(a,b)=>a.slice(1).every((x,i)=>Math.min(b[i],b[i+1])<=Math.min(a[i],x)&&Math.max(b[i],b[i+1])>=Math.max(a[i],x));
const standard=(s,t,mode)=>{
 const Q=[s],S=new Set(Q);let L=s.length;
 for(let k=0;k<Q.length;k++){let q=Q[k],W=[];
 for(let i=0;i+2<L;i++)if(q[i]===q[i+1]&&q[i]===q[i+2])W.push(q.slice(0,i+1)+(q[i]==="U"?"D":"U")+q.slice(i+2));
 if(mode!=="inside"&&q[0]===q[1])W.push((q[0]==="U"?"D":"U")+q.slice(1));
 if(mode==="full"&&q.at(-2)===q.at(-1))W.push(q.slice(0,-1)+(q.at(-1)==="U"?"D":"U"));
 for(let w of W)if(!S.has(w)){S.add(w);Q.push(w);}
 }
 return S.has(t);
};
function variants(K,mode){
 const B=perms(K),groups=new Map(),tags=new Set;
 for(let a of B){const z=mode==="inside"?a[0]+','+a.at(-1):mode==="left"?String(a.at(-1)):"*";if(!groups.has(z))groups.set(z,new Map());
 const w=word(a);tags.add(w);let M=groups.get(z);if(!M.has(w))M.set(w,[]);M.get(w).push(a);}
 const X=[...tags],out=[];let tries=0;
 function can(A,C){
  if(A.length>C.length)return false;
  const D=A.map(a=>C.reduce((L,b,i)=>(contain(a,b)&&L.push(i),L),[]));if(D.some(x=>!x.length))return false;
  const T=Array(C.length).fill(-1);
  function add(i,S){for(let j of D[i])if(!S[j]){S[j]=true;if(T[j]<0||add(T[j],S)){T[j]=i;return true;}}return false;}
  return A.every((_,i)=>add(i,[]));
 }
 for(let s of X)for(let t of X)if(s!==t&&!standard(s,t,mode)&&s[0]==="U"){
   tries++;
   if([...groups.values()].every(G=>can(G.get(s)||[],G.get(t)||[])))out.push([s,t]);
 }
 return {K,mode,tries,out};
}

function replayStructure(L=20){
 const rigidControls=witnessCheck(L),pilot=[];
 for(const mode of ["inside","left","full"])for(let w=4;w<=(mode==="full"?7:8);w++){
  const r=variants(w,mode);ck(!r.out.length);pilot.push(r);
 }
 return {rigidControls,pilot};
}
if(typeof process!=="undefined"&&process.argv[1]?.endsWith("verify-rigidity.js"))console.log(JSON.stringify(replayStructure(process.argv.includes("--small")?13:20),null,2));