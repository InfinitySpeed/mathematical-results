
const assert=(a,b)=>{if(!a)throw Error(b)};
function comp(t,d){if(d===1)return [[t]];return Array.from({length:t+1},(_,x)=>comp(t-x,d-1).map(a=>[x,...a])).flat()}
const key=a=>a.join(',');
let exact=[];
for(const [D,R] of [[2,0],[2,1],[2,2],[2,3],[2,4],[2,5],[2,6],[3,0],[3,1],[3,2],[3,3],[3,4],[4,0],[4,1],[4,2],[4,3],[5,0],[5,1],[5,2],[6,0],[6,1]]){
 let mid=comp(R,D), M=new Map(mid.map((a,i)=>[key(a),i]));
 function neighbors(x,up){let mask=0;for(let i=0;i<D;i++)if(!up||x[i]>0){let a=x.slice();a[i]+=up?-1:1;mask|=1<<M.get(key(a))}return mask}
 let up=comp(R+1,D).map(x=>neighbors(x,true)),down=R?comp(R-1,D).map(x=>neighbors(x,false)):[];
 let total=0n, means=0, disjoint=0;
 for(let b=0;b<2**mid.length;b++){
  const U=up.filter(s=>(s&b)===s), L=down.filter(s=>(s&b)===0);
  for(const u of U)for(const l of L){assert((u&l)===0,'comparable');disjoint++}
  let k=U.length+L.length; total+=1n<<BigInt(k); means+=k;
 }
 const pop=n=>n.toString(2).replaceAll('0','').length;
 const direct=[...up,...down].reduce((s,w)=>s+2**(mid.length-pop(w)),0);
 assert(means===direct,'means');
 if(D===2){
  let independent=0n;
  function rows(x,cap){if(x===R+2){independent++;return}
   for(let h=Math.max(0,R-1-x);h<=Math.min(cap,R+2-x);h++)rows(x+1,h)}
  rows(0,R+2);assert(independent===total,'Young replay');
 }
 exact.push([D,R,mid.length,String(total),means,disjoint]);
}
for(let D=2;D<=8;D++)for(let j=1;j<=6;j++){
 const n=Array.from({length:j},(_,i)=>comp(i+1,D).length).reduce((a,b)=>a+b,0);
 let C=1;for(let i=1;i<=D;i++)C=C*(j+i)/i;
 assert(n===Math.round(C)-1,'cone');
}
const cb=D=>{let f=1;for(let i=2;i<=D;i++)f*=i;return f**((D-1)/D)/(f/D)};
let constants=[];
for(let D=2;D<=10;D++){
 let w=1,sum=0;
 for(let j=1;j<=7;j++){w=w*(j+D)/j;sum+=2**(1-Math.round(w));}
 constants.push([D,cb(D)*Math.log(2),cb(D)*Math.log(2)*(1+2**(1-D)),cb(D)*Math.log(2)*(1+2*sum)]);
}

console.log(JSON.stringify({exact,constants},null,2));
