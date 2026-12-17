// Node.js; exact arithmetic in Q(sqrt(5)); no dependencies.
const abs=x=>x<0n?-x:x;
function gcd(a,b){for(a=abs(a),b=abs(b);b;)[a,b]=[b,a%b];return a}
function Q(a,b=0n,d=1n){a=BigInt(a);if(!d)throw Error('division by zero');if(d<0n)[a,b,d]=[-a,-b,-d];const g=gcd(gcd(a,b),d);return [a/g,b/g,d/g]}
const add=([a,b,d],[e,f,g])=>Q(a*g+d*e,b*g+d*f,d*g);
const neg=([a,b,d])=>Q(-a,-b,d),sub=(a,b)=>add(a,neg(b));
const mul=([a,b,d],[e,f,g])=>Q(a*e+5n*b*f,a*f+b*e,d*g);
const div=(a,[e,f,g])=>mul(a,Q(g*e,-g*f,e*e-5n*f*f));
const sq=a=>mul(a,a),K=(k,a)=>mul(Q(k),a),sum=a=>a.reduce(add,Q(0));
function sign([a,b]){if(!a)return b>0n?1:b<0n?-1:0;if(!b||(a>0n)===(b>0n))return a>0n?1:-1;return ((a*a>5n*b*b)===(a>0n))?1:-1}
const c=Q(-1,1n,4n),w=sub(Q(1),sq(c)),D=mul(sub(Q(1),c),add(Q(3),c)),C=[Q(1)],S=[Q(0)];
for(let i=0;i<5;i++){C.push(sub(mul(c,C[i]),mul(w,S[i])));S.push(add(C[i],mul(c,S[i])))}
if(sign(sub(C[5],Q(1)))||sign(S[5]))throw Error('pentagon');
const jet=(a,b=Q(0),d=Q(0))=>[a,b,d];
const ja=(a,b)=>a.map((x,i)=>add(x,b[i])),jn=a=>a.map(neg),js=(a,b)=>ja(a,jn(b));
const jm=(a,b)=>a.map((_,i)=>sum(a.slice(0,i+1).map((x,j)=>mul(x,b[i-j]))));
const dot=(a,b)=>a.map((x,i)=>jm(x,b[i])).map((x,i)=>i===1?x.map(y=>mul(w,y)):x).reduce(ja,jet(Q(0)));
function calc(x,mode){
 const X=x[0],Y=x[1],u=x.slice(2,7),z=x.slice(7,12);let r=Q(0),linear=Q(0);
 let B=u.map((v,i)=>{const a=div(sq(v),w),d=neg(div(add(a,sq(z[i])),Q(2)));return [jet(C[i],neg(mul(S[i],v)),mul(C[i],d)),jet(S[i],mul(div(C[i],w),v),mul(S[i],d)),jet(Q(0),z[i])]});
 for(let i=0;i<5;i++){let j=(i+1)%5;
 for(let e of [1,-1]){
 let d1,d2;
 if(mode===0){
   const b=k=>add(K(e,z[k]),e===1?Q(0):add(mul(X,C[k]),mul(w,mul(Y,S[k]))));
   const b2=k=>e===1?Q(0):mul(u[k],sub(mul(Y,C[k]),mul(X,S[k])));
   const dl=sub(u[j],u[i]),c1=neg(dl),c2=sub(mul(z[i],z[j]),mul(div(c,Q(2)),sum([div(sq(dl),w),sq(z[i]),sq(z[j])])));
   d1=sub(K(2,mul(sub(c,Q(1)),add(b(i),b(j)))),K(2,mul(add(Q(1),c),c1)));
   d2=sum([K(2,mul(sub(c,Q(1)),add(b2(i),b2(j)))),K(-2,mul(add(Q(1),c),c2)),neg(sq(sub(b(i),b(j)))),K(2,mul(add(b(i),b(j)),c1)),neg(sq(c1))]);
 }else{
   const p=e===1?[jet(Q(0)),jet(Q(0)),jet(Q(1))]:[jet(Q(0),X),jet(Q(0),Y),jet(Q(-1),Q(0),div(add(sq(X),mul(w,sq(Y))),Q(2)))];
   const v=B[i].map((x,k)=>js(x,p[k])),f=B[j].map((x,k)=>js(x,p[k]));
   let [d0,q,t]=js(jm(dot(v,v),dot(f,f)),jm(dot(v,f),dot(v,f)));
   if(sign(sub(d0,D)))throw Error('constant');d1=q;d2=t;
 }
 linear=add(linear,d1);r=add(r,sub(K(4,mul(D,d2)),sq(d1)));
 }}if(sign(linear))throw Error('linear');return r;
}
const ids=[0,1,3,4,5,6,7,8,9,10,11], I=ids.map(i=>Array.from({length:12},(_,j)=>Q(+(i===j))));
function val(x){let a=calc(x,0),b=calc(x,1);if(sign(sub(a,b)))throw Error('disagreement');return a}
const p=I.map(val),M=I.map((a,i)=>I.map((b,j)=>i===j?p[i]:div(sub(sub(val(a.map((x,k)=>add(x,b[k]))),p[i]),p[j]),Q(2))));
for(let i=0;i<128;i++){let x=Array.from({length:12},(_,j)=>Q(((i+17)*(j+11)*(i+j+3)+i*i)%31-15));x[2]=Q(0);val(x)}
function piv(order){const A=order.map(i=>order.map(j=>M[i][j]));let out=[];for(let i=0;i<A.length;i++){const p=A[i][i];if(sign(p)!==-1)throw Error('not negative');out.push(p.map(String));for(let j=i+1;j<A.length;j++)for(let k=i+1;k<A.length;k++)A[j][k]=sub(A[j][k],div(mul(A[j][i],A[i][k]),p));}return out}
const f=piv([...I.keys()]),r=piv([...I.keys()].reverse());
console.log(JSON.stringify({directionalChecks:249,negativePivots:[f,r]}));
