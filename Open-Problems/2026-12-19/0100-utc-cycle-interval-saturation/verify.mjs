function graph(B,W){let A=Array.from({length:Math.max(...B.flat())+1},()=>[]);function edge(a,b){A[a].push(b);A[b].push(a)}B.forEach(([a,b],i)=>{for(let j=1;j<W[i];j++){const k=A.length;A.push([]);edge(a,k);a=k}edge(a,b)});return A}
function assess(A,r){const n=A.length;let S=Array.from({length:n},()=>0),seen=new Uint8Array(n),adj=new Uint8Array(n);
for(let s=0;s<n;s++){adj.fill(0);for(let t of A[s])adj[t]=1;let cycle=false;seen[s]=1;function go(v,l){if(adj[v]&&l>=3)cycle=true;if(l>=3&&l<r)S[v]=s+1;if(l===r-1||cycle)return;for(let u of A[v])if(!seen[u]){seen[u]=1;go(u,l+1);seen[u]=0;if(cycle)return}}go(s,0);seen[s]=0;if(cycle)return "cycle";for(let v=s+1;v<n;v++)if(!adj[v]&&S[v]!==s+1)return "nonedge"}return "pass"}
const K4=[[0,1],[2,3],[0,2],[0,3],[1,2],[1,3]], K33=Array.from({length:9},(_,i)=>[Math.floor(i/3),3+i%3]),prism=[[0,1],[1,2],[0,2],[3,4],[4,5],[3,5],[0,3],[1,4],[2,5]];

function check(A,r){const n=A.length, g=A.map(row=>row.reduce((p,v)=>p|(1n<<BigInt(v)),0n)), one=i=>1n<<BigInt(i);
function reaches(s,t,d,min,max){let start=one(s), target=one(t);
function go(v,l,mask){if(v===t)return l>=min&&l<=max;if(l===max)return false;let bits=g[v]&~mask;
while(bits){let bit=bits&(-bits);bits^=bit;let u=bit.toString(2).length-1;if(!l&&d&&bit===target)continue;if(go(u,l+1,mask|bit))return true}return false}
return go(s,0,start)}
for(let s=0;s<n;s++)for(let t=s+1;t<n;t++){let e=!!(g[s]&one(t));if(reaches(s,t,e,3,r-1)===e)return false}return true}
function bouquet(A,root,k,trim=0){for(let j=0;j<k;j++){let v=A.length,w=v+1;A.push([],[]);for(let [x,y] of [[root,v],[root,w],[v,w]]){A[x].push(y);A[y].push(x)}for(let u of [v,w].slice(0,j===k-1?2-trim:2)){let x=A.length;A.push([u]);A[u].push(x)}}return A}
function cycle(r){return Array.from({length:r+1},(_,i)=>[(i+r)%(r+1),(i+1)%(r+1)])}
let checks=0;
function both(A,r,want=true){checks++;if((assess(A,r)==="pass")!==want||check(A,r)!==want)throw Error(JSON.stringify({A,r,want}))}
for(let r=7;r<=22;r++){
  both(cycle(r),r);
  for(let n=r+3;n<=r+5;n++)both(bouquet(cycle(r),0,1,r+5-n),r);
  for(let a=2;a<=Math.floor((r+1)/2);a++)for(let b=a;b<=Math.floor((r+1)/2);b++){let c=r+1-a-b;if(c<b||c>Math.floor((r+1)/2))continue;both(graph(K4,[a,a,b,c,c,b]),r)}
}
for(let k=0;k<=9;k++)both(bouquet(graph(K4,[3,3,4,4,4,4]),0,k),10);
for(let r=7;r<=21;r+=2)both(graph([[0,1],[0,1],[0,1]],Array(3).fill((r+1)/2)),r);
for(let r=7;r<=14;r++)both(graph([[0,1],[0,1],[0,1]],[1,2,r]),r);
for(let r=7;r<=14;r++){let G=cycle(r);G[0].push(G.length);G.push([0]);both(G,r,false)}
console.log({checks})
function enumerate(B,r,lo,hi){let w=[], counts={cycle:0,nonedge:0,pass:0},gap=null;function go(){if(w.length<B.length){for(let i=lo;i<=hi;i++){w.push(i);go();w.pop()}return}let A=graph(B,w),m=w.reduce((x,y)=>x+y),u=Math.ceil((5*A.length-r-1)/4),s=assess(A,r);counts[s]++;if(s==="pass"&&A.length>=r+1)gap=Math.max(gap??-Infinity,u-m)}go();return {counts,gap}}
if(process.argv.includes("--sweep"))for(let r=7;r<=10;r++)for(let [name,B,hi] of [["K4",K4,5],["diamond",K4.slice(1),5],["K33",K33,4],["prism",prism,4]])console.log({r,name,...enumerate(B,r,2,hi)})
