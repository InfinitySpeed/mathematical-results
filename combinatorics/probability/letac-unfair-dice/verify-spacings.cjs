
function independent(m,n,am,bm,maxStates=500000){
const dim=m+n-2,cs=Array.from({length:m*n},(_,k)=>[Math.floor(k/n),k%n]),unit=k=>am.includes(cs[k][0])&&bm.includes(cs[k][1]);const eq=[],range=(a,b)=>Array.from({length:b-a},(_,i)=>a+i),rows=[];
function vec(i,j,k,h){let v=new Array(dim).fill(0n);for(let z=i;z<k;z++)v[z]=1n;for(let z=h;z<j;z++)v[m-1+z]=-1n;return v;}
for(let k=0;k<m*n;k++)for(let l=k+1;l<m*n;l++){let [i,j]=cs[k],[u,v]=cs[l];if(i<u&&j>v){eq.push([k,l,unit(k)||unit(l)]);rows.push(vec(i,j,u,v));}}
const infinity=new Set(), req=cs.map((_,k)=>eq.flatMap((e,l)=>!e[2]&&(e[0]===k||e[1]===k)?[l]:[])); let leaf=new Set(),seen=new Set(), states=0,dead=0,fail=null;
const gcd=(x,y)=>{if(x<0n)x=-x;if(y<0n)y=-y;while(y)[x,y]=[y,x%y];return x};
function form(v){let g=v.reduce(gcd,0n);if(g===0n)return v;let f=v.find(x=>x);if(f<0n)g=-g;return g===1n?v:v.map(x=>x/g);}
function pv(v){return v.findIndex(x=>x!==0n);}
function red(r,B){for(let q of B){let p=pv(q);if(r[p]!==0n)r=form(r.map((x,i)=>q[p]*x-r[p]*q[i]));}return r;}
function add(B,r){let p=pv(r);if(p<0)return B;return [...B.map(q=>q[p]===0n?q:form(q.map((x,i)=>r[p]*x-q[p]*r[i]))),r].sort((a,b)=>pv(a)-pv(b));}
function state(r){let a=false,b=false;for(let x of r){if(x>0n)a=true;if(x<0n)b=true;}return a&&b?1:a||b?2:0;}
function feasible(B){let ps=B.map(pv),fs=range(0,dim).filter(k=>!ps.includes(k)),g=[];
 for(let i=0;i<dim;i++){let p=ps.indexOf(i);g.push(fs.map(k=>p<0?BigInt(k===i):-B[p][k]))}
 // exact strict Fourier–Motzkin, every original gap > 0
 while(g.length){let f=g[0].length;if(!f)return false;let j=0,score=Infinity;for(let k=0;k<f;k++){let a=0,b=0;for(let r of g){if(r[k]>0n)a++;if(r[k]<0n)b++;}if(a*b<score){score=a*b;j=k;}}
 let a=g.filter(r=>r[j]>0n),b=g.filter(r=>r[j]<0n),d=g.filter(r=>r[j]===0n).map(r=>r.filter((_,k)=>k!==j)),out=new Map();
 for(let u of a)for(let v of b)d.push(u.map((x,k)=>x*(-v[j])+v[k]*u[j]).filter((_,k)=>k!==j));
 for(let d0 of d){if(d0.every(x=>x<=0n))return false;let g0=d0.reduce(gcd,0n);if(g0>1n)d0=d0.map(x=>x/g0);out.set(d0.join(","),d0);}g=[...out.values()];}return true;}
function rec(B,rr){if(++states>maxStates)throw Error('maximum states');let tag=B.map(r=>r.join(",")).join("/");if(seen.has(tag))return;seen.add(tag);
 if(B.some(r=>state(r)===2) || (B.length>=4 && !feasible(B))){dead++;return;}
 let statuses=rr.map(state);if(eq.some((r,i)=>r[2]&&statuses[i]===0)){dead++;return;}
 let choices=null;
 for(let k=0;k<cs.length;k++){if(unit(k))continue;let rs=req[k];if(rs.some(i=>statuses[i]===0))continue;let p=new Map(rs.filter(i=>statuses[i]===1).map(i=>[rr[i].join(','),i]));if(!p.size){dead++;return;}if(!choices||p.size<choices.size)choices=p;}
 if(!choices){if(!feasible(B)){dead++;return;}leaf.add(statuses.flatMap((x,i)=>x===0?[i]:[]).join(","));choices=new Map(statuses.flatMap((x,i)=>x===1&&!eq[i][2]?[[rr[i].join(","),i]]:[]));}
 for(let i of choices.values()){let r=rr[i],p=pv(r);rec(add(B,r),rr.map(q=>q[p]===0n?q:form(q.map((x,j)=>r[p]*x-q[p]*r[j]))));}
}
let af=range(0,m).filter(i=>!am.includes(i)),bf=range(0,n).filter(i=>!bm.includes(i));let B=[];for(let v of [vec(0,bf[0],af[0],0),vec(af.at(-1),n-1,m-1,bf.at(-1))])B=add(B,red(v,B));try{rec(B,rows.map(q=>red(q,B)));}catch(e){fail=String(e)}
let groups=[...leaf].map(t=>{let p=cs.map((_,i)=>i);for(let i of t.split(",").filter(Boolean).map(Number)){let [a,b]=eq[i];let u=p[a],w=p[b];p=p.map(x=>x===u?w:x);}return [...new Set(p)].map(i=>cs.filter((_,j)=>p[j]===i)).sort((a,b)=>a[0][0]-b[0][0]||a[0][1]-b[0][1]);});return {m,n,am,bm,states,seen:seen.size,dead,fail,groups};
}

