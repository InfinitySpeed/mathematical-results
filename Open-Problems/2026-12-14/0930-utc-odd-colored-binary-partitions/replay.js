function val(x){if(!x)return 1000000;return ((x&(-x)).toString(2).length-1);}
function mkF(N){let F=[[1n],[0n,1n]];for(let i=2;i<=N;i++){let p=Array(i+1).fill(0n);for(let j=1;j<=i;j++)p[j]=2n*(F[i-1][j-1]||0n)-(F[i-2][j-1]||0n);F.push(p);}return F}
function seed(c,k){let F=mkF(c*(k+1)),R=[[1n]];for(let l=0;l<=k;l++){let q=Array(c*(l+1)+1).fill(0n),p=R[l];for(let i=0;i<p.length;i++)if(p[i])for(let j=Math.ceil((c+i)/2);j<=c+i;j++)q[j]+=F[c+i][j]*p[i];R.push(q)}return R[k+1].slice(c).map((a,i)=>a-(R[k-1][c+i]||0n))}
function scan(c,lo,hi){
 let F=mkF(c*(hi+2)),p=seed(c,lo),out=[];for(let k=lo;k<=hi;k++){let v=p.map(val),e=Math.min(...v),d=[];for(let j=0;j<v.length;j++)if(v[j]===e)d.push(j);out.push([k,e,d.join(',')]);let q=Array(p.length+c).fill(0n);for(let i=0;i<p.length;i++)if(p[i])for(let j=Math.max(0,Math.ceil(i/2));j<=c+i;j++)q[j]+=F[2*c+i][c+j]*p[i];p=q;}return out;
}
const weights=i=>[0,0,0,3,5,6][i]??2*i-6;
const delta=[1,0,3,1,1,0,1,0,2,2,1,0];
const M0=[[4,1,12,0,0,0,0,0],[1,12,1,13,1,0,0,0],[7,10,8,9,14,5,12,0],[13,4,8,8,1,6,4,8],[8,8,0,0,0,8,0,0],[12,0,0,0,0,0,0,0],[12,8,0,0,0,0,0,0],[10,8,0,0,8,0,0,0]];
const v0=[14,5,15,11,8,4,4,6], norm=n=>Number((n%16n+16n)%16n);
function C(n,r){if(r<0||r>n)return 0n;let q=1n;for(let i=1;i<=r;i++)q=q*BigInt(n+1-i)/BigInt(i);return q;}
function independentF(a,j){let d=a-j,z=0n;for(let r=d;r<=Math.floor(a/2);r++)z+=C(a,2*r)*C(r,d);return d%2?-z:z;}
function seedByNumerators(k){
 let H=[1n],save;
 for(let l=1;l<=k+1;l++){let q=Array(Math.floor((H.length-1+15*l)/2)+1).fill(0n);
 for(let i=0;i<H.length;i++)for(let j=i%2;j<=15*l;j+=2)q[(i+j)/2]+=H[i]*C(15*l,j);
 H=q;if(l===k-1)save=H.slice();}
 let U=H.slice();while(U.length<save.length+30)U.push(0n);
 for(let i=0;i<save.length;i++)for(let j=0;j<=30;j++)U[i+j]-=save[i]*C(30,j)*(j%2?-1n:1n);
 let p=Array(15*k+1).fill(0n);
 for(let j=0;j<U.length;j++)for(let r=0;r<=j;r++)p[15*k-r]+=U[j]*C(j,r)*(r%2?-1n:1n);
 return p;
}
function exponent(k){return k<8?[6,8,10][k-5]:13+3*(k-8)+delta[(k-8)%12];}
function prove(){
 let F=mkF(2*15+10), M=[], bound=0, forms=0, seedchecks=0;
 for(let j=2;j<=9;j++){let L=[];for(let i=2;i<=9;i++){
 let a=(F[30+i][15+j]||0n)-(F[31][15+j]||0n), b=independentF(30+i,15+j)-independentF(31,15+j);
 if(a!==b)throw Error('matrix form');forms++;
 let x=a*(1n<<BigInt(weights(i))),d=1n<<BigInt(3+weights(j));
 if(x%d)throw Error('bound');if(j<=5&&i<=7)bound++;
 L.push(norm(x/d));
 }M.push(L);}
 if(JSON.stringify(M)!==JSON.stringify(M0))throw Error('matrix');
 let v;
 for(let k=5;k<=8;k++){let a=seed(15,k),b=seedByNumerators(k);
 for(let j=0;j<a.length;j++){if(a[j]!==b[j])throw Error('seed '+k+'/'+j);seedchecks++;}
 if(a[0]!==0n||a.reduce((u,v)=>u+v,0n)!==0n)throw Error('endpoints');
 if(k<8){let d=a.map((x,j)=>[val(x),j]);if(d.some(([x,j])=>x<exponent(k)||(x===exponent(k))!==(j===1||j===2)))throw Error('small parity');}
 else{
 if(a.some((x,j)=>j>=2&&val(x)<13+weights(j)))throw Error('seed lattice');
 v=a.slice(2,10).map((x,i)=>norm(x/(1n<<BigInt(13+weights(i+2)))));
 }}
 if(v.join()!=v0.join())throw Error('seed');
 let cycles=0,q=v.slice();
 do{let d=delta[cycles%12];if(val(BigInt(q[0]))!==d||q.slice(1).some((v,i)=>val(BigInt(v))+weights(i+3)<=d))throw Error('parity');
 q=M.map(row=>row.reduce((x,a,i)=>x+a*q[i],0)%16);cycles++;if(cycles>48)throw Error('cycle');}while(q.join()!=v.join());
 if(cycles!==48)throw Error('period');
 return {forms,bound,seedchecks,cycles};
}
function literal(){
 const size=2**10*17,c=15,mask=(1n<<25n)-1n, A=Array(size+1).fill(0n);A[0]=1n;
 for(let p=1;p<=size;p*=2)for(let l=0;l<c;l++)for(let j=p;j<=size;j++)A[j]=(A[j]+A[j-p])&mask;
 let q=0;
 for(let k=5;k<=9;k++)for(let n=1;n<=17;n++){
 let s=k+val(BigInt(n));if(exponent(s)>=25)continue;
 if(val((A[n*2**(k+1)]-A[n*2**(k-1)])&mask)!==exponent(s))throw Error('literal');
 q++;}
 return q;
}
function twoPhase(c,k0){
 const G=[1,2], N=10, F=mkF(2*c+N), K=16n, base=[0,0,0,c===5?5:4];
 function W(s,i){if(i===2)return 0;if(i===3)return 1+s;if(i===4)return base[3];if(i===5)return 7+s;return 2*i-3-G[1-s];}
 let M=G.map((g,s)=>Array.from({length:N-1},(_,x)=>{
 let j=x+2;return Array.from({length:N-1},(_,y)=>{let i=y+2,a=(F[2*c+i][c+j]||0n)-(F[2*c+1][c+j]||0n);
 if(a!==independentF(2*c+i,c+j)-independentF(2*c+1,c+j))throw Error('matrix forms');
 let n=a*(1n<<BigInt(W(s,i))),d=1n<<BigInt(g+W(1-s,j));if(n%d)throw Error('phase bound');return norm(n/d);});
 }));
 for(let k=k0-2;k<k0;k++){let a=seed(c,k),e=k===k0-2?3:5;if(a.some((x,j)=>val(x)<e||(val(x)===e)!==(j===1||j===2)))throw Error('initial phase');}
 let a=seed(c,k0);
 if(a.some((x,j)=>j>=2&&val(x)<6+W(0,j)))throw Error('seed phase');
 let q=Array.from({length:N-1},(_,i)=>norm((a[i+2]||0n)/(1n<<BigInt(6+W(0,i+2))))),v=q.slice(),r=0;
 do{let s=r%2;if(val(BigInt(q[0]))!==s||q.slice(1).some((x,i)=>val(BigInt(x))+W(s,i+3)<=s))throw Error('phase');
 q=M[s].map(row=>row.reduce((x,a,i)=>x+a*q[i],0)%16);r++;if(r>8)throw Error('phase cycle');
 }while(r%2||q.join()!=v.join());
 if(r!==8)throw Error('cycle phase');
 return {c,k0,period:r};
}
if(typeof process!=="undefined"&&process.argv[1])console.log(JSON.stringify({proof:prove(),literal:literal(),additional:[twoPhase(5,6),twoPhase(9,7)]}));
