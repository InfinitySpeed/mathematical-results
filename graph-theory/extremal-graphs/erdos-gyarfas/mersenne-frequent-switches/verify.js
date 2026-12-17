
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a;};
const mod=(a,b)=>((a%b)+b)%b;
const sum=A=>A.reduce((a,b)=>a+b,0);
function oracle(A){let bits=1n;for(let a of A)bits|=bits<<BigInt(a);return t=>t>=0&&((bits>>BigInt(t))&1n)===1n;}
function residues(A,g){let M=new Map([[0,[]]]);for(let i of A)for(let [z,x] of [...M]){let t=(z+i.v)%g;if(!M.has(t))M.set(t,[...x,i]);}return M;}
function classify(A,S){
 let counts=new Map;
 let items=A.map((v,i)=>({v,i}));
 for(let v of A)counts.set(v,(counts.get(v)||0)+1);
 let F=items.filter(x=>counts.get(x.v)>=S),R=items.filter(x=>counts.get(x.v)<S);
 if(!F.length)return null;
 let g=F.reduce((a,x)=>gcd(a,x.v),0),a=Math.min(...F.map(x=>x.v/g));
 let B=Math.floor(S/g),D=(a-1)*B,h=g*D+(g-1)*S;
 return {g,a,B,D,h,F,R,W:sum(A)};
}
function construct(A,S,t){
 let Z=classify(A,S);if(!Z)return null;
 let {g,a,D,h,F,R,W}=Z;if(t<h||t>W-h)return null;
 let M=residues(R,g),r=M.get(mod(t,g));if(!r)return false;
 // Reconstruct a small residue representative by deleting zero-sum blocks.
 function split(L,m){
  let ans=[];
  while(L.length>=m){let seq=new Map([[0,0]]),v=0;let cut=false;
   for(let i=0;i<m;i++){v=(v+L[i].v)%m;if(seq.has(v)){ans.push(L.splice(seq.get(v),i+1-seq.get(v)));cut=true;break;}seq.set(v,i+1);}
   if(!cut)throw Error('pigeonhole');
  }return [ans,L];
 }
 r=split([...r],g)[1];
 let used=new Set(r.map(x=>x.i)),R1=R.filter(x=>!used.has(x.i));
 let [blocks]=split(R1,g);
 let fixed=sum(r.map(x=>x.v)),X=F.find(x=>x.v===a*g).v,Q=F.filter(x=>x.v===X),P=F.filter(x=>x.v!==X),reserve=[];
 let G=new Map([[0,[]]]);
 while(G.size<a){
  let j=P.findIndex(x=>[...G.keys()].some(y=>!G.has((y+x.v/g)%a)));if(j<0)throw Error('stalled stabilizer');
  let [x]=P.splice(j,1);reserve.push(x);
  for(let [y,L] of [...G]){let k=(y+x.v/g)%a;if(!G.has(k))G.set(k,[...L,x]);}
  if(reserve.length>a-1)throw Error('reserve count');
 }
 let I=P.map(x=>[x]).concat(blocks),p=(t-fixed)/g,Iw=I.map(L=>sum(L.map(x=>x.v))/g),B1=Q.length*a;
 let U=B1+sum(Iw),chosen=[...r];if(p<D||p>U)throw Error('interval');
 for(let i=I.length-1;i>=0;i--){U-=Iw[i];if(p>U){chosen.push(...I[i]);p-=Iw[i];if(p<D)throw Error('gap');}}
 let v=G.get(mod(p,a)),d=p-sum(v.map(x=>x.v))/g;
 if(d<0||d/a>Q.length||d%a)throw Error('anchor');
 chosen.push(...v,...Q.slice(0,d/a));
 if(new Set(chosen.map(x=>x.i)).size!==chosen.length||sum(chosen.map(x=>x.v))!==t)throw Error('witness');
 return chosen.map(x=>x.i);
}
function literal(m,A,ids,target){
  let r=A.length,B=new Set(ids),walk=[];
  for(let j=0;j<r;j++){
   let d=(m-A[j])/2,offset=((17*j+11)%m);
   for(let k=0;k<=(B.has(j)?m-d:d);k++)walk.push(j*m+mod(offset+(B.has(j)?-k:k),m));
  }
  if(walk.length!==target||new Set(walk).size!==walk.length)throw Error("cycle length");
  for(let i=0;i<walk.length;i++){
   let x=walk[i],y=walk[(i+1)%walk.length],j=(x/m)|0,k=(y/m)|0;
   if(j===k){if(![1,m-1].includes(mod(x-y,m)))throw Error('internal arc');}
   else if(k!==(j+1)%r||x%m!==mod((17*j+11)%m+(m-A[j])/2,m)||y%m!==(17*k+11)%m)throw Error('external edge');
  }
}
function tests(){
 let seed=12345678,rand=k=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>6)%k;};
 let intervalChecks=0,literalChecks=0,accepted=0,rejected=0;
 for(let S=1;S<=17;S++)for(let mode=0;mode<7;mode++)for(let k=0;k<65;k++){
  let b=1+rand(S),q=1+rand(S),C=Array.from({length:1+rand(S+1)},()=>1+rand(S)),A=[];
  A.push(...Array(2*S).fill(b));
  if(mode%2===0)A.push(...Array(S).fill(q));
  if(mode%3===0)for(let x of C)A.push(...Array(rand(S)).fill(x));else A.push(...C);
  let z=classify(A,S),ex=oracle(A);if(!z)throw Error('seed');
  if(z.h<=z.W-z.h)for(let t of [z.h,z.W-z.h,(z.W/2)|0,...Array.from({length:8},()=>z.h+rand(z.W-2*z.h+1))]){
   let a=construct(A,S,t);if(a===null||Boolean(a)!==ex(t))throw Error('central window');intervalChecks++;
  }
 }
 for(let m of [7,15,31,63])for(let n=0;n<800;n++){
  let S=m-2,h=(S+1)/2,r=2**Math.ceil(Math.log2(2*S*S)),A=[];
  let g=[1,3,5,7,9,11,13,15][n%8];if(g>S)g=1;
  let p=Array.from({length:h},(_,j)=>2*j+1).filter(x=>x%g===0);
  let cnt=n%5===0?0:n%5===1?1:n%5===2?2:n%5===3?Math.min(3+rand(S),S-1):Math.min(4, S-1);
  while(A.length<r-cnt)A.push(p[rand(p.length)]);
  while(A.length<r)A.push(1+2*rand(h));
  let target=2**(Math.log2(m+1)-1)*r,t=(sum(A)-r)/2;
  let ans=construct(A,S,t),z=classify(A,S);
  if(ans===null||Boolean(ans)!==oracle(A)(t))throw Error('Mersenne '+m+' '+n);
  if(ans){accepted++;if(n<70){literal(m,A,ans,target);literalChecks++;}}else rejected++;
 }
 console.log(JSON.stringify({intervalChecks,accepted,rejected,literalChecks}));
}
tests();

