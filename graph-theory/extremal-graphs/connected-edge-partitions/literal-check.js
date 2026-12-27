// Exact certificate for heterogeneous rings. No external graph library.
const check=(x,msg)=>{if(!x)throw Error(msg||"assertion failed")};
const finite={
4:[[7,7],[7,7],[7,7],[7,7]],
5:[[7,16],[19,19],[13,19],[19,19]],
7:[["D"],[13,13],["D"],[13,19]],
8:[[7,22],[7,13],[7,13]],
9:[[7,7],[7,7],[7,7]],
10:[[19,28],[7,19],[7,7]],
11:[[10,19],[7,10],[7,10]],
12:[[10,10],[10,10],[7,10]],
13:[[10,25],[10,10],[10,10]],
14:[[13,25],[10,13],[7,13]],
15:[[13,13],[13,13],[7,13]],
16:[[13,31],[13,13],[10,13]],
17:[[16,31],[13,16],[10,13]],
18:[[16,16],[16,16],[10,13]],
19:[[16,37],[16,16],[10,16]],
20:[[19,37],[16,19],[13,13]]
};
const expected={4:60,5:135,7:84,8:72,9:45,10:90};
const mod=(x,s)=>((x%s)+s)%s;
function near3(n,r){let x=Math.floor(n);while(mod(x-r,3))x--;return n-x<=x+3-n?x:x+3}
function general(s){check(s>=21);let q;
 if(s%3===0){let m=s/3,k=Math.floor(m/3);q=Array.from({length:3},(_,i)=>3*(k+(i<m%3?1:0)))}
 else{let x=near3(s/3,mod(2*s,3));q=[x,x,s-2*x]}
 check(q.reduce((a,b)=>a+b,0)===s&&q.every(x=>x>=2&&x<=s-2));
 return q.map((v,i)=>{let R=2*s-1-v,extra=(s%3!==0&&i===2)?s:0;let a=near3(R/2,mod(1-extra,3)),b=R-a;check(a>=1&&a<s&&b>=1&&b<s);return [a+extra,b]})
}
function cert(s,ps){let E=0,shift=0,states=Array.from({length:s},(_,i)=>i),steps=[];for(let item of ps){let L,q,allowed;
 if(item[0]==="D"){L=11;check(5>L%s||L%s===s-1,"transit crossing");q=mod(-L-1,s);allowed=()=>true}
 else{let [M,N]=item;check(M>=7&&N>=7&&M%3===1&&N%3===1,"branch sizes");let a=M%s,b=N%s;L=M+N;check(Math.min(Math.ceil(M/2),Math.ceil(N/2))>L%s||L%s===s-1||Math.ceil(M/2)+b+2>s&&Math.ceil(N/2)+a+2>s,"crossing");q=mod(-L-1,s);allowed=k=>{let j=s-1-mod(k+q,s);return k===0||j===0||k+j>=a+b}}
 states=states.filter(allowed).map(k=>(k+q)%s);shift=(shift+q)%s;E+=L+1;steps.push({q,remaining:states.length})}
 check(E%s===0&&E%3===0&&shift===0&&states.length===0,"nonpartitionability");check(E===(expected[s]??(s%3===0?5*s:6*s)),"size");
 return {s,E,steps,branches:ps}}
