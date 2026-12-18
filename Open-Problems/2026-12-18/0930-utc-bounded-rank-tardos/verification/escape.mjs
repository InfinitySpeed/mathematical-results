
const assert=(x,m)=>{if(!x)throw Error(m)};
function example(n,kind){
 const V=[],E=[],ix=new Map;
 function add(s,h=-1){ix.set(s,V.length);V.push({s,h});return s}
 function edge(a,b){E.push([ix.get(a),ix.get(b)])}
 if(kind!==2){add('x');if(kind===1){add('y');edge('x','y')}}
 else add('y');
 for(let c=0;c<(kind===1?1:2);c++){const p=c?'b':'a';add(p+0,c);
 for(let i=1;i<=n+(kind===2&&!c?0:1);i++){
 add(p+i,c);for(let j=0;j<i;j++)edge(p+i,p+j);
 if(i<=n){add(p+'L'+i);edge(p+i,p+'L'+i)}
 }}
 if(kind!==2){edge('x','a0');if(kind===0)edge('x','b0')}
 else {edge('a0','b0');edge('a0','y')}
 return {V,E};
}
const hotOrder=(V,i,j)=>+V[i].s.slice(1)-+V[j].s.slice(1)||V[i].h-V[j].h;
function solve(G,what,brute){
 const {V,E}=G,N=V.map(()=>new Set);
 for(const [i,j] of E){N[i].add(j);N[j].add(i);}
 const H=V.map((x,i)=>x.h>=0?i:-1).filter(i=>i>=0).sort((i,j)=>hotOrder(V,i,j));
 let best;
 function see(S){const c=S.filter(i=>V[i].h<0).length,Ss=new Set(S), key=[S.length,...(what==='good'?[c]:[]),...H.map(i=>(what==='reverse'?-1:1)*+Ss.has(i))]; 
 if(!best||key.some((v,i)=>v>best.key[i]&&key.slice(0,i).every((w,j)=>w===best.key[j])))best={S,key};}
 if(brute){const search=(S,i)=>{if(i===V.length){see(S);return;}search(S,i+1);if(S.every(j=>!N[i].has(j)))search([...S,i],i+1);};search([],0);}
 else {const cold=V.map((v,i)=>v.h<0?i:-1).filter(i=>i>=0);
 assert(cold.every(i=>[...N[i]].filter(j=>V[j].h<0).length<=1),'cold matching');
 const groups=[0,1].map(c=>[-1,...H.filter(i=>V[i].h===c)]);
 for(const i of groups[0])for(const j of groups[1]){if(i>=0&&j>=0&&N[i].has(j))continue;
 const A=[i,j].filter(x=>x>=0),C=cold.filter(x=>A.every(y=>!N[x].has(y)));const Q=new Set(C);
 for(const x of C)if(Q.has(x))for(const y of N[x])if(Q.has(y))Q.delete(y);
 see(A.concat([...Q]));}
 }
 return {S:best.S.map(i=>V[i].s).sort(),key:best.key};
}
let checks=[];
for(let k=0;k<3;k++)for(const r of ['good','lex','reverse']){
 let first;
 for(let n=1;n<=24;n++){
 const G=example(n,k), a=solve(G,r,false);
 if(n<=3){const b=solve(G,r,true);assert(a.key.join()===b.key.join(),'dual discrepancy');}
 const core=a.S.filter(w=>!w.includes('L')).join(',');
 if(n===1)first=core;
 if(k===0)assert(core===['a'+(n+1),'b'+(n+1),'x'].join(','),'counterexample to unrestricted limit');
 if(k===1&&r==='good')assert(core==='a0,y','correct tie handling');
 if(k===2&&r==='good')assert(core==='b0,y','cold priority');
 if(k===2&&r==='lex')assert(core==='a0,b'+(n+1),'lex-only must fail');
 }
 checks.push([k,r,first]);
}
console.log(JSON.stringify(checks));