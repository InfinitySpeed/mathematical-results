const pc=x=>{let s=0;for(;x;x&=x-1)s++;return s;};
const witness={
  5:[0,1,2,3,28,29,30,31],
  6:[0,1,2,3,28,29,30,31,32,33,34,35,60,61,62,63],
  7:[0,1,4,15,23,31,39,47,55,56,57,60,65,68,69,74,82,90,98,106,114,121,124,125]
};
for(const [d,W] of Object.entries(witness)){
 const A=new Set(W);
 if(A.size!==W.length)throw Error('duplicate vertex');
 for(let u=0;u<2**d;u++){
  const a=[...A].filter(v=>pc(u^v)===1).length;
  let b=0;for(let j=0;j<d;j++)b+=A.has(u^(1<<j));
  if(a!==b||a<1+Number(A.has(u)))throw Error('witness '+d+' '+u);
 }
}
function splits(d,t,k,extra){
 const H=2**(d-1),s=[];
 for(let a=0;a<=k;a++){
  let b=k-a;if(a>H||b>H)continue;
  const U=d*b-(t-1)*a-H,V=d*a-(t-1)*b-H;
  if(U<0||V<0)continue;
  if(extra&&(U+(d-2)*V<H-a||V+(d-2)*U<H-b))continue;
  s.push([a,b,U,V]);
 }
 return s;
}
if(splits(6,2,13,true).length||splits(6,2,14,true).length||splits(6,2,15,true).length||!splits(6,2,16,true).length)throw Error('splits Q6');
const odd=Array.from({length:128},(_,x)=>x).filter(x=>pc(x)%2);
const even=Array.from({length:128},(_,x)=>x).filter(x=>!(pc(x)%2));
const chars=odd.filter(x=>pc(x)===3).concat(even.filter(x=>pc(x)===6));
function residue(e,m){let s=0;for(const [u,value] of e)s+=(pc(u&m)%2?-1:1)*value;return s;}
function layer7(left,right,small,big){
 let signatures=0,L3=0,L6=0,discard=0;
 const options=left.map(u=>[[u,small]]);
 if(small===2)for(let i=0;i<64;i++)for(let j=i+1;j<64;j++)options.push([[left[i],1],[left[j],1]]);
 for(const f of options){
  const O=right.filter(v=>f.reduce((c,[x,s])=>c+(pc(x^v)===1?s:0),0)%2);
  if(O.length>big||(big-O.length)%2){discard++;continue;}
  if(big-O.length!==2)throw Error('unexpected remainder');
  for(const z of right){
   signatures++;
   const e=f.concat(O.map(u=>[u,1]),[[z,2]]);
   if(chars.some(m=>pc(m)===3&&residue(e,m)!==0)){L3++;continue;}
   if(chars.some(m=>pc(m)===6&&residue(e,m)%3!==0)){L6++;continue;}
   throw Error('survivor');
  }
 }
 return {signatures,L3,L6,discard};
}
if(splits(7,2,22,false).map(x=>x.slice(2).join()).join(';')!=='2,2')throw Error('Q7s22');
if(splits(7,2,23,false).map(x=>x.slice(2).join()).join(';')!=='9,1;1,9')throw Error('Q7s23');
const stats=[layer7(even,odd,2,2),layer7(odd,even,2,2),layer7(even,odd,1,9),layer7(odd,even,1,9)];
if(stats.some(x=>x.signatures!==4096||x.L3!==4032||x.L6!==64))throw Error('signature counts');
const bounds=[];for(let d=4;d<=20;d+=2){
 let k=Math.ceil(d*2**d/((d-1)**2+1)),H=2**(d-1);
 for(;;k++){
 const a=Math.floor(k/2),b=k-a,U=d*b-a-H,V=d*a-b-H;
 if(Math.min(U,V)>=0&&U+(d-2)*V>=H-a&&V+(d-2)*U>=H-b)break;
 }
 bounds.push([d,k]); 
}
console.log(JSON.stringify({witnessSizes:Object.values(witness).map(x=>x.length),stats,bounds}));
