function popcount(x){let n=0;for(;x;x&=x-1)n++;return n}
function adj(n,E){let A=Array.from({length:n},()=>[]);E.forEach(([x,y],i)=>{A[x].push([y,i]);A[y].push([x,i])});return A}
function cutInfo(n,E,limit=Infinity){let min=Infinity,cyc=Infinity;let full=(1<<n)-1;
 for(let S=1;S<(1<<(n-1));S++){let k=popcount(S),cut=0,e1=0,e2=0;for(let [x,y] of E){let a=S>>x&1,b=S>>y&1;if(a!==b)cut++;else if(a)e1++;else e2++}
 min=Math.min(min,cut);
 if(cut>=cyc)continue;
 // Connectedness of both shores is not required for cyclic cut; use forest criterion via component counts.
 function cycles(U){let V=U,cc=0;while(V){cc++;let q=V&-V;V^=q;while(q){let z=q&-q;q^=z;let x=31-Math.clz32(z);for(let [a,b] of E){let y=a===x?b:b===x?a:-1;if(y>=0&&(V>>y&1)){let bit=1<<y;V^=bit;q|=bit}}}}return cc}
 if(e1>=k-cycles(S)+1&&e2>=n-k-cycles(full^S)+1)cyc=cut;
 }
 return {min,cyc}
}
function match(A,vertices){if(vertices.length===0)return [];let x=vertices[0];for(let [y,i] of A[x]){if(!vertices.includes(y))continue;let f=match(A,vertices.filter(z=>z!==x&&z!==y));if(f)return [[x,y,i],...f]}return null}
function verifyPartition(n,E,P,s){let used=new Set,small=0;for(let ids of P){if(!ids.length||ids.length>s)throw Error("size");if(ids.length<s)small++;let V=new Set(E[ids[0]]),rem=ids.slice(1);
 while(rem.length){let i=rem.findIndex(z=>E[z].some(v=>V.has(v)));if(i<0)throw Error("disconnected");for(let v of E[rem[i]])V.add(v);rem.splice(i,1)}
 for(let i of ids){if(used.has(i))throw Error("duplicate");used.add(i)}}
 if(small>1||used.size!==E.length)throw Error("cover");}
function construct(n,E,M,j){
 let A=adj(n,E),mids=new Set(M.map(x=>x[2])),out=Array(n).fill(-1),seen=new Set;
 for(let v=0;v<n;v++)if(!seen.has(v)){let prev=-1,x=v;do{seen.add(x);let [y,id]=A[x].find(([u,i])=>!mids.has(i)&&u!==prev);out[x]=id;prev=x;x=y}while(x!==v)}
 let clusters=M.map(([x,y,i])=>({V:[x,y],B:[i,out[x],out[y]]}));
 let q=2;for(let stage=0;stage<j;stage++,q*=2){if(clusters.length===1)break;let W=clusters.findIndex(c=>c.V.length<q);
 let index=Array(n);clusters.forEach((c,i)=>{for(let x of c.V)index[x]=i});
 let F=[];for(let [x,y] of E)if(index[x]!==index[y])F.push([index[x],index[y]]);
 let H=adj(clusters.length,F),full=clusters.map((c,i)=>i).filter(i=>i!==W),pairs=[],omit=-1;
 if(full.length%2){omit=W<0?full[0]:H[W].find(([x])=>full.includes(x))[0];full=full.filter(x=>x!==omit)}
 let m=match(H,full);if(!m)throw Error("quotient matching");pairs=m.map(([x,y])=>[x,y]);
 if(W>=0&&omit>=0)pairs.push([W,omit]);else{if(W>=0)pairs.push([W]);if(omit>=0)pairs.push([omit]);}
 clusters=pairs.map(c=>({V:c.flatMap(i=>clusters[i].V),B:c.flatMap(i=>clusters[i].B)}));
 }
 verifyPartition(n,E,clusters.map(c=>c.B),3*(2**j));
 return clusters.length
}
function allCubic(n,callback){let E=[],deg=Array(n).fill(0);
 function go(v){while(v<n&&deg[v]===3)v++;if(v===n){callback(E.map(x=>x.slice()));return}let need=3-deg[v];
 let choices=Array.from({length:n-v-1},(_,i)=>v+1+i).filter(i=>deg[i]<3);
 function choose(start,k,L){if(k===0){for(let w of L){E.push([v,w]);deg[v]++;deg[w]++}go(v+1);for(let w of L){E.pop();deg[v]--;deg[w]--}return}
 for(let i=start;i<=choices.length-k;i++)choose(i+1,k-1,[...L,choices[i]])}
 choose(0,need,[])
 }go(0)
}
function allmatch(A,V,cb){if(!V.length){cb([]);return}let x=V[0];for(let [y,i] of A[x])if(V.includes(y))allmatch(A,V.filter(z=>z!==x&&z!==y),M=>cb([[x,y,i],...M]))}
let stats={graphs:0,qualified:0,allmatchings:0,partitions:0,dyadic:0,cyclic5:0,excluded:0};
for(let n of [4,6,8])allCubic(n,E=>{stats.graphs++;let info=cutInfo(n,E);if(info.min<3){stats.excluded++;return}stats.qualified++;if(info.cyc>=5)stats.cyclic5++;allmatch(adj(n,E),Array.from({length:n},(_,i)=>i),M=>{stats.allmatchings++;construct(n,E,M,1);stats.partitions++;if(info.cyc>=5){construct(n,E,M,2);stats.dyadic++}})});
console.log(JSON.stringify(stats));