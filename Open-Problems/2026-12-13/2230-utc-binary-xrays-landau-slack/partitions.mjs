
function partitions(K){
 const levels=Array.from({length:K+1},()=>[]);
 function g(rest,cap,p){if(!rest){levels[p.reduce((a,b)=>a+b,0)].push(p);return;}for(let i=1;i<=Math.min(rest,cap);i++)g(rest-i,i,p.concat(i));}
 for(let k=0;k<=K;k++)g(k,k,[]);
 return levels;
}
function automaton(K,cap=300000){
 const parts=partitions(K).flat(),idx=new Map(parts.map((p,i)=>[p.join(),i])),weights=parts.map(p=>p.reduce((a,b)=>a+b,0));
 const nextP=parts.map(L=>{
  const R=L.map((v,j)=>v-j),S=new Set;
  for(let u=1-L.length;u<=K+1;u++)if(!R.includes(u)){
   let Q=[...R,u].sort((a,b)=>b-a).map((v,j)=>v+j-1).filter(t=>t>0);let i=idx.get(Q.join());if(i!==undefined)S.add(i);
  }return [...S];
 });
 const P=[],c=new Map;function key(a,b){if(a>b)[a,b]=[b,a];return a*parts.length+b;}
 for(let a=0;a<parts.length;a++)for(let b=a;b<parts.length;b++)if(weights[a]+weights[b]<=K){c.set(key(a,b),P.length);P.push([a,b]);}
 let masks=new Map, bit=n=>1n<<BigInt(n), B=P.map((_,i)=>bit(i)), binv=new Map(B.map((b,i)=>[b,i]));
 const T=P.map(([a,b])=>{
  let v=Array(K+1).fill(0n);
  for(let j of nextP[a])for(let k of nextP[b]){let w=weights[j]+weights[k];if(w<=K)v[w]|=B[c.get(key(j,k))];}return v;});
 const advance=(q,d)=>{
  let w=masks.get(q);if(!w){w=Array(K+1).fill(0n);for(let a=q;a;a&=a-1n){let z=binv.get(a&-a);for(let j=0;j<=K;j++)w[j]|=T[z][j];}masks.set(q,w);}return w[d];};
 const key2=(a,b)=>a*(K+1)+b,Q=[[0,0,1n,-1,true]],F=Array.from({length:(K+1)**2},()=>[]);F[0].push(0);let edges=0,e=0,bail=false,absorbed=0,replaced=0;
 for(let i=0;i<Q.length;i++){
  const [a,b,q,,live]=Q[i];if(!live)continue;
  for(let d=Math.max(0,2*b-a-1);d<=K;d++){let u=d-b;if(u>0&&d+u*(u-1)/2>K)continue;edges++;let r=advance(q,d),h=key2(b,d);
   if(d===0&&r===0n){let path=[0];for(let j=i;j>=0;j=Q[j][3])path.push(Q[j][1]);path.reverse();return {K,result:'counterexample',path,states:Q.length,edges};}
   if(F[h].some(j=>(Q[j][2]&r)===Q[j][2])){absorbed++;continue;}
   F[h]=F[h].filter(j=>{if((Q[j][2]&r)===r){Q[j][4]=false;replaced++;return false;}return true;});
   F[h].push(Q.length);Q.push([b,d,r,i,true]);if(Q.length>cap){bail=true;break;}
  }if(bail)break;e++;
 }
 return {K,result:bail?'cap':'proved',states:Q.length,edges,parts:parts.length,pairs:P.length,subsets:masks.size,processed:e,absorbed,replaced,final:F.reduce((s,x)=>s+x.length,0)};
}

const expected=[[8,128,318,127,191,1],[12,584,1365,582,782,2],[16,2247,4991,2244,2745,3],[17,3080,6779,3077,3700,3],[18,4135,9049,4130,4915,5]];
function run(ks){for (const K of ks){const r=automaton(K),v=[K,r.states,r.edges,r.processed,r.absorbed,r.replaced]; if(r.result!=='proved'||r.final!==r.processed||JSON.stringify(v)!==JSON.stringify(expected.find(a=>a[0]===K)))throw Error(JSON.stringify(r));console.log(JSON.stringify(r));}}
if(typeof process!=='undefined'&&process.argv[1]?.endsWith('partitions.mjs')) run(process.argv.includes('--all')?expected.map(a=>a[0]):[18]);
