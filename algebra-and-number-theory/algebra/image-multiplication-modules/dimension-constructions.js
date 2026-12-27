
"use strict";
function assert(x,s){if(!x)throw Error(s)}
function mod(x,q){return ((x%q)+q)%q}
function rank(rows,q,n){let a=rows.map(r=>r.slice()),p=0;for(let j=0;j<n&&p<a.length;j++){let k=p;while(k<a.length&&!a[k][j])k++;if(k===a.length)continue;[a[p],a[k]]=[a[k],a[p]];let t=1;while(mod(t*a[p][j],q)!==1)t++;for(let l=j;l<n;l++)a[p][l]=mod(a[p][l]*t,q);for(let i=p+1;i<a.length;i++){let c=a[i][j];for(let l=j;l<n;l++)a[i][l]=mod(a[i][l]-c*a[p][l],q)}p++}return p}
function* tuples(q,n){let v=Array(n).fill(0);for(let t=0;t<q**n;t++){yield v.slice();let j=0;while(j<n&&++v[j]===q){v[j]=0;j++}}}
function mat(u,w, entries){let a=Array(u*w).fill(0);for(let [i,j,x] of entries)a[i*u+j]=x;return a}
function verify(T,q,u,w){
 assert(rank(T,q,u*w)===T.length,"faithful");
 assert(rank(T.flatMap(h=>Array.from({length:w},(_,i)=>h.slice(i*u,(i+1)*u))),q,u)===u,"common kernel");
 let count=0;
 for(let v of tuples(q,w)){
 if(v.find(x=>x!==0)!==1)continue;
 // solve system for a rank-one matrix in this direction independently:
 // columns in line v iff all (v_i*h_j -v_j*h_i)=0, for each col.
 let eq=[];for(let c=0;c<u;c++)for(let i=0;i<w;i++)for(let j=i+1;j<w;j++)eq.push(T.map(h=>mod(v[i]*h[j*u+c]-v[j]*h[i*u+c],q)));
 assert(rank(eq,q,T.length)<T.length,"missing rank-one direction");count++
 }assert(count===(q**w-1)/(q-1),"projective count");return count;
}
let cases=[],directions=0,exceptional=[],unique=new Set();
for(let q of [2,3,5])for(let d=3;d<=8;d++)for(let w=2;w<=Math.min(d-1,4);w++){
 let lo=Math.ceil(d/w),hi=1+w*(d-w);let targets=[lo,Math.floor((lo+hi)/2),hi];
 for(let u of new Set(targets)){
 let key=[q,d,u,w].join(":");if(unique.has(key))continue;unique.add(key);
 let T=[],d2=d-w;
 for(let i=0;i<w;i++)T.push(mat(u,w,[[i,0,1]]));
 // initial disjoint row-support blocks span all u-1 remaining top coordinates
 for(let j=1;j<u;){let e=[];for(let i=0;i<w&&j<u;i++,j++)e.push([i,j,1]);T.push(mat(u,w,e))}
 // extend these independent block maps by elementary matrices in remaining-part matrix space
 for(let i=0;i<w&&T.length<d;i++)for(let j=1;j<u&&T.length<d;j++){
 let x=mat(u,w,[[i,j,1]]);if(rank([...T,x],q,u*w)>T.length)T.push(x)}
 assert(T.length===d,"could not extend");
 directions+=verify(T,q,u,w);cases.push({q,d,u,w,kind:"normal"});
 }
}
for(let d=3;d<=12;d++){
 let u=2*d-3,w=2,q=2,T=[mat(u,w,[[0,0,1]]),mat(u,w,[[1,1,1]]),mat(u,w,[[0,2,1],[1,2,1]])];
 for(let j=0;j<d-3;j++)T.push(mat(u,w,[[0,3+2*j,1],[1,4+2*j,1]]));
 directions+=verify(T,q,u,w);exceptional.push({q,d,u,w});
}
globalThis.result={normal:cases.length,exceptional:exceptional.length,directions,cases,exceptionalCases:exceptional};