function catalog(n=6){let E=[],ix=Array.from({length:n},()=>[]);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){ix[a][b]=ix[b][a]=E.length;E.push([a,b])}const N=1<<E.length,seen=new Uint8Array(N),A=new Uint8Array(n),rows={4:[],5:[],6:[],7:[],8:[]},labeled={4:0,5:0,6:0,7:0,8:0};function pc(m){let k=0;while(m){m&=m-1;k++}return k}
for(let m=0;m<N;m++){let k=pc(m);if(!rows[k]||seen[m])continue;
 A.fill(0);for(let t=0;t<E.length;t++)if(m>>t&1){let [a,b]=E[t];A[a]|=1<<b;A[b]|=1<<a}
 let ok=true;for(let a=0;a<n;a++)for(let b=0;b<a;b++){let c=A[a]&A[b];if(c&(c-1))ok=false}
 if(!ok)continue;const edges=E.filter((_,t)=>m>>t&1);let size=0,P=[];function visit(U){if(P.length===n){let s=0;for(let [a,b] of edges)s|=1<<ix[P[a]][P[b]];if(!seen[s]){seen[s]=1;size++}return}
 for(let i=0;i<n;i++)if(!(U>>i&1)){P.push(i);visit(U|1<<i);P.pop()}}visit(0);
 rows[k].push({m,size,edges});labeled[k]+=size;
 }return {rows,labeled}}
console.log(JSON.stringify(catalog()));