function knapsack(A,t){
 let N=new Map;for(let x of A)N.set(x,(N.get(x)||0)+1);
 let D=new Uint8Array(t+1);D[0]=1;
 for(let [a,n] of [...N].reverse()){
  let E=new Uint8Array(t+1);
  for(let r=0;r<a&&r<=t;r++){
   let c=0;
   for(let j=r;j<=t;j+=a){c+=D[j];let k=j-(n+1)*a;if(k>=0)c-=D[k];E[j]=+(c>0);}
  }
  D=E;
 }return Boolean(D[t]);
}
let checks=0,rep=0;
for(let m of [7,15,31,63]){let S=m-2,r=2**Math.ceil(Math.log2(2*S*S));
 for(let d=0;d<60;d++){
 let g=[1,3,5,7,9,11][d%6];if(g>S)g=1;
 let E=Array.from({length:S},(_,i)=>i+1).filter(u=>u%2&&u%g===0),A=Array.from({length:r},(_,i)=>E[(i*i+17*i+d)%E.length]);
 for(let j=0;j<d%11;j++)A[j]=1+2*((d*d+30*j)%((S+1)/2));
 let z=classify(A,S),t=(sum(A)-r)/2,x=construct(A,S,t);
 if(!z||x===null||knapsack(A,t)!==Boolean(x))throw Error('independent layered knapsack');
 if(x)rep++;checks++;
 }}
console.log(JSON.stringify({checks,rep}));
