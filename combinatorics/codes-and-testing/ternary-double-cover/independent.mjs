
function census(d,on){
 let N=3**d,M=6**d,boxes=[],by=Array.from({length:N},()=>[]);
 const codes=[1,2,4,6,5,3], bits=x=>Array.from({length:3},(_,i)=>i).filter(i=>x>>i&1);
 for(let j=0;j<M;j++){let u=j,a=[],pts=[0],s=1,k=0;for(let i=0;i<d;i++){let c=u%6;u=(u/6)|0;a.push(codes[c]);k+=(c>=3);pts=pts.flatMap(z=>bits(codes[c]).map(t=>z+s*t));s*=3;}let B={a,pts,k,j};boxes.push(B);for(let z of pts)by[z].push(B);}
 let residual=new Int8Array(N).fill(2),bs=[],nodes=0,res=0;const fits=B=>B.pts.every(x=>residual[x]>=1);
 function use(B,inc){for(let q of B.pts)residual[q]+=inc;}
 function go(i){nodes++;while(i<N&&residual[i]===0)i++;if(i===N){res++;on(bs);return;}
 let r=residual[i],C=by[i].filter(fits);
 for(let h=0;h<C.length;h++){let a=C[h];use(a,-1);bs.push(a);
 if(r===1)go(i+1);else for(let j=h;j<C.length;j++){let b=C[j];if(!fits(b))continue;use(b,-1);bs.push(b);go(i+1);bs.pop();use(b,+1);}
 bs.pop();use(a,+1);}
 }
 go(0);return {nodes,res};
}
function two(on=()=>{}){
 let unique=new Map;
 let F=census(2,B=>{
  let A=0,M=0,C=0;for(let q of B){if(q.k===0)A++;else if(q.k===1)M++;else C++;}
  let R=0,S=0;for(let d=0;d<2;d++)for(let v=0;v<3;v++)if(B.filter(q=>q.a[1-d]>>v&1).every(q=>q.k===2||q.k===1&&q.a[d]!==1&&q.a[d]!==2&&q.a[d]!==4)){if(d===0)R++;else S++;}
  let t=[A,M,C,R,S],s=t.join();if(!unique.has(s))unique.set(s,{t,c:0});unique.get(s).c++;on(B,t);
 });
 return {F,unique:[...unique.values()]};
}

function ranges(d,m,L,cb){
 let Q=Array(d+1).fill(0), target=2*3**d;
 function rec(k,c,v,p) {
 if(v+c*(2**k)>target||v+c*(2**d)<target||p+d*c<d*(3*L-m))return;
 if(k===d-1){
  let x=(target-v-c*(2**(d-1)))/(2**(d-1));if(!Number.isInteger(x)||x<0||x>c||p+c*(d-1)+x<d*(3*L-m))return;
  Q[d-1]=c-x;Q[d]=x;cb(Q.slice());return;}
 for(let i=0;i<=c;i++){Q[k]=i;rec(k+1,c-i,v+i*(2**k),p+i*k);}
 }rec(0,m,0,0);
}
function profile(q){
 let d=q.length-1, T=3**d,H2=0,A=0;
 for(let k=0;k<=d;k++){H2+=q[k]*(3*k-2*d)*(2**k);A+=q[k]*(d-k)*(d-k-1)*2**k/2;}
 let minCross2=-Infinity;for(let s=0;s<d;s++)minCross2=Math.max(minCross2,s*H2-s*(s+1)*T);
 return {mod:q[0]%2===0&&(q[0]>0||q[1]>=3&&(q[1]&1)===1),coarse:q[0]%2===0&&q[0]+2*q[1]>=2,H2,A,minCross2,cross:minCross2<=4*A};
}

function minK2(q){
 let d=q.length-1, n=q[1];
 if(q[0]===0&&n<9){
  let occ=1+Math.floor((n-3)/2);
  return Math.ceil(Math.max(0,d-occ)*(9-n)/4);
 }
 if(q[0]===2&&n===0)return Math.ceil(3*d/2);
 return 0;
}

