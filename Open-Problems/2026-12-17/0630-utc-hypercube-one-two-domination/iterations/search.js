
function solve(d,k,how,t=2,cap=3000000){
 let N=1<<d,X=(1n<<BigInt(N))-1n,b=Array.from({length:N},(_,i)=>1n<<BigInt(i));
 let idx=new Map(b.map((v,i)=>[v,i]));
 let nb=b.map((_,x)=>Array.from({length:d},(_,j)=>b[x^(1<<j)]).reduce((a,c)=>a|c,0n));
 let stat=[0,0,0,0,0,0]; const count=z=>{let n=0;for(;z;z&=z-1n)n++;return n};
 function search(P,R){
  if(++stat[0]>cap)return null;
  let C=0n,score=100,D=0n,max=-1, branch=[];
  for(;;){
   let a=count(P),F=X^(P|R);if(a>k||a+count(F)<k){stat[1]++;return false;}
   let add=0n,reject=0n; C=0n;score=100;branch=[];
   for(let ii=0;ii<N;ii++){
    let i=how?N-ii-1:ii, u=nb[i],p=count(u&P),L=u&F,e=count(L);
    if(b[i]&P){if(p>=t)continue;if(p+e<t){stat[2]++;return false;}if(p+e===t)add|=L;else branch.push([L,e,t-p]);}
    else if(!p){if(!e){stat[3]++;return false;}if(e===1)add|=L;else branch.push([L,e,1]);}
    if((b[i]&F)&&p+e<t)reject|=b[i];
   }
   if((add&reject)||((P|add)&R)){stat[4]++;return false;}
   if(!add&&!reject)break;P|=add;R|=reject;
  }
  let a=count(P);if(a===k){if(!branch.length)return P;return false;}
  let F=X^(P|R);
  if(!branch.length){if(!F)return false;branch.push([F,count(F),1]);}
  for(let [L,e,t] of branch){let s=t===1?e:e*(e-1)/2;if(s<score){C=L;score=s;max=t;}}
  if(!C){C=F;max=1;}
  if(how===2){
   let W=new Map;for(let [z,e,req] of branch)for(let y=z;y;y&=y-1n){let c=y&-y;W.set(c,(W.get(c)||0)+req/e);}
   let v=[...W].sort((a,b)=>b[1]-a[1])[0][0];let q=search(P|v,R);if(q!==false)return q;return search(P,R|v);
  }
  let arr=[];for(let z=C;z;z&=z-1n){let x=z&-z;let s=branch.reduce((a,[L,e,t])=>a+((L&x)?t/e:0),0);arr.push([x,s]);}
  arr.sort((a,b)=>b[1]-a[1]||((a[0]<b[0])===!how?-1:1));
  // Disjoint partition by first included item, or first two included items.
  let off=R;for(let [x] of arr){if(max===1){const q=search(P|x,off);if(q!==false)return q;}
   else {let off2=off;for(let [y] of arr.slice(arr.findIndex(([z])=>z===x)+1)){const q=search(P|x|y,off2);if(q!==false)return q;off2|=y;}}
   off|=x;
  }return false;
 }
 let ans=[];
 for(let deg=t;deg<=Math.min(d,k-1);deg++){
  let P=1n,R=0n;
  for(let j=0;j<d;j++){if(j<deg)P|=b[1<<j];else R|=b[1<<j];}
  let old=stat[0],r=search(P,R);ans.push([deg,stat[0]-old,r===null?'CAPPED':r===false?'NO':b.flatMap((u,i)=>(r&u)?[i]:[])]);
  if(r!==false)break;
 }return {ans,stat};
}

function anneal(d,k,seeds,steps,t=2){
let N=1<<d,nbr=Array.from({length:N},(_,x)=>Array.from({length:d},(_,j)=>x^(1<<j))),seed=(d*15377+k*55637)>>>0;
const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296*n;};
let best=N,w=null;
for(let g=0;g<seeds;g++){
 let D=new Uint8Array(N),C=new Uint8Array(N),L=[],R=[];
 for(let x=0;x<N;x++){if(x<k)L.push(x);else R.push(x);}
 for(let i=0;i<k;i++){let j=rand(N-k)|0;if(rand(2)<1)[L[i],R[j]]=[R[j],L[i]];}
 for(let x of L){D[x]=1;for(let y of nbr[x])C[y]++;}
 const q=x=>Math.max(0,1+(t-1)*D[x]-C[x]);
 let score=D.reduce((s,_,i)=>s+q(i),0);
 for(let i=0;i<steps;i++){
  let a=rand(k)|0,b=rand(N-k)|0,x=L[a],y=R[b];
  let z=0;
  let change=(u,v)=>{for(let j of nbr[u]){z-=q(j);C[j]+=v;z+=q(j);}z-=q(u);D[u]+=v;z+=q(u);};
  change(x,-1);change(y,1);
  let T=.12+.92*((1-i/steps)**1.5);
  if(z<=0||rand(1)<Math.exp(-z/T)){score+=z;[L[a],R[b]]=[y,x];if(score<best){best=score;w=L.slice().sort((x,y)=>x-y);}if(!score)return {best,w,g,i};}
  else {change(y,-1);change(x,1);}
 }
}return {best,w};}

console.log(solve(6,15,0,2,250000));
console.log(anneal(7,24,72,100000,2));
console.log(anneal(6,24,72,100000,4));
console.log(anneal(8,43,72,100000,2));
