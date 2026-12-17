
function comb(arr,k){if(!k)return [[]];return arr.flatMap((x,i)=>i+k<=arr.length?comb(arr.slice(i+1),k-1).map(z=>[x,...z]):[]);}
function permutations(a){return a.length===0?[[]]:a.flatMap((x,i)=>permutations(a.filter((_,j)=>i!==j)).map(t=>[x,...t]));}
const D=(i,j)=>Math.min(Math.abs(i-j),7-Math.abs(i-j));
const F=[1,2,3,4,5,6], P=[];
const dyad=n=>n>=4&&!(n&(n-1));
for(let X of comb(F,3))for(let Y0 of comb(F,3))for(let Y of permutations(Y0)){
 let simple=true;
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const a=D(X[i],X[j]),b=D(Y[i],Y[j]);
  const literal=[a,7-a].some(x=>[b,7-b].some(y=>dyad(2+x+y)));
  if(literal===(a+b===4))throw Error('parallel complement');
  if(literal)simple=false;
 }
 if(simple)P.push(X.map((x,i)=>[D(0,x),D(0,Y[i])]));
}
if(P.length!==64)throw Error('triple census');
let C=new Set(P.map(a=>a.map(([x,y])=>[+(x===2)+ +(y===2),+(x===3)+ +(y===3)].join('')).sort().join(',')));
if(C.size!==10)throw Error('turn census');
function raw(r,b,c){let mask=1n<<BigInt(2*r+b+2*c);
 for(let [n,w] of [[r-b-c,5],[b,3],[c,1]])for(let i=0;i<n;i++)mask|=mask<<BigInt(w);
 let pow=0n;for(let v=4;v<=7*r;v*=2)pow|=1n<<BigInt(v);return !!(mask&pow);}
let q=0;
for(let r of [4,8,16,32,64]){
 for(let b=0;b<=r-2;b++)for(let c=0;c<=r-2-b;c++)for(let a of P){
  if(!a.some(([x,y])=>raw(r,b+(x===2)+(y===2),c+(x===3)+(y===3))))throw Error('literal transfer '+r);
  q++;
 }}
let small=0;
for(let frac of [1,2])for(let b=0;b<=2;b++)for(let c=0;c<=2-b;c++)for(let t of C){
 let exc=frac===1?[[1,0],[0,2]]:[[2,0],[0,1]];
 if(t.split(',').every(([u,v])=>exc.some(([x,y])=>x===b+(+u)&&y===c+(+v))))throw Error('residue transfer');
 small++;
}
console.log({triplePlacements:P.length,signatures:C.size,literal:q,finiteResidueTests:small});