function profiles(K) {
 let ans=[];
 const positions=(n,k)=>Array.from({length:n},(_,i)=>i).filter(i=>i===0||i===n-1||((k>>(i-1))&1));
 const option=(a,b)=>a.join(",")+";"+b.join(",");
 const reverse=(a,n)=>a.map(x=>n-1-x).reverse();
 for(let T=12;T<=K;T++)for(let m=4;m<=Math.floor(T/2);m++){
  let n=T-m;
  for(let a=0;a<1<<(m-2);a++)for(let b=0;b<1<<(n-2);b++){
   let am=positions(m,a),bm=positions(n,b);
   if(am.length===m||bm.length===n||am.length+bm.length>T-8)continue;
   let key=option(am,bm),ra=reverse(am,m),rb=reverse(bm,n),o=[option(ra,rb)];
   if(m===n)o.push(option(bm,am),option(rb,ra));
   if(o.some(y=>y<key))continue;
   ans.push([m,n,am,bm]);
  }
 }
 return ans;
}
function deepCanonical(groups){
 return groups.map(g=>JSON.stringify(g.map(a=>[...a].sort((x,y)=>x[0]-y[0]||x[1]-y[1])).map(a=>a.map(x=>x.join(",")).join("/")).sort())).sort().join(";");
}
function verify(data,K,minT=12,maxT=K,shape=null) {
 const processRow=(a,b,c,d)=>[a,b,[...c].sort((x,y)=>x-y),[...d].sort((x,y)=>x-y)].join(";");
 const expected=new Map(data.filter(r=>r.m+r.n<=K).map(r=>[processRow(r.m,r.n,r.am,r.bm),r.groups]));
 const P=profiles(K);if(P.length!==expected.size)throw new Error("Missing or repeated profile");
 let count={};
 for(let arg of P) {
  let [m,n]=arg, t=m+n;
  let key=processRow(...arg);
  if(!expected.has(key))throw new Error("Missing profile: "+key);
  if(t<minT||t>maxT||(shape!==null&&m!==shape))continue;
  const r=independent(...arg,Number.POSITIVE_INFINITY);
  if(r.fail)throw new Error(r.fail);
  if(deepCanonical(r.groups)!==deepCanonical(expected.get(key)))throw new Error("Different spacing partitions: "+key);
  const a=count[t]??(count[t]=[0,0,0]);
  a[0]++;a[1]+=r.groups.length;a[2]+=r.states;
 }
 return count;
}

const fs=require("node:fs");
const data=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));
const K=Number(process.argv[3]??14),lo=Number(process.argv[4]??12),hi=Number(process.argv[5]??K),shape=process.argv[6]===undefined?null:Number(process.argv[6]);
console.log("VERIFIED EXACT SPACING CLASSES:",JSON.stringify(verify(data,K,lo,hi,shape)));
