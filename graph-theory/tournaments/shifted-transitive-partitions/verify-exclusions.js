
function exact2(n,k,lengths,maxNodes=1e7){
let prev=Array.from({length:n},()=>[]),cum=0;
for(let a=0;a<lengths.length;a++){for(let j=0;j<lengths[a];j++){let x=(cum+j)%n,y=(x+1)%n;if(a%2===0)prev[y].push(x);else prev[x].push(y);}cum+=lengths[a];}
let h=new Int16Array(n).fill(-1),o=[],nodes=0,leaves=0,dead=0,timeout=false,rs=new Int16Array((n+1)/2).fill(-1),N=(n-1)/2;
let x1=new Int16Array(n*n),dist=new Int16Array(n*n);
for(let x=0;x<n;x++)for(let y=0;y<n;y++)if(x!==y){let t=(y-x+n)%n;if(t>N){x1[x*n+y]=y;dist[x*n+y]=n-t}else{x1[x*n+y]=x;dist[x*n+y]=t;}}
function cmp(x,y){if(h[x]<0)return h[y]<0?0:1;if(h[y]<0)return -1;return h[x]<h[y]?-1:1;}
function check(x,y,r,newR){
let a=(x+1)%n,b=(y+1)%n,rr=cmp(a,b);
if(rr!==0&&rr!==r){let t=dist[x*n+y],z=x1[x*n+y]%k;if(rs[t]<0){rs[t]=z;newR.push(t)}else if(rs[t]!==z)return false;}
a=(x+n-1)%n;b=(y+n-1)%n;rr=cmp(a,b);
if(rr!==0&&rr!==r){let t=dist[a*n+b],z=x1[a*n+b]%k;if(rs[t]<0){rs[t]=z;newR.push(t)}else if(rs[t]!==z)return false;}
return true;
}
function dfs(){
if(++nodes>maxNodes){timeout=true;return false;}
if(o.length===n){leaves++;return true;}
for(let j=0;j<n;j++)if(h[j]<0&&prev[j].every(x=>h[x]>=0)){
h[j]=o.length;o.push(j);let newR=[],ok=true;
for(let y=0;y<n;y++)if(h[y]<0&&!check(j,y,-1,newR)){ok=false;break}
if(ok&&dfs())return true;
if(!ok)dead++;
for(let t of newR)rs[t]=-1;
o.pop();h[j]=-1;
if(timeout)return false;
}
return false;
}
let sat=dfs();
return {n,k,lengths,nodes,dead,leaves,timeout,sat,o};
}

function exact3(n,k,lengths,maxNodes=1e7,rankPrune=true){
if(k>30)throw Error("k≤30");
let prev=Array.from({length:n},()=>[]),cum=0;
for(let a=0;a<lengths.length;a++){for(let j=0;j<lengths[a];j++){let x=(cum+j)%n,y=(x+1)%n;if(a%2===0)prev[y].push(x);else prev[x].push(y);}cum+=lengths[a];}
let h=new Int16Array(n).fill(-1),o=[],nodes=0,leaves=0,dead=0,rdead=0,timeout=false,N=(n-1)/2;
let x1=new Int16Array(n*n),dist=new Int16Array(n*n),all=(1<<k)-1,rs=new Int32Array(N+1).fill(all),boundary=new Int32Array(n*k);
for(let x=0;x<n;x++)for(let y=0;y<n;y++)if(x!==y){let t=(y-x+n)%n;if(t>N){x1[x*n+y]=y;dist[x*n+y]=n-t}else{x1[x*n+y]=x;dist[x*n+y]=t;}}
for(let x=0;x<n;x++){let b=0;for(let d=1;d<k;d++){b|=1<<((x+d-1)%k);boundary[x*k+d]=b;}}
let sum=new Int32Array(k),cnt=new Int32Array(k),q=n/k,target=q*(n-1)/2;
function cmp(x,y){if(h[x]<0)return h[y]<0?0:1;if(h[y]<0)return -1;return h[x]<h[y]?-1:1;}
function update(j,y,changes){
let x=x1[j*n+y],t=dist[j*n+y],r=j===x?-1:1,mask=rs[t];
for(let d=1;d<k;d++){
let z=(x+d)%n,rr=cmp(z,(z+t)%n);
if(rr&&rr!==r){mask&=boundary[x*k+d];if(!mask)return false;}
z=(x+n-d)%n;rr=cmp(z,(z+t)%n);
if(rr&&rr!==r){mask&=boundary[z*k+d];if(!mask)return false;}
}
if(mask!==rs[t]){changes.push(t,rs[t]);rs[t]=mask}
return true;
}
function dfs(){
if(++nodes>maxNodes){timeout=true;return false;}
if(o.length===n){leaves++;return true;}
let pos=o.length;
for(let j=0;j<n;j++)if(h[j]<0&&prev[j].every(x=>h[x]>=0)){
h[j]=pos;o.push(j);sum[j%k]+=pos;cnt[j%k]++;
let changes=[],ok=true;
if(rankPrune){
for(let r=0;r<k;r++){let m=q-cnt[r],z=target-sum[r];
if(z<m*(2*pos+1+m)/2||z>m*(2*n-1-m)/2){ok=false;rdead++;break;}}
}
if(ok)for(let y=0;y<n;y++)if(h[y]<0&&!update(j,y,changes)){ok=false;break}
if(ok&&dfs())return true;
if(!ok)dead++;
for(let i=changes.length-2;i>=0;i-=2)rs[changes[i]]=changes[i+1];
sum[j%k]-=pos;cnt[j%k]--;o.pop();h[j]=-1;
if(timeout)return false;
}
return false;
}
let sat=dfs();
return {n,k,lengths,nodes,dead,rdead,leaves,timeout,sat,o};
}

