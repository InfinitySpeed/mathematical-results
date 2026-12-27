// Node.js, no dependencies. Two independent tiling generators and searches.
function solve(t,k) {
 const N=t*t,F=(1n<<BigInt(N))-1n,B=Array.from({length:N},(_,i)=>1n<<BigInt(i)); 
 const S=Array(N).fill(0n);
 function permutations(a,pos,x,y) {
  if(!a.length){S[x]|=B[y];return}
  for(const z of a)permutations(a.filter(v=>v!==z),pos+2*z-1,z===t?pos+z-1:x,z===t-1?pos+z-1:y)
 }
 permutations(Array.from({length:t},(_,i)=>i+1),0,-1,-1);
 const good=B.filter((b,i)=>S[i]);const gi=good.map(b=>B.indexOf(b));let goodMask=good.reduce((a,b)=>a|b,0n);
 const pop=b=>{let c=0;while(b){b&=b-1n;c++}return c};
 let nodes=0, leaves=0;
 const nb=gi.map(i=>(B[i-1]??0n)|(B[i+1]??0n));
 const size=gi.map(i=>pop(S[i]));
 function dda(i,A,no,C) {
   nodes++;
   if(pop((F^goodMask)&~no)+C+gi.length-i<k)return null;
   if(C>k)return null;
   if(i===gi.length) {
     leaves++;
     let a=gi.filter(x=>A&B[x]);
     let bad=F&~(goodMask|no);
     for(const x of a){let g=(B[x-1]??0n)|(B[x+1]??0n);if(pop(g&(A|bad))<pop(g)+pop(S[x])-N+2*k)return null;}
     let req=k-C;
     function rec(L,avail,left) {
      if(left===0){for(const x of a){let g=(B[x-1]??0n)|(B[x+1]??0n);if(pop(g&L)<pop(g)+pop(S[x])-N+2*k)return null}return L;}
      if(pop(avail)<left)return null;
      let z=avail&(-avail);return rec(L|z,avail^z,left-1)??rec(L,avail^z,left)
     }
     return rec(A,bad,req);
   }
   if((A&S[gi[i]])===0n&&(no&good[i])===0n&&size[i]<=N-2*k) {
     const hit=dda(i+1,A|good[i],no|S[gi[i]],C+1);if(hit!==null)return hit;
   }
   return dda(i+1,A,no,C);
 }
 let result=dda(0,0n,0n,0);
 return {t,k,result:result===null?null:B.flatMap((b,i)=>b&result?[i+1]:[]),nodes,leaves,good:gi.length};
}
function replay(t,k) {
 const N=t*t,V=Array.from({length:N},(_,i)=>i), M=1<<(t-2);
 const sums=Array.from({length:M},(_,m)=>Array.from({length:t-2},(_,i)=>m>>i&1?2*i+1:0).reduce((a,b)=>a+b,0));
 let options=V.map(()=>new Set());
 for(let a=0;a<M;a++)for(let b=0;b<M;b++)if(!(a&b)) {
   options[sums[a]+t-1].add(sums[a]+sums[b]+3*t-3);
   options[sums[a]+sums[b]+3*t-4].add(sums[a]+t-2);
 }
 let good=V.filter(i=>options[i].size),bad=V.filter(i=>!options[i].size);
 let orders=[...good].filter(i=>options[i].size<=N-2*k).sort((a,b)=>options[b].size-options[a].size||b-a);
 let examined=0;
 function back(C,can,U) {
   examined++;
   if(C.length>k||C.length+can.length+U.length<k)return null;
   // For any selected first center even the earlier selected neighbors may suffice to force a good second center.
   if(C.some(i=>options[i].size+V.filter(j=>Math.abs(i-j)===1&&!C.includes(j)&&!can.includes(j)&&!U.includes(j)).length>N-2*k))return null;
   let needed=k-C.length;
   if(needed>=0&&needed<=U.length) {
     let impacts=U.filter(u=>C.some(i=>Math.abs(i-u)===1));
     let free=U.filter(u=>!impacts.includes(u));
     function ends(q,J) {
       if(J.length>needed||J.length+impacts.length-q+free.length<needed)return null;
       if(C.some(i=>options[i].size+V.filter(j=>Math.abs(i-j)===1&&!C.includes(j)&&!J.includes(j)&&!impacts.slice(q).includes(j)).length>N-2*k))return null;
       if(J.length+free.length>=needed&&C.every(i=>options[i].size+V.filter(j=>Math.abs(i-j)===1&&!C.includes(j)&&!J.includes(j)).length<=N-2*k))return C.concat(J,free.slice(0,needed-J.length));
       if(q===impacts.length||J.length===needed)return null;
       return ends(q+1,J.concat(impacts[q]))??ends(q+1,J);
     }
     let a=ends(0,[]);if(a!==null)return a;
   }
   for(let j=0;j<can.length;j++){
     let i=can[j];
     let r=back(C.concat(i),can.slice(j+1).filter(x=>!options[i].has(x)&&!options[x].has(i)),U.filter(x=>!options[i].has(x)));
     if(r!==null)return r;
   }
   return null;
 }
 let w=back([],orders,bad);
 if(w){if(w.length!==k||new Set(w).size!==k)throw Error("bad reveal");for(let i of w)if(options[i].size){let left=V.filter(j=>!w.includes(j)&&Math.abs(i-j)>1&&!options[i].has(j));if(left.length<k||w.some(j=>options[i].has(j)))throw Error("bad blocker");}}
 return {t,k,blocker:w?.map(x=>x+1)??null,examined,options:options.map(s=>[...s].sort((a,b)=>a-b))};
}
const expected = new Map([[2,3],[3,6],[4,9],[5,11],[6,16],[7,20],[8,23],[9,27],[10,34]]);
for (const [t,target] of expected) for(let k=Math.ceil(t*t/3);k<=target;k++){
  const a=solve(t,k),b=replay(t,k);
  if ((a.result===null)!==(b.blocker===null) || (a.result===null)!==(k===target)) throw Error(JSON.stringify({t,k,a,b}));
  console.log(JSON.stringify({t,k,witnessA:a.result,witnessB:b.blocker,nodesA:a.nodes,nodesB:b.examined}));
}
