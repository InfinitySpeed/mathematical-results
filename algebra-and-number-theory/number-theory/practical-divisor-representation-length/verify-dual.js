"use strict";
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let r=a%b;a=b;b=r;}return a;}
class Q{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0){a=-a;b=-b;}let d=gcd(a,b);this.a=a/d;this.b=b/d;}add(o){return new Q(this.a*o.b+o.a*this.b,this.b*o.b);}sub(o){return this.add(new Q(-o.a,o.b));}mul(o){return new Q(this.a*o.a,this.b*o.b);}inv(){return new Q(this.b,this.a);}eq(o){return this.a===o.a&&this.b===o.b;}}
let dualCases=0,dualCols=0,intervalChecks=0,profiles=0,matrices=0,terms=0;
for(let J of [5,8,12,20,40,60])for(let base of [2,3,4,5,9,17,33,65,129,257]){
 let q=new Q(base-1,base),b=[],w=[];for(let i=0;i<J;i++)b.push(new Q(base+i,1));
 for(let j=0;j<J;j++){let t=b[j].inv();if(j)t=t.sub(q.mul(b[j-1].inv()));if(t.a<0n)throw Error("negative dual");w.push(t);}
 let s=new Q(0);for(let i=0;i<J;i++){s=s.mul(q).add(w[i]);if(!b[i].mul(s).eq(new Q(1)))throw Error("dual column");dualCols++;}
 dualCases++;
}
function divs(n,unit){let a=[];for(let d=1;d<=n;d++)if(n%d===0&&(!unit||gcd(BigInt(d),BigInt(n/d))===1n))a.push(d);return a;}
function knap(n,d){let a=new Uint16Array(n+1);a.fill(65535);a[0]=0;let paths=Array(n+1).fill(null);paths[0]=[];for(let x of d)for(let j=n;j>=x;j--)if(a[j-x]+1<a[j]){a[j]=a[j-x]+1;paths[j]=paths[j-x].concat([x]);}return {a,paths};}
for(let n=2;n<=600;n++)for(let unit of [false,true]){
 let d=divs(n,unit),{a,paths}=knap(n,d);if(a.includes(65535))continue;let k=Math.max(...a);
 for(let scale of [2,3,5]){
  let thresholds=[],v=n;while(v>=1){thresholds.push(v);v=Math.floor(v/scale);}if(thresholds.at(-1)!==1)thresholds.push(1);
  let J=thresholds.length,mp=new Map();
  for(let m=1;m<=n;m++){
   let den=paths[m].map(x=>n/x),rho=Array(J).fill(0);
   for(let x of den){let j=0;while(j+1<J&&x<=thresholds[j+1])j++;rho[j]++;terms++;}
   let key=rho.join(",");if(!mp.has(key))mp.set(key,[]);mp.get(key).push(m);
  }
  let e=[...mp.entries()].sort((a,b)=>b[1].length-a[1].length)[0],rho=e[0].split(",").map(Number),M=e[1].length;profiles++;
  for(let j=0;j<J;j++){
   let T=thresholds[j],count=1n;for(let i=j;i<J;i++){let D=d.filter(x=>x<=thresholds[i]).length;count*=BigInt(D)**BigInt(rho[i]);}
   let cap=Math.floor(k*n/T)+1;
   if(count*BigInt(cap)<BigInt(M))throw Error("profile entropy");
   let byPart=new Map();
   for(let m of e[1]){
    let s=paths[m].filter(x=>n/x<=T).reduce((s,x)=>s+x,0);
    if(m<s||m-s>k*n/T)throw Error("residual");
    byPart.set(s,(byPart.get(s)||0)+1);
   }
   if(BigInt(byPart.size)>count||Math.max(...byPart.values())>cap)throw Error("fiber cap");
   intervalChecks++;
  }
 }
 matrices++;
}
console.log(JSON.stringify({dualCases,dualCols,matrices,profiles,intervalChecks,terms}));
