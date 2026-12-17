
function host(n,j,k){let E=[],N=2*n,unique=new Set;
 const add=(a,b)=>{if(a>b)[a,b]=[b,a];let id=a*N+b;if(!unique.has(id)){unique.add(id);E.push([a,b]);}};
 for(let i=0;i<n;i++){add(i,(i+j)%n);add(i+n,(i+k)%n+n);add(i,i+n);}
 let G=Array.from({length:N},()=>[]);for(let [z,[a,b]] of E.entries())G[a].push([b,z,0]),G[b].push([a,z,1]);
 return {E,G,N};
}
function cycles(H){let {G,N}=H,C=[];
 for(let s=0;s<N;s++){let V=[s],M=new Set([s]);function dfs(u,U){
 if(V.length===5){let t=G[u].find(([v])=>v===s);if(t&&V[1]<u)C.push({V:[...V],U:[...U,t.slice(1)]});return;}
 for(let [v,e,o] of G[u])if(v>s&&!M.has(v)){M.add(v);V.push(v);dfs(v,[...U,[e,o]]);V.pop();M.delete(v);}
 }dfs(s,[]);}
 return C;
}
function exact(C,m){let best=-1,Sol=[],ori=Array(m).fill(-1),S=[];
 function go(i){if(S.length+C.length-i<=best)return;if(i===C.length){best=S.length;Sol=ori.slice();return;}
 for(let s=0;s<2;s++){let D=[],ok=true;for(let [e,o] of C[i].U){let v=o^s;if(ori[e]<0){D.push(e);ori[e]=v;}else if(ori[e]!==v){ok=false;break;}}
 if(ok){S.push(i);go(i+1);S.pop();}for(let e of D)ori[e]=-1;
 }go(i+1);
 }go(0);
 return {best,Sol};
}
function orientCount(C,O){return C.filter(({U})=>[0,1].some(s=>U.every(([e,o])=>O[e]===(o^s)))).length;}
function brute(C,m){let best=0;let U=C.map(({U})=>{let M=0,T=0;for(let [e,o] of U){M|=1<<e;T|=o<<e;}return [M,T];});
for(let i=0;i<2**m;i++){let h=0;for(let [M,T] of U){let z=i&M;if(z===T||z===(M^T))h++;}best=Math.max(best,h);}
return best;}
const f=n=>Math.floor(2*n/3)-Number(n%6===2||n%6===3);
let small={};for(let [n,j,k] of [[3,1,1],[5,1,2],[10,1,2]]){
 const H=host(n,j,k),C=cycles(H),R=exact(C,H.E.length);R.Sol=R.Sol.map(x=>Math.max(0,x));
 if(orientCount(C,R.Sol)!==R.best)throw Error('witness small');
 if(n<=5&&brute(C,H.E.length)!==R.best)throw Error('brute small');
 small[n]={...R,cycles:C.length};
}
text({small});