function slack(d,m,L,q,cb){
 const V=2*3**d,w=2**q,Y=V-w*(d*(3*L-m)-(q-1)*m);
 if(Y<0)return;
 const inds=Array.from({length:d+1},(_,i)=>i).filter(i=>i!==q&&i!==q+1).map(i=>[i,2**i-w*(i-q+1)]).sort((a,b)=>b[1]-a[1]);let X=Array(d+1).fill(0);
 function visit(h,count,vol,cap){
  if(h===inds.length){let c=m-count,a=(V-vol-c*w)/w;if(a>=0&&a<=c&&Number.isInteger(a)){X[q]=c-a;X[q+1]=a;cb(X.slice());}return;}
  const [i,g]=inds[h];for(let n=0;n<=Math.min(m-count,Math.floor(cap/g));n++){X[i]=n;visit(h+1,count+n,vol+n*(2**i),cap-n*g);}
 }
 visit(0,0,0,Y);
}

function convex(d,L){
 let best=[0,null];for(let q=0;q<d;q++){
 let a=3*d*L*(2**q)-2*3**d,b=(d+q-1)*(2**q),v=Math.ceil(a/b);
 if(v>best[0])best=[v,q];}
 return best;
}

const patt=[[0,0,0],[0,0,1],[0,1,0],[0,1,1],[0,1,2]];
const keys=q=>q.join();
function descriptors(max=7){
 const plain=new Map(),special=patt.map(()=>new Map()),q=Array(9).fill(0);
 function add(M,k,d){if(!M.has(keys(k)))M.set(keys(k),{k,c:0,m:q.slice()});M.get(keys(k)).c++;}
 function gen(z,left){if(z<9){for(let i=0;i<=left;i++){q[z]=i;gen(z+1,left-i);}return;}
 let e=q.reduce((a,b)=>a+b),row=Array.from({length:3},(_,i)=>q.slice(3*i,3*i+3).reduce((a,b)=>a+b)),col=Array.from({length:3},(_,j)=>q[j]+q[j+3]+q[j+6]);
 function end(fix,original=null){
 let w=0;
 for(let a=0;a<3;a++){
  let bits=0;for(let b=0;b<3;b++){let t=fix===0?col[b]-q[3*a+b]:row[b]-q[3*b+a];if(original&&original[b]===a)t++;bits|=(t%2)<<b;}
  if(bits!==0&&bits!==7)return -1;if(bits===7)w|=1<<a;
 }return w;
 }
 let x=end(0),y=end(1);if(x>=0&&y>=0)add(plain,[e,x,y],q);
 for(let i=0;i<patt.length;i++){let y=end(1,patt[i]);if(y>=0)add(special[i],[e,y,...row],q);}
 }
 gen(0,max);return {plain:[...plain.values()],special:special.map(x=>[...x.values()])};
}
function possible(m,builder=descriptors){
 let {plain,special}=builder(m),res=[],count=0,all=0,hits={},caseFiles=[];const dm=new Map(plain.map(x=>[x.k.join(),x]));
 let D=plain.sort((a,b)=>a.k[0]-b.k[0]);
 for(let a=0;a<5;a++)for(let b=a;b<5;b++)for(let c=b;c<5;c++){
  const p=[a,b,c].map(i=>patt[i]);
  let n=0,fst=null;
  for(let U of special[a])for(let V of special[b])for(let W of special[c]){
   let spl=[U,V,W],e=spl.reduce((s,x)=>s+x.k[0],0);if(e>m)continue;
   if([0,1,2].some(t=>{let [v,w]=[0,1,2].filter(j=>j!==t);let hh=p.filter(h=>h[v]!==h[w]).length;let avail=e-spl.reduce((s,x)=>s+x.k[t+2],0);return avail<2*Math.ceil(hh/2);}))continue;
   for(let P of D){if(e+P.k[0]>m)break;for(let Q of D){let f=e+P.k[0]+Q.k[0];if(f>m)break;if((U.k[1]^P.k[1]^Q.k[1])!==7)continue;{let R=dm.get([m-f,7^V.k[1]^P.k[2],7^W.k[1]^Q.k[2]].join());if(!R)continue;
     n++;all+=U.c*V.c*W.c*P.c*Q.c*R.c;if(!fst)fst=spl.concat([P,Q,R]).map(z=>z.m);caseFiles.push({p:[a,b,c],M:spl.concat([P,Q,R]).map(z=>z.m),mult:U.c*V.c*W.c*P.c*Q.c*R.c});}}}
  }
  hits[[a,b,c]]=n;if(n){res.push({p:[a,b,c],n,fst});count+=n;}
 }
 return {m,count,all,descs:[D.length,...special.map(q=>q.length)],res,hits,caseFiles};
}

