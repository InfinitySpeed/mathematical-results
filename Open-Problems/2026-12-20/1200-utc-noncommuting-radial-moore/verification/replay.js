"use strict";
function solve(d,reverse=false){
 const n=d*d+1, start=1+d, A=Array.from({length:n},()=>new Set()), C=Array.from({length:n},()=>new Int8Array(n).fill(0)), D=new Int8Array(n),rem=Array(n).fill(d);
 let nodes=0, leaves=0, good=0, moore=0, noncomm=0; const profiles={},examples=[];
 function adjust(uv,sgn){for(const [x,y] of uv){let c=C[x][y];D[x]+=Number(c+sgn===2)-Number(c===2);D[y]+=Number(c+sgn===2)-Number(c===2);C[x][y]+=sgn;C[y][x]+=sgn}}
 function set(u,v){const uv=[[u,v],...[...A[u]].map(x=>[x,v]),...[...A[v]].map(x=>[x,u])];if(uv.some(([x,y])=>x===y||C[x][y]>=2))return null;
 adjust(uv,1);if(uv.some(([x,y])=>D[x]>1||D[y]>1||C[x][y]===2&&(A[x].has(y)||x===u&&y===v))){adjust(uv,-1);return null} A[u].add(v);A[v].add(u);rem[u]--;rem[v]--;return uv;}
 function undo(u,v,uv){A[u].delete(v);A[v].delete(u);rem[u]++;rem[v]++;adjust(uv,-1)}
 for(let i=1;i<=d;i++){if(!set(0,i))throw Error("root");for(let j=0;j<d-1;j++)if(!set(i,start+(i-1)*(d-1)+j))throw Error("base")}
 const group=u=>Math.floor((u-start)/(d-1));
 function fin(){leaves++;const r=[],o=[],cent=[];for(let u=0;u<n;u++){const miss=[...C[u]].flatMap((q,v)=>q===0&&v!==u?[v]:[]);if(miss.length>1)return;r[u]=C[u].indexOf(2);o[u]=miss[0]??-1;if(r[u]<0)cent.push(u)}
 if(!r.some(x=>x>=0)){moore++;return}good++;let comm=r.every((x,u)=>x<0||o[x]===r[o[u]]);if(!comm)noncomm++;const key=cent.length+" "+comm;profiles[key]=(profiles[key]??0)+1;
 if(!examples.some(e=>e.key===key))examples.push({key,edges:A.flatMap((s,u)=>[...s].filter(v=>v>u).map(v=>[u,v]))});
 }
 function rec(){nodes++; let v=-1,usable=null,best=Infinity;
 for(let i=start;i<n;i++)if(rem[i]){
   const s=[];for(let j=start;j<n;j++)if(i!==j&&rem[j]&&group(i)!==group(j)&&!A[i].has(j))s.push(j);
   if(s.length<rem[i])return;
   const slack=s.length-rem[i];if(slack<best||slack===best&&reverse){best=slack;v=i;usable=s}
 }
 if(v<0){fin();return}if(reverse)usable.reverse();
 function extend(k){if(!rem[v]){rec();return}if(usable.length-k<rem[v])return;for(let t=k;t<=usable.length-rem[v];t++){let w=usable[t];const uv=set(v,w);if(uv){extend(t+1);undo(v,w,uv)}}}
 extend(0);
 }
 rec();
 return {d,reverse,nodes,leaves,good,moore,noncomm,profiles,examples};
}

