"use strict";
const text=console.log;
const result=(()=>{
function* parts(n,k,l=1,a=[]){if(k===1){if(n>=l)yield a.concat(n);return}for(let x=l;x*k<=n;x++)yield* parts(n-x,k-1,x,a.concat(x))}function gcd(a,b){return b?gcd(b,a%b):a}let count=0,targets=0,eligible=0,fail=[];for(let k=3;k<=5;k++)for(let n=k;n<=(k===3?65:k===4?40:28);n++){let A=[...parts(n,k)],map=new Map(A.map((a,i)=>[a.join(),i])),rev=A.map(()=>[]),g=A.map(a=>a.reduce(gcd)),odd=A.map(a=>a.filter(x=>x%2).length);for(let u=0;u<A.length;u++)for(let i=0;i<k;i++)if(A[u][i]%2===0)for(let j=0;j<k;j++)if(i!==j){let b=A[u].slice();b[i]/=2;b[j]+=b[i];b.sort((x,y)=>x-y);rev[u].push(map.get(b.join()))}for(let t=0;t<A.length;t++){if(g[t]!==1||odd[t]===0||odd[t]===k)continue;let E=A[t].filter(x=>x%2===0),O=A[t].filter(x=>x%2),e=E.at(-1);let cond=O.includes(e-1)||O.includes(e+1);let more=O.some(o=>{let sum=o+E.reduce((a,b)=>a+b,0),h=E.length+1;for(let E0 of E.slice(0,-1)){if(sum<h*E0-1)return false;h--;sum-=E0}let m=o+e,x=1;do{if(x===o||m-x===o)return true;x=2*x%m}while(x!==1);return false});if(!more)continue;eligible++;if(cond)targets++;let seen=new Set([t]),Q=[t];for(let i=0;i<Q.length;i++)for(let v of rev[Q[i]])if(!seen.has(v)){seen.add(v);Q.push(v)}for(let u=0;u<A.length;u++)if(g[u]===1&&odd[u]>=odd[t]){count++;if(!seen.has(u))fail.push([k,n,A[u],A[t]])}}
}return {count,targets,eligible,fail:fail.slice(0,20),nbad:fail.length}

})();
if(result!==undefined) console.log(JSON.stringify(result,(_,v)=>typeof v==="bigint"?String(v):v));
