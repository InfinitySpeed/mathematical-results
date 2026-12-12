const pow=x=>x>=4&&(x&(x-1))===0;
const add=(A,B)=>[...new Set(A.flatMap(x=>B.map(y=>x+y)))].sort((a,b)=>a-b);
let tallies=[];
for(let S of [[3,4,5,8],[1,4,5,9,10],[2,3,7,8]]){
 let Q=[0],tested=0;
 for(let r=1;r<=100;r++){Q=add(Q,S);if(r>=2)for(let u=0;u<=r;u++){if(!Q.some(x=>pow(x+u))) throw Error([S,r,u]);tested++}}
 tallies.push(tested);
}
function opt(d){for(let r=2;r<=2*d+3;r++){let p=1;while(p<=r*d)p*=2;for(let u=0;u<=r;u++)if(r*d+u>p&&2*r*d+u<2*p)return [r,u,p];}throw Error(d)}
let mm=0;for(let d=1;d<=1024;d++){const [r]=opt(d);if(((d+1)&d)===0&&r!==2*d+3)throw Error([d,r]);if(d>=2&&(d&(d-1))===0&&r!==2*d-1)throw Error([d,r]);mm=Math.max(mm,r-2*d)}
for(let d=1;d<=100000;d++){let P=1;while(P<d*(d+2)+2)P*=2;let r=Math.floor((P-2)/d);if(r>2*d+3)r--;let s=P-r*d,u=s+1;if(!(r>=3&&r<=2*d+3&&u<=r&&rd(d,r,u)>P&&2*r*d+u<2*P))throw Error([d,r,u,P]);}function rd(d,r,u){return r*d+u}
console.log(JSON.stringify({tallies,mm,worst:[1,3,7,15,31,63,127,255,511,1023].map(d=>[d,opt(d)])},null,2));
/* Independent bitset convolution for theta/pentagon circuit profiles. */
const shifts=[[-2,1],[-1,0],[-2,1,2],[-1,0,2,3],[-1,1,2],[0,1,3],[-1,0,1,2,3]].map(xs=>xs.map(x=>x+2));
for(const r of [4,8,16,32]){
 let total=0,bad=[];
 const count=[];
 function extend(i,left,s){
   if(i===shifts.length-1){
     count[i]=left;
     for(let j=0;j<left;j++)s=shift(s,shifts[i]);
     total++;
     if((s&1n)===0n&&((s>>BigInt(2*r))&1n)===0n)bad.push(count.slice());
     return;
   }
   for(let j=0;j<=left;j++){
     count[i]=j;extend(i+1,left-j,s);s=shift(s,shifts[i]);
   }
 }
 function shift(a,L){return L.reduce((m,x)=>m|(a<<BigInt(x)),0n)}
 extend(0,r,1n);
 const expected=[r-1,0,0,0,r%3===1?1:0,r%3===2?1:0,0];
 if(bad.length!==1||JSON.stringify(bad[0])!==JSON.stringify(expected))throw Error(JSON.stringify({r,bad,expected}));
 console.log({r,total,exception:bad[0]});
}
