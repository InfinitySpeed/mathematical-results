function ok(x,msg){if(!x)throw Error(msg)}
function C(n,k){if(k<0||k>n)return 0n;let v=1n;for(let i=0;i<k;i++)v=v*BigInt(n-i)/BigInt(i+1);return v}
function pow(x,n){return x**BigInt(n)}
function mul(a,b){return[a[0]*b[0],a[1]*b[1]]}
function power(a,k){if(k<0)return power([a[1],a[0]],-k);return[pow(a[0],k),pow(a[1],k)]}
function le(a,b){return a[0]*b[1]<=b[0]*a[1]}
function equal(a,b){return le(a,b)&&le(b,a)}
let theta4={2:[pow(24n,2),pow(25n,2)],3:[pow(104n,8),pow(105n,8)],4:[704n,729n],5:[pow(501n,4),pow(500n,4)]};
function g2(i){return i===0?2n:i===1?3n:4n}
let tab={'22':[[1n,49n]],'23':[[1n,49n],[1n,41n]],'24':[[3n,203n],[1n,39n]],'25':[[1n,105n],[3n,155n]],'33':[[1n,49n],[1n,41n],[1n,17n]],'34':[[3n,203n],[1n,57n],[1n,39n]],'35':[[1n,105n],[1n,89n],[1n,85n]],'44':[[9n,841n],[1n,93n],[1n,89n]],'45':[[1n,145n],[5n,789n],[1n,193n]]};
let tabChecks=0,edgeChecks=0;for(let [ab,row]of Object.entries(tab)){let[a,b]=ab.split('').map(Number);for(let s=0;s<row.length;s++){let r=a-1-s,t=b-1-s,best=null;for(let[u,v]of s===1&&a!==2?[[1n,2n],[1n,1n],[2n,1n]]:[[1n,1n]]){let num=0n,den=0n;for(let i=0;i<=r;i++)for(let j=0;j<=t;j++){let w=s===0?2n**BigInt(Number(i===0)+Number(j===0)):s===1&&a===2?(j===0?2n:1n):s===1?i===0&&j===0?2n*(u<v?u:v):i===0?u:j===0?v:(u<v?u:v):1n;for(let k=0;k<=s;k++){let mass=C(r,i)*C(t,j)*C(s,k)*w;if(i+k===1&&j+s-k===1)num+=mass;den+=mass*g2(i+k)*g2(j+s-k)}}if(!best||le([num,den],best))best=[num,den];tabChecks++}ok(equal(best,row[s]),'table '+ab+'/'+s)}
let[p,q]=row.reduce((x,y)=>le(x,y)?x:y);
ok(le(power([q-p,q],8),mul(theta4[a],theta4[b])),'edge '+ab);edgeChecks++}
ok(equal(power([24n,25n],2),theta4[2]),'22 bundle');
ok(le(power([256n,261n],2),mul(theta4[4],[1n,1n])),'45 bundle');
ok(le([1n,1n],theta4[5]),'55 edges');
for(let a=3;a<=5;a++)ok(le(theta4[2],theta4[a]),'minimum theta');
const lambda=[5n,6n],mean={2:[5n,4n],3:[3n,2n],4:[27n,16n],5:[29n,16n]};
let active=0,nonactive=0,large=0;for(let a=2;a<=5;a++){let left=mul(mul([pow(2n,4*a),1n],power(theta4[a],a)),power(mean[a],8)),right=mul([pow(6n,2*a),1n],power(lambda,8-4*a));ok(le(left,right),'active '+a);if(a===2)ok(equal(left,right),'equality');active++}
for(let b=1;b<=40;b++)for(let a=Math.max(0,2-b);a<=40;a++)for(let j=0;j<=b;j++){if(b===1&&j===1&&a>=2&&a<=5)continue;let mu;if(b===1)mu=[2n*pow(2n,a)-BigInt(a+1),pow(2n,a)];else if(b===2&&a<=3)mu=[[1n,1n],[2n,1n],[11n,4n],[13n,4n]][a];else if(b===3&&a<=1)mu=[[3n,1n],[11n,2n]][a];else mu=[pow(2n,b),1n];if(le([pow(2n,j),1n],mu))mu=[pow(2n,j),1n];let left=mul(mul([pow(2n,4*a),1n],power(theta4[2],-a)),power(mu,8)),right=mul([pow(6n,2*a+4*(b-1)),1n],power(lambda,8*j-4*a-16*(b-1)));ok(le(left,right),'local '+a+','+b+','+j);if(a+2*(b-1)<5)nonactive++;else large++}
ok(le(mul(power([12n,5n],2),power([25n,36n],5)),[1n,1n]),'tail');
ok(le([1n,256n],mul(power([625n,7776n],2),power([24n,25n],11))),'factor16');
let pairs=0;for(let m=14;m<=1000;m++)for(let r=2*m;r<=Math.floor(5*m/2);r++){let c=Math.max(0,2*r-5*m+10);if((c-(m-2))%2)c++;let p=(m-2-c)/2,b=r-2*m+4-c,a=p-b;ok([a,b,c].every(x=>Number.isInteger(x)&&x>=0)&&c<=11&&2*(a+b)+c===m-2&&4*a+5*b+3*c===r,'mixture');pairs++}
function moment(deg,edges){let n=deg.length,free=deg.slice(),active=Array(n).fill(0);for(let[a,b]of edges){free[a]--;free[b]--}let fac=free.map(d=>Array.from({length:6},(_,c)=>{let u=0n;for(let k=0;k<=d;k++)u+=C(d,k)*BigInt(c+k>=2?2:1);return u})),sum=0n;function rec(i){if(i===edges.length){sum+=fac.reduce((z,f,v)=>z*f[active[v]],1n);return}let[a,b]=edges[i];active[a]++;rec(i+1);active[a]--;active[b]++;rec(i+1);active[b]--}rec(0);return[sum,edges.length+free.reduce((x,y)=>x+y,0)]}
let graphChecks=0,edgeReplays=0,bundleReplays=0;function test(deg,edges){let z=moment(deg,edges);for(let a=0;a<deg.length;a++)for(let b=a+1;b<deg.length;b++){let idx=edges.findIndex(e=>e[0]===a&&e[1]===b);if(idx<0)continue;let count=edges.filter(e=>e[0]===a&&e[1]===b).length,key=[deg[a],deg[b]].sort().join('');if(key==='55')continue;let next,ratio;
if(count<=tab[key].length){next=edges.slice();next.splice(idx,1);let[p,q]=tab[key][count-1];ratio=[q-p,q]}else{next=edges.filter(e=>e[0]!==a||e[1]!==b);ratio=key==='22'?[24n,25n]:key==='44'?[704n,729n]:[256n,261n];bundleReplays++}
let w=moment(deg,next);ok(le([z[0]*pow(2n,w[1]-z[1]),w[0]],ratio),'multigraph '+key+' '+count);edgeReplays++}
let sum=deg.reduce((x,y)=>x+y,0);if(edges.length*2===sum){let m=edges.length,r=m+deg.length;ok(le([pow(z[0],4),1n],mul([pow(6n,2*m),1n],power(lambda,4*(r-2*m)))),'global profile');graphChecks++}}
let graphs=0;for(let n=2;n<=4;n++){let ps=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ps.push([i,j]);function types(deg){if(deg.length<n){for(let a=2;a<=5;a++)types([...deg,a]);return}let remain=deg.slice(),edges=[];function dfs(k){if(k===ps.length){graphs++;test(deg,edges);return}let[a,b]=ps[k],lim=Math.min(remain[a],remain[b]);for(let t=0;t<=lim;t++){remain[a]-=t;remain[b]-=t;for(let j=0;j<t;j++)edges.push([a,b]);dfs(k+1);edges.length-=t;remain[a]+=t;remain[b]+=t}}dfs(0)}types([])}
// Build general grafts at three anchors and independently enumerate full DAG switchings.
function network(word){let V=[];function node(label=null){V.push({label,out:[],ins:[]});return V.length-1}function link(a,b){V[a].out.push(b);V[b].ins.push(a)}
let root=node(),mid=node(),anchors=[node('x'),node('y'),node('z')];link(root,anchors[0]);link(root,mid);link(mid,anchors[1]);link(mid,anchors[2]);let countL=3,countR=0,outputs=1;
for(let [step,ch]of [...word].entries()){let E=ch==='A'?[[0,1],[0,1]]:ch==='B'?[[0,1],[1,2]]:[[0,1]],ports=[[],[],[]];for(let [j,[a,b]]of E.entries()){let r=node(),l=node('q'+step+'_'+j);link(r,l);ports[a].push(r);ports[b].push(r)}countL+=E.length;countR+=E.length;outputs*=ch==='A'?6:ch==='B'?5:2;
for(let u=0;u<3;u++){if(!ports[u].length)continue;countR++;let old=anchors[u],label=V[old].label;V[old].label=null;let R=node(),leaf=node(label);link(R,leaf);link(old,R);let cur=old;for(let i=ports[u].length-1;i>=0;i--){let a=node();link(cur,a);link(a,ports[u][i]);cur=a}link(cur,R);anchors[u]=leaf}}
for(let i=0;i<V.length;i++){let {label,out,ins}=V[i];ok(i===root?ins.length===0&&out.length===2:label!==null?ins.length===1&&out.length===0:ins.length===2?out.length===1:ins.length===1&&out.length===2,'binary')}
function reach(skip=-1){let seen=new Set(),stack=[root];while(stack.length){let v=stack.pop();if(v===skip||seen.has(v))continue;seen.add(v);stack.push(...V[v].out)}return seen}
ok(reach().size===V.length,'reach');let indeg=V.map(v=>v.ins.length),q=[root],count=0;while(q.length){let v=q.pop();count++;for(let c of V[v].out)if(--indeg[c]===0)q.push(c)}ok(count===V.length,'acyclic');
let ret=V.flatMap((v,i)=>v.ins.length===2?[i]:[]),leafs=V.flatMap((v,i)=>v.label!==null?[i]:[]);ok(ret.length===countR&&leafs.length===countL,'counts');for(let v of ret){let s=reach(v);ok(leafs.some(l=>!s.has(l)),'visibility')}
let index=new Map(ret.map((v,i)=>[v,i])),seen=new Set();for(let mask=0;mask<2**ret.length;mask++){function tree(v){if(V[v].label!==null)return V[v].label;let parts=[];for(let c of V[v].out){if(index.has(c)){let j=index.get(c);if(V[c].ins[(mask>>j)&1]!==v)continue}let p=tree(c);if(p!==null)parts.push(p)}if(!parts.length)return null;if(parts.length===1)return parts[0];return '('+parts.sort().join(',')+')'}seen.add(tree(root))}ok(seen.size===outputs,'outputs '+word+' '+seen.size);return{word,n:countL,r:countR,outputs,switchings:2**ret.length}}
let networks=['A','B','C','AB','BA','ABC','BBA','CAB','AAA','BBB','ABCC'].map(network);
console.log({tabChecks,edgeChecks,active,nonactive,large,pairs,graphs,graphChecks,edgeReplays,bundleReplays,networks});
