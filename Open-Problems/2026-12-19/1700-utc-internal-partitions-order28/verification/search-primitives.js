const n=28,F=(1<<28)-1,pc=x=>{x-=(x>>>1)&0x55555555;x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24};
function cert(A,cap=100){let nodes=0,count=0,w=null,W=[];
function rec(R,B){nodes++;while(true){let r=R,b=B;for(let i=0;i<28;i++){let s=1<<i,a=A[i],x=pc(a&R),y=pc(a&B);
if(x>6){if(b&s)return;r|=s}if(y>6){if(r&s)return;b|=s}
if((r&s)&&y===6)r|=a&~B;if((b&s)&&x===6)b|=a&~R;
if(r&b)return;
}if(r===R&&b===B)break;R=r;B=b}if(!B&&R===F)return;
let u=F&~(R|B);if(!u){count++;w=R;W.push(R);return}let s=0,best=-1;while(u){let t=u&-u;u^=t;let i=31-Math.clz32(t);let k=pc(A[i]&(R|B));if(k>best){s=t;best=k}}
rec(R|s,B);if(count<cap)rec(R,B|s);}
rec(1,0);return {count,nodes,w,W};}
function seed(){let a=Array(28).fill(0);const e=(i,j)=>{a[i]|=1<<j;a[j]|=1<<i};for(let i=0;i<27;i++)for(let j=i+1;j<27;j++){let g=i<5?0:i<10?1:i<13?2:i<20?3:4,h=j<5?0:j<10?1:j<13?2:j<20?3:4;if((g===0&&[0,1,2].includes(h))||(g===1&&h===3)||([2,3].includes(g)&&h===4)||(g===4&&[1,6].includes(j-i)))e(i,j)}return a;}
let rng=19261219;function ri(k){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return (rng>>>0)%k}
function edges(a){let es=[];for(let i=0;i<28;i++)for(let j=i+1;j<28;j++)if(a[i]>>j&1)es.push([i,j]);return es;}
function insert(a,s){a=a.slice();for(const[i,j] of s){a[i]^=(1<<j)|(1<<27);a[j]^=(1<<i)|(1<<27);a[27]|=(1<<i)|(1<<j);}return a}
function sw(a){let i=ri(28),j=ri(28),k=ri(28),l=ri(28);if(new Set([i,j,k,l]).size<4||!(a[i]>>j&1)||!(a[k]>>l&1)||(a[i]>>k&1)||(a[j]>>l&1))return null;
let b=a.slice();b[i]^=(1<<j)|(1<<k);b[j]^=(1<<i)|(1<<l);b[k]^=(1<<l)|(1<<i);b[l]^=(1<<k)|(1<<j);return b}


function* flips(A){let E=edges(A);for(let x=0;x<E.length;x++)for(let y=x+1;y<E.length;y++){let [i,j]=E[x],[k,l]=E[y];if(i===k||i===l||j===k||j===l)continue;
for(let h=0;h<2;h++){if(h)[k,l]=[l,k];if((A[i]>>k&1)||(A[j]>>l&1))continue;yield [i,j,k,l];}}}
function flip(A,[i,j,k,l]){let b=A.slice();b[i]^=(1<<j)|(1<<k);b[j]^=(1<<i)|(1<<l);b[k]^=(1<<l)|(1<<i);b[l]^=(1<<k)|(1<<j);return b;}
function survives(A,W,V){let s=0;end:for(let R of W){for(let i of V){let mask=(R>>i&1)?R:F^R;if(pc(A[i]&mask)<6)continue end;}s++;}return s;}

function* lower(A,R,i){let same=R>>i&1?R:F^R;let X=A[i]&same,Y=(F^same)&~A[i];while(X){let s=X&-X,j=31-Math.clz32(s);X^=s;let y=Y;while(y){let t=y&-y,k=31-Math.clz32(t);y^=t;let L=A[k]&~A[j]&~((1<<i)|(1<<j)|(1<<k));while(L){let u=L&-L;L^=u;yield [i,j,k,31-Math.clz32(u)];}}}}

function missGraph(chords,om){let a=seed();const tor=(i,j)=>{a[i]^=1<<j;a[j]^=1<<i};tor(20,26);tor(26,27);tor(20,27);for(let i=10;i<20;i++){tor(i,27);tor(i,20+om[i-10]);}for(const [i,j] of chords)tor(i+20,j+20);return a;}
function sampleMiss(){let m=[],ch=[];while(ch.length<5){let i=ri(8),j=ri(8);if(i>j)[i,j]=[j,i];if(i===j||j-i===1||j-i===7||ch.some(e=>e[0]===i&&e[1]===j))continue;ch.push([i,j]);m.push(i,j)}for(let i=9;i>0;i--){let j=ri(i+1);[m[i],m[j]]=[m[j],m[i]]}return {m,ch}}

function seed14(){let p=[2,4,6,1,1,2,4,8],j=0,b=p.map(s=>Array.from({length:s},()=>j++)),A=Array(28).fill(0);const e=(i,j)=>{A[i]|=1<<j;A[j]|=1<<i};for(const x of ['03','04','06','07','14','15','17','25','26','27','36','37','47','56'])for(const i of b[+x[0]])for(const j of b[+x[1]])e(i,j);for(let z of [1,6])for(let i of b[z])for(let j of b[z])if(i<j)e(i,j);return A}
function ham(A){let t=[0];let nodes=0;function rec(m,i){if(++nodes>1500)return false;if(!m)return A[i]&1;let u=m&A[i],v=[];while(u){let s=u&-u;u^=s;v.push(31-Math.clz32(s));}while(v.length){let k=ri(v.length),j=v[k];v[k]=v[v.length-1];v.pop();if(m!==1<<j&&pc(A[j]&(m^1<<j))===0)continue;t.push(j);if(rec(m^1<<j,j))return true;t.pop();}return false;}return rec(F^1,0)?t:null}
function remove14(A,t){let B=A.slice();for(let i=0;i<28;i++){let x=t[i],y=t[(i+1)%28];B[x]^=1<<y;B[y]^=1<<x;}return B;}


// Functions are provided for independent exploration. Pinned results use verification/*.js.
if(typeof module!=='undefined')module.exports={cert,seed,insert,sw,edges,flips,flip,survives,lower,seed14,ham,remove14,missGraph,sampleMiss};