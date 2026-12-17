const assert=(p)=>{if(!p)throw Error('assertion failed')};
const possible=(a,b,c,x)=>{for(let i=0;i<=a;i++)if(Math.max(0,Math.ceil((x-5*i-c)/3))<=Math.min(b,Math.floor((x-5*i)/3)))return true;return false};
const exception=(a,b,c)=>{let r=a+b+c,z=r%5;if(!b&&!c)return false;if(!a&&!c)return true;return (z===1||z===4)?(b===1&&!c||!b&&c===2):(b===2&&!c||!b&&c===1)};
let core=0,even=0,outer=0;
for(let a=0;a<20;a++)for(let b=0;b<18;b++)for(let c=0;c<4;c++){
 let r=a+b+c;if(![1,2,4,8].includes(r%15)||a===0&&c===0||b+c<=2)continue;
 core++;assert(possible(a,b,c,2*a+b));
}
for(let r=4;r<=128;r*=2){
 for(let a=0;a<=r;a++)for(let b=0;b<=r-a;b++){
  let c=r-a-b,F=1n;for(let i=0;i<a;i++)F|=F<<5n;for(let i=0;i<b;i++)F|=F<<3n;for(let i=0;i<c;i++)F|=F<<1n;
  assert((!(b||c)||Boolean((F>>BigInt(2*a+b))&1n))===!exception(a,b,c));even++;
 }
}
const dist=(i,j)=>Math.min(Math.abs(i-j),7-Math.abs(i-j));
let hist={};
const compat=(d,e)=>![d,7-d].some(x=>[e,7-e].some(y=>[4,8,16].includes(x+y+2)));
const rec=(A,B,k)=>{if(A.length===k){hist[k]=(hist[k]??0)+1;return;}for(let i=A.length?A.at(-1)+1:0;i<7;i++)for(let j=0;j<7;j++)if(!B.includes(j)&&A.every((x,l)=>compat(dist(i,x),dist(j,B[l]))))rec([...A,i],[...B,j],k);};
for(let k=2;k<=4;k++)rec([],[],k);assert(hist[2]===294&&hist[3]===196&&!hist[4]);
// Independent test: every four-set has a triple with equal short distances.
for(let a=0;a<7;a++)for(let b=a+1;b<7;b++)for(let c=b+1;c<7;c++)for(let d=c+1;d<7;d++){
 let P=[a,b,c,d],bad=false;for(let k=0;k<4;k++){let [x,y,z]=P.filter((_,i)=>i!==k);if(new Set([dist(x,y),dist(x,z),dist(y,z)]).size<3)bad=true;}assert(bad);outer++;
}
// Literal walks on cyclic coordinates: use independently built arc paths, not additions of precomputed weights.
let literal=0;
for(let r of [4,8])for(let a=0;a<=r;a++)for(let b=0;b<=r-a;b++){
 const d=Array.from({length:r},(_,i)=>i<a?1:i<a+b?2:3),T=new Set();
 for(let mask=0;mask<2**r;mask++){
  let P=[];for(let i=0;i<r;i++){let p=0,dir=mask>>i&1?1:-1;while(true){P.push(7*i+p);if(p===d[i])break;p=(p+dir+7)%7;}}
  assert(P.length===new Set(P).size);
  for(let i=0;i<P.length;i++){let u=P[i],v=P[(i+1)%P.length],k=u/7|0,l=v/7|0;assert(k===l?dist(u%7,v%7)===1:l===(k+1)%r&&u%7===d[k]&&v%7===0);}
  T.add(P.length);literal++;
 }
 assert((T.has(2*r)||T.has(4*r))===!exception(a,b,r-a-b));
}
// Noncoherent Petersen fixture: mark the tail in each of two directed 5-cycles.
let N=Array.from({length:10},()=>[]);
function Qe(u,v,p,q){N[u].push([v,p,q]);N[v].push([u,q,p])}
for(let i=0;i<5;i++){Qe(i,(i+1)%5,4,0);Qe(i+5,(i+2)%5+5,4,0);Qe(i,i+5,1,1)}
assert(N.flat().filter(([v,p,q])=>p===4&&q!==4).length===10);
let lifts=0;
function visit(S){let i=S.at(-1);for(let[v] of N[i]){
 if(v===S[0]&&S.length===8&&S[1]<i){let d=S.map((u,j)=>dist(N[u].find(e=>e[0]===S[(j+7)%8])[1],N[u].find(e=>e[0]===S[(j+1)%8])[1]));let F=1n;for(let p of d)F=(F<<BigInt(1+p))|(F<<BigInt(8-p));assert(F>>32n&1n);lifts++;}
 if(S.length<8&&v>S[0]&&!S.includes(v))visit([...S,v]);
}}
for(let i=0;i<10;i++)visit([i]);assert(lifts>0);
console.log({core,even,outer,hist,literal,lifts});
