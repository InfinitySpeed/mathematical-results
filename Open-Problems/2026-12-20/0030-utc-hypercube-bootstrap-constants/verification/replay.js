const a=(()=>{
function assert(x,m){if(!x)throw Error(m);}
function bitcount(z){let a=0;while(z){z&=z-1;a++}return a;}
function model(q,d){let n=q**d,adj=Array.from({length:n},()=>[]);for(let i=0;i<n;i++)for(let k=1;k<n;k*=q){let old=Math.floor(i/k)%q;for(let t=0;t<q;t++)if(t!==old)adj[i].push(i+(t-old)*k);}
return{n,adj};}
function close(q,d,r,mask,async=false){const {n,adj}=model(q,d);for(;;){let x=mask;for(let i=0;i<n;i++)if(!(mask>>i&1)){let z=0;for(let a of adj[i])z+=(async?x:mask)>>a&1;if(z>=r)x|=1<<i;}if(x===mask)return x;mask=x;}}
const literal=[];let instances=0;
for(const [q,d] of [[2,2],[2,3],[2,4],[3,2],[4,2],[5,2]]){let n=q**d,cut=q**(d-2),start=(1<<cut)-1,ct=0;
for(let a=1;a<q;a++)for(let b=1;b<q;b++)for(let old=0;old<cut;old++){let m=start|1<<(a*cut+b*q*cut+old);assert(close(q,d,2,m)===(1<<n)-1,'diagonal sweep');assert(close(q,d,2,m,true)===(1<<n)-1,'async check');ct++}
instances+=ct;literal.push([q,d,ct]);}
const exact=new Map(),table=[];
for(const [q,d] of [[2,0],[2,1],[2,2],[2,3],[2,4],[3,0],[3,1],[3,2],[4,0],[4,1],[4,2]]) {
 let n=q**d;
 for(let r=1;r<=4;r++){let g=Array(n+1).fill(0n);for(let m=0;m<1<<n;m++)if(close(q,d,r,m)===(1<<n)-1)g[bitcount(m)]++;
 const f=(a,b)=>{a=BigInt(a);b=BigInt(b);return g.reduce((z,x,k)=>z+x*a**BigInt(k)*(b-a)**BigInt(n-k),0n);};
 exact.set([q,d,r].join(','),f);
 if((q===2&&d===4)||(q===3&&d===2))table.push([q,d,r,g.map(Number)]);
 }
}
let inequalities=0;
for(let q of [2,3,4])for(let n=1;n<=(q===2?4:2);n++)for(let r=2;r<=4;r++)for(let b=2;b<=6;b++)for(let a=1;a<b;a++){let bn=BigInt(b),f=(d,r)=>exact.get([q,d,r].join(','))(a,b);
 let L=f(n,r),chain=BigInt(a);
 for(let d=0;d<n;d++)chain*=f(d,r-1)**BigInt(q-1);
 assert(L>=chain,'stack chain');
 if(r===2){let z=BigInt(a),t=1;for(let d=0;d<n;d+=2){z*=f(d,1);t+=q**d;}
 assert(L>=z*bn**BigInt(q**n-t),'two-coordinate chain');}
 for(let m=0;m<n;m++){
 let slots=BigInt(q**(n-m)),z=f(m,r),zden=bn**BigInt(q**m),bnum=1n,bden=1n;
 for(let d=m;d<n;d++){bnum*=f(d,r-1)**BigInt(q-1);bden*=bn**BigInt(q**d*(q-1));}
 assert(L*(zden+slots*z)*bden*bden>=slots*z*bnum*bnum*bn**BigInt(q**n),'Paley-Zygmund bound');
 inequalities++;
 }
}
return {literal,instances,inequalities,table};
})();
const b=(()=>{
function table(q,d,r){const n=q**d,pow=Array.from({length:d},(_,j)=>q**j),digits=Array.from({length:n},(_,i)=>pow.map(t=>Math.floor(i/t)%q)),nb=digits.map(x=>digits.flatMap((y,j)=>x.reduce((s,v,k)=>s+(v!==y[k]),0)===1?[j]:[])),out=Array(n+1).fill(0);
for(let z=0;z<(1<<n);z++){let Q=[],L=Array(n).fill(0),has=Array(n).fill(false);for(let i=0;i<n;i++)if(z>>i&1){Q.push(i);has[i]=true;}let k=Q.length;
for(const i of Q)for(const j of nb[i])if(!has[j]&&++L[j]===r){Q.push(j);has[j]=true;}
if(Q.length===n)out[k]++;}
return out;}
const hist=[];for(const [q,d] of [[2,4],[3,2]])for(let r=1;r<=4;r++)hist.push([q,d,r,table(q,d,r)]);
let recurrence=0;for(let q=2;q<=12;q++)for(let r=3;r<=7;r++){const s=2n**BigInt(r-2),t=s/2n;
const a=(BigInt(q-1)**(t-1n))**2n*BigInt(q-1),b=(4n**t*2n**(t-1n))**2n*2n;
if(a!==BigInt(q-1)**(s-1n)||b!==4n**s*2n**(s-1n))throw Error('recurrence');recurrence++;}
return {hist,recurrence};
})();
if(JSON.stringify(a.table)!==JSON.stringify(b.hist))throw Error("histograms disagree");
console.log({a,b});
