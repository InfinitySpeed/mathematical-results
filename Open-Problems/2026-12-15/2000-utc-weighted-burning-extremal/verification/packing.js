const check=(x,s)=>{if(!x)throw Error(s)};
function parse(S){let m=[],st=[];for(let a of S){if(a==='('){let i=m.length;m.push([]);if(st.length){let j=st.at(-1);m[i].push(j);m[j].push(i)}st.push(i)}else st.pop()}return m}
function balls(A,R){return A.map((_,i)=>{let b=1<<i,out=[b];for(let j=0;j<R;j++){let q=b;for(let k=0;k<A.length;k++)if(b>>k&1)for(let l of A[k])q|=1<<l;b=q;out.push(b)}return out})}
function pack(A,w,R){let b=balls(A,R),h=Array(R+1).fill(0);
const p=(mask)=>w.reduce((a,x,i)=>a+(mask>>i&1)*x,0);
for(let r=0;r<=R;r++)for(let i=0;i<A.length;i++){
  let v=p(b[i][r]);for(let d=0;d<r;d++)if(b[0][d]>>i&1){for(let j=1;j+d<=r;j++)v+=2*p(b[0][r-d-j]);break}
  h[r]=Math.max(h[r],v);
}return h}
function val(A,w,R){let h=pack(A,w,R),S=0,D=w.reduce((x,y)=>x+y,0);return h.map((v,r)=>{S+=v;return {p:(r+1)**2*D,q:A.length*S,r:r+1}})}
let best=[];function add(A,w,label){for(let v of val(A,w,5)){let a=best[v.r];if(!a||v.p*a.q>a.p*v.q)best[v.r]={...v,w,A,label}}}
function bouquet(k,d){const A=Array.from({length:1+k*d},()=>[]);for(let i=0;i<k;i++)for(let j=1;j<=d;j++){let x=i*d+j,y=j===1?0:x-1;A[x].push(y);A[y].push(x)}return A}
let na=0,nb=0;
for(let k=2;k<=6;k++)for(let d=1;d<=4;d++)if(1+k*d<31){
 let A=bouquet(k,d);for(let s=1;s<4**(d+1);s++){let w=A.map((_,i)=>s>>(2*(i?1+(i-1)%d:0))&3);add(A,w,[k,d]);na++;}
}
const sym=best.map(x=>x&&[x.r,x.p,x.q,x.label,x.w]);console.log(JSON.stringify({symmetric:na,record:sym}));
let list=[[],['()']];for(let n=2;n<=9;n++){
 let all=list.slice(1).flat().sort();list[n]=[];
 function gen(rem,i,S){if(!rem){list[n].push('('+S+')');return}for(let j=i;j<all.length;j++){let x=all[j];if(x.length/2<=rem)gen(rem-x.length/2,j,S+x);}}
 gen(n-1,0,'');
}
for(let n=2;n<=9;n++)for(let S of list[n]){
 const A=parse(S);for(let s=1;s<(1<<n);s++){let w=A.map((_,i)=>s>>i&1);add(A,w,S);nb++;}
}
console.log(JSON.stringify({weightedRooted:nb,record:best}));