function split(n){let out=[];for(let a=0;a<=n;a++)for(let b=0;b<=n-a;b++)out.push([a,b,n-a-b]);return out;}
const edges=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
function shadowAxis(C,i){
 let low0=Array(3).fill(i===0?2:0),low1=Array(3).fill(0), pair2=0;
 if(i!==0)for(let y of patt[C.p[i-1]])low1[y]++;
 for(let k=0;k<6;k++){let j=edges[k].indexOf(i);if(j<0)continue;for(let z=0;z<9;z++){let omit=j===0?z/3|0:z%3,val=C.M[k][z];pair2+=val;for(let u=0;u<3;u++)if(u!==omit)low1[u]+=val;}}
 let possible=[],details=[];
 for(let c=0;c<=4;c++){
 let n=0,fst=null;
 for(let h of split(6))for(let p of split(c))for(let s of split(4-c)){
 let r=[],S=[];
 let good=true;
 for(let u=0;u<3;u++){
  let trace3=6-h[u]+s[u], k2=(54-low0[u]-2*low1[u]-8*trace3)/4;
  r[u]=k2-(c-p[u]);let Q=[low0[u],low1[u],k2,trace3];
  if(r[u]<0||!Number.isInteger(r[u])){good=false;break;}
  let size=Q.reduce((a,b)=>a+b), deg=Q.reduce((s,x,j)=>s+x*j,0);
  if(size<11||deg<3*(18-size)||!profile(Q).cross){good=false;break;}
  S.push(Q);
 }
 if(good&&r.reduce((a,b)=>a+b)===7-pair2){n++;if(!fst)fst=S;}
 }
 if(n){possible.push(c);details.push({c,n,fst});}
 }
 return {pair2,low0,low1,possible,details};
}
function axes(C){let s=edges[0].concat([2,3]).map(i=>shadowAxis(C,i));let yes=s[0].possible.flatMap(a=>s[1].possible.flatMap(b=>s[2].possible.flatMap(c=>s[3].possible.filter(d=>a+b+c+d===12)))).length>0;return {p:C.p,s,yes};}
function shadowAxisData(C,i){
 let low0=Array(3).fill(i===0?2:0),low1=Array(3).fill(0), pair2=0;
 if(i!==0)for(let y of patt[C.p[i-1]])low1[y]++;
 for(let k=0;k<6;k++){let j=edges[k].indexOf(i);if(j<0)continue;for(let z=0;z<9;z++){let omit=j===0?z/3|0:z%3,val=C.M[k][z];pair2+=val;for(let u=0;u<3;u++)if(u!==omit)low1[u]+=val;}}

 return {low0,low1,pair2};
}

