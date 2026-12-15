"use strict";
const S=10n**18n,Z=[0n,0n],I=n=>[BigInt(n)*S,BigInt(n)*S];
const min=a=>a.reduce((x,y)=>x<y?x:y),max=a=>a.reduce((x,y)=>x>y?x:y),abs=x=>x<0n?-x:x;
const lo=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),hi=(a,b)=>-lo(-a,b);
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,neg(b)),sc=(a,n)=>n<0?neg(sc(a,-n)):a.map(x=>x*BigInt(n));
function mul(a,b){const p=a.flatMap(x=>b.map(y=>x*y));return [lo(min(p),S),hi(max(p),S)];}
function div(a,b){if(b[0]<=0n)throw Error('nonpositive divisor');const ls=a.flatMap(x=>b.map(y=>lo(x*S,y))),hs=a.flatMap(x=>b.map(y=>hi(x*S,y)));return [min(ls),max(hs)];}
function sq(a){const s=a.map(x=>x*x);return [a[0]<=0n&&a[1]>=0n?0n:lo(min(s),S),hi(max(s),S)];}
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt((n.toString(2).length+1)>>1);for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
function sqrt(a){if(a[0]<0n)throw Error('negative');const l=isqrt(a[0]*S),u=isqrt(a[1]*S);return [l,u+(u*u===a[1]*S?0n:1n)];}
const aa=(a,b)=>a.map((x,i)=>add(x,b[i])),as=(a,b)=>a.map((x,i)=>sub(x,b[i])),ac=(a,n)=>a.map(x=>sc(x,n)),am=(a,b)=>[mul(a[0],b[0]),add(mul(a[1],b[0]),mul(a[0],b[1])),add(mul(a[2],b[0]),mul(a[0],b[2]))],aq=a=>[sq(a[0]),sc(mul(a[0],a[1]),2),sc(mul(a[0],a[2]),2)];
function ad(a,b){const v=div(a[0],b[0]);return [v,div(sub(a[1],mul(v,b[1])),b[0]),div(sub(a[2],mul(v,b[2])),b[0])];}
function ar(a){const v=sqrt(a[0]);return [v,...(v[0]>0n?[div(a[1],sc(v,2)),div(a[2],sc(v,2))]:[null,null])];}
function fa(x,t){
 const one=[I(1),Z,Z],X=[x,I(1),Z],T=[t,Z,I(1)],xx=aq(X),tt=aq(T);
 const A=ad(ac(X,2),aa(one,xx)),C=ad(as(one,xx),aa(one,xx)),B=ad(as(one,tt),aa(one,tt)),D=ad(ac(T,2),aa(one,tt));
 const E=as(C,D),L=as(B,A),p=am(B,E),q=am(B,L),r=aa(p,ac(am(D,L),2)), m=ar(aa(aa(aq(p),aq(q)),aq(r))),n=ar(aa(aq(B),aq(aa(C,D))));
 return [sc(add(m[0],mul(A[0],n[0])),4),...([1,2].map(i=>m[i]&&n[i]?sc(add(m[i],add(mul(A[i],n[0]),mul(A[0],n[i]))),4):null))];
}
const R=(n,d)=>[lo(BigInt(n)*S,BigInt(d)),hi(BigInt(n)*S,BigInt(d))];
function ban(x,t){const tx=t[0]>0n?t[0]:t[1]<0n?-t[1]:0n;return (S+x[0])*tx>(S-x[0])*S;}
function cap(x,t){
 const f=fa(x,t); let u=f[0][1]; if(!f[1]||!f[2])return u;
 const mx=(x[0]+x[1])/2n,mt=(t[0]+t[1])/2n,c=fa([mx,mx],[mt,mt])[0][1];
 return min([u,c+mul(f[1],[x[0]-mx,x[1]-mx])[1]+mul(f[2],[t[0]-mt,t[1]-mt])[1]]);
}
function prove(limit,budget, box=null, ray=false) {
 const stk=[[[0n,S],[-S,S]]]; let dist=0,banned=0,capped=0,local=0;while(stk.length){
 if(++dist>budget) return {dist,banned,capped,local,pending:stk.length};
 const [x,t]=stk.pop();if(ban(x,t)||(ray===1&&oldBan(x,t))||(ray===2&&reflectedBan(x,t))){banned++;continue;}
 if(box&&x[0]>=box[0][0]&&x[1]<=box[0][1]&&t[0]>=box[1][0]&&t[1]<=box[1][1]){local++;continue;}
 if(cap(x,t)<=limit){capped++;continue;}
 if(x[1]-x[0]>=t[1]-t[0]){const m=(x[0]+x[1])/2n;if(m===x[0])throw Error('resolution');stk.push([[x[0],m],t],[[m,x[1]],t]);}
 else{const m=(t[0]+t[1])/2n;if(m===t[0])throw Error('resolution');stk.push([x,[t[0],m]],[x,[m,t[1]]]);}
 }
 return {dist,banned,capped,local,pending:0};
}
function oldBan(x,t){const xx=sq(x), p=sub(I(1),sc(xx,3)),q=mul(x,sub(I(3),xx)), c=sub(mul(t,add(p,q)),sub(p,q));return c[0]>0n||c[1]<0n;}
const ja=aa,js=as,jc=ac;
function jm(a,b){
 return [...am(a,b),...[ [3,1,1],[4,1,2],[5,2,2] ].map(([k,i,j])=>add(add(mul(a[k],b[0]),mul(a[0],b[k])),add(mul(a[i],b[j]),mul(a[j],b[i]))))];
}
function jd(a,b){
 const q=ad(a,b);
 return [...q,...[[3,1,1],[4,1,2],[5,2,2]].map(([k,i,j])=>div(sub(sub(a[k],mul(q[0],b[k])),add(mul(q[i],b[j]),mul(q[j],b[i]))),b[0]))];
}
function jr(a){
 const q=ar(a);if(!q[1]||!q[2])throw Error('nonsmooth');
 return [...q,...[[3,1,1],[4,1,2],[5,2,2]].map(([k,i,j])=>div(sub(a[k],sc(mul(q[i],q[j]),2)),sc(q[0],2)))];
}
function fj(x,t){
 const one=[I(1),Z,Z,Z,Z,Z],X=[x,I(1),Z,Z,Z,Z],T=[t,Z,I(1),Z,Z,Z],xx=jm(X,X),tt=jm(T,T);
 const A=jd(jc(X,2),ja(one,xx)),C=jd(js(one,xx),ja(one,xx)),B=jd(js(one,tt),ja(one,tt)),D=jd(jc(T,2),ja(one,tt));
 const E=js(C,D),L=js(B,A),p=jm(B,E),q=jm(B,L),r=ja(p,jc(jm(D,L),2)), m=jr(ja(ja(jm(p,p),jm(q,q)),jm(r,r))),n=jr(ja(jm(B,B),jm(ja(C,D),ja(C,D))));
 return jc(ja(m,jm(A,n)),4);
}
function hess(box,n){
 let result=null, detLo=S*1000000n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  const bin=(a,k)=>[a[0]+lo((a[1]-a[0])*BigInt(k),BigInt(n)),a[0]+hi((a[1]-a[0])*BigInt(k+1),BigInt(n))];
  const H=fj(bin(box[0],i),bin(box[1],j)).slice(3),d=sub(mul(H[0],H[2]),sq(H[1]));
  if(H[0][1]>=0n||H[2][1]>=0n||d[0]<=0n)throw Error('Hessian test failed');
  detLo=min([detLo,d[0]]);result=result?H.map((a,k)=>[min([a[0],result[k][0]]),max([a[1],result[k][1]])]):H;
 }return {cells:n*n,entry_intervals:result.map(a=>a.map(String)),determinant_lower:String(detLo)};
}

