// Exact independent graph walks and arc-length verifier; run with Node.

const arc=(n,a,b)=>{const d=(b-a+n)%n;return [d,n-d]};
const si=(n,a,b)=>Math.min(...arc(n,a,b));
const valid=(p,q,i,j)=>!arc(p,0,i).some(a=>arc(q,0,j).some(b=>[4,8,16].includes(a+b+2)));
const pairs=(n,v)=>Array.from({length:n},(_,i)=>i).filter(i=>i!==v).flatMap(i=>Array.from({length:n},(_,j)=>j).filter(j=>j!==v&&i!==j).map(j=>[i,j]));
const dy=x=>x>=4&&(x&(x-1))===0;
function paths(q,a,b){return [1,-1].map(d=>{let m=1<<a,n=0;let z=a;while(z!==b){z=(z+d+q)%q;n++;m|=1<<z;}return[m,n];});}
function star(p,q,t){
 const M=new Map(), F=new Map();let total=0,safe=0,safe2=0;
 for(const A of pairs(p,0))for(const B of pairs(t,0))for(const [a,b] of pairs(q,0))for(let v=1;v<q;v++){
 if(v===a||v===b)continue;total++;
 if(!valid(p,q,si(p,...A),si(q,0,v))||!valid(q,t,si(q,a,b),si(t,...B)))continue;safe++;
 if(paths(q,0,a).some(([m,h])=>paths(q,v,b).some(([u,k])=>!(m&u)&&arc(p,...A).some(l=>arc(t,...B).some(r=>dy(h+k+l+r+4)))))
 ||paths(q,0,b).some(([m,h])=>paths(q,v,a).some(([u,k])=>!(m&u)&&arc(p,...A).some(l=>arc(t,...B).some(r=>dy(h+k+l+r+4))))))continue;
 safe2++;let mask=0;for(let i=0;i<2;i++)for(let j=0;j<2;j++)
 for(const x of arc(p,0,A[i]))for(const y of arc(q,[0,v][i],[a,b][j]))for(const z of arc(t,B[j],0))mask|=1<<(x+y+z+3);
 M.set(mask,[A,B,0,v,a,b]); F.set(mask,1+(F.get(mask)||0));
 }
 return {p,q,t,total,safe,safe2,M,F};
}