function compatible(a,b,d){return !a||!b||(d===1?a===b:a===-b);}
function dp(n,w=Array(n).fill(1),choices=Array.from({length:n},()=>[0,-1,1])){
 let best=-1,count=0n;
 for(let a of choices[0])for(let b of choices[1])if(compatible(a,b,1)){
  let Q=new Map([[3*(a+1)+b+1,[(a?w[0]:0)+(b?w[1]:0),1n]]]);
  for(let i=2;i<n;i++){let R=new Map;
   for(let [key,[x,z]] of Q){let s=Math.floor(key/3)-1,t=key%3-1;
    for(let v of choices[i])if(compatible(s,v,2)&&compatible(t,v,1)){let u=3*(t+1)+v+1,y=x+(v?w[i]:0),old=R.get(u);if(!old||y>old[0])R.set(u,[y,z]);else if(y===old[0])old[1]+=z;}
   }Q=R;
  }
  for(let [key,[x,z]] of Q){let s=Math.floor(key/3)-1,t=key%3-1;if(!compatible(s,a,2)||!compatible(t,a,1)||!compatible(t,b,2))continue;
    if(x>best){best=x;count=z;}else if(x===best)count+=z;
  }
 }
 return [best,count];
}
function coeff(n,k){if(k<0||n<k)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n+1-i)/BigInt(i);return v;}
function count(n,h){let z=n-h,s=0n;
 for(let r=1;r<=Math.min(h,z);r++){let a=coeff(r,h-r), b=0n;
  if(r===z)b=r%2?0n:2n;
  else for(let j=1;j<=Math.min(r,z-r);j++)b+=coeff(r,j)*coeff(z-r-1,j-1)*2n**BigInt(j);
  let u=BigInt(n)*a*b;if(u%BigInt(r))throw Error('cyclic anchoring');
  s+=u/BigInt(r);
 }
 return s;
}
function witness(n){
 let r=Math.floor(n/3),L=Array(r).fill(2),G=Array(r).fill(1);
 if(n%3===0&&r%2){L[r-1]=1;G[r-1]=2;}
 if(n%3===1)G[r-1]=2;
 if(n%3===2){if(r%2){L.push(1);G.push(1);}else G[r-1]=3;}
 let W=[],s=1;
 for(let i=0;i<L.length;i++){W.push(...Array(L[i]).fill(s),...Array(G[i]).fill(0));s=-s;}
 if(W.length!==n||W.filter(Boolean).length!==f(n)||W.some((a,i)=>!compatible(a,W[(i+1)%n],1)||!compatible(a,W[(i+2)%n],2)))throw Error('construction');
 let H=host(n,1,2),C=cycles(H),O=Array(H.E.length).fill(-1),E=new Map(H.E.map(([a,b],i)=>[a*2*n+b,i]));
 for(let i=0;i<n;i++)if(W[i]){
  let j=(i+1)%n,k=(i+2)%n,A=[i,j,k,n+k,n+i];if(W[i]<0)A.reverse();
  for(let h=0;h<5;h++){let a=A[h],b=A[(h+1)%5],z=+(a>b),t=E.get(Math.min(a,b)*2*n+Math.max(a,b));if(O[t]!==-1&&O[t]!==z)throw Error('physical conflict');O[t]=z;}
 }
 O=O.map(a=>Math.max(0,a));if(orientCount(C,O)!==f(n))throw Error('literal full witness');
}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
function recipe(n,j,k){let u=n/gcd(n,j),v=n/gcd(n,k),r=(2*j-k+n)%n===0||(2*j+k)%n===0,s=(2*k-j+n)%n===0||(2*k+j)%n===0;
 if(r||s){let d=gcd(gcd(n,j),k),m=n/d;return d*(small[m]?.best??f(m));}
 return (u===5?n/5:0)+(v===5?n/5:0);
}
let grids=0;for(let n=3;n<=48;n++)for(let j=1;2*j<n;j++)for(let k=j;2*k<n;k++){
 let H=host(n,j,k),C=cycles(H),u=n/gcd(n,j),v=n/gcd(n,k),r=(2*j-k+n)%n===0||(2*j+k)%n===0,s=(2*k-j+n)%n===0||(2*k+j)%n===0;
 let predicted=(u===5?n/5:0)+(v===5?n/5:0)+n*(+r+ +s);
 if(C.length!==predicted)throw Error('classification '+[n,j,k,C.length,predicted]);
 let d=gcd(gcd(n,j),k);
 if(n<=13&&exact(C,H.E.length).best!==recipe(n,j,k))throw Error('exact direct '+[n,j,k,d]);
 grids++;
}
for(let n=6;n<=120;n++){let [z,c]=dp(n);if(z!==f(n)||c!==count(n,z))throw Error('cycle formula '+n);witness(n);}
text({grids,DP:115,witnesses:115});

function weightCheck(){
 let state=87302,rand=n=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return Math.floor(state*n/4294967296);};
 let tried=0;
 for(let n=6;n<=10;n++){
  let {E,G}=host(n,1,2),C=Array.from({length:n},(_,i)=>{let a=(i+1)%n,b=(i+2)%n,V=[i,a,b,b+n,i+n];
   return V.map((v,j)=>G[v].find(([u])=>u===V[(j+1)%5]).slice(1));});
  for(let t=0;t<24;t++){
   let base=E.map(()=>rand(6)<2?rand(2):-1),w=C.map(()=>1+rand(40));
   let choices=C.map(V=>[0,...[1,-1].filter(s=>V.every(([e,o])=>base[e]<0||base[e]===(o^+(s<0))))]);
   let [val]=dp(n,w,choices),best=0;
   function rec(i,S){if(i===n){best=Math.max(best,S);return;}rec(i+1,S);
    for(let s=0;s<2;s++){let D=[],ok=true;for(let [e,o] of C[i]){let z=s^o;if(base[e]<0){D.push(e);base[e]=z;}else if(base[e]!==z){ok=false;break;}}
     if(ok)rec(i+1,S+w[i]);for(let e of D)base[e]=-1;
    }
   }rec(0,0);if(val!==best)throw Error('weighted pins');tried++;
  }
 }return tried;
}
text({weightedAndPinned:weightCheck()});