function independent(d){
const n=1+d*d, start=1+d, A=new Uint32Array(n), req=new Uint8Array(n).fill(d);
const join=(u,v)=>{A[u]^=1<<v;A[v]^=1<<u};
for(let i=1;i<=d;i++){join(0,i);req[0]--;req[i]--;for(let j=0;j<d-1;j++){let v=start+(i-1)*(d-1)+j;join(i,v);req[i]--;req[v]--;}}
const grp=x=>Math.floor((x-start)/(d-1));
const bitcount=b=>{b-=b>>>1&0x55555555;b=(b&0x33333333)+(b>>>2&0x33333333);return ((b+(b>>>4)&0x0f0f0f0f)*0x1010101)>>>24};
let nodes=0,probes=0,good=0,moore=0,noncomm=0;const profiles={};
function validate(){for(let i=0;i<n;i++){let r=0,o=0;for(let j=0;j<n;j++)if(i!==j){const t=(A[i]>>>j&1)+bitcount(A[i]&A[j]);if(t>2||(A[i]>>>j&1)&&t>1||t===2&&++r>1||t===0&&!req[i]&&!req[j]&&++o>1)return false;}}return true}
function finish(){const r=[],o=[];for(let i=0;i<n;i++){r[i]=-1;o[i]=-1;for(let j=0;j<n;j++)if(i!==j){const t=(A[i]>>>j&1)+bitcount(A[i]&A[j]);if(t===0)o[i]=j;if(t===2)r[i]=j;}}if(r.every(k=>k<0)){moore++;return}good++;let comm=r.every((x,i)=>x<0||o[x]===r[o[i]]);if(!comm)noncomm++;let key=r.filter(x=>x<0).length+":"+comm;profiles[key]=(profiles[key]??0)+1;}
function scan(){nodes++;let best=1e9,u=-1,cand=[];
for(let i=n-1;i>=start;i--)if(req[i]){const cs=[];for(let j=n-1;j>=start;j--)if(req[j]&&grp(i)!==grp(j)&&!(A[i]>>>j&1))cs.push(j);let slack=cs.length-req[i];if(slack<0)return;if(slack<best){best=slack;u=i;cand=cs}}
if(u<0){finish();return}const k=req[u];function choose(at,left){if(!left){probes++;if(validate())scan();return;}for(let z=at;z<=cand.length-left;z++){const v=cand[z];join(u,v);req[u]--;req[v]--;choose(z+1,left-1);req[u]++;req[v]++;join(u,v);}}choose(0,k);
}
scan();return {d,nodes,probes,good,moore,noncomm,profiles};}

function star(d, family="all"){
 const m=d-1, all=[];
 function perms(a,l=0){if(l===m)all.push(a.slice());else for(let j=l;j<m;j++){[a[j],a[l]]=[a[l],a[j]];perms(a,l+1);[a[j],a[l]]=[a[l],a[j]]}}
 perms(Array.from({length:m},(_,i)=>i));
 const id=all[0], der=all.filter(p=>p.every((y,x)=>x!==y)), choices=family==="translations"?der.filter(p=>p.every((y,x)=>y===(x+p[0])%m)):der;
 const edges=[];const P=Array.from({length:d},()=>Array(d).fill(null));for(let i=1;i<d;i++){P[0][i]=P[i][0]=id;for(let j=1;j<i;j++)edges.push([j,i]);}
 let nodes=0,triangleFree=0,valid=0,noncomm=0,moore=0,sample=null;const profiles={};
 function inspect(){triangleFree++;const r=new Int16Array(d*m).fill(-1),o=r.slice();for(let i=0;i<d;i++)for(let x=0;x<m;x++)for(let j=0;j<d;j++)if(i!==j){const hits=new Uint8Array(m);hits[P[i][j][x]]++;for(let k=0;k<d;k++)if(k!==i&&k!==j)hits[P[k][j][P[i][k][x]]]++;for(let y=0;y<m;y++){const z=i*m+x,w=j*m+y;if(hits[y]===0){if(o[z]!==-1)return;o[z]=w}if(hits[y]===2){if(r[z]!==-1)return;r[z]=w} if(hits[y]>2)return}}
 if(r.every(x=>x<0)){moore++;return}valid++;const nc=r.filter(x=>x>=0).length, comm=r.every((x,z)=>x<0||o[x]===r[o[z]]);if(!comm){noncomm++;if(!sample)sample=JSON.parse(JSON.stringify(P));}const key=nc+":"+comm;profiles[key]=(profiles[key]??0)+1;
 }
 function go(h){nodes++;if(h===edges.length){inspect();return}const [i,j]=edges[h];
 for(const p of choices){const inv=p.map((_,x)=>p.indexOf(x));P[i][j]=p;P[j][i]=inv;let ok=true;
 for(let k=1;k<d&&ok;k++)if(k!==i&&k!==j&&P[i][k]&&P[j][k])for(let x=0;x<m;x++)if(P[j][k][p[x]]===P[i][k][x]){ok=false;break}
 if(ok)go(h+1);P[i][j]=P[j][i]=null;
 }}
 go(0);return {d,family,nodes,triangleFree,valid,noncomm,moore,profiles,sample};
}

