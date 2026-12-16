console.log(JSON.stringify((()=>{
const pairs=n=>Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,j)=>[i,i+j+1])).flat();
const pc=n=>{let i=0;for(;n;n&=n-1)i++;return i};
function clq(a,k){function choose(M,j){if(j===0)return true;for(let x=M;x;x&=x-1){let l=x&-x,i=31-Math.clz32(l);if(choose((x^l)&a[i],j-1))return true;}return false}return choose((1<<a.length)-1,k)}
function sat(a,contains){let S=[];for(let [x,y] of pairs(a.length))if(!(a[x]>>y&1)){a[x]^=1<<y;a[y]^=1<<x;if(contains(a))S.push(x+":"+y);a[x]^=1<<y;a[y]^=1<<x;}return S;}
function all(n,e){let E=pairs(n),A=Array(n).fill(0);for(let i=0;i<E.length;i++)if(e>>i&1){let [x,y]=E[i];A[x]|=1<<y;A[y]|=1<<x;}return A}
function anchor(A,I,sub){let B=A.concat(sub.map(()=>0));for(let j=0;j<sub.length;j++)for(let h=0;h<I.length;h++)if(sub[j]>>h&1){let x=A.length+j,y=I[h];B[x]|=1<<y;B[y]|=1<<x;}return B}
function occurs(A,F){
 let n=A.length, W=F.map(a=>a.length), order=F.map((_,i)=>i).sort((a,b)=>W[b]-W[a]), map=Array(F.length).fill(-1), deg=A.map(pc);
 if(n<F.length)return false;
 function f(i,M){if(i===order.length)return true;let u=order[i];for(let x=0;x<n;x++)if(!(M>>x&1)&&deg[x]>=W[u]&&F[u].every(v=>map[v]<0||A[x]>>map[v]&1)){map[u]=x;if(f(i+1,M|1<<x))return true;map[u]=-1;}return false;}
 return f(0,0);
}
function graph(n,E){let A=Array.from({length:n},()=>[]);for(let [i,j] of E){A[i].push(j);A[j].push(i)}return A;}
const K4=graph(4,pairs(4)),K5=graph(5,pairs(5)),oct=graph(6,pairs(6).filter(([x,y])=>(x>>1)!==(y>>1)));
function check(){
 let count=[0,0,0,0], c4=a=>clq(a,4);for(let n=1;n<=5;n++)for(let e=0;e<1<<pairs(n).length;e++){
  let A=all(n,e);if(c4(A))continue;count[0]++;let S=sat(A,c4).join(',');
  for(let Z=0;Z<1<<n;Z++){let I=Array.from({length:n},(_,i)=>i).filter(i=>Z>>i&1);if(I.length>3||I.some(i=>A[i]&Z))continue;
   for(let x=0;x<1<<I.length;x++)for(let y=0;y<1<<I.length;y++){let B=anchor(A,I,[x,y]);if(c4(B)||S!==sat(B,c4).join(','))throw Error('anchor K4');count[1]++;}
  }
 }
 let seed=4140177,rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n};
 for(let [j,F] of [K5,oct].entries())for(let c=0;c<350;c++){
  let n=5+rnd(4),A=Array(n).fill(0),b=rnd(1<<n);
  for(let [x,y] of pairs(n))if(!((b>>x&1)&&(b>>y&1))&&rnd(5)<2){A[x]|=1<<y;A[y]|=1<<x;}
  const contains=a=>occurs(a,F); if(contains(A))continue;
  let I=Array.from({length:n},(_,i)=>i).filter(i=>b>>i&1),B=anchor(A,I,Array.from({length:1+rnd(4)},()=>rnd(1<<I.length)));
  if(contains(B)||sat(A,contains).join(',')!==sat(B,contains).join(','))throw Error('generic anchor');count[2+j]++;
 }
 return count;
}
return check();
})()));
