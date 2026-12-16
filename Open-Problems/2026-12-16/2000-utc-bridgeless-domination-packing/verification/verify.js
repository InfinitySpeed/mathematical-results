
const range=n=>Array.from({length:n},(_,i)=>i);
const cyc=n=>range(n).map(i=>[i,(i+1)%n]);
const B=[...cyc(9),[1,5],[2,7],[3,6],[4,8]];
const A=(n,E)=>{let a=range(n).map(i=>1<<i);for(let [x,y] of E)a[x]|=1<<y,a[y]|=1<<x;return a};
const pc=x=>{let b=0;for(;x;x&=x-1)b++;return b};
function profile(n,E,U){
 const a=A(n,E),full=(1<<n)-1,inner=full^U.reduce((q,x)=>q|1<<x,0);
 const D=new Map,P=new Map;
 let sq=a.map(m=>a.reduce((x,k,i)=>m>>i&1?x|k:x,0));
 for(let S=0;S<=full;S++){
  let C=0,ok=true;
  for(let m=S;m;m&=m-1){let bit=m&-m,i=31-Math.clz32(bit);C|=a[i];if(sq[i]&(m^bit))ok=false;}
  if((C&inner)===inner){let s=U.map(i=>S>>i&1?0:C>>i&1?1:2).join("");if(!D.has(s)||D.get(s)[0]>pc(S))D.set(s,[pc(S),S]);}
  if(ok){let s=U.map(i=>S>>i&1?0:C>>i&1?1:2).join("");if(!P.has(s)||P.get(s)[0]<pc(S))P.set(s,[pc(S),S]);}
 }return [Array.from(D),Array.from(P)]
}
const cmp=(a,b,t)=>t?(+a + +b>=2):((a!== "2" || b==="0") && (b!=="2" || a==="0"));
function ring(menu,t,k){
 let ans=t?-999:999;const opt=t?Math.max:Math.min;
 for(let [s,v] of menu[0]){
  let f=new Map([[s,v[0]]]);
  for(let j=1;j<k;j++){
   let g=new Map;
   for(let [a,x] of f)for(let [b,y] of menu[j%menu.length])if(cmp(a[1],b[0],t))g.set(b,opt(g.get(b)??(t?-999:999),x+y[0]));
   f=g;
  }
  for(let [a,x] of f)if(cmp(a[1],s[0],t))ans=opt(ans,x);
 }return ans
}
function sub(E,j,newV){let [x,y]=E[j];return [...E.filter((_,i)=>j!==i),[x,newV],[y,newV]]}

const fail = (cond,msg)=>{if(!cond)throw Error(msg)};
const GA=[...cyc(8),[0,3],[1,5],[2,6],[4,7]];
const sharp={n:12,E:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11],[0,10],[1,11],[2,6],[3,9],[4,7],[5,8]],U:[11,0]};
const p=profile(sharp.n,sharp.E,sharp.U);
const literal=(n,E,U)=>{
 const D=new Map,P=new Map, dist=range(n).map(i=>range(n).map(j=>i===j?0:n));
 for(let [a,b] of E)dist[a][b]=dist[b][a]=1;
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)dist[i][j]=Math.min(dist[i][j],dist[i][k]+dist[k][j]);
 for(let X=0;X<1<<n;X++){
  const S=range(n).filter(i=>X>>i&1), d=range(n).map(i=>S.reduce((a,j)=>Math.min(a,dist[i][j]),n));
  const tag=U.map(i=>Math.min(2,d[i])).join("");
  if(d.every((x,i)=>x<=1||U.includes(i)))D.set(tag,Math.min(D.get(tag)??Infinity,S.length));
  if(S.every((i,k)=>S.slice(k+1).every(j=>dist[i][j]>=3)))P.set(tag,Math.max(P.get(tag)??-Infinity,S.length));
 }
 return [D,P]
};
const p2=literal(sharp.n,sharp.E,sharp.U);
for(let t of [0,1]){
 fail(p2[t].size===p[t].length,"sharp state count");
 for(let [s,v] of p[t])fail(v[0]===p2[t].get(s),"sharp profile");
}
for(let [s,[v]] of p[0]){let cnt=[...s].filter(x=>x==="0").length-[...s].filter(x=>x==="2").length; fail(2*(v-4)>=cnt,"seam charge");}
for(const k of range(60).map(i=>i+1)){
 fail(ring([p[0]],0,k)===4*k,"sharp gamma");fail(ring([p[1]],1,k)===2*k,"sharp rho");
}
const A0=[[0,0,1],[2,2,-1]], B0=[[0,2,0],[2,0,0]];
function transition(word){
 let z=range(3).map(i=>range(3).map(j=>i===j?0:-1000));
 for(const bit of word){
  const w=range(3).map(()=>range(3).map(()=>-1000));
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(const [a,b,g] of bit?A0:B0)
    if(j+a>=2)w[i][b]=Math.max(w[i][b],z[i][j]+g);
  z=w;
 }
 return z;
}
let words=0,bounds=0;
for(let n=1;n<=15;n++)for(let m=0;m<1<<n;m++){
 const w=range(n).map(i=>m>>i&1),o=pc(m)%2,z=transition(w);
 fail(Math.max(...range(3).map(i=>z[i][i]))>=-o,"ring bound");
 fail(Math.max(...z[2])>=o,"open maximum"); // no required left deficit, right unrestricted
 const g=(i,j)=>Math.max(...range(3).filter(k=>k>=j).map(k=>z[2-i][k]));
 if(o){fail(g(0,0)>=1&&g(2,2)>=-1,"odd path");bounds+=2;}
 else{fail(g(2,0)>=0&&g(0,2)>=0,"even path");bounds+=2;}
 words++;
}
// Petersen three-terminal branch block: the three neighbors of deleted vertex.
const PE=[...cyc(5),...range(5).map(i=>[i+5,(i+2)%5+5]),...range(5).map(i=>[i,i+5])];
const U=PE.filter(e=>e.includes(0)).map(e=>e.find(x=>x!==0)-1), F=PE.filter(e=>!e.includes(0)).map(e=>e.map(i=>i-1));
const Q=literal(9,F,U);
fail(Q[0].get("000")===3&&Q[1].get("000")===3,"three-port branch");
console.log(JSON.stringify({words,bounds,sharpRings:60,branchPorts:U,branchWitness:"all three"}));
