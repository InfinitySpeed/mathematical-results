const result = (()=>{
const strict=(a,b,c)=>Number(a===b)+Number(b===c)+Number(a===c)===1;
const lines=(table)=>{let b=[];for(let i=1;i<table.length;i++)for(let j=i+1;j<table.length;j++)if(table[i][j]>j)b.push([i,j,table[i][j]]);return b;};
const xor=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i^j));
const aff=Array.from({length:10},(_,i)=>Array.from({length:10},(_,j)=>!i?j:!j?i:i===j?0:1+((6-(i-1)%3-(j-1)%3)%3)+3*((6-Math.floor((i-1)/3)-Math.floor((j-1)/3))%3)));
function ext(T,bits){let n=T.length,R=Array.from({length:n},()=>Array(n).fill(0));for(let [k,B] of lines(T).entries())for(let x of B)for(let y of B)if(x!==y)R[x][y]=bits[k]||0;return Array.from({length:n*2},(_,i)=>Array.from({length:n*2},(_,j)=>(T[i>>1][j>>1]<<1)|((i^j^R[i>>1][j>>1])&1)));}
function literal(T){
const B=lines(T),n=T.length, col=new Int8Array(n).fill(-1);let counts=Array(n).fill(0),replay=[];
const end=Array.from({length:n},()=>[]);for(let [a,b,c] of B)end[c].push([a,b]);
function f(i,k){if(i===n){counts[k]++;replay.push(Array.from(col));return;}for(let c=0;c<=k;c++){if(!end[i].every(([a,b])=>strict(col[a],col[b],c)))continue;col[i]=c;f(i+1,Math.max(k,c+1));}}
f(1,0);return {counts,replay};
}
function projected(T,bits, old){
const B=lines(T);let counts=Array(T.length*2).fill(0), slices=[];
for(let col of old.replay){let k=Math.max(...col)+1;let inc=0;
for(let mask=0;mask<1<<k;mask++){
let S=[];for(let x=1;x<T.length;x++)if(mask>>col[x]&1)S.push(x);
let idx=new Map(S.map((x,i)=>[x,i])), mat=[];
if(B.some(([a,b,c])=>{if(col[a]===col[c])[b,c]=[c,b];if(col[b]===col[c])[a,c]=[c,a];return idx.has(a)&&!idx.has(c)}))continue;
for(let [j,[a,b,c]] of B.entries())if(idx.has(a)&&idx.has(b)&&idx.has(c))mat.push((1<<idx.get(a))^(1<<idx.get(b))^(1<<idx.get(c))^((bits[j]||0)<<S.length));
let v=0;for(let i=0;i<S.length;i++){let p=mat.findIndex((z,t)=>t>=v&&(z>>i&1));if(p<0)continue;[mat[v],mat[p]]=[mat[p],mat[v]];for(let j=v+1;j<mat.length;j++)if(mat[j]>>i&1)mat[j]^=mat[v];v++;}
if(!mat.some(z=>z===1<<S.length))inc+=1<<(S.length-v);
}counts[k+1]+=inc;slices.push(inc);}
return {counts,slices};
}
function part(col){const d=new Map;return col.slice(1).map(x=>{if(!d.has(x))d.set(x,d.size);return d.get(x)}).join(",");}
const bycol=v=>v.map((q,i)=>[i,q]).filter(x=>x[1]);
const out=[];let local=0,accepted=0;
for(let eta=0;eta<2;eta++){
let pairs=[];for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(strict(0,a,b))pairs.push([a,b]);
for(let A of pairs)for(let B of pairs)for(let C of pairs){
local++;
let verdict=true;for(let i=0;i<2;i++)for(let j=0;j<2;j++)verdict=verdict&&strict(A[i],B[j],C[i^j^eta]);
if(verdict)accepted++;
const g=[A,B,C].map(P=>P.find(x=>x!==0)), h=[A,B,C].map(P=>P.includes(0));
let form=false;if(strict(...g)){if(g[0]===g[1]){form=(!h[0]&&!h[1])||h.every(Boolean);}else if(g[0]===g[2]){form=(!h[0]&&!h[2])||h.every(Boolean);}else form=(!h[1]&&!h[2])||h.every(Boolean);if(h.every(Boolean))form=form&&([A,B,C].reduce((z,P)=>z^P.indexOf(P.find(x=>x!==0)),0)===eta);}
if(form!==verdict)throw ["local",eta,A,B,C,verdict,form];
}}
for(let [name,T,all] of [["point",xor(2),1],["triple",xor(4),2],["Fano",xor(8),128],["affine9",aff,13]]){
let old=literal(T),hist={},mn=Infinity,mx=-1;
for(let j=0;j<all;j++){
const bits=name==="affine9"?lines(T).map((_,i)=>j===i+1?1:0):lines(T).map((_,i)=>j>>i&1);
let E=ext(T,bits);
for(let x=0;x<E.length;x++)for(let y=0;y<E.length;y++)if(E[x][E[x][y]]!==y)throw "not a Steiner loop";
const d=literal(E), c=projected(T,bits,old);
if(JSON.stringify(c.counts)!==JSON.stringify(d.counts))throw [name,j,c.counts,d.counts];
let mapped=new Map;for(let F of d.replay){let q=part(Array.from({length:T.length},(_,i)=>i===0?-1:F[2*i]===F[1]?F[2*i+1]:F[2*i]));mapped.set(q,(mapped.get(q)||0)+1);}
if(old.replay.some((p,i)=>c.slices[i]!==mapped.get(part(p))))throw ["fiber count",name,j];
const total=c.slices.reduce((a,b)=>a+b,0);hist[total]=(hist[total]||0)+1;mn=Math.min(total,mn);mx=Math.max(total,mx);
if(j===0)out.push({name,base:bycol(old.counts),split:bycol(d.counts)});
}
Object.assign(out.at(-1),{controls:all,hist,mn,mx});
}
return {local,accepted,out};
})();
const expected = {"local":1458,"accepted":252,"out":[{"name":"point","base":[[1,1]],"split":[[2,3]],"controls":1,"hist":{"3":1},"mn":3,"mx":3},{"name":"triple","base":[[2,3]],"split":[[3,21]],"controls":2,"hist":{"21":2},"mn":21,"mx":21},{"name":"Fano","base":[[3,21]],"split":[[4,315]],"controls":128,"hist":{"147":112,"315":16},"mn":147,"mx":315},{"name":"affine9","base":[[3,27]],"split":[[4,108]],"controls":13,"hist":{"81":12,"108":1},"mn":81,"mx":108}]};
if(JSON.stringify(result)!==JSON.stringify(expected)) throw Error('replay differs');
console.log(JSON.stringify(result,null,2));
