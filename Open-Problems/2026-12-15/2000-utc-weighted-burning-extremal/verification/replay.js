const check=(x,s)=>{if(!x)throw Error(s)};
function pc(x){let z=0;for(;x;x&=x-1n)z++;return z}
function build(n,eds){let A=Array.from({length:5*n},()=>[]),edge=(x,y)=>{A[x].push(y);A[y].push(x)};for(let [x,y] of eds)edge(5*x,5*y);for(let i=0;i<n;i++)for(let j of [1,3]){edge(5*i,5*i+j);edge(5*i+j,5*i+j+1)}return A;}
function exact(A,P,Q){
 let b=[[],[]];for(let i=0;i<A.length;i++){let u=0n;for(let j of [i,...A[i]])u|=1n<<BigInt(j);b[0].push(u);
 for(let j of A[i])for(let k of A[j])u|=1n<<BigInt(k);b[1].push(u);}
 let S=new Set([0n]);for(let k of [...Array(Q).fill(1),...Array(P).fill(0)]){let T=new Set(S);for(let u of S)for(let v of b[k])T.add(u|v);S=T}
 return Math.max(...[...S].map(pc));
}
function solve(t,eds,P,Q){
 let adj=Array(t).fill(0).map((_,i)=>1<<i);for(let [i,j] of eds){adj[i]|=1<<j;adj[j]|=1<<i;}
 const near=(S)=>adj.reduce((z,x,i)=>S>>i&1?z|x:z,0);
 const bit=x=>pc(BigInt(x));
 let best=0;
 for(let a=0;a<(1<<t);a++)if(bit(a)<=Q){let h=near(a),h2=near(h);
 for(let s=0;s<(1<<t);s++)if(bit(s)<=P){
  let mid=h|s,root=h2|near(s),score=bit(root)+2*bit(mid)+2*bit(a),gains=[];
  for(let i=0;i<t;i++)if(!(a>>i&1)){
    let m=2-(mid>>i&1);gains.push(m+1-(root>>i&1),m);
  }
  gains.sort((x,y)=>y-x);score+=gains.slice(0,P-bit(s)).reduce((x,y)=>x+y,0);best=Math.max(best,score);
 }}
 return best;
}
function f(t,E,P){let best=0;for(let s=0;s<1<<t;s++)if(pc(BigInt(s))<=P){
 let h=s;for(let [i,j] of E){if(s>>i&1)h|=1<<j;if(s>>j&1)h|=1<<i;}best=Math.max(best,pc(BigInt(h)));
 }return best;}
let cnt=0,one=0,band=0;for(let t=1;t<=3;t++){let es=[];for(let i=0;i<t;i++)for(let j=i+1;j<t;j++)es.push([i,j]);for(let v=0;v<(1<<es.length);v++){
 let E=es.filter((_,i)=>v>>i&1),A=build(t,E);
 for(let P=0;P<=4;P++)for(let Q=0;Q<=3;Q++){let a=solve(t,E,P,Q);check(a===exact(A,P,Q),'literal all centers');cnt++;
 if(!Q){check(a===(P<=t?2*P+f(t,E,P):t+Math.min(4*t,2*P)),'one range');one++;}
 }
 for(let W=1;W<=6;W++){
   let c=Math.ceil((4*t+W)/2);
   if(W<=2*t&&c<=2*W){let x=c-1;check(solve(t,E,c-W,0)+W>=5*t,'band upper');check(solve(t,E,Math.max(0,x-W),0)+Math.min(x,W)<5*t,'band lower');band++;}
 }
}}
console.log(JSON.stringify({literalBFSChecks:cnt,oneTierChecks:one,exactBandChecks:band}));
