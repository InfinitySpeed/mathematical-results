"use strict";
const pc=x=>{let n=0;while(x){x&=x-1;n++}return n};
const perms=a=>a.length===0?[[]]:a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x,...p]));
const P=perms([0,1,2,3,4]); const full=(1<<25)-1;
const pos=x=>[Math.floor(x/5),x%5],bit=(r,c)=>1<<(5*r+c);
let max=0,bs=[];
function gen(X,min,E){
 if(X.length===5){if(E>max){max=E;bs=[]}if(E===max)bs.push(X);return}
 for(let i=min;i<32;i++)if(X.every(j=>pc(i&j)<2))gen([...X,i],i,E+pc(i));
}
gen([],0,0);
function canon(X){return Math.min(...P.map(p=>X.map(x=>p.reduce((s,j,i)=>s|((x>>j&1)<<i),0)).sort((a,b)=>a-b).reduce((a,b,i)=>a|(b<<(5*i)),0)))}
const bases=[...new Set(bs.map(canon))].sort((a,b)=>a-b);
function edge(A,B=-1){let [r,c]=pos(A);let [u,v]=B<0?[r,c]:pos(B);
 return {arr:B<0?[A]:[A,B],rows:[r,u],cols:[c,v],rm:(1<<r)|(1<<u),cm:(1<<c)|(1<<v),bm:(1<<A)|(B<0?0:1<<B),opp:r===u||c===v?0:bit(r,v)|bit(u,c)}
}
function compile(base){
 const ones=[],holes=[];for(let i=0;i<25;i++)((base>>i&1)?ones:holes).push(i);
 const S=ones.map(x=>edge(x)), D=Array.from({length:25},()=>new Array(25));
 for(let i of holes)for(let j of holes)if(i!==j){let o=edge(i,j);if(o.opp&&(o.opp&base)===o.opp)continue;D[i][j]=o}
 return {S,D,holes};
}
function cross(a,b){if((a.rm&b.rm)||(a.cm&b.cm))return 0;
 let mask=0;for(let r of a.rows)for(let c of b.cols)mask|=bit(r,c);
 for(let r of b.rows)for(let c of a.cols)mask|=bit(r,c);return mask;
}
function fast(base,K,reverse=false){
 let {S,D,holes}=compile(base); let nodes=0, leaves=0,witness=null,valid=0;
 const C=Array.from({length:25},()=>new Array(25));
 for(let i of holes)for(let j of holes){const d=D[i][j];if(d)C[i][j]=[...new Set(S.map(s=>cross(d,s)).filter(Boolean))]}
 function visit(free,occ,chosen,forbid){
   nodes++; if(chosen.length+pc(free)/2<K)return;
   if(chosen.length===K){
    leaves++;
    // Complementary two-cycles can be collapsed, but incoming/outgoing paths
    // through them can make longer cycles; check every simple cycle literally.
    const ds=chosen.filter(x=>x.opp), N=ds.length, arcs=ds.map((d,i)=>ds.reduce((m,e,j)=>m|((i!==j&&(occ&d.opp)===d.opp&&(d.opp&e.bm)?1:0)<<j),0));
    function bad(start,i,used,n){
     for(let j=0;j<N;j++)if(arcs[i]>>j&1){
      if(j===start){if(n!==2||ds[start].opp!==ds[i].bm)return true}
      else if(!(used>>j&1)&&bad(start,j,used|(1<<j),n+1))return true;
     }return false;
    }
    if(ds.some((_,i)=>bad(i,i,1<<i,1)))return;
    valid++;if(!witness)witness=chosen.map(d=>d.arr);return;
   }
   let i=reverse?31-Math.clz32(free):31-Math.clz32(free&-free);let rem=free^(1<<i);
   for(let j of holes)if((rem>>j&1)&&D[i][j]){
    let d=D[i][j],nocc=occ|d.bm,nf=forbid.concat(C[i][j]);
    for(let b of chosen){const x=cross(d,b);if(x)nf.push(x);}
    if(nf.every(x=>(x&nocc)!==x))visit(rem^(1<<j),nocc,[...chosen,d],nf);
   }
   visit(rem,occ,chosen,forbid);
 }
 visit(full^base,base,[],[]); return {nodes,leaves,valid,witness};
}
const results=bases.map(base=>({base,rows:[0,1,2,3,4].map(x=>(base>>(5*x))&31),
 byK:[6,5,4,3,2].map(K=>{
   const a=fast(base,K),b=fast(base,K,true);
   if(a.valid!==b.valid)throw Error(JSON.stringify({base,K,a,b}));
   return {K,...a,secondNodes:b.nodes};
 })}));
const report={max,sortedBases:bs.length,bases,results};
console.log(JSON.stringify(report));
