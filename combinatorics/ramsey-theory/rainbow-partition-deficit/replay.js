const result=(()=>{
const C=(n,k)=>{if(k<0||k>n)return 0n;let f=1n;for(let i=1;i<=k;i++)f=f*BigInt(n+1-i)/BigInt(i);return f;};
const ax=(x,msg)=>{if(!x)throw Error(msg);};
const m0=128n;
ax(2n*(2n*m0+1n)*(m0+1n)*9n**m0<10n**m0,"tail base");
ax(9n*(2n*m0+3n)*(m0+2n)<10n*(2n*m0+1n)*(m0+1n),"tail ratio");
ax((m0+1n)**12n*128n**m0<225n**m0,"growth base");
ax((m0+2n)**12n*128n<(m0+1n)**12n*225n,"growth ratio");
ax(2n**(3n*m0-6n)*4n**m0>15n**m0,"simple binomial");
let gates=[];
for(let m=34;m<128;m++)if(m!==35&&m!==36){
 const h=Math.floor(2*m/3),l=Math.floor(m/2);
 // Independent factorial-scaled rational sums: common denominator choose(3m,m).
 const B=C(2*m-1,m), D=C(3*m,m);
 let P=0n,S=0n;for(let a=1;a<=h;a++){S+=C(2*m,a);if(a<=l)P+=C(3*m,m+a);}
 const U=[C(2*m-2,m-1)/2n,C(2*m-l-1,m-l),C(2*m-h,m-h)].reduce((a,b)=>a<b?a:b);
 const denom=2n*B-BigInt(m+1)*S;
 ax(P*B*BigInt(m+1)<denom*U*D,"finite m="+m);
 gates.push(m);
}
const pc=n=>n===0?0:1+pc(n&(n-1));
const testPalette=(x,m)=>{let n=m;let labs=[];for(let p=2;p<=n;p++){while(n%p===0){if(x%p!==0)return labs.join("")+":"+(p<=3?0:((x%p===1||x%p===p-1)?1:2));x/=p;n/=p;labs.push(p+",");}}throw Error("zero residue");};
let covers=0, splits=0, edges=0, actual=[];
for(let m=2;m<=9;m++){
 const N=(1<<(2*m))-1;let masks=Array.from({length:N+1},(_,x)=>x), sizes=masks.map(pc), layer=Array.from({length:2*m+1},(_,a)=>masks.filter(x=>sizes[x]===a));
 const col=x=>sizes[x]===m?"M"+Math.min(x,N^x):testPalette(sizes[x]%m,m);
 const K=masks.map(x=>!x||x===N?"":col(x));
 for(let x=1;x<N;x++){ax(K[x]===K[N^x],"bipartition");let y=(N^x);for(let z=(y-1)&y;z;z=(z-1)&y)if(z<(y^z)&&x<z){
   splits++;ax(K[x]===K[z]||K[x]===K[y^z]||K[z]===K[y^z],"rainbow");
 }}
 const cls=new Set(K.slice(1,N));actual.push([m,cls.size,cls.size-Number(C(2*m-1,m))]);
 for(let a=1;a<=Math.floor(2*m/3);a++){
   for(let p=0;p<Math.min(33,layer[a].length);p++){
     const A=layer[a][p], row=layer[m-a].filter(b=>(b&A)===0);
     ax(BigInt(row.length)===C(2*m-a,m-a),"row neighbours");covers+=row.length;
     let adj=layer[a].find(x=>pc(x^A)===2), U=A|adj, seen=new Set;
     for(let q of row)if((q&U)===0){seen.add(Math.min(A|q,N^(A|q)));seen.add(Math.min(adj|q,N^(adj|q)));edges++;}
     let target=2n*C(2*m-a-1,m-a);if(a===1)target/=2n;
     ax(BigInt(seen.size)===target,"distinct pair count");
   }
 }
}
return {gates:gates.length,tail:5,covers,splits,edges,actual};
})();
const expected={"gates":92,"tail":5,"covers":1429309,"splits":72466584,"edges":810377,"actual":[[2,4,1],[3,11,1],[4,37,2],[5,128,2],[6,464,2],[7,1718,2],[8,6438,3],[9,24312,2]]};
if(JSON.stringify(result)!==JSON.stringify(expected))throw Error('replay differs');
console.log(JSON.stringify(result,null,2));
