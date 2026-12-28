function T(a){return a<2?0:Math.floor((a-1)**2/4)}
function c3(a){return a<3?0:a*(a-1)*(a-2)/6}
function c2(a){return a<2?0:a*(a-1)/2}
function tr(a,f){if(a<3)return 0;const e=c2(a)-f,s=e-Math.floor(a*a/4);return Math.max(0,Math.ceil(e*(4*e-a*a)/(3*a)),s>=1&&2*s<a?s*Math.floor(a/2):0)}
const memo=new Map();function S(a,d){const key=a+","+d;if(memo.has(key))return memo.get(key);let best=0;for(let v=1;v<=T(a);v++)if(tr(a,T(a)-v)<=d)best=v;memo.set(key,best);return best}
function profiles(a,limit=T(a)+a-1){let nodes=0,shapes=0,feas=[];const Ta=T(a);
for(let t=1;t<=Math.min(a,a>=8?12:a);t++)for(let r=0;r<t&&r<=a-t;r++){let cap=limit-(a-t+r)-(t===a?1:0);for(let d=0;d<=Math.min(c3(a),cap,a>=8?2*t:cap);d++)for(let u=0;u<=Math.min(cap-d,a>=8?t:cap-d);u++){nodes++;if(u+d-S(a,d)>cap-Ta)continue;if(c2(t)>3*d+Math.floor(u/2))continue;
for(let w0=0;w0<=Math.min(d,c3(a-t));w0++)for(let w1=0;w1<=Math.min(d-w0,t*c2(a-t));w1++)for(let w2=0;w2<=Math.min(d-w0-w1,c2(t)*(a-t));w2++){let w3=d-w0-w1-w2;shapes++;if(w3>c3(t))continue;if(c2(t)>w2+3*w3+Math.floor(u/2))continue;
let cross=Math.max(0,t*(a-t-r)-2*(w1+w2));let ww=Math.max(0,c2(t)-w2-3*w3,T(t)-S(t,w3));let U0=Math.max(0,T(a-t)-S(a-t,w0));for(let fW=ww;fW<=c2(t);fW++){let tw=tr(t,fW);if(tw>w3)continue;if(fW>w2+3*(w3-tw)+Math.floor(u/2))continue;let minU=U0+cross+fW,maxU=cap-d-u;if(minU>maxU)continue;let tf=tr(a,maxU);if(tf>d)continue;if(fW>3*(d-tf)+Math.floor(u/2))continue;feas.push({t,r,d,u,w:[w0,w1,w2,w3],fW})}}}}
return{a,limit,nodes,shapes,feas}}
function assert(c,m){if(!c)throw Error(m)}
function literal(a,D){const n=a+3,K=s=>s.slice().sort((a,b)=>a-b).join(","),lookup=new Set(D.map(K));assert(lookup.size===D.length,"duplicate");for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let x=[i,j,k],ok=lookup.has(K(x));for(let p=0;p<3&&!ok;p++)for(let y=x[p]<a?a:0;y<(x[p]<a?n:a);y++){if(x.includes(y))continue;let z=x.slice();z[p]=y;if(lookup.has(K(z))){ok=true;break}}assert(ok,"Undominated "+x)}}
function exactProfiles(a,limit=T(a)+a-1){let res=profiles(a,limit),P=new Map();for(let row of res.feas){const k=[row.t,row.r,row.d,...row.w].join(",");P.set(k,row)}
let pairs=[],trips=[],pidx=Array.from({length:a},()=>new Int16Array(a));for(let i=0;i<a;i++)for(let j=i+1;j<a;j++){pidx[i][j]=pidx[j][i]=pairs.length;pairs.push([i,j])}for(let i=0;i<a;i++)for(let j=i+1;j<a;j++)for(let k=j+1;k<a;k++)trips.push({v:[i,j,k],p:[pidx[i][j],pidx[i][k],pidx[j][k]]});
const B=[[0,1],[0,2],[1,2]],word=(p,m)=>BigInt(m)<<BigInt(3*p),bits=Array.from({length:3*pairs.length},(_,i)=>1n<<BigInt(i)),pop=x=>{let c=0;while(x){c++;x&=x-1n}return c};
let pureSets=0,patterns=0,mandatoryReject=0,nodes=0,sol=null;
function select(req,mandatory,left){
 let need=req.filter(x=>!(x&mandatory)), N=need.length;if(!N){nodes++;return mandatory}if(left<=0){nodes++;return null}
 const cands=bits.map((bit,i)=>({bit,mask:need.reduce((m,x,j)=>m|((x&bit)?1n<<BigInt(j):0n),0n)})).filter(x=>x.mask);
 const keep=cands.filter((x,i)=>!cands.some((y,j)=>i!==j&&(x.mask&y.mask)===x.mask&&(x.mask!==y.mask||j<i)));
 let C=need.map((_,j)=>keep.filter(x=>x.mask&(1n<<BigInt(j))));const cache=new Map();
 function dfs(rem,k){nodes++;if(!rem)return 0n;if(k<=0)return null;const old=cache.get(rem);if(old!==undefined&&old>=k)return null;let mx=0;for(let x of keep)mx=Math.max(mx,pop(x.mask&rem));if(pop(rem)>mx*k)return null;let c=null;for(let j=0;j<N;j++)if(rem&(1n<<BigInt(j))){if(!c||C[j].length<c.length)c=C[j]}for(let x of c){let z=dfs(rem&~x.mask,k-1);if(z!==null)return x.bit|z}cache.set(rem,k);return null}
 let z=dfs((1n<<BigInt(N))-1n,left);return z===null?null:mandatory|z;
}
function sortedTypes(n,max,fn,arr=[],lo=0){if(arr.length===n){fn(arr);return}for(let v=lo;v<max;v++){arr.push(v);sortedTypes(n,max,fn,arr,v);arr.pop();if(sol)return}}
function choose(arr,k,fn,cur=[],at=0){if(k===0){fn(cur);return}for(let i=at;i<=arr.length-k;i++){cur.push(arr[i]);choose(arr,k-1,fn,cur,i+1);cur.pop();if(sol)return}}
for(let {t,r,d,w} of P.values()){const s=a-t-r,by=[[],[],[],[]];trips.forEach((z,i)=>by[z.v.filter(x=>x<t).length].push(i));
function pureRec(j,cur){if(j<4){choose(by[j],w[j],part=>pureRec(j+1,cur.concat(part)));return}pureSets++;let pure=new Set(cur),shadow=new Uint8Array(pairs.length);for(let i of cur)for(let p of trips[i].p)shadow[p]=1;
let ww=0;for(let p=0;p<pairs.length;p++)if(pairs[p][1]<t&&!shadow[p])ww++;
let cap=limit-d-(s+2*r);if(3*ww>cap)return;
sortedTypes(s,3,SS=>sortedTypes(r,4,RR=>{
for(let DB=0;DB<=1;DB++){if(!DB&&!s&&!r)continue;patterns++;
let D2=[],missing=new Uint8Array(a).fill(7);for(let i=0;i<s;i++){let z=t+i,miss=SS[i];missing[z]=1<<miss;let pair=[0,1,2].filter(b=>b!==miss);D2.push([z,...pair.map(x=>a+x)])}
for(let i=0;i<r;i++){let z=t+s+i;missing[z]=0;for(let p=0;p<3;p++)if(p!==RR[i])D2.push([z,...B[p].map(x=>a+x)])}
let budget=limit-d-D2.length-DB;if(budget<0)continue;
let mandatory=0n;for(let p=0;p<pairs.length;p++){let [x,y]=pairs[p];if(!shadow[p])mandatory|=word(p,missing[x]&missing[y])}
let need=pop(mandatory);if(need>budget){mandatoryReject++;continue}
let req=[];for(let i=0;i<trips.length;i++)if(!pure.has(i))req.push(trips[i].p.reduce((m,p)=>m|word(p,7),0n));
if(!DB){let setD2=new Set(D2.map(z=>z.join(",")));for(let i=0;i<a;i++)for(let Bp of B)if(!setD2.has([i,...Bp.map(x=>a+x)].join(","))){let x=0n;for(let j=0;j<a;j++)if(i!==j)x|=word(pidx[i][j],(1<<Bp[0])|(1<<Bp[1]));req.push(x)}}
let z=select(req,mandatory,budget-need);if(z!==null){let D=cur.map(i=>trips[i].v).concat(D2);if(DB)D.push([a,a+1,a+2]);for(let p=0;p<pairs.length;p++)for(let i=0;i<3;i++)if(z&word(p,1<<i))D.push([...pairs[p],a+i]);assert(D.length<=limit,"budget");literal(a,D);sol=D;return}
}}))}
pureRec(0,[]);if(sol)break}
return{a,limit,profileRows:res.feas.length,uniqueProfiles:P.size,pureSets,patterns,mandatoryReject,nodes,sol}}
const out=[exactProfiles(6),exactProfiles(7)];if(out.some(x=>x.sol))throw Error("counterexample");console.log(JSON.stringify(out));