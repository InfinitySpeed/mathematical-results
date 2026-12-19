const A=(g,i,j)=>((g[i]>>j)&1)!==0;
function graph(n,mask){const g=Array(n).fill(0);let b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,b++)if(mask>>b&1){g[i]|=1<<j;g[j]|=1<<i}return g}
function *perms(a,i=0){if(i===a.length){yield a.slice();return}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];yield*perms(a,i+1);[a[i],a[j]]=[a[j],a[i]]}}
const range=n=>Array.from({length:n},(_,i)=>i);
const edgeCount=g=>g.reduce((s,x)=>{while(x){s++;x&=x-1}return s},0)/2;
function conflict(g,o){let n=o.length,C=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let v=o[i],w=o[j];for(let h=0;h<n;h++)if((h<i&&A(g,o[h],w)&&!A(g,o[h],v))||(h>j&&A(g,v,o[h])&&!A(g,w,o[h]))){C[j]|=1<<i;break}}return C}
function color(C,k,i=0,B=[]){if(i===C.length)return true;for(let c=0;c<Math.min(k,B.length+1);c++){let t=B[c]||0;if(t&C[i])continue;B[c]=t|(1<<i);if(color(C,k,i+1,B))return true;if(t)B[c]=t;else B.pop()}return false}
function pthin(g){let best=g.length;if(best<2)return best;for(const o of perms(range(g.length))){if(o[0]>o.at(-1))continue;let C=conflict(g,o);while(best>1&&color(C,best-1))best--;if(best===1)break}return best}
function literal(g,o,c){for(let i=0;i<o.length;i++)for(let j=i+1;j<o.length;j++)for(let h=j+1;h<o.length;h++){let x=o[i],y=o[j],z=o[h];if(A(g,x,z)&&((c[x]===c[y]&&!A(g,y,z))||(c[y]===c[z]&&!A(g,x,y))))return false}return true}
function clone(g,v,isTrue){let h=g.slice(),n=g.length, newMask=g[v]|(isTrue?1<<v:0);for(let i=0;i<n;i++)if(newMask>>i&1)h[i]|=1<<n;h.push(newMask);return h}
function classes(g,isTrue){let mp=new Map;g.forEach((v,i)=>{const s=v|(isTrue?1<<i:0); if(!mp.has(s))mp.set(s,[]);mp.get(s).push(i)});return [...mp.values()]}
function cotree(g,U=range(g.length)){if(U.length<=1)return U[0];for(let b=0;b<2;b++){let seen=new Set([U[0]]), Q=[U[0]];for(let i=0;i<Q.length;i++)for(const v of U)if(!seen.has(v)&&A(g,Q[i],v)!==Boolean(b)){seen.add(v);Q.push(v)}if(Q.length<U.length){let l=cotree(g,Q),r=cotree(g,U.filter(v=>!seen.has(v)));return l===null||r===null?null:[b,l,r]}}return null}
function subsets(t){const s=[];for(let u=t;;u=(u-1)&t){s.push(u);if(!u)return s}}
function profile(T,H){let m=H.length, full=(1<<m)-1;const recur=t=>{if(!Array.isArray(t))return [0,...range(m).map(x=>1<<x)];let [b,x,y]=t,X=recur(x),Y=recur(y),R=new Set;for(let u of X)for(let v of Y){if(u&v)continue;let ok=true;for(let i=0;i<m;i++)if(u>>i&1){let want=b?v:0;if((H[i]&v)!==want){ok=false;break}}if(ok)R.add(u|v)}return [...R]};return recur(T).includes(full)}
function direct(g,h){if(edgeCount(h)===0&&h.length===0)return true;const m=h.length,n=g.length, f=[];function go(i,used){if(i===m)return true;loop:for(let j=0;j<n;j++){if(used>>j&1)continue;for(let z=0;z<i;z++)if(A(g,j,f[z])!==A(h,i,z))continue loop;f[i]=j;if(go(i+1,used|(1<<j)))return true}return false}return go(0,0)}
function run(){const totals={graphs:0,trueClones:0,cappedClones:0,localInsertions:0,profileChecks:0,cographs:0};const ok=x=>{if(!x)throw Error('control failed')};let pats=[];for(let n=1;n<=4;n++)for(let b=0;b<1<<(n*(n-1)/2);b++)pats.push(graph(n,b));for(let n=1;n<=5;n++)for(let mask=0;mask<1<<(n*(n-1)/2);mask++){let g=graph(n,mask),t=pthin(g);totals.graphs++;
for(let v=0;v<n;v++){ok(pthin(clone(g,v,true))===t);totals.trueClones++}
for(let U of classes(g,false))if(U.length>2*t){ok(pthin(clone(g,U[0],false))===t);totals.cappedClones++}
if(n<=4)for(let U of classes(g,false))if(U.length>=3)for(let o of perms(range(n)))for(let q=0;q<1<<n;q++){let c=range(n).map(i=>q>>i&1);if(!literal(g,o,c))continue;for(let z=0;z<2;z++){let W=U.filter(u=>c[u]===z);if(W.length<3)continue;let v=W[0];ok(range(n).every(w=>!A(g,v,w)||c[w]!==z));let h=clone(g,v,false),s=o.indexOf(v),op=o.slice();op.splice(s,0,n);ok(literal(h,op,[...c,z]));op.splice(s,2,v,n);ok(literal(h,op,[...c,z]));totals.localInsertions+=2}}
const T=cotree(g);if(T===null)continue;totals.cographs++;for(let h of pats){ok(profile(T,h)===direct(g,h));totals.profileChecks++}}
const claw=[14,1,1,1];ok(pthin(claw)===2);ok(pthin([6,1,1])===1);
return totals}
function induced(g,V){return V.map(v=>V.reduce((s,w,j)=>s|(A(g,v,w)?1<<j:0),0))}
function kernel(g,k){let V=range(g.length);for(const U of classes(g,true))if(U.length>1){let S=new Set(U.slice(1));V=V.filter(v=>!S.has(v))}let H=induced(g,V),keep=range(H.length);for(const U of classes(H,false))if(U.length>2*k+1){let S=new Set(U.slice(2*k+1));keep=keep.filter(v=>!S.has(v))}return induced(H,keep)}
function literalMinimum(g){const n=g.length; for(let k=1;k<=n;k++){for(let o of perms(range(n)))for(let q=0;q<k**n;q++){let c=[];for(let i=0,v=q;i<n;i++,v=Math.floor(v/k))c.push(v%k);if(literal(g,o,c))return k}}return 0}
function extra(){let independent=0,kernels=0,lambda=0,transitive=0;for(let n=1;n<=5;n++)for(let m=0;m<1<<(n*(n-1)/2);m++){let g=graph(n,m),v=pthin(g);if(n<=4){if(v!==literalMinimum(g))throw Error('oracle');independent++}for(let k=1;k<=n;k++){if((v<=k)!==(pthin(kernel(g,k))<=k))throw Error('kernel');kernels++}const C=classes(g,true),D=classes(g,false); for(let U of C) if(U.length>1&&D.some(V=>V.length>1&&V.includes(U[0])))throw Error('class overlap'); transitive++}
for(let n=3;n<=8;n++){const h=[(1<<n)-2,...Array(n-1).fill(1)];for(let k=1;k<=2;k++){if((pthin(h)<=k)!==(pthin(kernel(h,k))<=k))throw Error('star');lambda++}}
return {independent,kernels,transitive,lambda}}

console.log(JSON.stringify({main:run(),additional:extra()},null,2));