function makeRing(ps){let V=0,E=[],ports=[];const vertex=()=>V++;const add=(a,b)=>E.push([a,b]);function diamond(p,q){let a=vertex(),b=vertex();add(p,a);add(p,b);add(q,a);add(q,b);add(a,b)}
for(let item of ps){let u=vertex(),v=vertex();ports.push([u,v]);
if(item[0]==="D"){let p=vertex(),q=vertex();diamond(u,p);diamond(q,v);add(p,q);continue}
for(let M of item){let base=M%6===1?7:10,stretch=(M-base)/6;check(Number.isInteger(stretch)&&stretch>=0);let start=u;for(let j=0;j<stretch;j++){let p=vertex(),q=vertex();add(start,p);diamond(p,q);start=q}
 if(base===7){let p=vertex(),q=vertex();diamond(p,q);add(start,p);add(q,v)}
 else{let A=Array.from({length:3},vertex),B=Array.from({length:3},vertex);for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==0||j!==0)add(A[i],B[j]);add(start,A[0]);add(B[0],v)}
}}
for(let i=0;i<ports.length;i++)add(ports[i][1],ports[(i+1)%ports.length][0]);
return {V,E}}
function checkGraph(g){let {V,E}=g;check(E.length===3*V/2);let adj=Array.from({length:V},()=>[]),seen=new Set();E.forEach(([x,y],i)=>{check(x>=0&&y>=0&&x<V&&y<V&&x!==y);let key=Math.min(x,y)+":"+Math.max(x,y);check(!seen.has(key));seen.add(key);adj[x].push([y,i]);adj[y].push([x,i])});check(adj.every(a=>a.length===3));let timer=1,dfn=new Int32Array(V).fill(-1),low=new Int32Array(V),stack=[[0,-1,-1,0]];dfn[0]=low[0]=0;while(stack.length){let row=stack[stack.length-1],x=row[0],p=row[1],pe=row[2];if(row[3]===adj[x].length){stack.pop();if(p>=0){check(low[x]<=dfn[p],"bridge");low[p]=Math.min(low[p],low[x])}continue}let [y,e]=adj[x][row[3]++];if(e===pe)continue;if(dfn[y]===-1){dfn[y]=low[y]=timer++;stack.push([y,x,e,0])}else low[x]=Math.min(low[x],dfn[y])}check(timer===V,"disconnected")}

function ec(G,s,cap=200000){let E=G.edges,L=E.length,bit=E.map((_,i)=>1n<<BigInt(i)),adj=Array(L).fill(0n),inc=Array(G.V).fill(0n);E.forEach(([u,v],i)=>{inc[u]|=bit[i];inc[v]|=bit[i]});E.forEach(([u,v],i)=>adj[i]=(inc[u]|inc[v])^bit[i]);
 let sets=[new Set(bit)];for(let k=1;k<s;k++){let next=new Set();for(let m of sets[k-1]){let cand=0n;for(let i=0;i<L;i++)if(m&bit[i])cand|=adj[i];cand&=~m;while(cand){let t=cand&-cand;cand^=t;next.add(m|t)}}sets.push(next)}
 let all=Array.from(sets[s-1]),by=Array.from({length:L},()=>[]);for(let m of all)for(let i=0;i<L;i++)if(m&bit[i])by[i].push(m);
 let cache=new Map([[0n,[]]]),nodes=0,hitcap=false;
 function solve(rem){if(cache.has(rem))return cache.get(rem);if(++nodes>cap){hitcap=true;return null;}let best=null;
 // Reject components whose edge count is not divisible by s.
 let todo=rem;while(todo){let t=todo&-todo,component=t,front=t;while(front){let x=0n;for(let i=0;i<L;i++)if(bit[i]&front)x|=adj[i];front=x&rem&~component;component|=front}todo&=~component;let count=0;for(let x=component;x;x&=x-1n)count++;if(count%s){cache.set(rem,null);return null}}
 for(let i=0;i<L;i++)if(bit[i]&rem){let opts=[];for(let m of by[i])if((m&rem)===m)opts.push(m);if(!opts.length){cache.set(rem,null);return null}if(!best||opts.length<best.length)best=opts;if(best.length===1)break}
 for(let m of best){let ans=solve(rem^m);if(ans){let sol=[m,...ans];cache.set(rem,sol);return sol}if(hitcap)return null}cache.set(rem,null);return null}
 return {solve,sets,bit,by,inc,get:()=>({nodes,hitcap,cache:cache.size,subsetCount:all.length})};
}
let out=[];for(let s of [4,5,7,8,9,10]){let G=makeRing(finite[s]),g={V:G.V,edges:G.E},solver=ec(g,s,100000),ans=solver.solve((1n<<BigInt(g.edges.length))-1n);let r={s,E:g.edges.length,answer:ans?ans.map(String):null,...solver.get()};out.push(r);console.log(r);if(ans)throw Error("unexpected partition")}console.log(JSON.stringify(out));