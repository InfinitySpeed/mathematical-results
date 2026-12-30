// Standalone Node.js exact verification of all numerical inequalities, coupled active multigraphs, and full RV graphs.
function ok(x,msg){if(!x)throw Error(msg)}
function choose(n,k){if(k<0||k>n)return 0n;let v=1n;for(let i=0;i<k;i++)v=v*BigInt(n-i)/BigInt(i+1);return v}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function le(a,b,c,d){return a*d<=c*b}
function g2(i){return i===0?2n:i===1?3n:4n}
const table={'33':[[1n,49n],[1n,41n],[1n,17n]],'34':[[3n,203n],[1n,57n],[1n,39n]],'35':[[1n,105n],[1n,89n],[1n,85n]],'44':[[9n,841n],[1n,93n],[1n,89n]],'45':[[1n,145n],[5n,789n],[1n,193n]]};
let tabChecks=0;
for(let [ab,row]of Object.entries(table)){let[a,b]=ab.split('').map(Number);for(let s=0;s<=2;s++){let r=a-1-s,t=b-1-s,best=null;for(let[u,v]of s===1?[[1n,2n],[1n,1n],[2n,1n]]:[[1n,1n]]){let num=0n,den=0n;for(let i=0;i<=r;i++)for(let j=0;j<=t;j++){let w=s===0?2n**BigInt(Number(i===0)+Number(j===0)):s===1?i===0&&j===0?2n*(u<v?u:v):i===0?u:j===0?v:(u<v?u:v):1n;for(let k=0;k<=s;k++){let mass=choose(r,i)*choose(t,j)*choose(s,k)*w;if(i+k===1&&j+s-k===1)num+=mass;den+=mass*g2(i+k)*g2(j+s-k)}}if(!best||le(num,den,...best))best=[num,den];tabChecks++}
ok(best[0]*row[s][1]===best[1]*row[s][0],'fraction '+ab+'/'+s)}}
const pow=(x,n)=>x**BigInt(n);
const rationalLE=(a,b,c,d)=>a*d<=b*c;
// theta_3=491/500; theta_4^4=704/729; A^12=44^3/18^4; sigma=193/200.
// For factor (1-lambda)^2 <= theta_a theta_b, raise to fourth power.
let edgeChecks=0;
for(let[ab,row]of Object.entries(table)){let a=Number(ab[0]),b=Number(ab[1]),mn=row.reduce((x,y)=>le(...x,...y)?x:y),[p,q]=mn;let eNum=pow(q-p,8),eDen=pow(q,8),num=1n,den=1n;for(let d of[a,b]){if(d===3){num*=pow(491n,4);den*=pow(500n,4)}if(d===4){num*=704n;den*=729n}}ok(rationalLE(eNum,eDen,num,den),'edge '+ab);edgeChecks++}
ok(rationalLE(pow(256n,2),pow(261n,2),704n,729n),'45 bundle');
ok(rationalLE(pow(491n,12),pow(500n,12),pow(44n,3),pow(18n,4)),'theta3 vs A');
ok(rationalLE(pow(193n*500n,12),pow(200n*491n,12),pow(44n,3),pow(18n,4)),'sigma <= A theta3');
// degree 5: (29/16)/beta^5 <= A^(5/2). Raise to 24.
ok(rationalLE(pow(29n,24)*pow(2n,40)*pow(18n,20),pow(16n,24)*pow(3n,40),pow(44n,15),1n),'type5');
// independent mean / beta^a gamma^(b-1) <= sigma^w, raise to 6:
// mu^6 * 2^(2a) / 3^(2a) /18^(2(b-1)) <= (193/200)^(3a+6(b-1)).
let localChecks=0;for(let b=1;b<=40;b++)for(let a=Math.max(0,2-b);a<=40;a++){
if(b===1&&[3,4,5].includes(a))continue;
let p,q;if(b===1){p=2n*(1n<<BigInt(a))-BigInt(a+1);q=1n<<BigInt(a)}else if(b===2&&a<=3){[p,q]=[[1n,1n],[2n,1n],[11n,4n],[13n,4n]][a]}else if(b===3&&a<=1){[p,q]=[[3n,1n],[11n,2n]][a]}else{p=1n<<BigInt(b);q=1n}
let k=3*a+6*(b-1);
ok(rationalLE(pow(p,6)*pow(2n,2*a)*pow(200n,k),pow(q,6)*pow(3n,2*a)*pow(18n,2*(b-1)),pow(193n,k),1n),'local '+a+','+b);localChecks++}
ok(rationalLE(8n,9n,pow(193n,3),pow(200n,3)),'tail');
function moment(deg,edges){let n=deg.length,free=deg.slice(),active=Array(n).fill(0);for(let [a,b]of edges){free[a]--;free[b]--}let fac=free.map(d=>Array.from({length:6},(_,c)=>{let u=0n;for(let k=0;k<=d;k++)u+=choose(d,k)*BigInt(c+k>=2?2:1);return u})),sum=0n;function rec(i){if(i===edges.length){sum+=fac.reduce((z,f,v)=>z*f[active[v]],1n);return}let[a,b]=edges[i];active[a]++;rec(i+1);active[a]--;active[b]++;rec(i+1);active[b]--}rec(0);return[sum,edges.length+free.reduce((x,y)=>x+y,0)]}
let graphChecks=0,edgeReplays=0,bundleReplays=0;function test(deg,edges){let z=moment(deg,edges);for(let a=0;a<deg.length;a++)for(let b=a+1;b<deg.length;b++){let idx=edges.findIndex(e=>e[0]===a&&e[1]===b);if(idx<0)continue;let count=edges.filter(e=>e[0]===a&&e[1]===b).length,key=[deg[a],deg[b]].sort().join('');if(key==='55')continue;let next,ratio;
if(count<=3){next=edges.slice();next.splice(idx,1);let[p,q]=table[key][count-1];ratio=[q-p,q]}else{next=edges.filter(e=>e[0]!==a||e[1]!==b);ratio=key==='44'?[704n,729n]:[256n,261n];bundleReplays++}
let w=moment(deg,next);ok(rationalLE(z[0]*pow(2n,w[1]-z[1]),w[0],...ratio),'multigraph '+key+' '+count);edgeReplays++}
if(edges.length*2===deg.reduce((x,y)=>x+y,0)){// Full active graph: 2^E times expectation equals integer numerator.
ok(pow(z[0],8)<=pow(44n,deg.reduce((x,y)=>x+y,0)),'global');graphChecks++}}
let graphs=0;for(let n=2;n<=4;n++){let ps=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ps.push([i,j]);function types(deg){if(deg.length<n){for(let a=3;a<=5;a++)types([...deg,a]);return}let remain=deg.slice(),edges=[];function dfs(k){if(k===ps.length){graphs++;test(deg,edges);return}let[a,b]=ps[k],lim=Math.min(remain[a],remain[b]);for(let t=0;t<=lim;t++){remain[a]-=t;remain[b]-=t;for(let j=0;j<t;j++)edges.push([a,b]);dfs(k+1);edges.length-=t;remain[a]+=t;remain[b]+=t}}dfs(0)}types([])}
// Build and verify actual binary RV directed graphs, then enumerate all switchings.
function network(t){let V=[];function node(label=null){V.push({label,out:[],ins:[]});return V.length-1}function link(a,b){V[a].out.push(b);V[b].ins.push(a)}
let root=node(),x=node('x'),y=node('y');link(root,x);link(root,y);
for(let s=0;s<t;s++){let Z=Array.from({length:4},(_,j)=>{let r=node(),l=node('z'+s+'_'+j);link(r,l);return r});function graft(old){let label=V[old].label;V[old].label=null;let R=node(),leaf=node(label);link(R,leaf);link(old,R);let cur=old;for(let i=3;i>=0;i--){let a=node();link(cur,a);link(a,Z[i]);cur=a}link(cur,R);return leaf}x=graft(x);y=graft(y)}
for(let i=0;i<V.length;i++){let {label,out,ins}=V[i];ok(i===root?ins.length===0&&out.length===2:label!==null?ins.length===1&&out.length===0:ins.length===2?out.length===1:ins.length===1&&out.length===2,'binary')}
function reach(skip=-1){let seen=new Set(),stack=[root];while(stack.length){let v=stack.pop();if(v===skip||seen.has(v))continue;seen.add(v);stack.push(...V[v].out)}return seen}
ok(reach().size===V.length,'reach');let indeg=V.map(v=>v.ins.length),q=[root],count=0;while(q.length){let v=q.pop();count++;for(let c of V[v].out)if(--indeg[c]===0)q.push(c)}ok(count===V.length,'acyclic');
let ret=V.flatMap((v,i)=>v.ins.length===2?[i]:[]),leafs=V.flatMap((v,i)=>v.label!==null?[i]:[]);ok(ret.length===6*t&&leafs.length===4*t+2,'counts');for(let v of ret){let s=reach(v);ok(leafs.some(l=>!s.has(l)),'visibility')}
let index=new Map(ret.map((v,i)=>[v,i])),seen=new Set();for(let mask=0;mask<2**ret.length;mask++){function tree(v){if(V[v].label!==null)return V[v].label;let parts=[];for(let c of V[v].out){if(index.has(c)){let j=index.get(c);if(V[c].ins[(mask>>j)&1]!==v)continue}let p=tree(c);if(p!==null)parts.push(p)}if(!parts.length)return null;if(parts.length===1)return parts[0];return '('+parts.sort().join(',')+')'}seen.add(tree(root))}ok(seen.size===44**t,'outputs '+t+' '+seen.size);return{t,vertices:V.length,switchings:2**ret.length,outputs:seen.size}}
let networks=[0,1,2,3].map(network);
console.log({tabChecks,edgeChecks,localChecks,graphs,graphChecks,edgeReplays,bundleReplays,networks});
