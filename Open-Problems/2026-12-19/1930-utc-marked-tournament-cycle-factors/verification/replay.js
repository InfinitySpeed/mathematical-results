// node verification/replay.js
const N={tournaments:0,strong:0,cores:0,bridges:0,separatorChecks:0,roots:0,delta:0,hardHistories:0,anchorIndexes:0,shortBudgets:0,singleDichotomy:0};
const pc=x=>{let s=0;for(;x;x&=x-1)s++;return s;};
function process(n,m) {
 const all=(1<<n)-1,A=Array(n).fill(0);
 for(let i=0,z=0;i<n;i++)for(let j=i+1;j<n;j++,z++) {if(m>>z&1)A[i]|=1<<j;else A[j]|=1<<i;}
 const B=A.map((a,i)=>all^a^(1<<i));
 const bits=z=>Array.from({length:n},(_,i)=>i).filter(i=>z>>i&1);
 const reach=(v,S,G)=>{let r=1<<v,p=0;while(p!==r){p=r;for(let i=0;i<n;i++)if(r>>i&1)r|=G[i]&S;}return r===S};
 const ss=Array(1<<n).fill(0);for(let S=1;S<=all;S++){let v=bits(S)[0];ss[S]=reach(v,S,A)&&reach(v,S,B);}
 const sep=S=>{let ret=[];for(let D=S;D;D=(D-1)&S){if(pc(S^D)<2||ss[S^D])continue;if(bits(D).every(v=>ss[(S^D)|(1<<v)]))ret.push(D);}return ret;};
 const path=(U)=>{let P=[];for(let i of bits(U)){let j=P.findIndex(v=>A[i]>>v&1);if(j<0)j=P.length;P.splice(j,0,i);}return P;};
 const shortest=(a,b,U)=>{let seen=1<<a,Q=[[a]];for(let P of Q){const z=P.at(-1); if(z===b)return P;for(const x of bits((A[z]&U)&~seen)){seen|=1<<x;Q.push([...P,x]);}}throw Error('no path');};
 const dp=(root,U)=>{
 let ends=Array(1<<n).fill(0),lens=0;ends[1<<root]=1<<root;
 for(let S=1;S<=all;S++)if((S&U)===S&&ends[S]){
 if(ends[S]&B[root])lens|=1<<pc(S);
 for(let i of bits(ends[S]))for(let j of bits(A[i]&U&~S))ends[S|1<<j]|=1<<j;
 }return lens;
 };
 N.tournaments++;
 if(!ss[all])return;
 N.strong++;let S0=sep(all);
 for(let W=1;W<=all;W++)if(pc(W)===2 || pc(W)===3)for(let x of bits(all^W)){
 let core=W|1<<x,Q=path(core);if(Q.some((v,i)=>i>0&&!(A[Q[i-1]]>>v&1)))throw Error('ham path');
 let P=shortest(Q.at(-1),Q[0],all),u=P.reduce((s,v)=>s|1<<v,0)|core;
 if(!ss[u])throw Error('not strong');
 let pp=P.reduce((s,v)=>s|1<<v,0);
 for(const d of S0){N.separatorChecks++;if(pc(pp&d)>4 || pc(d&u)>pc(d&W)+5)throw Error('separator loss');}
 let size=pc(u); if(dp(x,u)!==((1<<(size+1))-8))throw Error('root cycle lengths');N.roots+=size-2;N.cores++;
 let H=all^1<<x;if(!ss[H])continue;
 let C=shortest(Q.at(-1),Q[0],Q[0]===x||Q.at(-1)===x?all:H),c=C.filter(v=>v!==x);
 let rr=c.reduce((s,v)=>s|1<<v,0);
 if(c.length && c.length!==shortest(c[0],c.at(-1),H).length)throw Error('subpath');
 if(!ss[rr|core])throw Error('anchored');
 for(const d of sep(H)){N.separatorChecks++;if(pc(rr&d)>4 || pc(d&(rr|W))>pc(d&W)+4)throw Error('anchored loss');}
 N.bridges++;
 }
}
for(let m=0;m<1024;m++)process(5,m);
let seed=381599;for(let j=0;j<320;j++){seed=(Math.imul(seed,1664525)+1013904223)|0;process(j<256?6:7,seed&((1<<(j<256?15:21))-1));}
for(let k=2;k<=128;k++)for(let s=1;s<=k;s++){
 let num=1n,den=1n;for(let j=1;j<=s;j++){num*=BigInt(k+5*j-1);den*=BigInt(k+5*j);}
 if(3n*num<=2n*den || num**5n*BigInt(k+5*s)<den**5n*BigInt(k))throw Error('product');N.delta++;
}
for(let s=1;s<=12;s++)for(let k=s;k<=s+3;k++)if(k>=2)for(let z=0;z<1<<(s-1);z++){
 let r=k+10*s-4;
 const t=pc(z);let a=0;
 for(let h=s;h>=2;h--){if(r<8||r-h+1<7)throw Error('seed r');
 if((z>>(s-h))&1){
  for(let j=h;j>=2;j--){let R=k+5*t+6+5*(j-1)-(j-1);if(R<k+4*(j+a))throw Error('anchor old path');N.anchorIndexes++;}
  if(k+5*t+6<k+4*(a+1))throw Error('anchor terminal');
  a++;N.anchorIndexes++;
 }
 r-=((z>>(s-h))&1)?5:7;
 }
 if(r-6<k+5*t||r<8)throw Error('budget');N.hardHistories++;
}
for(let k=2;k<=40;k++)for(let s=1;s<=k;s++)for(let b=0;b<=s;b++){
 const T=s-b,K=k-b;
 const r=(T===0?K:K+10*T-4)+3*b;
 for(let j=0;j<b;j++)if(r-3*j-(s-j-1)<1)throw Error('trim first');
 if(b===s&&r!==k+2*s)throw Error('triangle bound');
 N.shortBudgets++;
}
for(let R=7;R<500;R++) {let numerator=1; for(let j=R+1;j<=R+1;j++)numerator*=1-1/j;if(numerator<=.8)throw Error('single reserve');N.singleDichotomy++;}
console.log(JSON.stringify(N));
