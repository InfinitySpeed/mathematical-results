
"use strict";
function ok(x,msg){if(!x)throw Error(msg)}
const maxPow=n=>n>0&&(n&(n-1))===0;
const im=(k,n)=>((k%n)+n)%n;
const short=(n,a,b)=>Math.min(im(a-b,n),im(b-a,n));
const arc=(n,a,b)=>[im(a-b,n),im(b-a,n)];
const count=(n,a,b)=>{const a0=short(n,a,b);return n===5?(a0===1?0:1):(a0+1);};
function family(a,b,c,d,e){
 const u=b+e,v=a+d,w=c,T=2*a+b+2*c+d;
 if(u>=4||(v>=4&&w>=2))return true;
 const coin=v>=4?3:5;
 const list=coin===3?[[1,u],[5,w]]:[[1,u],[3,v]];
 for(let i=0;i<=list[0][1];i++)for(let j=0;j<=list[1][1];j++)
   if(im(T-i*list[0][0]-j*list[1][0],coin)===0)return true;
 return false;
}
function bitAdd(mask,stride,k){
 let chunk=1;
 while(k>0){const j=Math.min(k,chunk);mask|=mask<<BigInt(j*stride);k-=j;chunk*=2}
 return mask;
}
function oracle(a,b,c,d,e){
 let z=1n;
 for(const [w,k] of [[1,b+e],[3,a+d],[5,c]])z=bitAdd(z,w,k);
 return !!(z&(1n<<BigInt(2*a+b+2*c+d)));
}
function literal(L){
 let s=1n;
 for(const [n,u,v] of L) {const [x,y]=arc(n,u,v);s=(s<<BigInt(x+1))|(s<<BigInt(y+1));}
 const r=L.length;
 return [2*r,4*r,8*r].some(y=>!!(s&(1n<<BigInt(y))));
}
function cases(r,visit){for(let a=0;a<=r;a++)for(let b=0;b<=r-a;b++)for(let c=0;c<=r-a-b;c++)for(let d=0;d<=r-a-b-c;d++)visit([a,b,c,d,r-a-b-c-d]);}
function test(){
 let tests=0,fails=0;
 for(const r of [16,32])cases(r,q=>{
  const [a,b,c,d,e]=q,u=b+e,v=a+d,w=c;
  const x=family(...q),y=oracle(...q);ok(x===y,"counts");
  if(!x){fails++;ok(v>=r-1||w>=r-3,"rigidity");}
  tests++;
 });
 let seed=326635;
 const rng=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;};
 let literalCases=0;
 for(let r of [16,32,64,128,256]){
  for(let k=0;k<1100;k++){
   let L=[],q=Array(5).fill(0);
   for(let j=0;j<r;j++){
    const n=k%3===0&&j>=k%7?7:k%3===1&&j>=k%7?5:5+2*rng(2),u=rng(n),
     v=k%3===0&&j>=k%7?im(u+1,n):k%3===1&&j>=k%7?im(u+1,n):im(u+1+rng(n-1),n);
    L.push([n,u,v]);q[count(n,u,v)]++;
   }
   const [a,b,c,d,e]=q;
   ok((family(...q)||(b+d+e===0))===literal(L),"literal ring");
   literalCases++;
  }
 }
 function shortTwo(n,m,A,B){
  for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)
   for(const a of arc(n,A[i],A[j]))for(const b of arc(m,B[i],B[j]))if(maxPow(a+b+2))return true;
  return false;
 }
 let tab=[];
 const seq=n=>Array.from({length:n-1},(_,i)=>i+1).flatMap(a=>Array.from({length:n-1},(_,i)=>i+1).flatMap(b=>Array.from({length:n-1},(_,i)=>i+1).filter(c=>a!==b&&a!==c&&b!==c).map(c=>[a,b,c])));
 const rare=(n,a)=>short(n,0,a)!==(n===5?1:2);
 for(let n of [5,7])for(let m of [5,7]){
  let tests=0,free=0,only1=0;
  for(let A of seq(n))for(let B of seq(m)){
   tests++;if(shortTwo(n,m,A,B))continue;free++;
   if(A.every((a,i)=>+rare(n,a)+ +rare(m,B[i])===1))only1++;
  }
  tab.push([n,m,tests,free,only1]);if(n===m)ok(only1===0,"same-cell triple exception");
 }
 const A=[1,2,3],B=[1,5,2],fixed=[...Array.from({length:4},()=>[5,0,1]),...Array.from({length:10},()=>[7,0,2])];
 ok(!shortTwo(5,7,A,B),"exception two-cells");for(let j=0;j<3;j++)ok(!literal([[5,0,A[j]],[7,0,B[j]],...fixed]),"exception quotient");
 return {tests,fails,literalCases,tab};
}

