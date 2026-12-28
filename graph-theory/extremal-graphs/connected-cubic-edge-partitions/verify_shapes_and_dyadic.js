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
 return clusters.map(c=>c.B)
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

function GP(n,k){let E=[];for(let i=0;i<n;i++)E.push([i,(i+1)%n],[i,i+n],[i+n,n+(i+k)%n]);return E}
function BP(n,D){let E=[];for(let i=0;i<n;i++)for(let d of D)E.push([i,n+(i+d)%n]);return E}
function girth(n,E){let A=adj(n,E),g=Infinity;for(let i=0;i<n;i++){let D=Array(n).fill(-1),p=Array(n).fill(-1),Q=[i];D[i]=0;for(let j=0;j<Q.length;j++)for(let [y] of A[Q[j]]){let x=Q[j];if(D[y]<0){D[y]=D[x]+1;p[y]=x;Q.push(y)}else if(p[x]!==y)g=Math.min(g,D[x]+D[y]+1)}}return g}
function spider(E,ids){if(ids.length!==6)return null;let A=new Map;for(let i of ids){let[x,y]=E[i];if(!A.has(x))A.set(x,[]);if(!A.has(y))A.set(y,[]);A.get(x).push(y);A.get(y).push(x)}if(A.size!==7)throw Error("tree size");let B=[...A].filter(([x,S])=>S.length===3);if(B.length!==1)throw Error("three center");let root=B[0][0],arms=[];for(let x of A.get(root)){let last=root,t=1;while(A.get(x).length>1){if(A.get(x).length!==2)throw Error("extra branch");let y=A.get(x).find(y=>y!==last);last=x;x=y;t++;if(t>6)throw Error("cycle")}arms.push(t)}if(arms.sort((a,b)=>a-b).join(",")!=="1,2,3")throw Error("wrong spider");return true}
let graphs=[["Petersen",10,GP(5,2)],["Heawood",14,BP(7,[0,1,3])],["MobiusKantor",16,GP(8,3)],["Dodecahedron",20,GP(10,2)],["Desargues",20,GP(10,3)],["GP(9,3)",18,GP(9,3)],["GP(9,2)",18,GP(9,2)],["bip9",18,BP(9,[0,1,3])]],rows=[];
for(let [name,n,E] of graphs){let info=cutInfo(n,E),g=girth(n,E),Ms=0,spiders=0,dyadic=0,rem=[];if(info.min<3)continue;
 allmatch(adj(n,E),Array.from({length:n},(_,i)=>i),M=>{Ms++;let P=construct(n,E,M,1);if(g>=5)for(let ids of P)if(spider(E,ids))spiders++;
 if(info.cyc>=5){let Q=construct(n,E,M,2);dyadic++;rem.push(Q.map(x=>x.length).sort((a,b)=>a-b).join(","))}});
 rows.push({name,n,mincut:info.min,cyclic:info.cyc,girth:g,Ms,spiders,dyadic,remainders:[...new Set(rem)]});
}
console.log(JSON.stringify(rows));