function replayStar(d){
const m=d-1, n=d*d+1, A=Array.from({length:n},()=>new Set()), moves=[], edges=[], id=Array.from({length:m},(_,i)=>i);
function perm(a){if(a.length===m){if(a.every((x,i)=>x!==i))moves.push(a);return}for(let i=0;i<m;i++)if(!a.includes(i))perm([...a,i]);}perm([]);
const v=(i,x)=>1+d+i*m+x;
function link(a,b,t){if(t){A[a].add(b);A[b].add(a)}else{A[a].delete(b);A[b].delete(a)}}
for(let i=0;i<d;i++){link(0,1+i,true);for(let x=0;x<m;x++)link(1+i,v(i,x),true);if(i)for(let x=0;x<m;x++)link(v(0,x),v(i,id[x]),true);}
for(let i=1;i<d;i++)for(let j=i+1;j<d;j++)edges.push([i,j]);let raw=0,triangleFree=0,valid=0,moore=0;
function test(){raw++;for(let a=0;a<n;a++)for(const b of A[a])if(b>a)for(const w of A[a])if(w>b&&A[b].has(w))return;
triangleFree++;
let defects=0;
for(let a=0;a<n;a++){const q=new Int8Array(n);q[a]=1;for(const b of A[a]){q[b]++;for(const x of A[b])if(x!==a)q[x]++}if(q.some(x=>x>2)||q.filter(x=>x===0).length>1)return;
defects+=q.some(x=>x===0);}
if(defects)valid++;else moore++;
}
function go(k){if(k===edges.length){test();return}const [i,j]=edges[k];for(const p of moves){for(let x=0;x<m;x++)link(v(i,x),v(j,p[x]),true);go(k+1);for(let x=0;x<m;x++)link(v(i,x),v(j,p[x]),false);}}
go(0);return {d,raw,triangleFree,valid,moore};
}

function spectralCheck(){
const poly={3:[1,-3],5:[1,-5,5],7:[1,-7,14,-7],11:[1,-11,44,-77,55,-11]};
const stops={3:25n,5:17n,7:225n,11:2817n}, squares={};
const Cs=(x,h)=>{let a=2n,b=x;let sum=1n+b;for(let j=2;j<=h;j++){[a,b]=[b,x*b-a];sum+=b}return sum;};
let exact=0;
function sq(n){if(n<0n)throw Error();if(n===0n)return 0n;let k=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){const h=(k+n/k)/2n;if(h>=k)return k;k=h;}}
let angles=0;
for(const p of [3,5,7,11]){const h=(p-1)/2;squares[p]=[];for(let d=3;d<=1000;d++){const D=4n*BigInt(d)-3n;const Q=poly[p].reduce((r,x,i)=>r*D*D+BigInt(x)*16n**BigInt(i),0n);
const N=Array.from({length:h+1},(_,i)=>{if(!i)return 16n**BigInt(h);let a=2n,b=32n-D*D;for(let j=2;j<=i;j++)[a,b]=[b,(32n-D*D)*b-256n*a];return b*16n**BigInt(h-i);}).reduce((a,b)=>a+b,0n)*((-1n)**BigInt(h));
if(Q!==N)throw Error("norm");exact++;const s=sq(N);
if(s*s===N){if(D>=stops[p])throw Error("gap");squares[p].push(d);}
}
for(let l=2;l<=100;l++){let count=0;for(let j=0;j<2*l;j++){const v=2*Math.cos(Math.PI*(2*j+(l%2))/(2*l));
const t=poly[p].reduce((r,x)=>r*v*v+x,0);count+=Math.abs(t)<1e-8?1:0;angles++;}
if(count!==(l%p===0?2*(p-1):0))throw Error("mode overlap");}
}
return {exact,angles,squares};
}

function walkCheck(){
let cases=0,entries=0;
for(let n=5;n<=20;n++)for(let mode=1;mode<=4;mode++){
const S=Array.from({length:n},(_,i)=>new Set());for(let i=0;i<n;i++)for(let j=1;j<=mode;j++){S[i].add((i+j)%n);S[(i+j)%n].add(i)}
const d=S[0].size;
for(let u=0;u<n;u++){
const one=Array(n).fill(0);one[u]=1;
const mult=w=>S.map(s=>[...s].reduce((x,i)=>x+w[i],0));
let before=one,curr=mult(one);let frontier=[[u,-1]];
for(let k=1;k<=5;k++){
frontier=frontier.flatMap(([v,w])=>[...S[v]].filter(x=>x!==w).map(x=>[x,v]));
const tally=Array(n).fill(0);for(const [v] of frontier)tally[v]++;
for(let i=0;i<n;i++){entries++;if(curr[i]!==tally[i])throw Error("walk");}
const next=mult(curr).map((x,i)=>x-(k===1?d:d-1)*before[i]);before=curr;curr=next;cases++;
}
}}
return {cases,entries};
}
console.log(spectralCheck(), walkCheck());
for(const d of [3,4]){for(const rev of [false,true])console.log(solve(d,rev));console.log(independent(d));}
for(const d of [3,4,5]){console.log(star(d));console.log(replayStar(d));}
console.log(star(6,"translations"));
