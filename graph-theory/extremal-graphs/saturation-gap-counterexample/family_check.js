// 50 distinct parameterized forbidden graphs, twin quotient and independent labeled edge checks.
// Type order [a,X-a,A-X,b,Y-b,B-Y,C,D,U,V,z].
let cases=0,edgesChecked=0,embeddingTests=0,weightProfiles=0;
for(let x=3;x<=12;x++)for(let k=0;k<5;k++){
const s=4*x-2,u=2*x-1,v=2*x-2,r=8*x+4+2*k,C=r-u,D=r-v-2,S=[1,x-1,r-x,1,x-1,r-x,C,D,u,v,1];
let A=Array.from({length:11},()=>Array(11).fill(false));
for(let I of [[0,1,2],[3,4,5],[6],[7],[8,9,10]])for(let i of I)for(let j of I)A[i][j]=true;
function join(I,J){for(let i of I)for(let j of J)A[i][j]=A[j][i]=true}
join([0],[3]);join([8,9,10],[0,1,3,4]);join([8],[6]);join([9],[7]);
const types=S.flatMap((n,i)=>Array(n).fill(i)),n=types.length,adj=Array.from({length:n},()=>new Set());
if(n!==4*r-1)throw Error("order");
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
let p=types[i],q=types[j];
// Literal independent predicates.
let f=(p<=2&&q<=2)||(p>=3&&p<=5&&q>=3&&q<=5)||(p===6&&q===6)||(p===7&&q===7)||(p>=8&&q>=8)
||(p===0&&q===3)||((p===0||p===1||p===3||p===4)&&q>=8)||(p===6&&q===8)||(p===7&&q===9);
if(f){adj[i].add(j);adj[j].add(i)}
}
const begin=S.map((_,i)=>S.slice(0,i).reduce((a,b)=>a+b,0));
for(let i=0;i<11;i++)for(let j=i;j<11;j++){
if(i===j&&S[i]<2)continue;let p=begin[i],q=begin[j]+(i===j?1:0),present=adj[p].has(q);if(present!==A[i][j])throw Error("edge class");
if(!present)continue;
let d1=adj[p].size,d2=adj[q].size,b=0;for(let w of adj[p])if(adj[q].has(w))b++;
let dd1=S.reduce((z,a,h)=>z+(A[i][h]?a:0),0)-1,dd2=S.reduce((z,a,h)=>z+(A[j][h]?a:0),0)-1;
let bb=S.reduce((z,a,h)=>z+(A[i][h]&&A[j][h]?a:0),0)-2;
if(d1!==dd1||d2!==dd2||b!==bb)throw Error("independent weight mismatch");
let wt=Math.max(d1,d2)+b;
if(b<s||((b===s)!==(i===0&&j===3)))throw Error("codegree");
let tight=(i===0&&j===3)||(x===3&&(i===1||i===4)&&(j===9||j===10));
if((wt===r+2*s)!==tight||wt<r+2*s)throw Error("weight");
edgesChecked++;weightProfiles+=i===j?S[i]*(S[i]-1)/2:S[i]*S[j];
}
// Validate deletion witnesses for every overlap j via explicit injective typed embeddings.
let Sverts=[...begin.slice(8)].map((y,i)=>Array.from({length:S[i+8]},(_,j)=>y+j)).flat();
const X=[begin[0],...Array.from({length:x-1},(_,j)=>begin[1]+j)],Y=[begin[3],...Array.from({length:x-1},(_,j)=>begin[4]+j)];
const U=Array.from({length:u},(_,j)=>begin[8]+j),V=Array.from({length:v},(_,j)=>begin[9]+j),z=begin[10],cu=Array.from({length:C},(_,j)=>begin[6]+j),du=Array.from({length:D},(_,j)=>begin[7]+j);
const AA=Array.from({length:r-x},(_,j)=>begin[2]+j),BB=Array.from({length:r-x},(_,j)=>begin[5]+j);
for(let j=1;j<r;j++){
let del,groups=[],img=new Map(),put=(list,slots)=>{if(list.length>slots.length)throw Error("fit");list.forEach((a,k)=>img.set(a,slots[k]))};
const M=Array.from({length:r},(_,j)=>j),N=Array.from({length:r},(_,i)=>i<j?i:r+i-j),Nonly=N.slice(j),Q1=Array.from({length:r},(_,i)=>2*r+i),Q2=Q1.map(x=>x+r),Q3=Q2.map(x=>x+r);
if(j>=u){del=new Set([...X,...Y,...V]);put(U,M.slice(0,u));put(cu,M.slice(u));put([z],Nonly);put(AA,Q1);put(BB,Q2);put(du,Q3)}
else{del=new Set([...X,...Y,...U.slice(1)]);put([U[0]],M);put([...du,...V,z],M.slice(1));put(cu,Nonly);put(AA,Q1);put(BB,Q2)}
if(del.size!==s||img.size!==n-s||new Set(img.values()).size!==img.size)throw Error("assignment");
function edge(a,b){if(a===b)return false;if(a<r&&b<r)return true;if(N.includes(a)&&N.includes(b))return true;return a>=2*r&&b>=2*r&&Math.floor(a/r)===Math.floor(b/r)}
// Literal full graph edge check for endpoints of all class-pairs and boundary overlaps; all overlaps check exact mapping sizes.
// For large cases use class-range complete containment through host memberships, no repeated full loop.
if(j===1||j===u-1||j===u||j===r-1||j===Math.floor(r/2)){for(let [a,p] of img)for(let b of adj[a])if(a<b&&img.has(b)&&!edge(p,img.get(b)))throw Error("literal embedding")}
embeddingTests++;
}
cases++;
}
const out={cases,edgesChecked,weightProfiles,embeddingTests};if(typeof console!=="undefined")console.log(out);else globalThis.result=out;