function alternateDescriptors(m){
 let blank=new Map(), sp=patt.map(()=>new Map()), q=Array(9).fill(0);
 function put(t,k){
  let z=k.join(),w=t.get(z);if(!w)t.set(z,{k,c:1,m:q.slice()});else w.c++;
 }
 function parity(i,u,b){
  let n=0;for(let v=0;v<3;v++)if(v!==u)n+=i===0?q[3*v+b]:q[3*b+v];return n&1;
 }
 function packet(i,t){let z=0;for(let u=0;u<3;u++){
  let a=parity(i,u,0)^(t&&t[0]===u?1:0);
  for(let b=1;b<3;b++)if((parity(i,u,b)^(t&&t[b]===u?1:0))!==a)return -1;
  z|=a<<u;
 }return z;}
 function accept(e){let aa=packet(0,null),bb=packet(1,null);if(aa>=0&&bb>=0)put(blank,[e,aa,bb]);
 for(let z=0;z<5;z++){let b=packet(1,patt[z]);if(b>=0)put(sp[z],[e,b,q[0]+q[1]+q[2],q[3]+q[4]+q[5],q[6]+q[7]+q[8]]);}}
 function more(i,k,e,mask){if(i===9){accept(e);return;}for(let t=0;t<=k;t++){q[i]=((mask>>i)&1)+2*t;more(i+1,k-t,e+2*t,mask);}}
 for(let mask=0;mask<(1<<9);mask++){let pc=0;for(let t=mask;t;t&=t-1)pc++;if(pc<=m)more(0,Math.floor((m-pc)/2),pc,mask);}
 return {plain:[...blank.values()],special:sp.map(q=>[...q.values()])};
}
function independentAxis(C,i){
 let {low0,low1,pair2}=shadowAxisData(C,i);
 let poss=[];
 // Iterate the two populations of types 3 and 4 by per-symbol intersection
 // counts instead of independent singleton/pair component lists.
 const three=Array.from({length:3},()=>[]);
 for(let u=0;u<3;u++)for(let v=0;v<=15;v++){
  let n=54-low0[u]-2*low1[u]-8*v;if(n<0||n%4)continue;let w=n/4,x=[low0[u],low1[u],w,v];let size=x.reduce((s,z)=>s+z,0);
  if(size>=11&&(x[1]+2*w+3*v)>=3*(18-size)&&profile(x).cross)three[u].push([w,v]);
 }
 for(let a of three[0])for(let b of three[1])for(let c of three[2]){
  let T=[a,b,c];
  let e=16-T.reduce((s,x)=>s+x[1],0);if(e<0||e>4||poss.includes(e))continue;
  // e is the number of k=3 boxes having a pair side in this axis:
  // sum trace k3 = 12+(4-e).
  for(let H of split(6))for(let P of split(e)){
   let wrong=false,sumR=0,sumS=0;
   for(let i=0;i<3;i++){let R=T[i][0]-(e-P[i]),S=T[i][1]-(6-H[i]);if(R<0||S<0){wrong=true;break;}sumR+=R;sumS+=S;}
   if(!wrong&&sumR===7-pair2&&sumS===4-e){poss.push(e);}
  }
 }
 return [...new Set(poss)].sort((a,b)=>a-b);
}

function witness(){
 const Z=[3,5,6],G=[[[1,1],[0,0]],[[2,0],[1,2]],[[2,1],[0,2]]],H=[[1,0],[0,1],[2,2]];
 let W=[];for(let i=0;i<3;i++)for(let m of [3,4])for(let [a,b] of G[i])W.push([7^(1<<a),7^(1<<b),m,Z[i]]);
 for(let i=0;i<3;i++)for(let m of Z)W.push([1<<H[i][0],1<<H[i][1],m,1<<i]);
 if(W.length!==21||W.some(w=>w.some(q=>q<=0||q>=7)))throw Error('malformed white witness');
 for(let n=0;n<81;n++){let p=Array.from({length:4},(_,i)=>(n/(3**i)|0)%3);if(W.filter(w=>p.every((x,j)=>w[j]>>x&1)).length!==2)throw Error('coverage');}
 return W;
}

const all = two();if(all.F.res!==84102||all.unique.length!==104||all.unique.some(({t:[A,B,C,R,S]})=>R*S>2*A))throw Error('plane crossing');
const M=possible(7,alternateDescriptors),P=possible(7);
const k=x=>JSON.stringify([x.p,x.M]);
if(M.count!==13||M.all!==13||P.caseFiles.map(k).sort().join()!==M.caseFiles.map(k).sort().join())throw Error('omission matrices differ');
for(const x of M.caseFiles)for(let i=0;i<4;i++){let p=independentAxis(x,i), q=shadowAxis(x,i).possible;if(p.join()!==q.join())throw Error('slice disagreement '+JSON.stringify({p,q,i}));}
console.log({two:all.F,profiles:all.unique.length,matrices:M.count,axes:M.caseFiles.length*4,witness:witness().length});
