
function assert(x,s){if(!x)throw Error(s);}
function allPerm(A,f){let p=[];function go(m){if(p.length===A.length){f(p.map(j=>A[j]));return;}for(let j=0;j<A.length;j++)if(!(m>>j&1)){p.push(j);go(m|(1<<j));p.pop();}}go(0);}
const prod=(A,B)=>A.flatMap(a=>B.map(b=>a.concat(b))), V=prod(prod([-1,0,1].map(x=>[x]),[-1,0,1]),[-1,0,1]);
let trials=0,least=9,orders=0;
for(const s of [-1,1]){
 const T=V.filter(x=>x.reduce((a,b)=>a*b,1)===s);
 for(let x of V)if(x.some(v=>!v)&&x.some(Boolean)){
  let ok=false;
  allPerm(T,P=>{let y=x.slice(),good=true;for(let v of P){y=y.map((w,j)=>w+v[j]);if(y.some(z=>Math.abs(z)>1))good=false;}if(good&&String(y)===String(x))ok=true;});
  assert(ok,'buffer');trials++;
 }
}
const parity=x=>{let k=0;while(x){x&=x-1;k^=1;}return k;};
const H=Array.from({length:8},(_,x)=>Array.from({length:7},(_,i)=>parity(x&(i+1))?-1:1));
allPerm(H,P=>{orders++;let x=Array(7).fill(0),best=0;for(let v of P){x=x.map((z,i)=>z+v[i]);best=Math.max(best,...x.map(Math.abs));}least=Math.min(least,best);});
assert(trials===36&&least===3&&orders===40320,'literal hadamard');
console.log(JSON.stringify({trials,least,orders}));
