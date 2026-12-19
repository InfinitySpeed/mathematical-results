function strong(g,mask){if(!mask||(mask&(mask-1))===0)return false;const u=mask&-mask;for(let dir=0;dir<2;dir++){let seen=u,front=u;while(front){let b=front&-front;front^=b;const i=31-Math.clz32(b);let add=(dir?(mask&~(g[i]|b)):g[i])&mask&~seen;seen|=add;front|=add;}if(seen!==mask)return false;}return true;}
function cm(g){const n=g.length,N=(1<<n)-1;let r=n-2, cuts=[];for(let d=0;d<=N;d++){const z=pc(d);if(z>r||n-z<2)continue;if(!strong(g,N^d)){if(z<r){r=z;cuts=[];}cuts.push(d);}}return [r,cuts];}
function pc(x){let c=0;while(x){x&=x-1;c++;}return c;}
function gen(n,t){const g=Array(n).fill(0);let e=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,e++){if((t>>>e)&1)g[i]|=1<<j;else g[j]|=1<<i;}return g;}
function tri(g){const n=g.length,t=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let d=(1<<i)|(1<<j)|(1<<k);if([i,j,k].every(x=>pc(g[x]&d)===1))t.push(d);}return t;}
const Q=[[0,1,3],[0,2,3],[0,2,4],[1,2,4],[1,3,4]],cut=[[0,1],[1,2],[2,3],[3,4],[4,0]];
function C(c){return Math.min(...cut.map(([a,b])=>c[a]+c[b]));}
function pack(c,r){let memo=new Map();function f(i){if(i===r.length)return true;const key=i+':'+c.join();if(memo.has(key))return memo.get(key);let ok=false;for(const t of Q){if((r[i]>=0&&!t.includes(r[i]))||!t.every(a=>c[a]))continue;t.forEach(a=>c[a]--);ok=f(i+1);t.forEach(a=>c[a]++);if(ok)break;}memo.set(key,ok);return ok;}return f(0);}
function rule(c,r){let h=c[4],j=Math.max(0,r.length-h),a=r.filter(x=>x===0).length,b=r.filter(x=>x===3).length;return j<=Math.min(c[0],c[3],c[0]+c[3]-a-b);}
function comps(s,n){if(n===1)return [[s]];let r=[];for(let i=0;i<=s;i++)for(const p of comps(s-i,n-1))r.push([i,...p]);return r;}
 
const assert=(x,m)=>{if(!x)throw Error(m);};
function actual(cap){let xs=cap.flatMap((v,i)=>Array(v).fill(i));let h=[6,12,24,17,3];return xs.map((c,i)=>xs.reduce((a,d,j)=>a|((i!==j&&(c===d?i<j:!!(h[c]>>d&1)))<<j),0));}
function literals(g,ls,rv){const all=(1<<g.length)-1,rMask=rv.reduce((m,r)=>m|(r<0?0:1<<r),0);
function f(i,free){if(i===ls.length-1)return (rv[i]<0||!!(free>>rv[i]&1))&&strong(g,free);for(let z=free;z;z=(z-1)&free){if(pc(z)!==ls[i] || (z&rMask)!==(rv[i]<0?0:1<<rv[i]))continue;if(strong(g,z)&&f(i+1,free^z))return true;}return false;}return f(0,all);}
function partitions(n,k){if(k===1)return n>=3?[[n]]:[];let ret=[];for(let i=3;i<=n-3*(k-1);i++)for(const p of partitions(n-i,k-1))ret.push([i,...p]);return ret;}
function pack2(c,r){let ok=false;for(const z of comps(r.length,5)){if(!c.every((v,p)=>Q.reduce((s,t,i)=>s+(t.includes(p)?z[i]:0),0)<=v))continue;let hall=true;for(let m=1;m<32;m++){let need=r.filter(p=>p>=0&&(m>>p&1)).length,have=Q.reduce((s,t,i)=>s+(t.some(p=>m>>p&1)?z[i]:0),0);if(need>have){hall=false;break;}}if(hall){ok=true;break;}}return ok;}
function rootchoices(c,s){return comps(s,5).filter(a=>a.every((x,j)=>x<=c[j])).map(a=>a.flatMap((x,j)=>Array(x).fill(j)));}
function budgets(k,s,module,mask){let t=0,sum=0;for(let i=0;i<s;i++){const done=!!(mask>>i&1),save=module||i===s-1?1:0;sum+=(done?7:5)-save;if(!done)t++;}return {sum,t,need:sum+5*t};}
let count={shapes:0,literal:0,hall:0,wing:0,threshold:0,menus:0,path:0,strictBad:0,rootEdge:0};
for(let m=0;m<3**5;m++){let c=Array.from({length:5},(_,j)=>1+Math.floor(m/3**j)%3),n=c.reduce((a,b)=>a+b);if(n>11)continue;let g=actual(c);
assert(cm(g)[0]===C(c),'literal connectivity');count.shapes++;
for(let k=1;k<=Math.min(3,Math.floor(n/3));k++)for(let s=0;s<=k;s++)for(const roots of rootchoices(c,s)){const r=roots.concat(Array(k-s).fill(-1)),a=pack(c,r);assert(a===pack2(c,r),'Hall exact');count.hall++;
const seen=Array(5).fill(0),lrv=r.map(x=>x<0?-1:c.slice(0,x).reduce((a,b)=>a+b,0)+seen[x]++);
for(const ls of partitions(n,k)){assert(a===literals(g,ls,lrv),'literal factor');count.literal++;}}}
for(let k=1;k<=8;k++)for(let a=1;a<=k+2;a++)for(let b=1;b<=k+2;b++)for(let h=1;h<=k+2;h++){const c=[a,k+1,k+2,b,h];for(let s=0;s<=k;s++)for(const roots of rootchoices(c,s)){const r=roots.concat(Array(k-s).fill(-1)),x=rule(c,r);assert(x===pack(c,r),'wing formula');count.wing++;if(C(c)>=k+Math.floor(s/2)){assert(x,'upper threshold');count.threshold++;}}}
for(let k=2;k<=11;k++)for(let s=1;s<=k;s++)for(const module of [false,true])for(let mask=0;mask<1<<s;mask++){const {need,t,sum}=budgets(k,s,module,mask),extra=module?9*s:10*s-1;
assert(need<=extra,'budget progression'); let r=k+extra-sum;assert(r>=k+5*t,'expansion budget');count.menus++;}
for(let k=2;k<=1000;k++){let a=0;for(let j=1;j<=k;j++)a+=2/(k+3*j);assert(a<(2/3)*Math.log(4)&&a+.005<1,'harmonic margin');count.path++;}
for(let n=4;n<=6;n++)for(let i=0;i<1<<(n*(n-1)/2);i++){let g=gen(n,i),[r,cuts]=cm(g);if(!r)continue;const tr=tri(g);for(let x=0;x<n;x++){const ts=tr.filter(t=>t&(1<<x));assert(ts.length,'Moon root');let q=Math.min(...ts.map(t=>Math.max(...cuts.map(c=>pc(c&t)))));if(q>=2)count.strictBad++;count.rootEdge++;}}
console.log(count);

const expected={"shapes":192,"literal":38695,"hall":11079,"wing":1791474,"threshold":849845,"menus":16328,"path":999,"strictBad":120,"rootEdge":136736};
for(const key of Object.keys(expected))assert(count[key]===expected[key],key+' changed');