function reflectedBan(x,t){const p=add(I(1),t),q=sub(I(1),t),p3=mul(sq(p),p),q3=mul(sq(q),q),c=sub(mul(x,sub(p3,sc(mul(sq(q),p),3))),sub(sc(mul(q,sq(p)),3),q3));return c[0]>0n||c[1]<0n;}
function need(ok,msg){if(!ok)throw Error(msg);}
function bisqrt(n){let low=0n,h=1n;while(h*h<=n)h*=2n;while(h-low>1n){const m=(h+low)/2n;if(m*m<=n)low=m;else h=m;}return low;}
const diff=(a,b)=>a.map((v,i)=>v-b[i]), dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0n),cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const facets=['014','017','045','056','067','124','127','234','237','345','356','367'];
function literal(nx,dx,nt,dt){
 const X=BigInt(nx),Y=BigInt(dx),T=BigInt(nt),U=BigInt(dt),u=X*X+Y*Y,v=T*T+U*U,M=u*v;
 const A=2n*X*Y*v,C=(Y*Y-X*X)*v,B=(U*U-T*T)*u,D=2n*T*U*u;
 const P=[[B,0n,D],[A,0n,C],[-A,0n,C],[-B,0n,D],[0n,-B,-D],[0n,-A,-C],[0n,A,-C],[0n,B,-D]];
 let f=[],L=0n,H=0n;for(const p of P)need(dot(p,p)===M*M,'norm');
 for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)for(let k=j+1;k<8;k++){
  const n=cr(diff(P[j],P[i]),diff(P[k],P[i])),d=P.flatMap((p,l)=>l===i||l===j||l===k?[]:[dot(n,diff(p,P[i]))]);
  if(!d.every(x=>x>0n)&&!d.every(x=>x<0n))continue;
  f.push(''+i+j+k);
  const u=dot(n,n)*S*S,w=bisqrt(u),den=2n*M*M;
  L+=w/den;H+=hi(w+(w*w===u?0n:1n),den);
 }
 need(JSON.stringify(f)===JSON.stringify(facets),'facet list');
 return [L,H];
}
function report(){
 const high=fa(R(33300855,100000000),R(-14372918,100000000))[0];
 const witness=literal(333,1000,-21,146);need(witness[0]>R(8122235,1000000)[1],'literal gain');
 const highLiteral=literal(33300855,100000000,-14372918,100000000);
 need(highLiteral[0]<=high[1]&&highLiteral[1]>=high[0],'independent point areas');
 const box=[[R(332,1000)[0],R(334,1000)[1]],[R(-145,1000)[0],R(-143,1000)[1]]],C=prove(high[0]-1n,100000,box);
 const U=prove(R(81222355021385n,10000000000000n)[0],100000);
 const O=prove(R(812005793,100000000)[0],150000,null,1);
 const O2=prove(R(812005793,100000000)[0],150000,null,2);
 for(const a of [C,U,O,O2])need(a.pending===0,'unfinished certificate');
 let controls=0;for(let i=1;i<64;i++)for(let t=-63;t<=63;t++){
  if(Math.abs(t)*(64+i)>=(64-i)*64)continue;
  const L=literal(i,64,t,64),F=fa(R(i,64),R(t,64))[0];
  need(F[0]<=L[1]&&L[0]<=F[1],'control area');controls++;
 }
 return {units:S.toString(),witness:witness.map(String),tight_witness:highLiteral.map(String),literal_controls:controls,confinement:C,global_upper:U,old_low_angle:O,old_high_angle:O2,hessian:hess(box,8)};
}

console.log(JSON.stringify(report(),null,2));
