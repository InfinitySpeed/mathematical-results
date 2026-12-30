// Exact directed fixed-point interval certificate for hypersimplex real-rootedness.
const Q=1n<<192n;
function ok(x,msg){if(!x)throw Error(msg)}
function floor(a,b){if(a>=0n)return a/b;return -((-a+b-1n)/b)}
function ceil(a,b){return -floor(-a,b)}
function lo(a,b){return floor(a*b,Q)}
function hi(a,b){return ceil(a*b,Q)}
function power(a,n,up=false){let r=Q;while(n){if(n%2)r=up?hi(r,a):lo(r,a);n=Math.floor(n/2);if(n)a=up?hi(a,a):lo(a,a)}return r}
function root(x,n){if(x===0n||n===1)return x;let N=BigInt(n),y=1n<<BigInt(Math.ceil(x.toString(2).length/n));while(true){let v=((N-1n)*y+x/(y**(N-1n)))/N;if(v>=y)break;y=v}while((y+1n)**N<=x)y++;while(y**N>x)y--;return y}
function fact(n){let a=1n;for(let i=2;i<=n;i++)a*=BigInt(i);return a}
// Machin's identity gives pi enclosure by alternating arctan series.
function atanRecip(d){let L=0n,H=0n;for(let j=0;j<100;j++){let den=BigInt(2*j+1)*BigInt(d)**BigInt(2*j+1),a=Q/den,b=ceil(Q,den);if(j%2){L-=b;H-=a}else{L+=a;H+=b}}H+=ceil(Q,201n*BigInt(d)**201n);return[L,H]}
let U=atanRecip(5),V=atanRecip(239),PI=[16n*U[0]-4n*V[1],16n*U[1]-4n*V[0]];
// Cos at fixed x via alternating Taylor; first 40 terms all checked with directed rounding.
function cosAt(x){let x2l=lo(x,x),x2h=hi(x,x),tl=Q,th=Q,L=Q,H=Q;for(let j=1;j<=60;j++){let d=BigInt(2*j*(2*j-1));tl=floor(lo(tl,x2l),d);th=ceil(hi(th,x2h),d);if(j%2){L-=th;H-=tl}else{L+=tl;H+=th}}let tail=ceil(hi(th,x2h),122n*121n);return[L-tail,H+tail]}
function cosine(m,k){m%=2*k;if(m>k)m=2*k-m;if(m===0)return[Q,Q];if(m===k)return[-Q,-Q];if(2*m===k)return[0n,0n];let xlo=floor(PI[0]*BigInt(m),BigInt(k)),xhi=ceil(PI[1]*BigInt(m),BigInt(k));return[cosAt(xhi)[0],cosAt(xlo)[1]]}
function roots(u,k){let a=[];for(let l=1;l<=k;l++){if(l===1){a[l]=[u,u];continue}let z=u*(Q**BigInt(l-1)),r=root(z,l);a[l]=[r,r**BigInt(l)===z?r:r+1n]}return a}
function grid(P,H){let a=[0n];for(let j=H;j>=1;j--)for(let m=0;m<P;m++){let den=BigInt(P)*2n**BigInt(j),v=BigInt(P+m)*Q;ok(v%den===0n,'dyadic');a.push(v/den)}a.push(Q);return a}
function certificate(k,N,P=64,H=16){let Nn=BigInt(N),xs=grid(P,H),c=cosine(1,k),cl=Array.from({length:k},(_,l)=>Array.from({length:l},(_,m)=>cosine(2*m+1,l))),sHi=root((Q-lo(c[0],c[0]))*Q,2)+1n;
let umin=floor(3n*Q*Q,Nn*sHi+PI[1]);let q=Array.from({length:k},(_,l)=>Array(l).fill(null)),coef=Array.from({length:k},(_,i)=>[BigInt(k)*Nn**BigInt(i),2n*fact(i)]),best=0n,bestInterval=null,prevR=roots(xs[0],k),minq=Q*10n;let intervals=0;
for(let j=1;j<xs.length;j++){let a=xs[j-1],b=xs[j],Ra=prevR,Rb=roots(b,k);prevR=Rb;let dmax_a=Q-2n*lo(c[0],a)+hi(a,a),dmax_b=Q-2n*lo(c[0],b)+hi(b,b),dmax=dmax_a>dmax_b?dmax_a:dmax_b,E=0n,e=Number(floor(Nn*a,2n*b));
let inv=Array.from({length:k},(_,l)=>Array(l));
for(let l=1;l<k;l++)for(let m=0;m<l;m++){let clh=cl[l][m][1],rI=clh>=0n?power(Rb[l][1],k-l,true):power(Ra[l][0],k-l),L=2n*c[0]-2n*hi(clh,rI)+power(Ra[l][0],2*k-l)-b,qv=floor(L*Q,dmax);if(q[l][m]===null||qv<q[l][m])q[l][m]=qv;if(q[l][m]<=0n)return{ok:false,k,N,reason:'negative q',l,m,j};if(q[l][m]<minq)minq=q[l][m];let base=Q+lo(q[l][m],b),iv=ceil(Q*Q,base);inv[l][m]=power(iv,e,true)}
for(let i=1;i<k;i++){let maxi=0n;for(let l=1;l<=k-i;l++){let pref=power(Rb[l][1],k*i,true),sum=inv[l].reduce((x,y)=>x+y,0n),term=hi(pref,sum);let val=ceil(term*coef[i][0],coef[i][1]*BigInt(l));if(val>maxi)maxi=val}E+=maxi}
if(b>=umin&&E>best){best=E;bestInterval=j}intervals++;
}
let tail=0n;for(let i=1;i<k;i++){let maxi=0n;for(let l=1;l<=k-i;l++){let sum=0n;for(let m=0;m<l;m++){if(Nn*q[l][m]<2n*BigInt(i)*(Q+q[l][m]))return{ok:false,k,N,reason:'tail monotonic',i,l,m};let inv=ceil(Q*Q,Q+q[l][m]);sum+=power(inv,Math.floor(N/2),true)}let val=ceil(sum*coef[i][0],coef[i][1]*BigInt(l));if(val>maxi)maxi=val}tail+=maxi}
let u0=floor(3n*Q*Q,Nn*sHi+PI[1]),res=0n;for(let m=1;m<=k-2;m++){let far=cosine(2*m+1,k),diff=c[0]-far[1];ok(diff>0n,'far');let base=Q+lo(2n*diff,u0),inv=ceil(Q*Q,base);res+=ceil(power(inv,Math.floor(N/2),true),2n)}
let total=(best>tail?best:tail)+res;return{ok:total<Q,k,N,intervals,best:Number(best)/Number(Q),tail:Number(tail)/Number(Q),res:Number(res)/Number(Q),total:Number(total)/Number(Q),maxNumerator:total.toString(),Q:Q.toString(),bestInterval,minq:Number(minq)/Number(Q)}}
const cases=[[3,20,128],[4,24,128],[5,30,128],[6,48,128],[7,64,128],[8,80,128],[9,100,128],[10,125,256],[11,165,256],[12,205,256],[13,250,256],[14,310,256],[15,400,256]];for(let [k,N,P]of cases){let r=certificate(k,N,P);ok(r.ok,'tail failed');console.log(r)}

