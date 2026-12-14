"use strict";
console.log((()=>{
const assert=(x,s)=>{if(!x)throw Error(s);};
const X=a=>a*(a-1)/2,d=a=>+(a===3),PQ=k=>k===2?[1,1]:[X(k)-Math.floor((k-1)**2/4),1+Math.floor((k-1)**2/4)];
let n1=0,n2=0,n3=0,n4=0;
for(let a=2;a<=45;a++)for(let b=a;b<=49;b++)for(let L=0;L<=19;L++)for(let t=1;t<=19;t++){
 const H=L+1+X(a),D=X(a+t)-X(a),[p,q]=PQ(t+2);
 for(let R of [1+X(b),2+X(b),9+X(b)]){
   const h=p+q*H-(1+H+D);
   const sExact=(q-1)+(p-1)*H-(L+2)*D+d(a+t)-d(a);
   assert(sExact+R*h>0,"bead"+[a,b,L,t,R]);n1++;
   if(L&&R>=2+X(b)){
      let J=X(t+1),f=J-d(t+1)+R*J*H-(L+1+R)*D+d(a+t)-d(a);
      assert(f>0,"bundle"+[a,b,L,t,R]);n2++;
   }
 }
}
function make(){
 const adj=[];
 function add(){adj.push(0);return adj.length-1;}
 function edge(a,b){adj[a]|=1<<b;adj[b]|=1<<a;}
 function block(a,b,k){if(k===2){edge(a,b);return;}for(let l of [Math.floor(k/2),Math.ceil(k/2)]){let v=a;for(let i=1;i<l;i++){let u=add();edge(u,v);v=u;}edge(v,b);}}
 function gadget(v,k){if(k<=3){for(let j=1;j<k;j++)edge(v,add());}else{let u=v;for(let j=1;j<k;j++){let w=add();edge(u,w);u=w;}edge(u,v);}}
 function counts(root=-1){
  let h=0,s=0;for(let bits=1;bits<1<<adj.length;bits++){let r=bits&-bits,f=r;while(f){let a=f&-f;f^=a;let q=adj[31-Math.clz32(a)]&bits&~r;r|=q;f|=q;}if(r===bits){if(root>=0&&(bits>>root&1))h++;else s++;}}
  return [s,h];
 }
 function cuts(){let c=0;for(let v=0;v<adj.length;v++){let bits=((1<<adj.length)-1)^(1<<v),r=bits&-bits,f=r;while(f){let a=f&-f;f^=a;let q=adj[31-Math.clz32(a)]&bits&~r;r|=q;f|=q;}if(r!==bits)c++;}return c;}
 return {add,edge,block,gadget,counts,adj,cuts};
}
function build(a,b,L,R,t,bead,after){
 let g=make(),s=g.add(),v=s;
 for(let i=0;i<L;i++){let w=g.add();g.edge(v,w);v=w;}
 if(bead){let w=g.add();g.block(v,w,after?2:t+2);v=w;}
 else if(!after)g.gadget(v,t+1);
 g.gadget(s,a+(after?t:0));
 for(let j=0;j<R;j++){let w=g.add();g.edge(v,w);v=w;}
 g.gadget(v,b);return g;
}
for(let a=2;a<=4;a++)for(let b=a;b<=5;b++)for(let L=0;L<=3;L++)for(let R=0;R<=3;R++)for(let t=1;t<=4;t++)for(let bead of [false,true]){
 if(!bead&&(!L||!R))continue;
 const old=build(a,b,L,R,t,bead,false),nw=build(a,b,L,R,t,bead,true);if(old.adj.length>14)continue;
 assert(old.adj.length===nw.adj.length&&old.cuts()===nw.cuts(),"same order and cut count");
 let h=L+1+X(a), H=R+1+X(b), D=X(a+t)-X(a),[p,q]=PQ(t+2),ex=bead
 ? (q-1)+(p-1)*h-(L+2)*D+d(a+t)-d(a)+H*(p+q*h-(1+h+D))
 : X(t+1)-d(t+1)+H*X(t+1)*h-(L+1+H)*D+d(a+t)-d(a);
 let diff=old.counts()[0]-nw.counts()[0];assert(diff===ex&&ex>0,[a,b,L,R,t,bead,diff,ex]);n3++;
}
function example(A,K,reroot){
 const g=make(),v=g.add(), top=A.map(()=>g.add()), q=g.add();
 for(let i=0;i<A.length;i++){
  const [k,a,l]=A[i];g.block(v,top[i],k);let t=top[i];
  for(let j=0;j<l;j++){let x=g.add();g.edge(t,x);t=x;}g.gadget(t,a);top[i]=t;
 }
 g.block(reroot<0?v:top[reroot],q,K);g.gadget(q,2);
 return {n:g.adj.length,c:g.cuts(),N:g.counts()[0]};
}
function h(k,a,l){return PQ(k)[0]+PQ(k)[1]*(l+1+X(a));}
const choices=[];for(let k=2;k<=4;k++)for(let a=2;a<=4;a++)for(let l=0;l<=2;l++)choices.push([k,a,l]);
for(let A of choices)for(let B of choices)for(let K=2;K<=4;K++){
 if(A[0]+A[1]+A[2]+B[0]+B[1]+B[2]+K-2>15)continue;
 let which=(A[2]+1+X(A[1]))<=(B[2]+1+X(B[1]))?0:1;
 const old=example([A,B],K,-1),nw=example([A,B],K,which);
 assert(old.n===nw.n&&old.c===nw.c&&old.N>nw.N,"branch");n4++;
}
return {beads:n1,bundles:n2,literalMoves:n3,literalRehang:n4};

})());
