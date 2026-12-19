const mod=(a,m)=>(a%m+m)%m;
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const bits=(x,m)=>Array.from({length:m},(_,i)=>(x>>i)&1);
function graph(m,e){
 const A=Array.from({length:2*m},()=>new Set());
 const link=(x,y)=>{if(x===y)throw Error('self');A[x].add(y);A[y].add(x)};
 for(let i=0;i<m;i++){
  link(2*i,2*i+1);
  for(let a=0;a<2;a++){
   for(let b=0;b<2;b++)link(2*i+a,2*mod(i+1,m)+b);
   link(2*i+a,2*mod(i+2,m)+(a^e[i]));
  }
 }
 if(A.some(a=>a.size!==7))throw Error('degree');
 return A.map(a=>[...a]);
}
function direct(A){
 const n=A.length,full=(1<<n)-1,C=A.map(a=>a.reduce((x,v)=>x|(1<<v),0));let valid=[], tested=0;
 for(let b=1;b<full;b++){
  tested++;
  let ok=true;for(let i=0;i<n;i++){
   const k=pc(C[i]&b);
   if(b>>i&1 ? k<2 : k>2){ok=false;break;}
  }
  if(ok)valid.push(b);
 }
 return {valid,tested}
}
function classify(e){
 const m=e.length,X=[];
 if(m%2)return X;
 for(let p=0;p<2;p++){
  let flip=0;for(let j=p;j<m;j+=2)flip^=e[j];if(flip)continue;
  for(let s=0;s<2;s++){
   const b=[];let z=s;for(let j=p;j<m;j+=2){b.push(2*j+z);z^=e[j];}
   X.push(b.sort((a,b)=>a-b));
  }
 }
 return X;
}
function cayley(n,r){
 const m=n/2,X=[1,n-1,m-1,m+1,m,r,n-r];
 if(new Set(X).size!==7||X.includes(0))throw Error('bad generators');
 return Array.from({length:n},(_,i)=>X.map(r=>(i+r)%n).sort((a,b)=>a-b));
}
function report(){
 const small=[];let tested=0;
 for(let m=5;m<=8;m++){
  const h={0:0,2:0,4:0};for(let z=0;z<1<<m;z++){
   const e=bits(z,m),x=direct(graph(m,e)), y=classify(e).map(a=>a.reduce((b,i)=>b|(1<<i),0)).sort((a,b)=>a-b);
   if(String(x.valid)!==String(y))throw Error('mismatch '+[m,z,x.valid,y]);h[y.length]++;tested+=x.tested;
  }small.push([m,h]);
 }
 let cayleyChecks=0;
 for(let m=5;m<=1024;m++){
  const T=graph(m,Array.from({length:m},(_,i)=>+(i>=m-2)));
  const rel=x=>Math.floor(x/2)+(x%2)*m;
  const A=cayley(2*m,2);
  if(T.some((l,i)=>String(l.map(rel).sort((a,b)=>a-b))!==String(A[rel(i)])))throw Error('cover');
  if(classify(Array.from({length:m},(_,i)=>+(i>=m-2))).length)throw Error('twist');
  cayleyChecks+=T.length;
 }
 if(direct(cayley(8,2)).valid.length)throw Error('K8');
 return {small,tested,cayleyChecks};
}
function generalized(m,t,perms){
 const n=m*t,G=Array.from({length:n},()=>new Set());
 const link=(u,v)=>{G[u].add(v);G[v].add(u)};
 for(let i=0;i<m;i++)for(let a=0;a<t;a++){
  for(let b=0;b<t;b++){link(i*t+a,mod(i+1,m)*t+b);if(a!==b)link(i*t+a,i*t+b);}
  link(i*t+a,mod(i+2,m)*t+perms[i][a]);
 }
 if(G.some(z=>z.size!==3*t+1))throw Error('bad generalized degree');
 return G.map(z=>[...z]);
}
function expected(m,t,perms){
 if(m%2)return [];
 const out=[];
 for(let p=0;p<2;p++)for(let a=0;a<t;a++){
  let b=[],v=a;
  for(let i=p;i<m;i+=2){b.push(i*t+v);v=perms[i][v];}
  if(v===a)out.push(b.reduce((s,j)=>s|(1<<j),0));
 }return out.sort((a,b)=>a-b);
}
function transfer(m,e,s=2){
 const n=4**4,R=Array.from({length:m},()=>Array.from({length:n},()=>[]));
 for(let j=0;j<m;j++)for(let q=0;q<n;q++){
  const a=q>>6,b=q>>4&3,c=q>>2&3,d=q&3;
  for(let z=0;z<4;z++){
   const ns=pc(b)+pc(d);
   let sat=true;
   for(let v=0;v<2;v++){
    const total=ns+((c>>(v^1))&1)+((a>>(v^e[mod(j-2,m)]))&1)+((z>>(v^e[j]))&1);
    if((c>>v&1)?total<s:total>s){sat=false;break}
   }
   if(sat)R[j][q].push((q&63)*4+z);
  }
 }
 let count=0;
 for(let a=0;a<n;a++){
  let D=new Map([[a,1]]);
  for(let j=0;j<m&&D.size;j++){
   const W=new Map;
   for(const [x,w] of D)for(const y of R[j][x])W.set(y,(W.get(y)??0)+w);
   D=W;
  }count+=D.get(a)??0;
 }return count-2;
}
function stages(){
 let smallG=0,smallMasks=0,transferTests=0,closed=0,witness3=0;
 let state=3421;
 function rnd(){state^=state<<13;state^=state>>>17;state^=state<<5;return state>>>0}
 for(let m of [5,6]){
  const perms=[[0,1,2],[0,2,1],[1,0,2],[2,1,0],[1,2,0],[2,0,1]];
  for(let z=0;z<40;z++){const E=Array.from({length:m},()=>perms[rnd()%6]),D=direct(generalized(m,3,E));if(String(D.valid)!==String(expected(m,3,E)))throw Error('generalized mismatch');smallG++;smallMasks+=D.tested;}
 }
 for(let m=5;m<=48;m++){
  for(let z=0;z<24;z++){
   const e=Array.from({length:m},()=>rnd()&1);
   if(transfer(m,e)!==classify(e).length)throw Error('transfer mismatch');
   transferTests++;
  }
  const e=Array.from({length:m},(_,i)=>+(i>=m-2));if(transfer(m,e,1)!==0||transfer(m,e,2)!==0)throw Error('Cayley threshold');
  closed+=2;
  const A=graph(m,e);const B=new Set([0,1,2,3]);
  if(A.some((l,j)=>B.has(j)?l.filter(x=>B.has(x)).length<3:l.filter(x=>B.has(x)).length>3))throw Error('threshold three witness');
  witness3++;
 }
 return {smallG,smallMasks,transferTests,closed,witness3};
}
if(process.argv.includes('--quick')){
 const e=[0,0,0,0,1,1];if(transfer(6,e)!==0||direct(graph(6,e)).valid.length!==0||classify(e).length!==0||direct(cayley(8,2)).valid.length)throw Error('quick obstruction');
 const f=[0,0,0,0,0,0];if(transfer(6,f)!==4||direct(graph(6,f)).valid.length!==4)throw Error('quick positive');
 console.log('quick controls passed');
}else console.log(JSON.stringify({literal:report(),independent:stages()},null,2));
