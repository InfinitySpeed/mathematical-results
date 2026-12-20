console.log("trial", JSON.stringify((()=>{
const ck=(x,s)=>{if(!x)throw Error(s)};const tri=(t,w)=>{const a=Math.floor(t/w),b=t%w;return w*a*(a+1)/2+b*(a+1)};const F=(w,q)=>{let a=Math.floor((Math.sqrt(1+8*q/w)-1)/2);while(w*(a+1)*(a+2)/2<=q)a++;while(w*a*(a+1)/2>q)a--;return w*a+Math.floor((q-w*a*(a+1)/2)/(a+1))};let c=0,st=0;
function baseline(){let count=0;for(let p=2;p<=100;p++){let first=0,firstNew=0,triFirst=0;for(let q=p;q<=Math.ceil(2*p**4);q++){if(!firstNew&&Array.from({length:p},(_,i)=>F(i+1,q)).reduce((a,b)=>a+b,0)<p+q)firstNew=q;if(!first&&p**4*2*q<(p+q)**2)first=q;if(firstNew&&first)break;if(q>2000000)break;}if([2,3,4,5,10,20,50,100].includes(p))out.push([p,first,firstNew]);}return count;}
for(let w=1;w<=100;w++)for(let q=0;q<10000;q++){let t=F(w,q);ck(tri(t,w)<=q&&tri(t+1,w)>q,"threshold");ck(t*(t+1)<=2*w*q,"root bound");c++;}
const out=[];for(let p of [2,3,4,5,10,20,50,100]){let q=Math.floor((8/9)*(p+1)**3)+1,b=Array.from({length:p},(_,i)=>F(i+1,q)).reduce((a,b)=>a+b,0);ck(b<p+q,"sufficient");let old=p*p*Math.sqrt(2*q);out.push({p,q,b,old,ratio:old/b});}
for(let w=1;w<=5;w++)for(let q=0;q<=8;q++){let max=0;function f(a,k){if(k===0){max=Math.max(max,Math.min(...a.concat(0).map((u,i)=>i+w*u)));st++;return;}for(let i=1;i<=k;i++)f(a.concat(i),k-i);}for(let n=0;n<=q;n++)f([],n);ck(max===F(w,q),"composition oracle");}
return {c,st,out};
})()));
console.log("sim", JSON.stringify((()=>{
let z=72405;const rand=n=>((z=(Math.imul(z,1664525)+1013904223)>>>0)>>>8)%n;const ck=(b,s)=>{if(!b)throw Error(s)};
function F(w,q){if(q===0)return 0;let a=Math.floor((Math.sqrt(1+8*q/w)-1)/2);while(w*(a+1)*(a+2)/2<=q)a++;while(w*a*(a+1)/2>q)a--;return w*a+Math.floor((q-w*a*(a+1)/2)/(a+1));}
let runs=0,stages=0,requests=0,flags=0,oldFree=0,interior=0;
for(let test=0;test<2300;test++){const p=1+rand(14),q=1+rand(64),n=p+q,L=Array.from({length:n},()=>new Set()),C=Array(n).fill(-1),E=Array.from({length:n},()=>Array(n).fill(false));
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const v=i<p&&j>=p?(test%3||rand(3)>0):test%4===0&&rand(7)===0;E[i][j]=E[j][i]=Boolean(v);}
function ask(v,pre=[]){let d=pre.filter(k=>!L[v].has(k));let a=d.length&&test%3?d[(test%3===1)?0:rand(d.length)]:rand(2*n);while(L[v].has(a))a++;L[v].add(a);requests++;return a;}
for(let i=p;i<n;i++){do{C[i]=ask(i,Array.from({length:i-p},(_,j)=>C[j+p]));}while(C.some((x,j)=>j>=p&&j<i&&E[i][j]&&x===C[i]));}
for(let i=0;i<p;i++){stages++;const active=Array.from({length:q},(_,j)=>p+j).filter(v=>E[i][v]),d=E[i].slice(0,i).filter(Boolean).length;interior+=d;
const W=new Map(),cnt=Array(n).fill(0);
for(let v of active){cnt[v]=1+E[v].slice(0,i).filter(Boolean).length+E[v].slice(p).filter(Boolean).length;W.set(C[v],(W.get(C[v])??0)+cnt[v]);}
const Q=cnt.reduce((s,x)=>s+x,0),t=F(1,Q),fixed=C.slice(0,i).filter((_,j)=>E[i][j]);let valid=0,forbids=0,r0=requests;
while(true){const f=ask(i,[...fixed,...[...W].sort((a,b)=>b[1]-a[1]).map(a=>a[0])]);if(fixed.includes(f)){forbids++;continue}
const m=W.get(f)??0;if(!m&&C.slice(0,i).includes(f))oldFree++;
if(valid+m<=t){C[i]=f;break;}valid++;ck(valid<=t,"must hit");}
for(const v of active.filter(v=>C[v]===C[i])){
 const forbid=C.filter((x,j)=>j!==v&&x>=0&&E[v][j]);
 let choices=[...L[v]].filter(x=>!forbid.includes(x)),tries=0;
 while(!choices.length){const a=ask(v,forbid);tries++;if(!forbid.includes(a))choices=[a];}
 ck(tries<=cnt[v],"leaf budget");C[v]=choices[0];flags++;}
ck(requests-r0<=1+d+t,"stage count");for(let x=0;x<n;x++)for(let y=0;y<x;y++)ck(!E[x][y]||C[x]<0||C[y]<0||C[x]!==C[y],"proper");}runs++;}
return {runs,stages,requests,flags,oldFree,interior};
})()));
console.log("exact", JSON.stringify((()=>{
function exact(p,q,bmax,rev){const n=p+q,L=(1<<p)-1,R=((1<<n)-1)^L,M=new Map();let calls=0;
function good(a){let va=0,vb=0;for(let s of a){va|=s&L;vb|=s&R}if(va!==L||vb!==R)return false;function f(i,a0,b0){if(a0===L&&b0===R)return true;if(i===a.length)return false;return (a[i]&L)&&f(i+1,a0|(a[i]&L),b0)||(a[i]&R)&&f(i+1,a0,b0|(a[i]&R));}return f(0,0,0);}
function can(a,k){calls++;if(good(a))return true;if(!k)return false;const key=k+":"+a.join();if(M.has(key))return M.get(key);let z=0;for(const m of a)z|=m;let missing=n-z.toString(2).replaceAll('0','').length;if(missing>k)return false;
 for(let v=rev?n-1:0;v>=0&&v<n;v+=rev?-1:1){const b=1<<v;if(missing===k&&(z&b))continue;let ok=true;
 const seen=new Set();for(let j=rev?a.length:-1;j>=-1&&j<=a.length;j+=rev?-1:1){if(!rev&&j===a.length||rev&&j===-1)continue;const t=rev?(j===a.length?-1:j):j, c=t<0?0:a[t];if(c&b||seen.has(c))continue;seen.add(c);const A=a.slice();if(t<0)A.push(b);else A[t]|=b;A.sort((a,b)=>a-b);if(!can(A,k-1)){ok=false;break;}}
 if(ok){M.set(key,true);return true;}
 }M.set(key,false);return false;}
 let vals=[];for(let k=n;k<=bmax;k++){vals.push([k,can([],k)]);if(vals.at(-1)[1])break;}return {p,q,vals,calls,memo:M.size};}
const out=[];for(const [p,q,b] of [[1,3,7],[1,4,8],[1,5,9],[1,6,10],[2,2,8],[2,3,10],[2,4,11],[3,3,12]]){const a=exact(p,q,b,false),c=exact(p,q,b,true);if(JSON.stringify(a.vals)!==JSON.stringify(c.vals))throw Error("replay");out.push([a,c.calls,c.memo]);}return out;
})()));
console.log("strictness", JSON.stringify((()=>{
const F=(w,q)=>{let a=Math.floor((Math.sqrt(1+8*q/w)-1)/2);while(w*(a+1)*(a+2)/2<=q)a++;while(w*a*(a+1)/2>q)a--;return w*a+Math.floor((q-w*a*(a+1)/2)/(a+1))};let R=[];
for(let p of [2,3,4,5,10,20]){let first=null,lastFail=null,cap=Math.floor(8*(p+1)**3/9)+1;for(let q=p;q<=cap;q++){let b=0;for(let i=1;i<=p;i++)b+=F(i,q);let h=p+q+b,lb=p===2?2*q+1+Math.floor(Math.sqrt(4*q+1)):p===3?2*q+1+Math.floor(Math.sqrt(12*q+4)):2*(p+q);if(h<lb)first??=q;else lastFail=q;}R.push({p,first,lastFail,cap});}return R;
})()));