function exact4(n,k,lengths,maxNodes=1e7,strategy=0){
if(k>30)throw Error("k≤30");
let prev=Array.from({length:n},()=>[]),next=Array.from({length:n},()=>[]),cum=0;
for(let a=0;a<lengths.length;a++){for(let j=0;j<lengths[a];j++){let x=(cum+j)%n,y=(x+1)%n;if(a%2!==0)[x,y]=[y,x];prev[y].push(x);next[x].push(y);}cum+=lengths[a];}
let h=new Int16Array(n).fill(-1),o=new Int16Array(n).fill(-1),nodes=0,leaves=0,dead=0,rdead=0,timeout=false,N=(n-1)/2,lo=0,hi=n-1;
let x1=new Int16Array(n*n),dist=new Int16Array(n*n),all=(1<<k)-1,rs=new Int32Array(N+1).fill(all),boundary=new Int32Array(n*k);
for(let x=0;x<n;x++)for(let y=0;y<n;y++)if(x!==y){let t=(y-x+n)%n;if(t>N){x1[x*n+y]=y;dist[x*n+y]=n-t}else{x1[x*n+y]=x;dist[x*n+y]=t;}}
for(let x=0;x<n;x++){let b=0;for(let d=1;d<k;d++){b|=1<<((x+d-1)%k);boundary[x*k+d]=b;}}
let sum=new Int32Array(k),cnt=new Int32Array(k),q=n/k,target=q*(n-1)/2;
function cmp(x,y){if(h[x]<0)return h[y]<0?0:(h[y]<lo?1:-1);if(h[y]<0)return h[x]<lo?-1:1;return h[x]<h[y]?-1:1;}
function update(j,y,changes,low){
let x=x1[j*n+y],t=dist[j*n+y],r=(j===x)==low?-1:1,mask=rs[t];
for(let d=1;d<k;d++){
let z=(x+d)%n,rr=cmp(z,(z+t)%n);
if(rr&&rr!==r){mask&=boundary[x*k+d];if(!mask)return false;}
z=(x+n-d)%n;rr=cmp(z,(z+t)%n);
if(rr&&rr!==r){mask&=boundary[z*k+d];if(!mask)return false;}
}
if(mask!==rs[t]){changes.push(t,rs[t]);rs[t]=mask}
return true;
}
function dfs(){
if(++nodes>maxNodes){timeout=true;return false;}
if(lo>hi){leaves++;return true;}
let a=[],b=[];for(let j=0;j<n;j++)if(h[j]<0){if(prev[j].every(x=>h[x]>=0))a.push(j);if(next[j].every(x=>h[x]>=0))b.push(j)}
// candidate at lower end must have predecessors assigned LOWER ranks, not merely assigned; corresponding high side.
a=a.filter(j=>prev[j].every(x=>h[x]<lo));b=b.filter(j=>next[j].every(x=>h[x]>hi));
let low=strategy===0?(lo<=n-1-hi):strategy===1?(a.length<b.length||(a.length===b.length&&lo<=n-1-hi)):strategy===2?(lo<=n-1-hi+2):strategy===3?(lo<=n-1-hi-2):strategy===4?(a.length<=b.length):!(a.length>b.length);
let choices=low?a:b,pos=low?lo:hi;
for(let j of choices){
h[j]=pos;o[pos]=j;sum[j%k]+=pos;cnt[j%k]++;
if(low)lo++;else hi--;
let changes=[],ok=true;
for(let r=0;r<k;r++){let m=q-cnt[r],z=target-sum[r];
if(z<m*(2*lo+m-1)/2||z>m*(2*hi-m+1)/2){ok=false;rdead++;break;}}
if(ok)for(let y=0;y<n;y++)if(h[y]<0&&!update(j,y,changes,low)){ok=false;break}
if(ok&&dfs())return true;
if(!ok)dead++;
for(let i=changes.length-2;i>=0;i-=2)rs[changes[i]]=changes[i+1];
if(low)lo--;else hi++;
sum[j%k]-=pos;cnt[j%k]--;o[pos]=-1;h[j]=-1;
if(timeout)return false;
}
return false;
}
let sat=dfs();
return {n,k,lengths,strategy,nodes,dead,rdead,leaves,timeout,sat,o:sat?[...o]:[]};
}