function lens(n,m,A,B,rev=false){
 const v=n+m,E=[];
 for(let i=0;i<n;i++)E.push([i,(i+1)%n]);
 for(let i=0;i<m;i++)E.push([n+i,n+(i+1)%m]);
 for(let i=0;i<3;i++)E.push([A[i],n+B[i]]);
 if(!rev){
  const adj=Array.from({length:v},()=>[]);
  for(let [i,j] of E)adj[i].push(j),adj[j].push(i);
  const S=new Set;
  function go(x,seen,k){if(x===n){S.add(k);return}for(let y of adj[x])if(!(seen>>y&1))go(y,seen|(1<<y),k+1);}
  go(0,1,0);return S;
 }
 const M=Array(v).fill(0);for(const [i,j] of E){M[i]|=1<<j;M[j]|=1<<i}
 const S=new Set,D=new Map;D.set(n+(1<<n)*v,[n,1<<n]);
 let Q=[...D.values()];for(let k=0;Q.length;k++){
  const T=new Map;
  for(const [x,seen] of Q){
   if(x===0){S.add(k);continue}
   for(let j=0;j<v;j++)if((M[x]>>j&1)&&!(seen>>j&1)){
    const z=seen|(1<<j);T.set(j+z*v,[j,z]);
   }
  }Q=[...T.values()];
 }return S;
}

function verifyGadgets(){
 const seq=n=>Array.from({length:n-1},(_,i)=>i+1).flatMap(a=>Array.from({length:n-1},(_,i)=>i+1).flatMap(b=>Array.from({length:n-1},(_,i)=>i+1).filter(c=>a!==b&&a!==c&&b!==c).map(c=>[a,b,c])));
 const spectra=new Map,table=[];let total=0;
 for(let n of [5,7])for(let m of [5,7]){
  let tried=0,free=0,S=new Set;
  for(let A of seq(n))for(let B of seq(m)){
   tried++;let small=false;
   for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)
    for(let x of arc(n,A[i],A[j]))for(let y of arc(m,B[i],B[j]))if(maxPow(x+y+2))small=true;
   if(small)continue;
   free++;const X=lens(n,m,A,B),Y=lens(n,m,A,B,true);
   const p=[...X].sort((a,b)=>a-b).join(),q=[...Y].sort((a,b)=>a-b).join();
   ok(p===q,"independent terminal paths");
   const r3=new Set([...X].map(a=>a%3)),r5=new Set([...X].map(a=>a%5));
   ok(r3.size===3,"three residues");
   ok(r5.size===5||r5.size===4&&X.has(3),"five residues fallback");
   S.add(p);spectra.set(n+"/"+m+"/"+p,X);
  }
  total+=tried;table.push([n,m,tried,free,S.size]);
 }
 const small=[];
 for(let r of [4,8,16]){
  let checked=0;
  for(const H of spectra.values())cases(r-2,([a,b,c,d,e])=>{
   const base=2*a+3*b+2*c+3*d+4*e+1;
   let z=1n;for(let [s,k] of [[1,b+e],[3,a+d],[5,c]])z=bitAdd(z,s,k);
   let yes=false;for(let p of H)for(let ell of [2*r,4*r,8*r]){
    const t=ell-base-p;if(t>=0&&(z>>BigInt(t)&1n))yes=true;
   }
   ok(yes,"small quotient obstruction");checked++;
  });
  small.push([r,checked]);
 }
 return {table,total,spectra:spectra.size,small};
}
console.log(test());
console.log(verifyGadgets());
