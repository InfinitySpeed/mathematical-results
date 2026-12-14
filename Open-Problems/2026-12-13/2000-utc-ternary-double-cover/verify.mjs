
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

function witness(){
 const Z=[3,5,6],G=[[[1,1],[0,0]],[[2,0],[1,2]],[[2,1],[0,2]]],H=[[1,0],[0,1],[2,2]];
 let W=[];for(let i=0;i<3;i++)for(let m of [3,4])for(let [a,b] of G[i])W.push([7^(1<<a),7^(1<<b),m,Z[i]]);
 for(let i=0;i<3;i++)for(let m of Z)W.push([1<<H[i][0],1<<H[i][1],m,1<<i]);
 if(W.length!==21||W.some(w=>w.some(q=>q<=0||q>=7)))throw Error('malformed white witness');
 for(let n=0;n<81;n++){let p=Array.from({length:4},(_,i)=>(n/(3**i)|0)%3);if(W.filter(w=>p.every((x,j)=>w[j]>>x&1)).length!==2)throw Error('coverage');}
 return W;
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

const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify({a,b}));};
const profiles=(d,m,L)=>{let r=[];ranges(d,m,L,q=>r.push(q));return r};
eq(profiles(4,19,11).length,2);
eq(profiles(4,19,11).filter(q=>profile(q).cross).length,0);
eq(profiles(4,20,11).length,22);
eq(profiles(4,20,11).filter(q=>profile(q).cross).length,8);
eq(profiles(4,20,11).filter(q=>profile(q).cross&&profile(q).mod),[[0,3,3,10,4],[0,3,5,7,5],[0,3,7,4,6]]);
let f= [3,5,7].map(x=>possible(x));
eq(f.map(x=>[x.count,x.all]),[[0,0],[0,0],[13,13]]);
eq(f[2].caseFiles.every(q=>q.mult===1),true);
let axis=f[2].caseFiles.map(axes);
eq(axis.filter(q=>q.yes).length,0);
eq(axis.filter(q=>!q.s[0].possible.length).length,6);
eq(axis.filter(q=>q.s[0].possible.length).map(q=>q.s.reduce((s,x)=>s+Math.min(...x.possible),0)),Array(7).fill(14));
let a=profiles(5,37,21).filter(q=>profile(q).cross&&profile(q).mod);
eq(a.length,4);eq(a.filter(q=>q[2]>=minK2(q)).length,0);
eq(profiles(6,66,38).length,0);
let b=profiles(6,67,38).filter(q=>profile(q).cross&&profile(q).mod);
eq(b.length,25);eq(b.filter(q=>q[2]>=minK2(q)).length,0);
let res=[];for(let m of [118,119]){let n=0,F=[];slack(7,m,68,5,x=>{n++;if(profile(x).mod&&profile(x).cross&&x[2]>=minK2(x))F.push(x);});res.push([n,F.length]);if(m===119)eq(F.every(x=>x[0]===2&&x[1]===2&&x[2]===0),true);}
eq(res,[[3,0],[455,13]]);
eq([[5,21],[6,38],[7,68],[8,120]].map(([d,L])=>convex(d,L)),[[37,3],[66,4],[118,5],[206,5]]);
console.log({boxWitness:witness(),profiles4:axis,profiles5:a,profiles6:b,profiles7:res});
