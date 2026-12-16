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
const p=n=>c(n)**3n*81n**3n>=64n**3n*3n**BigInt(n);
assert([11,12,13].every(n=>!p(n)),"large base");
const allowed=Array.from({length:10},(_,i)=>i+1).filter(n=>n!==3&&p(n));
assert(JSON.stringify(allowed)==="[2,4,5,6,7,8,9,10]","allowed");
function profile(q){
 let out={};function f(i,n,M,L){if(M**3n*81n**3n<64n**3n*3n**BigInt(n))return;
   if(n%3===0)out[L.join(",")]=M.toString();
   for(let j=i;j<q.length;j++)f(j,n+q[j],M*c(q[j]),[...L,q[j]]);
 }f(0,0,1n,[]);return out;
}
const a=profile(allowed);
let B={},part=0;
function all(n,min,L,P){
 if(n===0){part++;let len=L.reduce((a,b)=>a+b,0);if(P**3n*81n**3n>=64n**3n*3n**BigInt(len))B[L.join(",")]=P.toString();return;}
 for(let k=min;k<=Math.min(n,10);k++)if(k!==3)all(n-k,k,[...L,k],P*c(k));
}
// Every allowed factor is at most 2/3^(2/3). Seven such factors fall below 64/81.
assert(2n**21n*81n**3n<64n**3n*3n**14n,"max factors");
for(let k of allowed)assert(c(k)**3n*9n<=8n*3n**BigInt(k),"largest factor");
for(let n=0;n<=60;n+=3)all(n,2,[],1n);
const sorted=o=>JSON.stringify(Object.entries(o).sort());
assert(sorted(a)===sorted(B),"partition replay");
const Q=Object.entries(a).sort((a,b)=>a[0].length-b[0].length);
const specs={2:[2],3:[3],4:[4],6:[3,3],7:[3,4],9:[3,3,3]};
function make(C,t,d){
 let sizes=[],bridges=[],o=0;
 for(let m of C){
   sizes.push(...specs[m]);
   if(m===6||m===7||m===9)bridges.push([o,o+3]);
   if(m===9)bridges.push([o,o+6]);
   o+=m;
 }
 assert((3*t+d-o)%3===0,"triangle remainder");
 while(o<3*t+d){sizes.push(3);o+=3;}
 assert(o===3*t+d,"bad order");
 const blocks=[],adj=Array(o).fill(0);let i=0;
 for(let s of sizes){
   let L=Array.from({length:s},(_,j)=>i+j);i+=s;blocks.push(L);
   for(let x of L)for(let y of L)if(x!==y)adj[x]|=1<<y;
 }
 for(let [x,y] of bridges){adj[x]|=1<<y;adj[y]|=1<<x;}
 const marked=new Set(bridges.flat()),active=new Set;
 for(let L of blocks){let q=L.filter(x=>!marked.has(x));assert(q.length>=2,"free pair");active.add(q[0]);}
 let lists=[[],[]];
 function fill(k,mask,sum){
   if(k===blocks.length){lists[sum].push(mask);return;}
   for(let i of blocks[k])if(!(adj[i]&mask))fill(k+1,mask|1<<i,sum^+active.has(i));
 }fill(0,0,0);
 return {sizes,bridges,blocks,adj,lists};
}
let stats={families:0,tSets:0,parityDirect:0,transversals:0,coreLiteral:0};
function comb(n,k,at,mask,f){if(!k){f(mask);return;}for(let i=at;i<=n-k;i++)comb(n,k-1,i+1,mask|1<<i,f);}
const pc=v=>{let k=0;for(;v;v&=v-1)k++;return k};
for(const [d,cs] of [[1,[[4],[2,2]]],[2,[[2],[6,2],[2,2,2,2],[4,2,2],[4,4]]],[3,Q.map(([x])=>x?x.split(",").map(Number):[])]]) {
 for(let C of cs)for(let t of [5,6]){
   const G=make(C,t,d),{sizes,adj,lists,bridges}=G,n=adj.length,r=sizes.length;
   assert(r>=t,"insufficient blocks");
   const T=4**d*3**(t-d);
   const full=lists[0].length+lists[1].length;
   if(r===t){assert(full===T&&!bridges.length&&sizes.every(x=>x===3||x===4),"incorrect equality");}
   else assert(Math.min(lists[0].length,lists[1].length)<T,"missing strict");
   const cover=[new Set,new Set];
   for(let b=0;b<2;b++)for(let m of lists[b])for(let s=m;s;s=(s-1)&m)if(pc(s)===t)cover[b].add(s);
   comb(n,t,0,0,m=>{
      let ok=true;for(let i=0;i<n;i++)if((m>>i&1)&&(adj[i]&m)){ok=false;break;}
      for(let b=0;b<2;b++)if(r>t){assert(cover[b].has(m)===ok,"parity coverage");if(ok)stats.parityDirect++;}
      if(ok)stats.tSets++;
   });
   const core=C.reduce((a,b)=>a+b,0);
   if(t===5&&core){
     let out=0;
     for(let m=0;m<2**core;m++){
       let ok=true;for(let i=0;i<core;i++)if(m>>i&1){if(adj[i]&m){ok=false;break;}}else if(!(adj[i]&m)){ok=false;break;}
       if(ok)out++;
     }
     assert(out===Number(C.reduce((a,b)=>a*c(b),1n)),"literal maximal core");
     assert(out*3**((n-core)/3)===full,"product");stats.coreLiteral+=2**core;
   }
   stats.families++;stats.transversals+=full;
 }
}
return {allowed,part,profiles:a,stats};
})(),null,2));
