const perm=[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]];
const C=[0,1].flatMap(p=>perm.map(z=>{
 const v=Array(12).fill(0);
 for(let k=0;k<3;k++) {const r=p+2*k;v[r]=z[k];v[6+(r+3)%6]=z[k];}
 return v;
}));
function allowed(a,b,c){return b.slice(0,6).every((z,r)=>z||((1<<a[r])|(1<<b[r+6])|(1<<c[r]))===14)}
function out(a,b){return C.flatMap((c,j)=>allowed(C[a],C[b],c)&&((a<6)===(j<6))? [j]:[]);}
let pairs=[];
for(let a=0;a<12;a++)for(let b=0;b<12;b++)if((a<6)!==(b<6)) {
  const arr=out(a,b);if(arr.length>1)throw Error('nondeterministic');
  if(arr.length)pairs.push([a,b]);
}
let counts={};
for(const [a,b] of pairs){let x=a,y=b,j=0;
do{const z=out(x,y);if(z.length!==1)throw Error('dead or nonunique');[x,y]=[y,z[0]];if(++j>100)throw Error('no return');}while(x!==a||y!==b);
counts[j]=(counts[j]||0)+1;
}
let seamChecks=0;
for(const pair of pairs){
 const w=pair.slice();
 while(w.length<7)w.push(out(w.at(-2),w.at(-1))[0]);
 if(w[0]!==w[6])throw Error('wrong period');
 const A=C[w[0]],B=C[w[1]],F=C[w[5]];
 for(let r=0;r<6;r++)if(A[r]===0){
  let admissible=0;
  for(let l=0;l<=3;l++) for(let h=0;h<=3;h++){
   const k=(x,y)=>(1<<x)|(1<<y)|(1<<A[r+6]);
   if(k(l,B[r])===14&&k(F[r],h)===14){
    admissible++;if(k(l,h)!==14)throw Error('bad contraction');
   }
  }
  if(admissible!==1)throw Error('missing seam');
  seamChecks++;
 }
}
console.log({pairs:pairs.length,counts,seamChecks});

function fourStates(maxD=4) {
 const out=[]; for(let n=0;n<65536;n++){const a=Array.from({length:8},(_,j)=>(n>>(2*j))&3), d=a.filter(Boolean).length-4;
 if(d<0||d>maxD)continue;
 if(a.slice(0,4).some((z,i)=>!z&&!a[i+4]))continue;
 if(a.slice(4).some((z,i)=>!z&&((1<<a[i])|(1<<a[4+(i+1)%4])|(1<<a[4+(i+3)%4]))!==14))continue;
 out.push({a,d});
 }return out;
}
const can=(a,b,c)=>b.a.slice(0,4).every((z,i)=>z||((1<<a.a[i])|(1<<b.a[i+4])|(1<<c.a[i]))===14);
const adj=(a,b)=>a.a.slice(0,4).every((z,i)=>z||b.a[i]);
const F=fourStates(2), S=[0,1,2].map(d=>F.filter(s=>s.d===d));
const patterns=['000','00100','0010','010','001','101','00100100','0011','001100'];
function accepted(p){
 let curr=[[undefined,undefined]];
 for(const val of p){
  const next=[];const uniq=new Set();
  for(const [a,b] of curr)for(const c of S[+val]) {
   if(b&&!adj(b,c)||a&&!can(a,b,c))continue;
   const k=[b?.a.join(''),c.a.join('')].join(':');if(!uniq.has(k)){next.push([b,c]);uniq.add(k);}
  }curr=next;
 }return curr.length;
}
console.log({sizes:S.map(z=>z.length),patterns:patterns.map(p=>[p,accepted(p)])});
