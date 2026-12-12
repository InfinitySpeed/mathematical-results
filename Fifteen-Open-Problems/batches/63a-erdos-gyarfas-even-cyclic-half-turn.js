const tables={"4":[["213012310313",1,1,2,3,4,1,4,2,1,5],["rectangle 4 1"],["rectangle 8 2"],["131231032130",1,1,1,1,1,1,1,1,1,1],["rectangle 8 2"],["131231032130",1,1,2,1,2,2,1,2,2,1]],"5":[["434104343013",1,2,3,4,1,6,7],["rectangle 4 1"],["rectangle 8 2"],["rectangle 8 2"],["012410104201",5,1,1,1,1,1,1],["period2"],["period2"],["012410104201",1,1,1,1,1,1,1]],"6":[["543013453103",1,2,1,5],["rectangle 4 1"],["352012532102",3,1,1,4],["rectangle 8 2"],["scalar 5 2 0002112020212112"],["rectangle 8 2"]]};
function hn(rows,m){rows=rows.map(a=>[...a,...Array(m).fill(0)].slice(0,m).map(BigInt)).filter(a=>a.some(x=>x));let i=0;
for(let j=0;j<m&&i<rows.length;j++){let k=rows.findIndex((a,k)=>k>=i&&a[j]);if(k<0)continue;[rows[k],rows[i]]=[rows[i],rows[k]];for(let l=i+1;l<rows.length;l++)while(rows[l][j]){let t=rows[i][j]/rows[l][j];rows[i]=rows[i].map((x,k)=>x-t*rows[l][k]);[rows[l],rows[i]]=[rows[i],rows[l]];}if(rows[i][j]<0n)rows[i]=rows[i].map(x=>-x);for(let l=0;l<i;l++){let t=rows[l][j]/rows[i][j];if(rows[l][j]<0n&&rows[l][j]%rows[i][j])t--;rows[l]=rows[l].map((x,k)=>x-t*rows[i][k]);}i++;}return rows.slice(0,i)}
function add(L,a,m){let app=[];a=[...a,...Array(m).fill(0)].slice(0,m);for(let j=0;j<m;j++){app.push(a);a=[-a[m-1],...a.slice(0,m-1)];}return hn([...L,...app],m);}
function has(L,a,m){a=[...a,...Array(m).fill(0)].slice(0,m).map(BigInt);for(let b of L){let i=b.findIndex(x=>x);let t=a[i]/b[i];if(a[i]%b[i])return false;a=a.map((x,j)=>x-t*b[j]);}return !a.some(x=>x)}

