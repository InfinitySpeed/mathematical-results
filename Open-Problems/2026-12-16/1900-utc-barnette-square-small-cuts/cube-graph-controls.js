
function masks(q){return Array.from({length:8},(_,m)=>m).filter(m=>6-pc(m)<=q);}
function pc(n){let a=0;for(;n;n&=n-1)a++;return a}
function profile(m){let A=[0,1,2],z=3;let B=A.map((x,i)=>m>>i&1?x:z++);return [A,B]}
function perm(q){let out=[];function f(a,s){if(a.length===q){out.push(a);return;}for(let i=0;i<q;i++)if(!(s>>i&1))f(a.concat(i),s|1<<i);}f([],0);return out;}
function ok(A,B,C,D){for(let i=0;i<3;i++){if(B[i]===C[i])return false;for(let j=0;j<3;j++)if(j!==i&&(B[i]===D[j]||A[j]===C[i]))return false;}return true;}
function trans(q){let P=perm(q),M=masks(q),E=[],map={};for(let m of M){let [A,B]=profile(m);for(let n of M){let [C,D]=profile(n);let p=P.find(p=>ok(A,B,C.map(x=>p[x]),D.map(x=>p[x])));if(p){E.push([m,n]);map[m+":"+n]=p;}}}return {M,E,map};}

function cubeTree(T,ports,perms){
 let G=Array.from({length:8*T.length},()=>new Set), gone=new Set;
 const edge=(x,y)=>{G[x].add(y);G[y].add(x)};
 for(let i=0;i<T.length;i++){for(let j of ports[i])gone.add(8*i+j);for(let c=0;c<8;c++)for(let d of [1,2,4])if(c<(c^d)&&!ports[i].includes(c)&&!ports[i].includes(c^d))edge(8*i+c,8*i+(c^d));}
 let k=0;
 for(let i=0;i<T.length;i++)for(let j of T[i])if(i<j){
 const u=ports[i][T[i].indexOf(j)],v=ports[j][T[j].indexOf(i)],p=perms[k++]??[0,1,2];
 for(let d=0;d<3;d++){const x=8*i+(u^(1<<d)),y=8*j+(v^(1<<p[d]));if(gone.has(x)||gone.has(y))throw Error("adjacent portal");edge(x,y);}
 }
 let ix=Array.from({length:G.length},(_,i)=>i).filter(i=>!gone.has(i)),ind=new Map(ix.map((x,i)=>[x,i]));
 return ix.map(x=>[...G[x]].map(y=>ind.get(y)));
}
function sq(G){return G.map((row,i)=>[...new Set(row.flatMap(j=>[j,...G[j]]).filter(x=>x!==i))]);}
function color(H,q,cap=1e6){
 let n=H.length,C=new Int8Array(n).fill(-1), masks=new Uint32Array(n),nbs=H.map(()=>new Uint8Array(q)),count=0;
 let at=H.reduce((a,x,i)=>x.length>H[a].length?i:a,0);
 function go(l,z){if(++count>cap)return 2;if(l===n)return 1;
  let v=-1,score=-1;for(let i=0;i<n;i++)if(C[i]<0){let s=32*pc(masks[i])+H[i].length;if(s>score){v=i;score=s;}}
  if(!l)v=at;
  let k=((1<<Math.min(q,z+1))-1)&~masks[v];
  for(;k;k&=k-1){let bit=k&-k,c=Math.log2(bit);C[v]=c;for(let u of H[v])if(!nbs[u][c]++)masks[u]|=bit;
   let r=go(l+1,Math.max(z,c+1));if(r)return r;
   for(let u of H[v])if(!--nbs[u][c])masks[u]^=bit; C[v]=-1;
  }return 0;
 }
 let status=go(0,0);return {status,count,colors:[...C]};
}

let seed=29818552, rng=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n};
const p=perm(3), out={control:0,four:0,five:0};
for(let z=0;z<240;z++){
 let n=1+rng(8),T=Array.from({length:n},()=>[]),side=[0];
 for(let i=1;i<n;i++){let L=T.slice(0,i).map((a,j)=>a.length<4?j:-1).filter(j=>j>=0),k=z%4===0?i-1:L[rng(L.length)];T[i].push(k);T[k].push(i);side[i]=1-side[k];}
 let U=T.map(r=>{let A=r.length===2&&rng(2)?[0,7]:[0,3,5,6].slice(0,r.length);for(let j=A.length-1;j>0;j--){let k=rng(j+1);[A[j],A[k]]=[A[k],A[j]];}return A;});
 let G=cubeTree(T,U,Array.from({length:n-1},()=>p[rng(6)])),H=sq(G),want=side.some((_,k)=>T.every((x,i)=>side[i]!==side[k]||x.length===4))||n===1;
 let r=color(H,4);if((r.status===1)!==want||r.status===2)throw Error('4');if(r.status===0)r=color(H,5);
 if(r.status!==1)throw Error('5 '+z);
 for(let i=0;i<G.length;i++)if(G[i].length!==3||new Set([r.colors[i],...G[i].map(j=>r.colors[j])]).size!==4)throw Error('literal');
 out.control++;out[want?'four':'five']++;
}
console.log(JSON.stringify(out));