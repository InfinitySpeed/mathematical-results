// node verification/positive_coefficients.js
const sum=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n));
function mul(a,b){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;}
function lowerCert(m,r){
 let U=[0n],V=[1n];for(let j=6;j>=1;j--){
 const a=[BigInt(m-2*r+2+3*j),1n], b=[2n*BigInt(j)*BigInt(r-j),4n*BigInt(j)];
 [U,V]=[mul(b,V),sum(mul(a,V),U)];
 }
 const A=sum(mul([BigInt(2*(m+2)-5*r)],V),mul([2n],U));
 if(A.some(a=>a<=0n))throw Error('not a coefficientwise certificate');
 return A.map(String);
}
const rows=[];for(let m=213;m<=217;m++)rows.push([m,lowerCert(m,Math.floor((2*m+11)/5))]);
console.log(JSON.stringify(rows));
const rowsP=[[5,75,80],[6,16,21],[7,212,217],[3,33,38],[4,9,14]],table=[[1n]];
for(let n=1;n<=217;n++)table.push(Array.from({length:n+1},(_,j)=>(table[n-1][j-1]??0n)+(table[n-1][j]??0n)));
const calc=(n,j)=>2n*table[n][j]-table[n].slice(0,j).reduce((a,b)=>a+b,0n);
const cuts=rowsP.map(([a,b,c])=>[a,b,c].map((n,i)=>{const j=Math.floor((2*n+11)/5)-+(i===0),v=calc(n,j);return [n,j,v<0n?-1:v>0n?1:0];}));
if(cuts.some(t=>t.map(x=>x[2]).join()!=='1,-1,1'))throw Error('threshold signs by Pascal');
console.log(JSON.stringify(cuts));
