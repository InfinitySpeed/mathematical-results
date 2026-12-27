
"use strict";
const assert=(x,s)=>{if(!x)throw Error(s)};
function* spaces(n,d){let p=[];function* rec(j){if(p.length===d){let base=p.map(x=>1<<x),free=[];for(let i=0;i<d;i++)for(let k=p[i]+1;k<n;k++)if(!p.includes(k))free.push([i,k]);for(let z=0;z<1<<free.length;z++){let x=base.slice();for(let i=0;i<free.length;i++)if(z>>i&1)x[free[i][0]]^=1<<free[i][1];yield x}return}for(let k=j;k<=n-d+p.length;k++){p.push(k);yield*rec(k+1);p.pop()}}yield*rec(0)}
function apply(a,v){let y=0,i=0;while(v){if(v&1)y^=a[i];i++;v>>=1}return y}
function span(v){let s=[0];for(let x of v)if(!s.includes(x))s.push(...s.map(y=>x^y));return s}
function hcols(T,u,w){return T.map(t=>Array.from({length:u},(_,j)=>{let v=0;for(let i=0;i<w;i++)if(t>>(i*u+j)&1)v|=1<<i;return v}))}
function examine(T,u,w){let H=hcols(T,u,w),lines=new Set(),rk=[];for(let s=1;s<8;s++){let c=Array(u).fill(0);for(let i=0;i<3;i++)if(s>>i&1)c=c.map((x,j)=>x^H[i][j]);let im=span(c);if(im.length===2){lines.add(im[1]);rk.push(s)}}if(lines.size!==(1<<w)-1)return null;if(Array.from({length:(1<<u)-1},(_,i)=>i+1).some(v=>H.every(h=>apply(h,v)===0)))return null;return span(rk).length===8?3:2}
let choices=[],scalars=0,endomCandidates=0,validEnds=0,endomImageChecks=0,addChecks=0,ringActionChecks=0;
for(let [u,w] of [[1,3],[3,1],[2,2],[3,2]]){
 let c={2:0,3:0};
 for(let T of spaces(u*w,3)){let type=examine(T,u,w);if(!type)continue;if(u===3&&w===2&&c[type]>=22)continue;c[type]++;choices.push({u,w,T,type})}
}
const radd=(a,b)=>((a+b)&3)|((a^b)&12);
const rmul=(a,b)=>((a*b)&3)^(((a&1)?(b&12):0)^((b&1)?(a&12):0));
for(let {u,w,T,type} of choices){
 let H=hcols(T,u,w),U=(1<<u)-1,N=1<<(u+w);
 const add=(a,b)=>a^b^(apply(H[0],(a&b)&U)<<u);
 function act(r,m){let z=0;for(let j=0;j<(r&3);j++)z=add(z,m);if(r&4)z=add(z,apply(H[1],m&U)<<u);if(r&8)z=add(z,apply(H[2],m&U)<<u);return z}
 // Literal addition and module ring identities, mixed characteristic p=2.
 for(let a=0;a<N;a++)for(let b=0;b<N;b++)for(let c=0;c<N;c++){assert(add(add(a,b),c)===add(a,add(b,c)),"addition");addChecks++}
 for(let r=0;r<16;r++)for(let s=0;s<16;s++)for(let m=0;m<N;m++){
 assert(act(rmul(r,s),m)===act(r,act(s,m)),"associativity");assert(act(radd(r,s),m)===add(act(r,m),act(s,m)),"ring distributive");ringActionChecks+=2}
 let radRep=new Map([[0,0]]),rad=H.flat();
 for(let z=1;z<(1<<rad.length);z++){let v=apply(rad,z);if(!radRep.has(v))radRep.set(v,z)}assert(radRep.size===1<<w,"radical span");
 let idealImages=Array.from({length:16},(_,r)=>Array.from(new Set(Array.from({length:N},(_,m)=>act(r,m)))));
 let scalMaps=new Set(idealImages.map((_,r)=>Array.from({length:N},(_,m)=>act(r,m)).join(",")));scalars+=scalMaps.size;
 for(let z=0;z<N**u;z++){
 endomCandidates++;let imgs=Array.from({length:u},(_,j)=>Math.floor(z/N**j)%N);
 let dcols=[];for(let i=0;i<3;i++)for(let j=0;j<u;j++)dcols.push(act([2,4,8][i],imgs[j])>>u);
 function D(v){return apply(dcols,radRep.get(v))}
 if(rad.some((x,i)=>D(x)!==dcols[i]))continue;
 validEnds++;
 let f=Array.from({length:N},(_,m)=>{let y=D(m>>u)<<u;for(let j=0;j<u;j++)if(m>>j&1)y=add(y,imgs[j]);return y});
 for(let a=0;a<N;a++)for(let b=0;b<N;b++)assert(f[add(a,b)]===add(f[a],f[b]),"nonadditive");
 for(let r=0;r<16;r++)for(let a=0;a<N;a++)assert(f[act(r,a)]===act(r,f[a]),"nonlinear");
 let im=new Set(f),all=[];for(let a of idealImages)if(a.every(x=>im.has(x)))all.push(...a);
 let generated=new Set([0]);for(let x of all){let before=[...generated];for(let y of before){let v=y;for(let k=0;k<3;k++){v=add(v,x);generated.add(v)}}}
 assert(generated.size===im.size,"literal endomorphism image not ideal multiple");endomImageChecks++;
 }
}
globalThis.result={models:choices.length,scalars,endomCandidates,validEnds,endomImageChecks,addChecks,ringActionChecks,choices};