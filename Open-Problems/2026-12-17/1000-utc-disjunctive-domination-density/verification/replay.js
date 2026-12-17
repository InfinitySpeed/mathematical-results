'use strict';

const assert=(x,m)=>{if(!x)throw Error(m);};
const norm=([x,y])=>Math.abs(x)+Math.abs(y);
const d=(a,b)=>norm([a[0]-b[0],a[1]-b[1]]);
const O=[0,0],B=r=>Array.from({length:2*r+1},(_,i)=>i-r).flatMap(x=>Array.from({length:2*(r-Math.abs(x))+1},(_,i)=>[x,i-(r-Math.abs(x))]));
const ring=r=>B(r).filter(x=>norm(x)===r);
const w=(x,y)=>{const a=d(x,y);return a<2?2:a===2?1:0;};
const sum=(S,x)=>S.reduce((a,t)=>a+w(t,x),0);
const all=(V,act)=>{for(let m=0;m<2**V.length;m++)act(V.filter((_,i)=>m>>i&1));};
let shell=0, ext=0, fine=0;
all(ring(4),A=>{
 if(!ring(2).every(t=>sum([O,...A],t)===2))return;
 shell++;
 const H=ring(3),r=H.map(t=>2-sum([O,...A],t));
 if(r.some(x=>x<0))return;fine++;
 const F=ring(5).map(x=>H.flatMap((t,i)=>d(t,x)===2?[i]:[]));
 function rec(i,a){if(a.some(x=>x<0))return;if(i===F.length){if(a.every(x=>x===0))ext++;return;}
 rec(i+1,a);const b=a.slice();for(const j of F[i])b[j]--;rec(i+1,b);
 }
 rec(0,r);
});
assert(ext===0,'shell extension');
const V=B(3);let counts=0,valid=0,max=0;
function rec(i,T){
 if(i===V.length){
  counts++;if(B(5).some(x=>T.some(t=>d(t,x)<norm(t))&&sum(T,x)>2))return;
  valid++;max=Math.max(max,T.length);return;
 }
 rec(i+1,T);if(T.every(t=>d(t,V[i])>=3))rec(i+1,[...T,V[i]]);
}
rec(0,[]);
let maxDirty=0,vis=0;
for(const b of ring(2))all(ring(3),T=>{
 if(T.some((x,i)=>d(x,b)<3||T.slice(i+1).some(y=>d(x,y)<3)))return;
 vis++;if(B(5).some(x=>T.some(t=>d(t,x)<3)&&sum([O,b,...T],x)>2))return;
 maxDirty=Math.max(maxDirty,T.length);
});
assert(max===4&&maxDirty===0,'charge cap');
console.log(JSON.stringify({shell,fine,ext,counts,valid,max,maxDirty,vis}));

let five=0;
function choose(j,T){
 if(T.length===5){five++;assert(B(5).some(x=>T.some(t=>d(t,x)<norm(t))&&sum(T,x)>2),'five counterexample');return;}
 for(let k=j;k<V.length;k++)if(T.every(t=>d(t,V[k])>=3))choose(k+1,[...T,V[k]]);
}
choose(0,[]);
let tests=0,local=0;
for(let m=5;m<=20;m++)for(let n=5;n<=20;n++){
  const S=[];for(let i=0;i<4*Math.ceil(m/4);i+=2)for(let j=0;j<4*Math.ceil(n/4);j+=2)if((i+j)%4===0&&!S.some(([x,y])=>x===i%m&&y===j%n))S.push([i%m,j%n]);
  function tor(a,b){const x=Math.abs(a[0]-b[0]),y=Math.abs(a[1]-b[1]);return Math.min(x,m-x)+Math.min(y,n-y);}
  let E=0,recv=new Map;
  const mod=(a,b)=>((a%b)+b)%b;
  function e(x){return S.reduce((s,t)=>{const a=tor(x,t);return s+(a<=1?2:a===2?1:0);},-2);}
  for(let i=0;i<m;i++)for(let j=0;j<n;j++){let v=e([i,j]);assert(v>=0,'published witness');E+=v;}
  for(const a of S){let z=e(a)>0?a:null;
   for(let r=1;r<=3&&!z;r++)for(const [x,y] of ring(r)){let b=[mod(a[0]+x,m),mod(a[1]+y,n)];if(e(b)>0){z=b;break;}}
   assert(z,'charge exists');local++;recv.set(z.join(),(recv.get(z.join())||0)+1);
  }
  for(const [k,v] of recv)assert(v<=4*e(k.split(',').map(Number)),'charge literal');
  assert(E===18*S.length-2*m*n&&71*S.length>=8*m*n,'global');tests++;
}
console.log(JSON.stringify({five,tests,placements:local}));

{

const abs=Math.abs;function ball(R){let o=[];for(let x=-R;x<=R;x++)for(let y=-R;y<=R;y++)if(abs(x)+abs(y)<=R)o.push([x,y]);return o;}
const dist=(a,b)=>abs(a[0]-b[0])+abs(a[1]-b[1]);
function test(R,rev=false){
 const C=ball(R),V=ball(R+2).filter(a=>dist(a,[0,0])>0),cover=C.map(b=>V.map((a,i)=>[i,dist(a,b)]).filter(x=>x[1]<=2).map(([i,d])=>[i,d===2?1:2]));
 const init=C.map(b=>{let d=dist(b,[0,0]);return d<=1?0:d===2?1:2;});
 const P=V.map(a=>V.map((b,i)=>a===b?i:-1).filter(i=>i>=0));
 const A=V.map((_,j)=>cover.flatMap((li,i)=>li.some(([k])=>k===j)?[[i,li.find(([k])=>k===j)[1]]]:[]));
 let nodes=0;
 function back(R,S,chosen){
  nodes++;if(nodes>2e6)throw Error('cap');
  let score=Infinity,best=null;
  for(let i=0;i<C.length;i++)if(R[i]){
   let a=cover[i].filter(([j,w])=>S[j]&&w<=R[i]),opt=[];
   if(R[i]===1)opt=a.map(([j])=>[j]);else{
    opt=a.filter(([,w])=>w===2).map(([j])=>[j]);
    let b=a.filter(([,w])=>w===1).map(([j])=>j);
    for(let k=0;k<b.length;k++)for(let l=k+1;l<b.length;l++)if(true)opt.push([b[k],b[l]]);
   }
   if(!opt.length)return null;
   if(opt.length<score||(rev&&opt.length===score)){best=opt;score=opt.length;}
  }
  if(best===null)return chosen.map(j=>V[j]);
  for(let J of (rev?best.reverse():best)){let r=R.slice(),s=S.slice();
   for(let j of J){for(let k of P[j])s[k]=false;for(let [k,d] of A[j])r[k]-=d;}
   if(r.some(x=>x<0))continue;
   for(let k=0;k<C.length;k++) if(r[k]<2)for(let [j,d] of cover[k])if(d>r[k])s[j]=false;
   let out=back(r,s,[...chosen,...J]);if(out)return out;
  }return null;
 }
 let r=back(init,V.map(()=>true),[]);return {nodes,r};
}

let A=test(2),X=test(3),Y=test(3,true);
if(!A.r||X.r||Y.r||X.nodes!==8||Y.nodes!==8)throw Error('alternative replay');
console.log(JSON.stringify({alternative:{R2:A,R3:X,R3reverse:Y}}));

}
