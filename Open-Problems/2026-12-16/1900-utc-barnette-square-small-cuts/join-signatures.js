
function prof(q){
 let opts=Array.from({length:3},(_,i)=>{let R=[];for(let a=0;a<q;a++)if(a!==i&&a!==3)for(let b=a+1;b<q;b++)if(b!==i&&b!==3)R.push((1<<i)|(1<<a)|(1<<b));return R;});
 return opts[0].flatMap(a=>opts[1].flatMap(b=>opts[2].map(c=>[a,b,c])));
}
function rows(q,A,B){return Array.from({length:q},(_,b)=>{let m=(1<<q)-1;if(b<3)m&=~A[b];for(let i=0;i<3;i++)if(B[i]>>b&1)m&=~(1<<i);return m;});}
function has(q,R){let D=1n;let seen=new Set([0]);for(let a of R){let T=new Set;for(let s of seen)for(let z=a&~s;z;z&=z-1)T.add(s|(z&-z));seen=T;}return seen.has((1<<q)-1);}

function masks(q){return Array.from({length:8},(_,m)=>m).filter(m=>6-pc(m)<=q);}
function pc(n){let a=0;for(;n;n&=n-1)a++;return a}
function profile(m){let A=[0,1,2],z=3;let B=A.map((x,i)=>m>>i&1?x:z++);return [A,B]}
function perm(q){let out=[];function f(a,s){if(a.length===q){out.push(a);return;}for(let i=0;i<q;i++)if(!(s>>i&1))f(a.concat(i),s|1<<i);}f([],0);return out;}
function ok(A,B,C,D){for(let i=0;i<3;i++){if(B[i]===C[i])return false;for(let j=0;j<3;j++)if(j!==i&&(B[i]===D[j]||A[j]===C[i]))return false;}return true;}
function trans(q){let P=perm(q),M=masks(q),E=[],map={};for(let m of M){let [A,B]=profile(m);for(let n of M){let [C,D]=profile(n);let p=P.find(p=>ok(A,B,C.map(x=>p[x]),D.map(x=>p[x])));if(p){E.push([m,n]);map[m+":"+n]=p;}}}return {M,E,map};}

const H=prof(6),Q=prof(5),pp=perm(6);
function direct(a,b){return pp.some(p=>{for(let i=0;i<3;i++){if(a[i]>>p[i]&1)return false;for(let j=0;j<6;j++)if(p[j]===i&&(b[i]>>j&1))return false;}return true;});}
let mat=H.map(a=>H.map(b=>direct(a,b))),f=0;
for(let i=0;i<H.length;i++)for(let j=0;j<H.length;j++){if(mat[i][j]!==has(6,rows(6,H[i],H[j])))throw Error('matching/permutation');f+=!mat[i][j];}
const ix=x=>H.findIndex(a=>a.every((t,i)=>t===x[i]));
function menu(a){return [a,...[0,1,2,4].map(c=>a.map((z,i)=>c!==i&&(z>>c&1)?z^(1<<c)^32:z))].map(ix);}
if(Q.some(a=>Q.some(b=>!menu(a).some(i=>menu(b).some(j=>mat[i][j])))))throw Error('5+5');
let imm=0,one=0;for(let a of Q)for(let b of Q){imm+=!mat[ix(a)][ix(b)];one+=!menu(a).some(i=>mat[i][ix(b)]);}
let u=0;for(let j=0;j<3;j++)for(let k=0;k<3;k++)if(j!==k){let a=[7,7,7].map((z,i)=>(i===j?z:z^(1<<j)^16)^(i===k?0:(1<<k)^32));if(!mat[ix(a)].every(Boolean))throw Error('4+6');u++;}
console.log(JSON.stringify({profiles:H.length,ordered:H.length**2,f,universals:mat.filter(a=>a.every(Boolean)).length,raw5fail:imm,oneSide5fail:one,recolored5pairs:Q.length**2,fourCandidates:u}));
