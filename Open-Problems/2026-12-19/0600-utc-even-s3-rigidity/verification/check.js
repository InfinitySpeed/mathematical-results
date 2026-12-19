
const mod=(a,n)=>(a%n+n)%n;
const tris=n=>{let T=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)T.push([a,b,c]);return T;};
const ud=(a,b,n)=>mod(a-b,n)===1||mod(b-a,n)===1;
const noSide=(T,n)=>T.every((x,i)=>T.every((y,j)=>i===j||!ud(x,y,n)));
function conflict(A,B,n){
 const C=A.filter(x=>B.includes(x));if(C.length!==1)return false;
 const [a,b]=A.filter(x=>x!==C[0]),[c,d]=B.filter(x=>x!==C[0]);
 return (a<c&&c<b)!==(a<d&&d<b);
}
function conflictArc(A,B,n){
 const V=A.map(a=>B.includes(a));
 if(V.filter(Boolean).length!==1)return false;
 const u=A[V.indexOf(true)], Fa=A.filter(x=>x!==u),Fb=B.filter(x=>x!==u);
 const E=Fa.map(a=>[a,0]).concat(Fb.map(x=>[x,1])).sort((a,b)=>a[0]-b[0]);return E.every((x,i)=>x[1]!==E[(i+1)%4][1]);
}
const inBook=(T,n,k)=>T.some(x=>x%2===k&&T.includes((x+1)%n));
let counters={literal:[],polygon:[],identity:0};
for(let n of [4,6,8]){
 const all=tris(n),N=all.length,G=all.map((A,i)=>all.reduce((q,B,j)=>q|((i!==j&&!conflict(A,B,n)?1n:0n)<<BigInt(j)),0n));
 const bits=all.map((_,i)=>1n<<BigInt(i)),ind=new Map(bits.map((b,i)=>[b,i]));
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(conflict(all[i],all[j],n)!==conflictArc(all[i],all[j],n))throw Error("conflict");
 let hist={},nodes=0,threshold=n*(n-2)/2-(n===8?1:0);
 function visit(P,A){
   nodes++;
   if(A.length>=threshold){
     let a=A.map(i=>all[i]),z=a.filter(t=>noSide(t,n)).length, flag=+(a.every(T=>inBook(T,n,0))||a.every(T=>inBook(T,n,1)));
     let k=[a.length,z,flag];hist[k]=(hist[k]??0)+1;
   }
   if(!P)return;
   let B=[],C=[],toColor=P,c=0;while(toColor){
    c++;let Q=toColor;while(Q){let q=Q&-Q,i=ind.get(q);B.push(i);C.push(c);toColor^=q;Q=(Q^q)&~G[i];}
   }
   for(let j=B.length-1;j>=0;j--){
    if(A.length+C[j]<threshold)return;
    const i=B[j];visit(P&G[i],[...A,i]);P^=bits[i];
   }
 }
 visit((1n<<BigInt(N))-1n,[]);
 let opt=n*(n-2)/2,expected=n===4?1:2;
 if(hist[[opt,0,1]]!==expected||Object.keys(hist).some(k=>+k.split(",")[0]===opt&&k!==[opt,0,1].join()))throw Error(JSON.stringify(hist));
 counters.literal.push({n,nodes,hist});
}
for(let n=6;n<=30;n+=2){
 const all=tris(n),B=all.filter(T=>inBook(T,n,0)),O=all.filter(T=>noSide(T,n));
 if(O.length!==n*(n-4)*(n-5)/6)throw Error('type zero count');
 for(let T of O){
   let a=0,b=0;for(let S of B){a+=+conflict(T,S,n);b+=+conflictArc(T,S,n);}
   if(a!==n-3||a!==b)throw Error('book cost '+[n,T,a,b]);counters.identity++;
 }
 counters.polygon.push([n,B.length,O.length]);
}
console.log(JSON.stringify(counters));

