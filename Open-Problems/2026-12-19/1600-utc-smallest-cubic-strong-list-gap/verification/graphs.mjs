function enumerate(){
const pop=x=>{let k=0;while(x){x&=x-1;k++;}return k;};const vlist=(b)=>{let a=[];while(b){let i=31-Math.clz32(b&-b);a.push(i);b&=b-1;}return a;};
const edge=A=>A.flatMap((m,i)=>vlist(m).filter(j=>j>i).map(j=>[i,j]));
const add=(A,i,j)=>{A[i]|=1<<j;A[j]|=1<<i;},del=(A,i,j)=>{A[i]&=~(1<<j);A[j]&=~(1<<i);};
function sig(A,i){let used=0,b=1<<i,c=[];while(b){c.push(pop(b));used|=b;let d=0;for(const j of vlist(b))d|=A[j];b=d&~used;}return c.join('')+'/'+vlist(A[i]).map(j=>pop(A[i]&A[j])).sort().join('');}
function iso(A,B,a,b){let n=A.length,im=Array(n).fill(-1),used=0;
function dfs(i){if(i===n)return true;let k=-1,can;
for(let u=0;u<n;u++)if(im[u]<0){
 let q=0;for(let v=0;v<n;v++)if(!(used>>v&1)&&a[u]===b[v]&&im.every((x,j)=>x<0||(A[u]>>j&1)===(B[v]>>x&1)))q|=1<<v;
 if(!q)return false;if(k<0||pop(q)<pop(can)){k=u;can=q;if(pop(q)===1)break;}}
 for(const v of vlist(can)){im[k]=v;used|=1<<v;if(dfs(i+1))return true;used^=1<<v;im[k]=-1;}return false;
}return dfs(0);}
function insert(A,es,v,w){let n=A.length, [a,b]=es[v],[c,d]=es[w],B=A.concat(0,0);del(B,a,b);del(B,c,d);add(B,a,n);add(B,b,n);add(B,c,n+1);add(B,d,n+1);add(B,n,n+1);return B;}
let levels={4:[[14,13,11,7]]},checks=0,writes=0,dupes=0;
for(let n=6;n<=12;n+=2){
 let db=new Map();
 for(const A of levels[n-2]){let E=edge(A);for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){
  const B=insert(A,E,i,j),s=B.map((_,k)=>sig(B,k)),hash=s.slice().sort().join('|');let L=db.get(hash)??[];checks++;
  if(L.some(x=>iso(B,x.B,s,x.s))){dupes++;continue;}L.push({B,s});db.set(hash,L);writes++;
 }}
 for(const A of levels[n-2]) for(let i=0;i<A.length;i++){
 const B=A.concat(0,0), ns=vlist(A[i]),a=A.length,b=a+1;
 del(B,i,ns[1]);del(B,i,ns[2]);add(B,a,ns[1]);add(B,b,ns[2]);add(B,i,a);add(B,a,b);add(B,b,i);
 let s=B.map((_,k)=>sig(B,k)),hash=s.slice().sort().join('|');let L=db.get(hash)??[];checks++;
 if(L.some(x=>iso(B,x.B,s,x.s))){dupes++;continue;}L.push({B,s});db.set(hash,L);writes++;
 }
 if(n!==6){
 let B=Array(n).fill(0);
 if(n%4===0){for(let z=0;z<n;z+=4){for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(i+j!==1)add(B,z+i,z+j);add(B,z+1,(z+4)%n);}}
 else {for(let z of [0,5]){for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(i+j!==1)add(B,z+i,z+j);add(B,z,z+4);add(B,z+1,z+4);}add(B,4,9);}
 let s=B.map((_,k)=>sig(B,k)),hash=s.slice().sort().join('|');let L=db.get(hash)??[];if(L.some(x=>iso(B,x.B,s,x.s)))throw Error('prime duplicate');L.push({B,s});db.set(hash,L);writes++;
 }
 levels[n]=[...db.values()].flat().map(x=>x.B);
 if(levels[n].length!==({6:2,8:5,10:19,12:85})[n])throw Error('wrong count '+n+' '+levels[n].length);
}
function conflict(A){let E=edge(A),B=Array(E.length).fill(0);for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){
const [a,b]=E[i], [c,d]=E[j];if([a,b].some(x=>x===c||x===d||((A[x]>>c)&1)||((A[x]>>d)&1)))add(B,i,j);}
return {E,B};}
function parts(B,K){let masks=Array(K).fill(0),out=[],n=B.length;
function dfs(left,k){if(!left){out.push(masks.slice());return;}let v=-1,nb=-1,dg=-1;for(const i of vlist(left)){
 let occ=masks.slice(0,k).filter(m=>m&B[i]).length, g=pop(left&B[i]);if(occ>nb||occ===nb&&g>dg){nb=occ;dg=g;v=i;}}
 for(let i=0;i<Math.min(k+1,K);i++)if(!(masks[i]&B[v])){masks[i]|=1<<v;dfs(left^(1<<v),Math.max(k,i+1));masks[i]^=1<<v;}
}dfs((1<<n)-1,0);return out;}
for(const [n,L] of Object.entries(levels))for(const A of L){
 if(A.length!==+n||A.some((b,i)=>pop(b)!==3||(b>>i&1)||vlist(b).some(j=>j>=+n||!(A[j]>>i&1)))||sig(A,0).split('/')[0].split('').reduce((s,z)=>s+Number(z),0)!==+n)throw Error('invalid cubic generator host');
}
let cand={}, hist={};
for(const n of [10,12]){cand[n]=[];hist[n]={};for(let id=0;id<levels[n].length;id++){const A=levels[n][id],{B,E}=conflict(A);const p=parts(B,6);let val=!p.length?'7+':p.some(x=>!x[5])?'5-':'6';hist[n][val]=(hist[n][val]??0)+1;
if(val==='6')cand[n].push({id,A,B,E,pc:edge(B).length,p,summary:[...new Set(p.map(x=>x.map(pop).sort((a,b)=>a-b).join('')))]});}}
return {levels,checks,writes,dupes,hist,cand};}
export {enumerate};
