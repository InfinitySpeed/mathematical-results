
function count(n,doub){
 let a=new Map([["0:U",1n]]),out=[1n],states=[1];
 for(let k=1;k<=n;k++){out[k]=[...a.values()].reduce((s,c)=>s+c,0n);states[k]=a.size;if(k===n)break;
 const b=new Map;
 function add(f,w,c){const key=f+":"+w;b.set(key,(b.get(key)||0n)+c)}
 for(const [key,c] of a){const [f,w]=key.split(":");
 if(!doub||f!=="X")add("0",w,c);
 const first=w.indexOf("A"), prev=f==="0"?-1:first;
 for(let j=0;j<w.length;j++){
  const asc=j>prev,w2=w.slice(0,j).replaceAll("A","")+"A"+w.slice(j+1)+(asc?"U":"");
  const block=doub&&(f==="X"||(f==="0"?first>=0&&j>first:j>prev));
  add(block?"X":"1",w2,c);
 }}
 a=b;
 }return {out,states}
}
function raw(n){const nums=Array.from({length:4},()=>Array(n+1).fill(0));
function descend(a,up,flags){nums[0][a.length]++;if(!(flags&1))nums[1][a.length]++;if(!(flags&2))nums[2][a.length]++;if(!flags)nums[3][a.length]++;if(a.length===n)return;
 for(let x=0;x<=up+1;x++){let q=flags;
  for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)for(let k=j+1;k<a.length;k++){
   if(a[i]<a[j]&&a[j]<a[k]){if(x===a[j])q|=1;if(x===a[i])q|=2;}
  }
  if(q!==3)descend(a.concat(x),up+(a.at(-1)<x),q)
 }}
 descend([0],0,0);return nums
}
const c=count(36,false),d=count(36,true),raws=raw(11);
let compare=0;for(let i=1;i<=11;i++){if(c.out[i]!==BigInt(raws[1][i])||d.out[i]!==BigInt(raws[3][i]))throw Error("literal count at n="+i);compare+=2}
const publicA=[1,2,5,14,42,133,443,1551,5701,21947,88211],publicB=[1,2,5,13,34,90,244,683,1980,5945,18470];
for(let i=1;i<=11;i++)if(c.out[i]!==BigInt(publicA[i-1])||d.out[i]!==BigInt(publicB[i-1]))throw Error("Table 1");

function comb(a,k,visit){const u=[];function go(j){if(u.length===k){visit(u);return}for(let i=j;i<=a-k+u.length;i++){u.push(i);go(i+1);u.pop()}}go(1)}
function valid(a){let k=0;for(let i=1;i<a.length;i++){if(a[i]<0||a[i]>k+1)return false;k+=a[i-1]<a[i]}
 for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)for(let k=j+1;k<a.length;k++)if(a[i]<a[j]&&a[j]<a[k])
  for(let l=k+1;l<a.length;l++)if(a[l]===a[i]||a[l]===a[j])return false;
 return true
}
function inventory(a){let t=0;for(let i=1;i<a.length;i++)t+=a[i-1]<a[i];let used=new Map;for(let i=0;i<a.length;i++)if(a[i]>0&&!used.has(a[i]))used.set(a[i],i);
 return Array.from({length:t+1},(_,i)=>i+1).filter(x=>!used.has(x)||a.slice(used.get(x)+1).every(y=>y<=x))
}
function macro(a,i,chosen){let z=inventory(a);
 let A=a.concat(chosen.map(j=>z[j-1]),z[i-1]);A=A.concat(inventory(A)[i]);
 let w=inventory(A);
 if(w.length!==z.length||w[i-1]!==A.at(-1)||!valid(A))throw Error("round");
 return A
}
let replay=0;
for(let q=2;q<=8;q++)for(let i=2;i<=q;i++)for(let t=1;t<=Math.min(3,i-1);t++){
 let start=Array.from({length:2*q},(_,i)=>i%2).concat(i+1),seen=new Set;
 comb(i-1,t,X=>{const mid=macro(start,i,X);comb(i-1,t,Y=>{const fin=macro(mid,i,Y).join(",");if(seen.has(fin))throw Error("duplicate");seen.add(fin);replay++})})
}
let o={literalComparisons:compare,publicComparisons:22,macroReplays:replay,single:c.out.map(String),joint:d.out.map(String),statesAt36:[c.states.at(-1),d.states.at(-1)]};


function decomposition(n){let out=Array.from({length:n+1},(_,i)=>i?1n<<BigInt(i-1):1n);
function C(n,r){let z=1n;for(let i=1;i<=r;i++)z=z*BigInt(n-i+1)/BigInt(i);return z}
for(let q=1;2*q<n;q++){
 let M=new Map;for(let j=0;j<q;j++)M.set("U".repeat(j)+"A"+"U".repeat(q-j),1n);
 for(let d=0;d<=n-2*q-1;d++){
 let t=0n;for(const z of M.values())t+=z;
 for(let k=2*q+1+d;k<=n;k++){let m=k-d-1;out[k]+=t*C(m,2*q)}
 if(d===n-2*q-1)break;
 const N=new Map;
 for(const [w,z] of M){const f=w.indexOf("A");for(let j=0;j<w.length;j++){
  const v=w.slice(0,j).replaceAll("A","")+"A"+w.slice(j+1)+(j>f?"U":"");N.set(v,(N.get(v)||0n)+z)
 }}
 M=N;
 }
}return out}

let v=decomposition(36).map(String);if(v.join()!==o.joint.join())throw Error("decomposition");o.decompositionComparisons=v.length;console.log(JSON.stringify(o,null,2));
