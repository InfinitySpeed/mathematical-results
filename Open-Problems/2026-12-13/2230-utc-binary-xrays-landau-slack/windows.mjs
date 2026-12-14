
function windows(K,cap=300000){
 const two=BigInt(2*K),boundary=(1n<<BigInt(K))-1n;
 const R=new Map, M=new Map,T=new Map;
 R.set(boundary,0);
 function next(m){
   if(M.has(m))return M.get(m);
   let w=R.get(m),A=[];
   for(let j=0;j<=2*K;j++){
     let h=1n<<BigInt(j),z=(m|h),p=w+j-K;if(z===m||!(z&1n)||p>K||p<0)continue;
     let r=z>>1n;if(R.has(r)&&R.get(r)!==p)throw Error('window weight');R.set(r,p);A.push([r,p]);
   }M.set(m,A);return A;
 }
 const inv=(a,b)=>a>b?inv(b,a):a|(b<<two), un=c=>[c&((1n<<two)-1n),c>>two];
 function pair(c){if(T.has(c))return T.get(c);let Q=Array.from({length:K+1},()=>[]);
  let [x,y]=un(c);for(let [a,p] of next(x))for(let [b,q] of next(y))if(p+q<=K)Q[p+q].push(inv(a,b));
  T.set(c,Q);return Q;
 }
 let initial=inv(boundary,boundary),B=[[0,0,[initial],true]],edges=0,st=new Map;
 let F=Array.from({length:(K+1)**2},()=>[]);F[0].push(0);
 function sub(X,Y){
  let j=0;for(let x of X){while(j<Y.length&&Y[j]<x)j++;if(j===Y.length||Y[j]!==x)return false;}return true;
 }let done=0,absorbed=0,replaced=0;
 function build(C){let k=C.join(',');if(st.has(k))return st.get(k);
 let U=Array.from({length:K+1},()=>new Set);for(let x of C){let h=pair(x);for(let i=0;i<=K;i++)for(let q of h[i])U[i].add(q);}
 let V=U.map(X=>[...X].sort((a,b)=>a<b?-1:b<a?1:0));st.set(k,V);return V;
 }
 for(let i=0;i<B.length;i++){
  const [a,b,C,live]=B[i];if(!live)continue;const V=build(C);done++;
  for(let d=Math.max(0,2*b-a-1);d<=K;d++){let rise=d-b;if(rise>0&&d+rise*(rise-1)/2>K)continue;edges++;let E=V[d];if(d===0&&(E.length!==1||E[0]!==initial))throw Error('failed');let key=b*(K+1)+d;
   if(F[key].some(j=>sub(B[j][2],E))){absorbed++;continue;}
   F[key]=F[key].filter(j=>{if(sub(E,B[j][2])){B[j][3]=false;replaced++;return false;}return true;});
   F[key].push(B.length);B.push([b,d,E,true]);if(B.length>cap)return {K,result:'cap',states:B.length,edges};
  }
 }
 return {K,result:'proved',states:B.length,edges,grown:R.size,grownPairs:T.size,subsets:st.size,processed:done,absorbed,replaced,final:F.reduce((s,x)=>s+x.length,0)};
}

const expected=[[8,128,318,127,191,1],[12,584,1365,582,782,2],[16,2247,4991,2244,2745,3],[17,3080,6779,3077,3700,3],[18,4135,9049,4130,4915,5]];
function run(ks){for (const K of ks){const r=windows(K),v=[K,r.states,r.edges,r.processed,r.absorbed,r.replaced]; if(r.result!=='proved'||r.final!==r.processed||JSON.stringify(v)!==JSON.stringify(expected.find(a=>a[0]===K)))throw Error(JSON.stringify(r));console.log(JSON.stringify(r));}}
if(typeof process!=='undefined'&&process.argv[1]?.endsWith('windows.mjs')) run(process.argv.includes('--all')?expected.map(a=>a[0]):[18]);
