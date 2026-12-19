console.log((()=>{
const mod=(a,q)=>(a%q+q)%q;
const forms=[];
// distinct words enumerating every alternating cycle using a row and a column subset.
for(let mask=0;mask<512;mask++){
 const D=Array(6).fill(0),T=[];for(let i=0;i<9;i++)if(mask>>i&1){const a=Math.floor(i/3),b=i%3+3;D[a]++;D[b]++;T.push([a,b,i]);}
 if(!T.length||D.some(d=>d!==0&&d!==2))continue; 
 let p=T[0][0],back=-1,L=[],c=0;
 do{let e=T.find(([a,b,i])=>i!==back&&(a===p||b===p));if(!e)throw Error('cycle traverse');const [a,b,i]=e;L.push([i,c++%2?-1:1]);back=i;p=a===p?b:a;}while(p!==T[0][0]);
 if(L.length===T.length)forms.push(L);
}
function ok(M,q){return forms.every(F=>mod(F.reduce((a,[i,v])=>a+v*M[i],0),q)!==0);}
let R={};
for(let q=2;q<=17;q++){
 R[q]=null;
 for(let a=1;a<q&&!R[q];a++)for(let b=1;b<q&&!R[q];b++)for(let c=1;c<q&&!R[q];c++)for(let d=1;d<q&&!R[q];d++){
  const m=[0,0,0,0,a,b,0,c,d];if(ok(m,q))R[q]=[a,b,c,d];
 }
}
return {R,forms};
})().R);
console.log((()=>{
const forms=[[[0,1],[3,-1],[4,1],[1,-1]],[[0,1],[3,-1],[5,1],[2,-1]],[[1,1],[4,-1],[5,1],[2,-1]],[[0,1],[6,-1],[7,1],[1,-1]],[[3,1],[6,-1],[7,1],[4,-1]],[[1,1],[7,-1],[6,1],[3,-1],[5,1],[2,-1]],[[0,1],[6,-1],[7,1],[4,-1],[5,1],[2,-1]],[[0,1],[6,-1],[8,1],[2,-1]],[[1,1],[4,-1],[3,1],[6,-1],[8,1],[2,-1]],[[3,1],[6,-1],[8,1],[5,-1]],[[0,1],[6,-1],[8,1],[5,-1],[4,1],[1,-1]],[[1,1],[7,-1],[8,1],[2,-1]],[[0,1],[3,-1],[4,1],[7,-1],[8,1],[2,-1]],[[0,1],[3,-1],[5,1],[8,-1],[7,1],[1,-1]],[[4,1],[7,-1],[8,1],[5,-1]]],pos=[4,5,7,8];
function check(q){
 let perms=[],a=[];function f(m){if(a.length===q){perms.push(a.slice());return;}for(let v=0;v<q;v++)if(!(m>>v&1)){a.push(v);f(m|1<<v);a.pop();}}f(0);
 const N=perms.filter(p=>p.every((e,i)=>e!==i)),inv=new Map(N.map(p=>[p,p.map((_,i)=>p.indexOf(i))]));
 const W=Array.from({length:5},()=>[]);
 for(let p of forms){p=p.filter(([i])=>pos.includes(i)).map(([i,s])=>[pos.indexOf(i),s]);W[1+Math.max(...p.map(x=>x[0]))].push(p);}
 const ct=p=>{let s=[],seen=0;for(let i=0;i<q;i++)if(!(seen>>i&1)){let t=i,k=0;do{seen|=1<<t;t=p[t];k++;}while(t!==i);s.push(k);}return s.sort().join();};
 let seen=new Set(), reps=N.filter(p=>{let t=ct(p);if(seen.has(t))return false;seen.add(t);return true;}), stats=[0,0,0,0],chosen=[];
 function go(i){
  if(i===4)return chosen.slice();
  for(const p of (i?N:reps)){
    chosen.push(p); stats[i]++;
    if(W[i+1].every(c=>{
     const L=c.map(([j,s])=>s===1?chosen[j]:inv.get(chosen[j]));
     for(let v=0;v<q;v++){let x=v;for(let z of L)x=z[x];if(x===v)return false;}return true;
    })){const ret=go(i+1);if(ret)return ret;}
    chosen.pop();
  }
  return null;
 }
 return {q,sol:go(0),reps:reps.length,d:N.length,stats};
}
return [2,3,4,5,6].map(check);
})());
