'use strict';
const W=[[[0,1,2,3,4,5],[1,2,0,4,5,3],[2,3,4,5,1,0],[3,5,1,2,0,4]],[[0,1,2,3,4,5,6,7],[1,2,0,4,5,6,7,3],[2,3,4,5,7,0,1,6],[3,6,5,2,1,7,0,4],[4,0,3,7,6,1,2,5],[5,7,6,1,0,3,4,2]],Array.from({length:5},(_,i)=>Array.from({length:6},(_,j)=>(i+j)%7))];
let pairs=0;
for(const a of W){const m=a.length,n=a[0].length,k=1+Math.max(...a.flat());for(const r of a)if(new Set(r).size!==n)throw Error('row');for(let j=0;j<n;j++)if(new Set(a.map(r=>r[j])).size!==m)throw Error('col');
for(let x=0;x<k;x++)for(let y=x+1;y<k;y++){
pairs++;const par=Array.from({length:m+n},(_,i)=>i), M=Array(n).fill(-1);
function root(i){return par[i]===i?i:root(par[i]);}
for(let i=0;i<m;i++){
const s=a[i].indexOf(x),t=a[i].indexOf(y);
if(s>=0&&t>=0)M[s]=t;
for(let j=0;j<n;j++)if(a[i][j]===x||a[i][j]===y){const u=root(i),v=root(m+j);if(u===v)throw Error('DSU cycle');par[u]=v;}
}
for(let i=0;i<n;i++){let j=M[i];while(j>=0){if(j===i)throw Error('alternating cycle');j=M[j];}}
}}
console.log(JSON.stringify({witnesses:W.map(a=>[a.length,a[0].length,1+Math.max(...a.flat())]),dualColorPairChecks:pairs}));