console.log(JSON.stringify((function(){

const assert=(x,m)=>{if(!x)throw Error(m)};
const pow=(a,b)=>BigInt(a)**BigInt(b);
function c(n){
 if(n<=5)return BigInt(n);
 const s=(n-n%3)/3;
 if(n%3===0)return 2n*pow(3,s-1)+pow(2,s-1);
 if(n%3===1)return pow(3,s)+pow(2,s-1);
 return 4n*pow(3,s-1)+3n*pow(2,s-2);
}

const den=3n**16n,lim=256n**3n,good=(n,m)=>m**3n*den>=lim*3n**BigInt(n);
assert([17,18,19].every(n=>!good(n,c(n))),"cut tails");
const sizes=[...Array(16)].map((_,i)=>i+1).filter(i=>i!==3&&good(i,c(i)));
let q=0;while(2n**BigInt(3*q)*den>=lim*3n**BigInt(2*q))q++;
for(let k of sizes)assert(c(k)**3n*9n<=8n*3n**BigInt(k),"ratio max");
let A={},B={};
function queue(i,n,M,L){if(!good(n,M))return;
 if(n%3===1)A[L.join(",")]=M.toString();
 for(let j=i;j<sizes.length;j++)queue(j,n+sizes[j],M*c(sizes[j]),[...L,sizes[j]]);
}queue(0,0,1n,[]);
let visited=0;
function enumByNumber(lo,k,n,M,L){if(!k){visited++;if(n%3===1&&good(n,M))B[L.join(",")]=M.toString();return;}for(let j=lo;j<=16;j++)if(j!==3)enumByNumber(j,k-1,n+j,M*c(j),[...L,j]);}
for(let k=0;k<q;k++)enumByNumber(1,k,0,1n,[]);
assert(JSON.stringify(Object.entries(A).sort())===JSON.stringify(Object.entries(B).sort()),"full replay +4");
const at16=[];
let cyclePath=[];
for(let ring of [false,true]){
 let k=0;
 for(let x=0;x<65536;x++){
  const y=((x<<1)&65535)|(ring?x>>15:0),z=(x>>1)|(ring?(x&1)<<15:0);
  if(!(x&y)&&((x|y|z)===65535))k++;
 }
 cyclePath.push(k);assert(k<256,"deg2");
}
for(let k of Object.keys(A)){
 let parts=k.split(",").map(Number),m=parts.reduce((a,b)=>a+b,0),U=Number(A[k]);
 if(m<16){
    let s=(m-4)/3,W=[-1,7,25,80][s];if(s<1)continue;
    assert((U+2*W)*3**((16-m)/3)<768,"phase gap");
 }else if(parts.length>1){
    for(let i of parts)assert([2,4,6].includes(i),"wrong m16 profile");
    assert(U===256,"wrong m16 cap");
 }else assert(U===259&&259+2*(191+63)===767,"strict split");
}
return {A,q,visited,cyclePath};
})(),null,2));
