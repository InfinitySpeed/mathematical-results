import { readFileSync } from 'node:fs';

function parse(src){
 const M=[...src.matchAll(/^(\S+)\n\n\[\[/gm)];return M.map((q,id)=>{
  let n=+q[1].slice(1,3),raw=src.slice(q.index+q[0].length,M[id+1]?.index??src.length).split('\n').slice(2,2+n);if(raw.some(r=>r.length!==n)||raw.length!==n)throw Error('parse '+q[1]+' '+raw[0]);return {name:q[1],A:raw};
 });
}
const D=[[1,0],[-1,0],[0,1],[0,-1]],key=(x,y)=>x+1000*y;
function decode(A){
 let n=A.length,m=A[0].length, id=A.map(r=>Array(m).fill(-1)),tiles=[];
 for(let y=0;y<n;y++)for(let x=0;x<m;x++)if(id[y][x]<0){let a=[[x,y]],t=tiles.length;id[y][x]=t;for(let i=0;i<a.length;i++){let [u,v]=a[i];for(let [h,k] of D){let r=u+h,s=v+k;if(A[s]?.[r]===A[y][x]&&id[s][r]<0){id[s][r]=t;a.push([r,s]);}}}if(a.length!==5)throw Error('bad component '+n+' '+x+','+y+':'+JSON.stringify(a));tiles.push(a);}
 return {tiles,id,n,m};
}
const memo=new Map;
function locked(a,b) {
 let P=[...a,...b],n=P.length,k=n/2,mnX=Math.min(...P.map(x=>x[0])),mnY=Math.min(...P.map(x=>x[1]));let z=P.map(p=>key(p[0]-mnX,p[1]-mnY)).sort((a,b)=>a-b).join();
 if(memo.has(z))return memo.get(z);
 let adj=P.map(([x,y])=>P.reduce((s,[u,v],i)=>Math.abs(x-u)+Math.abs(y-v)===1?s|(1<<i):s,0));let full=(1<<n)-1;
 function con(m){let old=0,newm=m&-m;while(old!==newm){old=newm;for(let t=old;t;t&=t-1)newm|=adj[31-Math.clz32(t&-t)]&m;}return old===m;}
 let res=true;let cnt=0;for(let q=(1<<k)-1;q<1<<(n-1);){if(con(q)&&con(full^q)){cnt++;if(cnt>1){res=false;break;}}let u=q&-q,w=q+u;q=w|(((q^w)>>>2)/u);}
 memo.set(z,res);return res;
}
function rotate(a){return Array.from({length:a[0].length},(_,i)=>a.map(row=>row[i]).reverse().join(''));}
function orbs(a){let L=[];for(let k=0;k<4;k++){L.push(a,a.map(r=>[...r].reverse().join('')));a=rotate(a);}return L;}
function joint(A,B,s=0){let h=A.n;if(B.n!==h)throw Error('height');let L=new Set;for(let y=0;y<h;y++){let a=A.id[y][A.m-1],b=B.id[y][0];L.add(a*10000+b);}let checks=0;for(let z of L){let a=z/10000|0,b=z%10000;let P=A.tiles[a],Q=B.tiles[b].map(([x,y])=>[x+A.m,y]);checks++;if(!locked(P,Q))return [false,checks];}return [true,checks];}


function cut(A,i){let M=new Map;let groups=[];for(let y=0;y<A.n;y++)if(A.id[y][i-1]===A.id[y][i]){let t=A.id[y][i];if(!M.has(t)){M.set(t,groups.length);groups.push([]);}groups[M.get(t)].push(y);}return JSON.stringify(groups);}
function local(A){let n=A.length,m=A[0].length;let tiles=new Map;for(let y=0;y<n;y++)for(let x=0;x<m;x++){let q=A[y][x];if(!tiles.has(q))tiles.set(q,[]);tiles.get(q).push([x,y]);}
 for(let P of tiles.values())if(P.length!==5||!connected(P))return [false,'tile'];
 let seen=new Set;for(let y=0;y<n;y++)for(let x=0;x<m;x++)for(let [u,v] of [[x+1,y],[x,y+1]])if(A[v]?.[u]!==undefined&&A[y][x]!==A[v][u]){let a=A[y][x],b=A[v][u];let k=[a,b].sort((a,b)=>a-b).join();if(seen.has(k))continue;seen.add(k);if(!locked(tiles.get(a),tiles.get(b)))return [false,'unlock'];}return [true,seen.size];}
function connected(P){let p=new Set(P.map(([x,y])=>key(x,y)));let S=[...P.slice(0,1)];p.delete(key(...S[0]));for(let i=0;i<S.length;i++){let [x,y]=S[i];for(let [u,v] of D)if(p.delete(key(x+u,y+v)))S.push([x+u,y+v]);}return !p.size;}
function stretch(A,i,j,k){let col=[...Array.from({length:i},(_,x)=>x)];for(let l=0;l<k;l++)for(let x=i;x<j;x++)col.push(x);for(let x=j;x<A.m;x++)col.push(x);
let n=A.n,m=col.length,par=Array.from({length:n*m},(_,i)=>i),f=i=>par[i]===i?i:(par[i]=f(par[i]));const join=(x,y,u,v)=>par[f(y*m+x)]=f(v*m+u);
 for(let y=0;y<n;y++)for(let x=0;x<m;x++){
  let t=A.id[y][col[x]];if(y&&A.id[y-1][col[x]]===t)join(x,y,x,y-1);
  if(x&&((col[x]===col[x-1]+1&&A.id[y][col[x]-1]===t)||(col[x]===i&&col[x-1]===j-1&&A.id[y][i-1]===t)))join(x,y,x-1,y);
 }return Array.from({length:n},(_,y)=>Array.from({length:m},(_,x)=>f(y*m+x)));
}


function cutRich(A,i){
 let M=new Map;let groups=[];for(let y=0;y<A.n;y++)if(A.id[y][i-1]===A.id[y][i]){let t=A.id[y][i];if(!M.has(t)){M.set(t,groups.length);groups.push([A.tiles[t].filter(p=>p[0]<i).length,[]]);}groups[M.get(t)][1].push(y);}return JSON.stringify(groups);
}
function glue(A,i,B,j){
 let n=A.n,m=i+B.m-j, js=new Map;
 for(let y=0;y<n;y++)if(A.id[y][i-1]===A.id[y][i]&&B.id[y][j-1]===B.id[y][j])js.set(B.id[y][j],A.id[y][i-1]);
 let a=Array.from({length:n},(_,y)=>Array.from({length:m},(_,x)=>x<i?A.id[y][x]:(js.get(B.id[y][j+x-i])??(10000+B.id[y][j+x-i]))));
 return local(a);
}

const dat=parse(readFileSync(process.argv[2],"utf8"));
const A=dat.flatMap(z=>orbs(z.A).map((a,i)=>({name:z.name+':'+i,...decode(a)})));
let count=0;
for(const a of A)for(const b of A)if(a.n===b.n){count++;if(joint(a,b)[0])throw Error('unexpected locked seam');}
let directCutMatches=0;for(const a of A)for(let i=1;i<a.m;i++)for(let j=i+1;j<a.m;j++)if(cut(a,i)===cut(a,j))directCutMatches++;
const G=new Map;let x=0,richDifferentPositions=0;for(const a of A)for(let i=1;i<a.m;i++){x++;let k=a.n+cutRich(a,i);if(!G.has(k))G.set(k,new Set);G.get(k).add(i);}for(let a of G.values())if(a.size>1)richDifferentPositions++;
console.log({tiles:dat.length,oriented:A.length,seams:count,cutOccurrences:x,richStates:G.size,directCutMatches,richDifferentPositions});
if(dat.length!==38||count!==53120||G.size!==1866||directCutMatches!==0||richDifferentPositions!==0)throw Error('unexpected counts');
