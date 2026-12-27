// Independent combinatorial tests of the dimension-one and multiplicity claims.
function gcd(a,b){return b?gcd(b,a%b):a}
function semigroup(g,M){const h=Array(M+1).fill(false);h[0]=true;for(let i=1;i<=M;i++)h[i]=g.some(x=>i>=x&&h[i-x]);return h}
let pairs=0,extensions=0,intersections=0;
for(let a=2;a<=15&&pairs<50;a++)for(let b=a+1;b<=30&&pairs<50;b++)if(gcd(a,b)===1){
const C=(a-1)*(b-1),H=semigroup([a,b],3*C+10);if(!H[C]||H[C-1]||H.slice(C).some(x=>!x))throw Error("bad conductor");
let common=H.slice(0,C+1);
for(let r=1;r<=C;r++){
const S=semigroup([a,b,r],C);let direct=H.slice(0,C+1).map((v,j)=>v&&S.every((u,k)=>!u||j+k>=C||H[j+k]));
// Independently compute only the new-generator translations; every other generator is already in H.
let nested=H.slice(0,C+1).map((v,j)=>{if(!v)return false;for(let k=j;k<C;k+=r)if(!H[k])return false;return true});
if(direct.some((x,i)=>x!==nested[i]))throw Error("bad extension");
common=common.map((x,i)=>x&&direct[i]);extensions++;
}
if(common.slice(0,C).some(Boolean)||!common[C])throw Error("bad intersection");pairs++;intersections++;
}
function count(q,d,N,all){let acc=0;function go(i,total){if(i===d){acc++;return}for(let a=0;a<q-total&&a<(all||i===0?N:q);a++)go(i+1,total+a)}go(0,0);return acc}
function delta(xs){return xs.slice(1).map((v,i)=>v-xs[i])}
let hilbert=0;
for(let d=1;d<=4;d++)for(let N=1;N<=10;N++){
let start=d*N+1,vals=Array.from({length:d+2},(_,i)=>count(start+i,d,N,false));for(let j=1;j<d;j++)vals=delta(vals);if(vals.some(x=>x!==N))throw Error("bad one-power multiplicity");
if(count(start,d,N,true)!==N**d)throw Error("bad length");hilbert+=2;
}
const out={pairs,extensions,intersections,hilbert};
if(typeof console!=="undefined")console.log(out);else globalThis.result=out;