const words={period1:"02021212",period2:"0000212021121212",reflection:"0000212121120212"};
function decode(s){let a=[...s].map(Number), w="";for(let j=0;j<a.length;j++){let d=a[(j+1)%a.length]-a[j];w+="2"+(d>0?"0":"1").repeat(Math.abs(d))}return [a[0],w]}
function profile(m,start,w,k=null,p=0,wrap=false){let i=start,e=0,z=Array(m+(wrap?1:0)).fill(0),walk=[];
const norm=v=>(p?(v%p+p)%p:v);
function reduce(v){return k===null?v:[norm(v.slice(0,m).reduce((sum,x,j)=>sum+x*k**j,0)),...v.slice(m)]}
for(let c of w){if(!wrap&&(i<0||i>=m))throw Error("escaped");
let q=z.slice();if(wrap)q[m]+=Math.floor(i/m);
walk.push([(i%m+m)%m,e,reduce(q)]);if(c==="2"){for(let j=0;j<i;j++)z[j%m]+=e?-1:1;e^=1}
else i+=c==="0"?1:-1}
if(i!==start||e||reduce(z).some(Boolean))throw Error("not closed");
let vec=new Set;for(let u=0;u<walk.length;u++)for(let v=0;v<u;v++){
let [i,e,b]=walk[u],[j,f,c]=walk[v];if(i!==j||e!==f)continue;
let d=b.map((x,h)=>norm(x-c[h]));if(!d.some(Boolean))throw Error("unavoidable collision");
if(d.find(Boolean)<0)d=d.map(x=>-x);vec.add(d.join(","));
}return [...vec].sort().map(v=>v.split(",").map(Number));
}
function req(b){if(!b)throw Error("assertion failed")}
function leaf(m,desc,L){
if(desc.startsWith("rectangle ")){let [,n,a]=desc.split(" ");a=a.split(",").map(Number);let v=a[0];req((a.length===1||a.length===3&&a.every(k=>k===v))&&((2*a.length+2)*v===Number(n))&&[1,2,4,8].includes(v)&&has(L,a,m));return;}
if(desc==="period1"){req(has(L,[1,-1],m));req(JSON.stringify(profile(m,0,words.period1,1))==="[[1]]");return}
if(desc==="period2"){req(has(L,[1,1],m));if(m>=5)req(JSON.stringify(profile(m,0,words.period2,-1))==="[[1]]");
else {req(JSON.stringify(profile(m,0,words.period2,-1,0,true))==="[[0,1],[1,-1],[1,0]]");req(JSON.stringify(profile(m,0,words.reflection,-1,0,true))==="[[0,1],[1,0],[1,1]]");}return;}
let [,p,k,w]=desc.split(" ");p=Number(p);k=Number(k);req([3,5].includes(p)&&has(L,[p],m)&&has(L,[-k,1],m));req(profile(m,0,w,k,p).every(d=>d.length===1&&d[0]>0&&d[0]<p));}
for(let m of [4,5,6]){
let seen=new Set(),memo=new Set();function visit(id,L){let key=id+":"+L.map(row=>row.join(",")).join(";");if(memo.has(key))return;memo.add(key);seen.add(id);
let [desc,...children]=tables[m][id];if(!children.length)return leaf(m,desc,L);
let [i,w]=decode(desc);req(w.length===32);let dif=profile(m,i,w);req(children.length===dif.length);
for(let k=0;k<dif.length;k++)visit(children[k],add(L,dif[k],m));
}visit(0,[]);req(seen.size===tables[m].length);console.log(m,seen.size,memo.size);}

function model(k,M=0) {
  const m=2*k, norm=x=>M?(x%M+M)%M:x;
  const rot=a=>[norm(-a[k-1]),...a.slice(0,k-1),norm(a[k]-a[k-1])];
  const e0=[1,...Array(k).fill(0)], zero=Array(k+1).fill(0),T=[];
  for(let i=0,a=e0;i<m;i++,a=rot(a))T.push(a);
  function step([i,a],s){let b=a.slice(),j=i+(s==="0"?1:s==="1"?-1:k);
    if(s==="2")b=b.map((x,h)=>norm(x+T[i][h]));
    if(j<0){j+=m;b[k]=norm(b[k]-1)}else if(j>=m){j-=m;b[k]=norm(b[k]+1)}
    return [j,b]}
  const key=([i,a])=>[i,...a].join(","), begin=[0,zero], base=key(begin);
  function find(n){let nodes=0,sol=null,path=new Set([base]);function visit(v,w){
    nodes++;for(let s of "012"){let q=step(v,s),j=key(q);
      if(w.length===n-1){if(j===base){sol=w+s;return true}continue}
      if(path.has(j))continue;path.add(j);if(visit(q,w+s))return true;path.delete(j)}
    return false}
    visit(begin,"");return [n,nodes,sol]}
  function replay(j,w){let v=[j,zero], start=key(v), seen=new Set([start]);
    for(let [i,s] of [...w].entries()){v=step(v,s);let u=key(v);if(i+1===w.length)return u===start;if(seen.has(u))return false;seen.add(u)}return false;}
  return {find,replay};
}
function decode(s){let a=[...s].map(Number), w="";for(let j=0;j<a.length;j++){let d=a[(j+1)%a.length]-a[j];w+="2"+(d>0?"0":"1").repeat(Math.abs(d))}return [a[0],w]}
for(let M of [0,11,17,37]){let d=model(6,M);let [j,w]=decode("543013453103");console.log(M,[4,8,16].map(d.find),d.replay(j,w));}