function comp(q,j,seq=[],res=[]){if(j===1){if(q>=1)res.push([...seq,q]);return res;}for(let h=1;h<=q-j+1;h++)comp(q-h,j-1,[...seq,h],res);return res;}
function canon(a){let l=a.length,all=[];for(let r=0;r<l;r++){all.push(a.slice(r).concat(a.slice(0,r)).join(","));let b=[...a].reverse();all.push(b.slice(r).concat(b.slice(0,r)).join(","));}return all.sort()[0];}
function scopes(q,k){let c=new Map();for(let j=4;j<=q;j+=2)for(let a of comp(q,j))c.set(canon(a),canon(a).split(",").map(Number));return [...c.values()].map(a=>a.map(x=>x*k));}
function core(){
let out=[];
for(let q of [5,7,9])for(let l of scopes(q,5)){let raw=exact2(q*5,5,l,3000000),mask=exact3(q*5,5,l,8000000);if(raw.timeout||mask.timeout||raw.sat||mask.sat)throw Error("scope not excluded");out.push({n:q*5,k:5,l,raw,mask});}
for(let k of [7,9]){let l=[2*k,k,k,k],raw=exact2(5*k,k,l,3000000),mask=exact3(5*k,k,l,8000000);if(raw.timeout||mask.timeout||raw.sat||mask.sat)throw Error("scope not excluded");out.push({n:5*k,k,l,raw,mask});}
return out;
}
function double(q,k,limit=5000000,strategy=1){let out=[];for(let l of scopes(q,k)){let r=exact4(q*k,k,l,limit,strategy);out.push(r);if(r.timeout||r.sat)break;}return out;}
function k3core(){let a=[];for(let q of [5,7,9])for(let l of scopes(q,3)){let r=exact2(q*3,3,l,1000000),d=exact4(q*3,3,l,1000000,1);if(r.timeout||d.timeout||r.sat||d.sat)throw Error("not excluded");a.push({n:3*q,k:3,l,raw:r,double:d});}return a;}
if(typeof process!=="undefined"&&process.argv.includes("--k3"))console.log(JSON.stringify(k3core(),null,2));else if(typeof process!=="undefined"&&process.argv.includes("--double"))console.log(JSON.stringify(double(Number(process.argv[3]),Number(process.argv[4]),Number(process.argv[5]||5000000),Number(process.argv[6]||1)),null,2));else console.log(JSON.stringify(core(),null,2));