function graph(sizes){
 let off=[0];for(const k of sizes)off.push(off.at(-1)+k);
 const G=Array.from({length:off.at(-1)},()=>[]),edge=(x,y)=>{G[x].push(y);G[y].push(x);};
 sizes.forEach((q,i)=>{for(let k=0;k<q;k++)edge(off[i]+k,off[i]+(k+1)%q);});
 return {G,off,edge};
}
function cycle(G){
 function dfs(s,v,m,len){for(const z of G[v]){
  if(z===s&&[4,8,16].includes(len))return true;
  if(z>s&&!(m>>z&1)&&len<16&&dfs(s,z,m|1<<z,len+1))return true;
 }return false;}
 return G.some((_,i)=>dfs(i,i,1<<i,1));
}
function lens(G,last){let out=0;
 function dfs(v,m,d){if(v===last){out|=1<<(d+1);return;}for(const x of G[v])if(!(m>>x&1))dfs(x,m|1<<x,d+1);}
 dfs(0,1,0);return out;
}
const entries=m=>Array.from({length:24},(_,i)=>i).filter(i=>m>>i&1);
const same=(a,b)=>{if(a!==b)throw Error('replay '+a+' != '+b);};
const norm=M=>JSON.stringify([...M].sort((a,b)=>a[0]-b[0]));
function ok3(A,B,a,b,v){
 if(!valid(5,7,si(5,...A),si(7,0,v))||!valid(7,5,si(7,a,b),si(5,...B)))return false;
 for(const [x,y] of [[a,b],[b,a]])for(const [m,h] of paths(7,0,x))for(const [u,k] of paths(7,v,y)){
   if(m&u)continue;
   for(const l of arc(5,...A))for(const r of arc(5,...B))if(dy(h+k+l+r+4))return false;
 }
 return true;
}
let strips=0,stSafe=0;
const st=new Map();
for(const A of pairs(5,0))for(const B of pairs(5,0))for(const [a,b] of pairs(7,0))for(let v=1;v<7;v++){
 if(v===a||v===b)continue;strips++;
 const {G,off,edge}=graph([5,7,5]);
 edge(A[0],off[1]);edge(A[1],off[1]+v);edge(off[1]+a,off[2]+B[0]);edge(off[1]+b,off[2]+B[1]);
 const test=!cycle(G);same(test,ok3(A,B,a,b,v));
 if(!test)continue;
 stSafe++;const m=lens(G,off[2]);let mm=0;
 for(let i=0;i<2;i++)for(let j=0;j<2;j++)
 for(const z of arc(5,0,A[i]))for(const y of arc(7,[0,v][i],[a,b][j]))for(const x of arc(5,0,B[j]))mm|=1<<(z+y+x+3);
 same(m,mm);st.set(m,1+(st.get(m)||0));
}
same(strips,17280);same(stSafe,3744);same(st.size,8);same(norm(st),norm(star(5,7,5).F));
for(const [m] of st){const v=entries(m);
 same([11,12,14].every(x=>v.includes(x)),true);same(v.includes(13),m!==187200);if(m===187200)same(String(v),'6,8,9,11,12,14,15,17');
 for(const x of [[2,5],[3,4]])same(v.some(k=>x.some(l=>[8,16].includes(k+l))),true);
}
let wedges=0,wSafe=0;
const w=new Map(),fixture=[];
for(const A of pairs(5,0))for(const B of pairs(7,0)){
 wedges++;const {G,off,edge}=graph([5,7]);edge(A[0],off[1]+B[0]);edge(A[1],off[1]+B[1]);
 const safe=!cycle(G);same(safe,valid(5,7,si(5,...A),si(7,...B)));
 if(!safe)continue;
 wSafe++;
 const m=lens(G,off[1]);let pm=0,non3=false;
 for(let i=0;i<2;i++){
  const p=si(5,0,A[i]),h=si(7,0,B[i]);if(p===2||h!==2)non3=true;
  for(const a of arc(5,0,A[i]))for(const b of arc(7,0,B[i]))pm|=1<<(a+b+2);
 }
 same(non3,true);same(pm,m);
 w.set(m,1+(w.get(m)||0));if(m===3424||m===4752)fixture.push({A,B,m});
}
same(wedges,360);same(wSafe,180);same(w.size,11);
const opts=[[2,5],[3,4],[2,7],[3,6],[4,5]];
const bad=new Set();let small4=0,small8=0;
for(const a of w.keys())for(const b of w.keys()){
 let s=new Set(entries(a).flatMap(x=>entries(b).map(y=>x+y)));
 if(![8,16].some(x=>s.has(x)))bad.add(a+','+b);
 small4++;
 // Independent Boolean polynomial and direct length set.
 for(let i=0;i<=4;i++)for(let j=0;i+j<=4;j++)for(let k=0;i+j+k<=4;k++)for(let l=0;i+j+k+l<=4;l++){
  let t=new Set(s),m=[...s].reduce((z,x)=>z|1n<<BigInt(x),0n);
  [i,j,k,l,4-i-j-k-l].forEach((n,o)=>{for(let u=0;u<n;u++){
   t=new Set([...t].flatMap(x=>opts[o].map(y=>x+y)));
   m=(m<<BigInt(opts[o][0]))|(m<<BigInt(opts[o][1]));
  }});
  same([16,32,64].some(x=>t.has(x)),true);
  same([16,32,64].some(x=>!!(m>>BigInt(x)&1n)),true);
  small8++;
 }
}
same([...bad].sort().join(';'),'3424,4752;4752,3424');
let exceptional=0,viaPair=0,viaRing=0;
for(const L of fixture)for(const R of fixture)if(bad.has(L.m+','+R.m))
for(let x=1;x<7;x++)if(!L.B.includes(x))
for(let y=1;y<7;y++)if(!R.B.includes(y)){
 exceptional++;
 const {G,off,edge}=graph([5,7,7,5]);edge(0,off[3]);
 for(let i=0;i<2;i++){edge(L.A[i],off[1]+L.B[i]);edge(off[3]+R.A[i],off[2]+R.B[i]);}
 edge(off[1],off[2]);edge(off[1]+x,off[2]+y);
 const local=!valid(7,7,si(7,0,x),si(7,0,y));
 let ring=false;
 for(let i=0;i<2;i++)for(let j=0;j<2;j++)
 for(const a of arc(5,0,L.A[i]))for(const b of arc(7,L.B[i],x))
 for(const c of arc(7,y,R.B[j]))for(const d of arc(5,R.A[j],0))
 if(dy(a+b+c+d+4))ring=true;
 same(local||ring,true);same(cycle(G),true);
 if(local)viaPair++;else viaRing++;
}
same(exceptional,2048);same(viaPair,1536);same(viaRing,512);

let arithmetic=0,ringPatterns=0;
for(let r=8;r<=4096;r*=2){
 const n=r-3;
 for(let j=0;j<=n;j++)for(const [m] of st){
  const aa=entries(m);
  let got=false;
  for(const p of aa)for(let k=0;k<=Math.min(j,2);k++){
   const t=2*n+12-j-p-k;
   if(t>=0&&t<=3*(n-j)&&t%3===0)got=true;
  }
  if(j>=2)got=got||aa.includes(12)&&2*n-j>=0&&2*n-j<=3*n-2*j;
  if(j===0&&aa.includes(6))got=true;
  same(got,true);arithmetic++;
 }
}
for(const r of [4,8,16])for(let m=1;m<(1<<r)-1;m++){
 const bit=z=>(m>>((z+r)%r))&1, P=Array.from({length:r},(_,i)=>i).filter(i=>bit(i));
 const H=r-P.length;
 if(H<2||P.some(i=>!bit(i-1)&&!bit(i+1)))continue;
 let a=P.find(i=>!bit(i-1)),b=a;while(bit(b+1))b=(b+1)%r;
 const ends=[(a+r-1)%r,a,b,(b+1)%r];same(new Set(ends).size,4);
 if(r>=16&&P.length<=3){
  let h=(b+1)%r,hh=[];while(!bit(h)){hh.push(h);h=(h+1)%r;}
  same(hh.length>=13,true);
  const mid=[hh[1],hh[2],hh[3],hh[4],hh[5]];
  same(mid.every(i=>!ends.includes(i)),true);
  same(new Set(mid).size,5);
 }
 ringPatterns++;
}
console.log(JSON.stringify({arithmetic,ringPatterns,strips,stSafe,spectra:st.size,wedges,wSafe,wedgeSpectra:w.size,small4,small8,exceptional,viaPair,viaRing}));
