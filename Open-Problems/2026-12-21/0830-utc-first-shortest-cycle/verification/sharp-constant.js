function exact(){
 const M=23, B=Array.from({length:2*M+5},()=>Array(2*M+5).fill(0n));for(let i=0;i<B.length;i++){B[i][0]=B[i][i]=1n;for(let j=1;j<i;j++)B[i][j]=B[i-1][j-1]+B[i-1][j];}
 const F=Array.from({length:M+1},()=>Array(M+1)), T=(a,b)=>a===0||b===0?(a+b===1?1n:0n):BigInt(a)**BigInt(b-1)*BigInt(b)**BigInt(a-1);
 for(let a=0;a<=M;a++)for(let b=0;b<=M;b++){
 if(!a){F[a][b]=[1n];continue;}let out=Array(a+b).fill(0n);
 for(let i=1;i<=a;i++)for(let j=0;j<=b;j++){const v=B[a-1][i-1]*B[b][j]*T(i,j);if(!v)continue;const z=F[a-i][b-j];for(let k=0;k<z.length;k++)out[k+i+j-1]+=v*z[k];}
 F[a][b]=out;
 }
 function rooted(a,b){const v=BigInt(b+2)**BigInt(a)*BigInt(a+2)**BigInt(b);return v-(a&&b?BigInt(a*b)*BigInt(b+2)**BigInt(a-1)*BigInt(a+2)**BigInt(b-1):0n);}
 function coefficients(m){
 const a=m-2,b=m-2,z=Array(a+b+1).fill(0n);
 for(let i=0;i<=a;i++)for(let j=0;j<=b;j++){const v=B[a][i]*B[b][j]*rooted(i,j),f=F[a-i][b-j];for(let k=0;k<f.length;k++)z[k+i+j]+=v*f[k];}return z;
 }
 function literal(m){
 const e=[];const id=i=>i%m<2?0:i+1;
 for(let a=0;a<m;a++)for(let b=0;b<m;b++)if(a>=2||b>=2)e.push([id(a),id(m+b)]);
 const f=Array(2*m-3).fill(0n);let covered=0;
 for(let s=0;s<1<<e.length;s++){const d=Array.from({length:2*m+1},(_,i)=>i);const root=x=>{while(d[x]!==x)x=d[x];return x;};
 let k=0,ok=true;for(let x=s;x;){let i=31-Math.clz32(x&-x);x&=x-1;let a=root(e[i][0]),b=root(e[i][1]);if(a===b){ok=false;break;}d[a]=b;k++;}
 if(ok){f[k]++;covered++;}
 }return [f,covered,1<<e.length];
 }
 const fac=[1n];for(let i=1;i<=(M+2)**2;i++)fac[i]=fac[i-1]*BigInt(i);
 const out=[];for(let m=2;m<=M+2;m++){
  const z=coefficients(m),m2=m*m;const numerator=z.reduce((s,v,k)=>s+4n*v*fac[k+3]*fac[m2-4-k],0n),den=fac[m2];let control=null;
  if(m<=5){const [f,n,ns]=literal(m);if(z.join()!==f.join())throw [m,z,f];control=[n,ns];}
  const scaled=(numerator*BigInt((2*m)**4)*1000000000n/den);
  out.push({m,scaled:Number(scaled)/1e9,control});
 }
 return out;
}
function K(){
 const G=(a,b)=>{while(b){let c=a%b;a=b;b=c;}return a<0n?-a:a;};const rr=(a,b)=>{let g=G(a,b);return[a/g,b/g];};const add=(a,b)=>rr(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);const mult=(a,b)=>rr(a[0]*b[0],a[1]*b[1]);const scale=10n**18n;
 let v=rr(128n,15n),s=[0n,1n]; for(let j=0n;j<24n;j++){s=add(s,v);v=mult(v,rr(j+2n,(j+1n)*(2n*j+7n)));}const upper=add(s,mult(v,[2n,1n])); const floor=a=>(a[0]*scale/a[1]).toString();let I=0,p=1;for(let j=0;j<25;j++){if(j)p*=(-0.5/j);I+=p/(2*j+1);}
 return {lowerFloorScaled:floor(s),upperFloorScaled:floor(upper),erfForm:192-128*Math.sqrt(Math.E)*I};
}
console.log(JSON.stringify({finite:exact(), constant:K()},null,2));
