// Node.js, use: node verify.js ; direct rooted census may take a short while.
// Both counting algorithms run their own generation.
const direct=()=>{
const B=Array.from({length:10},(_,i)=>i*(i-1)/2),bits=(g,i,j)=>i<j?(Math.floor(g/2**(B[j]+i))&1):1-(Math.floor(g/2**(B[i]+j))&1);
const pc=x=>{let c=0;for(;x;x&=x-1)c++;return c;};
function rows(g,n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j!==i&&bits(g,i,j)?1<<j:0).reduce((u,v)=>u|v,0));}
// Canonical labelling via directed degree partition; brute-force independent comparison for all sizes up to seven.
function canon(A){const n=A.length,P=[...A.keys()].sort((a,b)=>pc(A[a])-pc(A[b])),D=P.map(i=>pc(A[i]));let min=Infinity;
function rec(k,c){if(k===n){min=Math.min(min,c);return;}for(let j=k;j<n&&D[j]===D[k];j++){[P[k],P[j]]=[P[j],P[k]];let v=c;for(let i=0;i<k;i++)v|=(A[P[i]]>>P[k]&1)<<(B[k]+i);rec(k+1,v);[P[k],P[j]]=[P[j],P[k]];}}
rec(0,0);return min;}
let L=[0], out={};const P=Array.from({length:512},(_,i)=>pc(i));
for(let n=2;n<=9;n++){
let H=new Set, T=-1,R=-1, TE=0,RE=0,tour=new Set(), wRoot=0, wTotal=0;
for(let g of L)for(let m=0;m<2**(n-1);m++){let h=g+m*2**B[n-1], A=rows(h,n), ct=0,cr=0, root=1<<(n-1);
for(let X=n===9?root:1;X<root*2;X++){const k=P[X];if(!(k&1))continue;const d=k>>1;
let ok=true;for(let s=X;s;s&=s-1)if(P[A[31-Math.clz32(s&-s)]&X]!==d){ok=false;break;}
if(ok){ct++;if(X&root)cr++;}}
let can=null;if(n<9){can=canon(A);H.add(can);}
if(ct>T){T=ct;TE=0;tour.clear();wTotal=h;}if(ct===T){TE++;if(can!==null)tour.add(can);}
if(cr>R){R=cr;RE=0;wRoot=h;}if(cr===R)RE++;
}
out[n]={T:n<9?T:null,TE:n<9?TE:null,R,RE,classes:n<9?H.size:null,tour:[...tour],wRoot,wTotal};L=[...H];}
return out;};
const rootedExtension=()=>{
const pc=x=>{let c=0;while(x){x&=x-1;c++;}return c;}, B=n=>n*(n-1)/2;
function rows(g,n){return Array.from({length:n},(_,i)=>{let v=0;for(let j=0;j<n;j++)if(i!==j&&(i<j?(g>> (B(j)+i)&1):1-(g>>(B(i)+j)&1)))v|=1<<j;return v;});}
function canonical(A){const n=A.length,P=[...A.keys()].sort((a,b)=>pc(A[a])-pc(A[b])),D=P.map(i=>pc(A[i]));let least=Infinity;
function dfs(k,c){if(k===n){least=Math.min(least,c);return;}for(let j=k;j<n&&D[j]===D[k];j++){[P[k],P[j]]=[P[j],P[k]];let v=c;for(let i=0;i<k;i++)v|=(A[P[i]]>>P[k]&1)<<(B(k)+i);dfs(k+1,v);[P[k],P[j]]=[P[j],P[k]];}}
dfs(0,0);return least;}
let L=[0],data=[];for(let n=2;n<=8;n++){const X=new Set;for(let g of L)for(let m=0;m<1<<(n-1);m++)X.add(canonical(rows(g|(m<<B(n-1)),n)));L=[...X];data.push(L.length);}
let count=0,top=0,eq=0,support=0;for(let g of L){const A=rows(g,8),K=Array(256).fill(0);
for(let s=0;s<256;s++){const q=pc(s);if(q&1)continue;let v=0,ok=true;for(let x=s;x;x&=x-1){let b=x&-x,d=pc(A[31-Math.clz32(b)]&s);if(d===q/2-1)v|=b;else if(d!==q/2){ok=false;break;}}
if(!ok)continue;support++;for(let u=255^s;;u=(u-1)&(255^s)){K[v|u]++;if(!u)break;}}
for(let m=0;m<256;m++){count++;if(K[m]>top){top=K[m];eq=0;}if(K[m]===top)eq++;}
}
return {data,count,top,eq,support};
};
const lowOrderOrbit=()=>{
const B=Array.from({length:9},(_,i)=>i*(i-1)/2), bits=(g,i,j)=>i<j?((g>>> (B[j]+i))&1):1-((g>>> (B[i]+j))&1);
const pc=x=>{let c=0;for(;x;x&=x-1)c++;return c;};
const U=[0,1], sizes=[0,1,1], perms=n=>{const L=[];function f(S,M){if(S.length===n){L.push(S);return;}for(let i=0;i<n;i++)if(!(M>>i&1))f(S.concat(i),M|1<<i);}f([],0);return L;};
const level=[[],[0],[0]];
for(let n=3;n<=7;n++){const Q=new Set(), P=perms(n);
for(let h of level[n-1])for(let a=0;a<1<<(n-1);a++)Q.add(h|(a<<B[n-1]));
const R=[];for(let g of Q){R.push(g);for(let p of P){let t=0;for(let j=1;j<n;j++)for(let i=0;i<j;i++)t|=bits(g,p[i],p[j])<<(B[j]+i);Q.delete(t);}}level[n]=R;sizes[n]=R.length;if(sizes[n]!==[0,1,1,2,4,12,56,456][n])throw Error([n,sizes[n]]);
}
const maxima=[], polys=[], rows=[];
const byN=Array.from({length:9},(_,n)=>Array.from({length:1<<n},(_,m)=>m).filter(m=>pc(m)%2).map(m=>[m,(pc(m)-1)>>1]));
function examine(g,n){const A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j!==i&&bits(g,i,j)?1<<j:0).reduce((a,b)=>a|b,0));let R=0,V=0,P=Array(n+1).fill(0);
for(const [m,d] of byN[n]){let ok=true;for(let h=m;h;h&=h-1)if(pc(A[31-Math.clz32(h&-h)]&m)!==d){ok=false;break;}if(ok){R++;V+=m>>(n-1)&1;P[2*d+1]++;}}
return [R,V,P,A];}
for(let n=3;n<=8;n++){let r=0,v=0, nr=0,nv=0, rp=null,rv=null,hist={};for(let h of level[n-1])for(let a=0;a<1<<(n-1);a++){const g=h|(a<<B[n-1]),[x,y,p]=examine(g,n);if(x>r){r=x;nr=0;rp=p;}if(x===r)nr++;if(y>v){v=y;nv=0;rv=g;}if(y===v)nv++;hist[x]=(hist[x]||0)+1;}maxima.push({n,r,v,nr,nv,rp,rv,hosts:level[n-1].length*(1<<(n-1)),hist});}
return maxima;
};
const moduleReplay=()=>{
const F=[0,1];for(let i=2;i<=100;i++)F[i]=F[i-1]+F[i-2];
const pc=x=>{let k=0;for(;x;x&=x-1)k++;return k;};
function stats(A){const n=A.length,r=Array(n).fill(0);let all=0,almost=0;
for(let S=1;S<1<<n;S++){let k=pc(S);if(!(k&1))continue;let w=true;for(let x=S;x;x&=x-1)if(pc(A[31-Math.clz32(x&-x)]&S)!==(k>>1)){w=false;break;}
if(w){all++;if(k===n-1)almost++;for(let j=0;j<n;j++)if(S>>j&1)r[j]++;}}return {r,all,almost};}
let seed=199894,random=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0;};
let counts={modules:0,rootInside:0,rootOutside:0,ordered:0,topSets:0};
for(let n=2;n<=10;n++)for(let j=0;j<80;j++){
const b=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(random()&1)b[i]|=1<<j;else b[j]|=1<<i;const R=stats(b);
if(!(n&1)&&R.almost>2)throw Error("at most two deletions");counts.topSets++;
for(let k=2;k<=Math.min(6,13-n);k++){
const N=n+k-1,A=Array(N).fill(0);for(let i=0;i<n-1;i++)for(let j=i+1;j<n-1;j++)if(b[i]>>j&1)A[i]|=1<<j;else A[j]|=1<<i;
for(let i=n-1;i<N;i++){for(let j=0;j<n-1;j++)if(b[n-1]>>j&1)A[i]|=1<<j;else A[j]|=1<<i;for(let j=i+1;j<N;j++)A[i]|=1<<j;}
const U=stats(A);if(U.all!==R.all+(k-1)*R.r[n-1]||U.r.slice(n-1).some(x=>x!==R.r[n-1]||x>F[N]))throw Error("module");if(!(N&1)&&k>=3&&U.all>=2*F[N])throw Error("even module");if(k>=6&&U.r.slice(0,n-1).some(x=>x>F[N]))throw Error("root outside");counts.modules++;counts.rootInside+=k;if(k>=6)counts.rootOutside+=n-1;
}
if(n%2===0)for(let q=1;q<n;q++){let A=b.map((x,i)=>i<q?x|((1<<n)-(1<<q)):x&~((1<<q)-1)),U=stats(A);if(U.all>2*F[n]||U.r.some(x=>x>F[n]))throw Error("nonstrong");counts.ordered++;}
}return counts;
};
const a=direct(),b=rootedExtension(),c=lowOrderOrbit(),d=moduleReplay();
if(a[8].T!==42||a[8].tour.join()!=="14779392"||a[9].R!==34||a[9].RE!==2||b.top!==34||b.eq!==2||b.count!==1761280||c.at(-1).r!==42||Object.keys(c.at(-1).hist).map(Number).sort((x,y)=>y-x)[1]!==39)throw new Error('certificate mismatch');
// Independent literal degree-sorted canonical label of the 9-vertex carousel with vertex 8 deleted.
const v=[0,1,2,3,4,5,6,7]; const edge=(i,j)=>(j-i+9)%9<=4; const ds=v.map(i=>v.filter(j=>i!==j&&edge(i,j)).length);
const p=v.slice().sort((i,j)=>ds[i]-ds[j]);let cm=Infinity;
function label(i,x){if(i===8){cm=Math.min(cm,x);return;}for(let j=i;j<8&&ds[p[i]]===ds[p[j]];j++){[p[i],p[j]]=[p[j],p[i]];let y=x;for(let j=0;j<i;j++)if(edge(p[j],p[i]))y|=1<<(i*(i-1)/2+j);label(i+1,y);[p[i],p[j]]=[p[j],p[i]];}}
label(0,0);if(cm!==a[8].tour[0])throw Error('carousel identity');
console.log(JSON.stringify({a,b,c,d,carouselLabel:cm},null,2));
