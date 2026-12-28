"use strict";
function run(data){
 const cs=new Map();for(let c of data.certificates)cs.set(BigInt(c.p),c);
 function mod(a,e,n){let bits=e.toString(2),r=1n;for(let b of bits){r=r*r%n;if(b==="1")r=r*a%n;}return r;}
 function gcd(a,b){while(b){let t=a%b;a=b;b=t;}return a<0n?-a:a;}
 let seen=new Set();
 function verify(p){if(seen.has(p))return;if(p===2n){seen.add(p);return;}let c=cs.get(p);if(!c)throw Error("missing certificate");let f=c.f.map(BigInt),s=[...new Set(f)];if(f.reduce((a,b)=>a*b,1n)!==p-1n||s.length!==c.w.length)throw Error("factors");for(let i=0;i<s.length;i++){let q=s[i],w=BigInt(c.w[i]);if(q>=p)throw Error("non-descending certificate");verify(q);if(mod(w,p-1n,p)!==1n||gcd(mod(w,(p-1n)/q,p)-1n,p)!==1n)throw Error("witness");}seen.add(p);}
 let total=0,records=0,states=0;
 for(let w of data.chosen){let N=BigInt(w.N),p=BigInt(w.p),n=BigInt(w.n);verify(p);if(N*p!==n)throw Error("product");let fs=[],z=N;for(let q=2n;q*q<=z;q++)if(z%q===0n){if(![...Array(Number(q-2n))].every((_,i)=>q%BigInt(i+2)!==0n))throw Error("composite");z/=q;if(z%q===0n)throw Error("non-squarefree");fs.push(q);}if(z>1n)fs.push(z);if(fs.length!==w.r||p<=fs.at(-1))throw Error("prefix");
 let s=1n,d=[1n];for(let q of fs){if(q>s+1n)throw Error("non-practical prefix");s*=q+1n;d=d.concat(d.map(x=>x*q));}let g=s+1n-p;if(g<0n||g.toString()!==w.gap||d.length!==w.tau)throw Error("gap");
 let tab=new Map([[0n,0]]);for(let x of d.filter(x=>x<=g)){let t=new Map(tab);for(let [j,k] of tab){if(j+x<=g)t.set(j+x,Math.max(t.get(j+x)??-1,k+1));states++;}tab=t;}if(!tab.has(g)||d.length-tab.get(g)!==w.hard||d.filter(x=>x>g).length!==w.forced)throw Error("occurrence");total+=d.length;records++;}
 return {records,certificates:seen.size,divisors:total,omissionTransitions:states};
}
if(typeof module!=="undefined")module.exports=run;