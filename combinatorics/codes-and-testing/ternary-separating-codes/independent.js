// Independent checker: reconstruct domain bases from actual sets; all ordered permutations.
const A=[0,1,2], domains=[[0],[1],[0,1],[2],[0,2],[1,2],[0,1,2]];
const denom=1000n;
const r=[2034,1691,1639,1204,1390,1192,850];
const weights=[[1000],[1000],[1000,193],[1000],[1000,192],[1000,150],[1000,192,150]];
const basis=domains.map(D=>D.length===1?[a=>1]:D.length===2?[a=>1,a=>+(a===D[1])]:[a=>1,a=>+(a!==0),a=>+(a===2)]);
const ps=[[[[0,0,0],527,1000],[[2,2,2],205,193],[[4,4,6],268,192]],[[[1,1,2],771,1000],[[5,5,6],229,150]],[[[3,3,6],266,1000],[[3,4,5],734,1000]]];
const permutations=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
let check=(x,msg)=>{if(!x)throw Error(msg||"failed")},count=0;
const gcd=(a,b)=>{while(b!==0n){[a,b]=[b,a%b]}return a};
function mul([a,b],[c,d]){let g=gcd(a,d),h=gcd(b,c);return [a/g*(c/h),b/h*(d/g)]}
function pow([a,b],n){let g=gcd(a,b);return [(a/g)**BigInt(n),(b/g)**BigInt(n)]}
for(let anchor of A){
 let q=Array(7).fill(0),prod=[1n,1n];
 for(let [D,p,v] of ps[anchor]){
  for(let permutation of permutations){
   let ds=permutation.map(i=>D[i]), all=domains[ds[0]].filter(x=>domains[ds[1]].includes(x)&&domains[ds[2]].includes(x));
   check(Math.min(...all)===anchor,"intersection");
   let factors=ds.map(i=>{
    if(v===1000)return a=>0;
    let j=basis[i].findIndex((b,j)=>weights[i][j]===v&&domains[i].every(x=>b(x)===+(x>anchor)));
    check(j!==-1,"basis");return basis[i][j];
   });
   for(let x of domains[ds[0]])for(let y of domains[ds[1]])for(let z of domains[ds[2]]){
    count++;
    let t=[x,y,z], sorted=[...t].sort((x,y)=>x-y), f=1-t.reduce((s,x,i)=>s+factors[i](x),0);
    if(sorted[0]===sorted[1]&&sorted[1]!==sorted[2])check(f===0,"separation");
    if(t.every(x=>x===anchor))check(f===1,"anchor");
   }
  }
  D.forEach(i=>q[i]+=p);
  prod=mul(prod,pow([1000n,BigInt(v)],p));
 }
 check(q.reduce((a,b)=>a+b,0)===3000);
 for(let i=0;i<7;i++) if(q[i]){
  let partition=weights[i].reduce((a,b)=>a+b,0);
  let ratio=[BigInt(q[i])*BigInt(partition),BigInt(r[i])*300n];
  prod=mul(prod,pow(ratio,q[i]));
 }
 prod=mul(prod,pow([10000n,25872n],3000));
 check(prod[0]<prod[1],"exact threshold");
 console.log("anchor "+anchor+" verified");
}
console.log("All "+count+" ordered local tuple checks, all basis costs, and three reduced rational products verified.");