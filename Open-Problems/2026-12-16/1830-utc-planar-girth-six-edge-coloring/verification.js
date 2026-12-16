
function comps(n,E){let a=Array.from({length:n},(_,i)=>i), f=i=>a[i]===i?i:(a[i]=f(a[i]));for(let [x,y] of E)a[f(x)]=f(y);let c=new Map;for(let i=0;i<n;i++){let x=f(i);if(!c.has(x))c.set(x,[0,0]);c.get(x)[0]++}for(let [x] of E)c.get(f(x))[1]++;return [...c.values()]}
const incident=(e,v)=>e[0]===v||e[1]===v;
function cert(n,E){if(E.length%2===0)return true;for(let v=0;v<n;v++){let A=E.map((e,i)=>incident(e,v)?i:-1).filter(i=>i>=0);for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)for(let k=j+1;k<A.length;k++){let X=new Set([A[i],A[j],A[k]]);if(comps(n,E.filter((_,t)=>!X.has(t))).every(x=>x[1]%2===0))return true;}}return false;}
function orient(n,E){let d=Array(n).fill(0);function f(i){if(i===E.length)return d.every(x=>x!==1);let [u,v]=E[i];d[u]++;if(f(i+1))return true;d[u]--;d[v]++;let b=f(i+1);d[v]--;return b;}return f(0)}
function pm(n,E){function f(s){if(!s)return true;let u=31-Math.clz32(s&-s);return E.some(([a,b])=>{if(b===u)[a,b]=[b,a];return a===u&&(s>>b&1)&&f(s^(1<<a)^(1<<b));});}return f((1<<n)-1);}

function alt(n,E){let cs=comps(n,E);if(cs.length!==1)throw Error('disc');if(E.length%2===0)return true;
 for(let v=0;v<n;v++){let A=E.filter(e=>!incident(e,v));let used=Array.from({length:n},(_,i)=>i), f=i=>i===used[i]?i:(used[i]=f(used[i]));for(let [x,y] of A)used[f(y)]=f(x);let c=new Map;for(let i=0;i<n;i++)if(i!==v)c.set(f(i),[0,0]);for(let [x] of A)c.get(f(x))[1]++;for(let [x,y] of E)if(x===v||y===v)c.get(f(x===v?y:x))[0]++;
 if([...c.values()].reduce((a,[d,e])=>a+d-e%2,0)>=3)return true;
 }return false;
}
function ob(n,E){let F=E.filter((e,j)=>comps(n,E.filter((_,i)=>i!==j)).length===1),used=Array.from({length:n},(_,i)=>i),f=i=>i===used[i]?i:(used[i]=f(used[i]));let d=Array(n).fill(0);for(let [x,y] of F){used[f(y)]=f(x);d[x]++;d[y]++;}if(d.some(x=>x!==0&&x!==2))return false;
 let c=new Map;for(let i=0;i<n;i++)if(d[i])c.set(f(i),(c.get(f(i))??0)+1);if([...c.values()].some(x=>x%2===0))return false;
 let s=0;for(let i=0;i<n;i++)if(!d[i])s|=1<<i;
 function match(s){if(!s)return true;let u=31-Math.clz32(s&-s);return E.some(([a,b])=>{if(b===u)[a,b]=[b,a];return a===u&&(s>>b&1)&&match(s^(1<<a)^(1<<b));});}return match(s);
}
let count=[0,0,0,0,0,0];
for(let [n,b] of [[4,3],[5,2],[6,2]]){let A=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)A.push([i,j]);for(let z=0;z<b**A.length;z++){let q=z,E=[];for(let t of A){for(let k=q%b;k>0;k--)E.push(t);q=Math.floor(q/b);}if(comps(n,E).length!==1)continue;let c=cert(n,E);if(c!==alt(n,E)||(E.length%2&&c===ob(n,E)))throw Error('classification');if(c!==orient(n,E))throw Error(JSON.stringify(E));count[0]++;count[c?1:2]++;if(E.length===n-1&&E.length%2){count[3]++;if(c===pm(n,E))throw Error("tree");}if(E.length%2&&E.every((_,j)=>comps(n,E.filter((_,i)=>i!==j)).length===1)&&E.length!==n){count[4]++;if(!c)throw Error("bridgeless");}if(E.length%2&&E.length===n&&E.every((_,j)=>comps(n,E.filter((_,i)=>i!==j)).length===1)){count[5]++;if(c)throw Error("cycle");}}}

function prism(n,m,t){
 let base=[],a=[];for(let i=0;i<2*n;i++)a.push([]);const add=(u,v)=>{a[u].push(v);a[v].push(u);base.push([u,v]);}, sub=(u,v)=>{let x=a.length;a.push([]);add(u,x);add(x,v);};
 let H=Array.from({length:n},(_,i)=>[i,(i+n-1)%n]);
 for(let i=0;i<n;i++){let j=(i+1)%n;sub(i,n+i);if(m>>i&1){sub(i,j);H.push([i,n])}else add(i,j);
 if(t>>i&1){sub(n+i,n+j);H.push([i,n+1])}else add(n+i,n+j);}
 let g=Infinity;for(let [x,y] of base){let q=[x],d=new Int32Array(a.length).fill(-1);d[x]=0;for(let i=0;i<q.length;i++){let u=q[i];for(let v of a[u])if(d[v]<0&&!(u===x&&v===y)){d[v]=d[u]+1;q.push(v)}}if(d[y]>=0)g=Math.min(g,d[y]+1);}
 function color(){let s=new Int32Array(a.length), used=new Uint8Array(base.length);
  function r(k){if(k===base.length)return true;let q=-1,L=8;for(let i=0;i<base.length;i++)if(!used[i]){let [x,y]=base[i],v=7&~(s[x]|s[y]),n=(v&1)+((v>>1)&1)+(v>>2);if(!v)return false;if(n<L){q=i;L=n;}}let [x,y]=base[q],v=7&~(s[x]|s[y]);used[q]=1;while(v){let b=v&-v;v^=b;s[x]^=b;s[y]^=b;if(r(k+1))return true;s[x]^=b;s[y]^=b;}used[q]=0;return false;}
 return r(0);}
 return {g,H,pass:cert(n+2,H),colored:color()};
}
let pcounts={};
for(let n=6;n<=22;n++){let st=[0,0,0,0,0];for(let j=0;j<20;j++){let mask=2**n-1,m=(Math.imul(n*223+j*11,2654435761)>>>0)&mask,t=j===0?0:((Math.imul(n*391+j*17,1597334677)>>>0)&mask);if(j===0)m=0;if(j===1){m=3;t=0;}let {g,H,pass,colored}=prism(n,m,t);if(g<6||!colored)throw Error(JSON.stringify([n,j,g,colored]));st[0]++;st[1]+=g===6;st[2]+=pass;st[3]+=!pass;if((n%2===1)&&j===1){st[4]++;if(g!==6||!pass)throw Error("family");}}pcounts[n]=st;}

console.log(JSON.stringify({count,pcounts}));
