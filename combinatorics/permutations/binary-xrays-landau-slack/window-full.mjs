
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
 let initial=inv(boundary,boundary),B=[[0,0,[initial]]],seen=new Set(["0,0:"+initial]),edges=0,st=new Map;
 function build(C){let k=C.join(',');if(st.has(k))return st.get(k);
 let U=Array.from({length:K+1},()=>new Set);for(let x of C){let h=pair(x);for(let i=0;i<=K;i++)for(let q of h[i])U[i].add(q);}
 let V=U.map(X=>[...X].sort((a,b)=>a<b?-1:b<a?1:0));st.set(k,V);return V;
 }
 for(let i=0;i<B.length;i++){
  const [a,b,C]=B[i],V=build(C);
  for(let d=Math.max(0,2*b-a-1);d<=K;d++){edges++;let E=V[d];if(d===0&&(E.length!==1||E[0]!==initial))throw Error('failed');let key=b+','+d+':'+E.join(',');
   if(seen.has(key))continue;seen.add(key);B.push([b,d,E]);if(B.length>cap)return {K,result:'cap',states:B.length,edges};
  }
 }
 return {K,result:'proved',states:B.length,edges,grown:R.size,grownPairs:T.size,subsets:st.size};
}

const expected=[[0,1,1],[1,4,7],[2,8,17],[3,17,40],[4,34,80],[5,62,144],[6,116,262],[7,217,458],[8,392,789],[9,695,1348],[10,1187,2222],[11,2017,3586],[12,3372,5793],[13,5578,9287],[14,8978,14676],[15,14223,22892]];
function run(ks){for (const K of ks){const r=windows(K),v=[K,r.states,r.edges]; if(r.result!=='proved'||JSON.stringify(v)!==JSON.stringify(expected[K]))throw Error(JSON.stringify(r));console.log(JSON.stringify(r));}}
if(typeof process!=='undefined'&&process.argv[1]?.endsWith('window-full.mjs'))run(expected.slice(0,process.argv.includes('--medium')?16:13).map(a=>a[0]));
