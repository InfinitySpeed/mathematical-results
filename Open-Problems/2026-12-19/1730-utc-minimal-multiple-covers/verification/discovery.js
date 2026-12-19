function pc(x){let z=0;while(x){z++;x&=x-1;}return z;}
function B(n,k){if(k<0||k>n)return 0;let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return Math.round(x);}
function choose(n,k){const a=[];function rec(j,r,s){if(!r){a.push(s);return;}for(let i=j;i<=n-r;i++)rec(i+1,r-1,s|1<<i);}rec(0,k,0);return a;}
function oracle(F,n,p,i){if(!F.length)return {tau:0,cs:[]};let tau=0;for(;tau<=i+1;tau++)if(choose(n,tau).some(U=>F.every(f=>f&U)))break;return {tau,cs:choose(n,p+i).filter(U=>F.every(f=>pc(f&U)>=p))};}
function exhaustive(n,k,p,i){let E=choose(n,k),N=1<<E.length,K=choose(n,p+i),masks=K.map(w=>E.reduce((z,f,j)=>z|(pc(w&f)<p?1<<j:0),0)),H=choose(n,i).map(w=>E.reduce((z,f,j)=>z|((w&f)?0:1<<j),0));let L=choose(n,i+1).map(w=>E.reduce((z,f,j)=>z|((w&f)?0:1<<j),0));let best=-1,good=0,next=-1,winners=0,ws=[];for(let f=1;f<N;f++){if(H.some(x=>(x&f)===0)||!L.some(x=>(x&f)===0))continue;good++;let C=masks.reduce((s,x)=>s+((x&f)===0),0);if(C>best){next=best;best=C;winners=0;ws=[];}if(C===best){winners++;ws.push(f);}else if(C>next)next=C;}
for(let f of ws){let es=E.filter((x,i)=>f>>i&1),r=oracle(es,n,p,i);if(r.tau!==i+1||r.cs.length!==best)throw Error('replay');}
return {n,k,p,i,N,good,best,next,winners};}

function searchC(n,k,runs,seed){
let E=choose(n,k),P=choose(n,2),W=choose(n,4),pbl=Math.ceil(P.length/32),wbl=Math.ceil(W.length/32);
let rng=seed;function rand(){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return (rng>>>0)/4294967296;}
function bits(x){x-=(x>>>1)&0x55555555;x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24;}
function pre(T,pred){return E.map(f=>{let b=Array(Math.ceil(T.length/32)).fill(0);T.forEach((s,j)=>{if(pred(f,s))b[j>>5]|=1<<(j%32);});return b;});}
let pm=pre(P,(f,s)=>!(f&s)),wm=pre(W,(f,s)=>pc(f&s)<2);
let states=new Set(),best=-1,bf=[],certs=0,nodes=0;
function un(c){let a=Array(c).fill(-1);return a;}const lastp=(1<<(P.length%32))-1,lastw=(1<<(W.length%32))-1;
let A=un(pbl),B=un(wbl);if(P.length%32)A[pbl-1]=lastp;if(W.length%32)B[wbl-1]=lastw;
function make(S){let a=A.slice(),b=B.slice();for(let j of S){for(let i=0;i<pbl;i++)a[i]&=~pm[j][i];for(let i=0;i<wbl;i++)b[i]&=~wm[j][i];}return {a,b};}
for(let t=0;t<runs;t++){let S=[];if(t%3&&bf.length){S=bf.filter(()=>rand()>(t%3===1?.4:.7));}let {a,b}=make(S);
let np=a.reduce((s,x)=>s+bits(x),0),nw=b.reduce((s,x)=>s+bits(x),0),costLoop=0;
while(np&&nw>best){let q=-1,score=-Infinity;
for(let j=0;j<E.length;j++){let gain=0,loss=0;for(let i=0;i<pbl;i++)gain+=bits(a[i]&pm[j][i]);if(!gain)continue;for(let i=0;i<wbl;i++)loss+=bits(b[i]&wm[j][i]);if(nw-loss<best)continue;
let p=Math.pow(gain,.85)/(loss+1)*Math.pow(rand(),(t%7===0?1.5:.25));if(p>score){q=j;score=p;}}
if(q<0)break;S.push(q);costLoop++;
for(let i=0;i<pbl;i++)a[i]&=~pm[q][i];for(let i=0;i<wbl;i++)b[i]&=~wm[q][i];np=a.reduce((s,x)=>s+bits(x),0);nw=b.reduce((s,x)=>s+bits(x),0);}
nodes+=costLoop;
if(!np&&nw>=best){certs++;if(nw>best||rand()<.13){best=nw;bf=S.slice();states.add(bf.slice().sort((x,y)=>x-y).join());}}
}
let f=bf.map(j=>E[j]);return {n,k,best,f,certs,nodes,holds:oracle(f,n,2,2).cs.length};}

function repairC(n,k,runs,seed,initial){
let E=choose(n,k),P=choose(n,2),W=choose(n,4),pbl=Math.ceil(P.length/32),wbl=Math.ceil(W.length/32);
let rng=seed;function rand(){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return (rng>>>0)/4294967296;}
function bits(x){x-=(x>>>1)&0x55555555;x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24;}
function pre(T,pred){return E.map(f=>{let b=Array(Math.ceil(T.length/32)).fill(0);T.forEach((s,j)=>{if(pred(f,s))b[j>>5]|=1<<(j%32);});return b;});}
let pm=pre(P,(f,s)=>!(f&s)),wm=pre(W,(f,s)=>pc(f&s)<2);
let states=new Set(),best=initial?.best??-1,bf=initial?.f.map(x=>E.indexOf(x))??[],certs=0,nodes=0;
function un(c){let a=Array(c).fill(-1);return a;}const lastp=(1<<(P.length%32))-1,lastw=(1<<(W.length%32))-1;
let A=un(pbl),B=un(wbl);if(P.length%32)A[pbl-1]=lastp;if(W.length%32)B[wbl-1]=lastw;
function make(S){let a=A.slice(),b=B.slice();for(let j of S){for(let i=0;i<pbl;i++)a[i]&=~pm[j][i];for(let i=0;i<wbl;i++)b[i]&=~wm[j][i];}return {a,b};}
for(let t=0;t<runs;t++){let S=[];if(t%13&&bf.length){S=bf.slice();let removals=1+Math.floor(rand()*(1+t%6));for(let j=0;j<removals&&S.length;j++)S.splice(Math.floor(rand()*S.length),1);}let {a,b}=make(S);
let np=a.reduce((s,x)=>s+bits(x),0),nw=b.reduce((s,x)=>s+bits(x),0),costLoop=0;
while(np&&nw>best){let q=-1,score=-Infinity;
for(let j=0;j<E.length;j++){let gain=0,loss=0;for(let i=0;i<pbl;i++)gain+=bits(a[i]&pm[j][i]);if(!gain)continue;for(let i=0;i<wbl;i++)loss+=bits(b[i]&wm[j][i]);if(nw-loss<best)continue;
let p=Math.pow(gain,.85)/(loss+1)*Math.pow(rand(),(t%7===0?1.5:.25));if(p>score){q=j;score=p;}}
if(q<0)break;S.push(q);costLoop++;
for(let i=0;i<pbl;i++)a[i]&=~pm[q][i];for(let i=0;i<wbl;i++)b[i]&=~wm[q][i];np=a.reduce((s,x)=>s+bits(x),0);nw=b.reduce((s,x)=>s+bits(x),0);}
nodes+=costLoop;
if(!np&&nw>=best){certs++;if(nw>best||rand()<.13){best=nw;bf=S.slice();states.add(bf.slice().sort((x,y)=>x-y).join());}}
}
let f=bf.map(j=>E[j]);return {n,k,best,f,certs,nodes,holds:oracle(f,n,2,2).cs.length};}

function improve(y,steps,seed){let {n,f}=y,cs=oracle(f,n,2,2).cs;
let e=f.map(u=>Array.from({length:n},(_,i)=>i).filter(i=>u>>i&1));cs=cs.map(u=>Array.from({length:n},(_,i)=>i).filter(i=>u>>i&1));
let val=x=>{let k=Math.max(...e.map(a=>a.reduce((s,j)=>s+x[j],0))),s=cs.reduce((s,a)=>s+a.reduce((p,i)=>p*x[i],1),0);return {k,s,rate:s/k**4};};
let x=Array(n).fill(10),v=val(x),best=v,Y=x;let rng=seed;function rand(){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return (rng>>>0)/4294967296;}
for(let k=0;k<steps;k++){let z=x.slice();for(let j=0;j<(k%7===0?3:1);j++){let i=Math.floor(rand()*n);z[i]=Math.max(1,Math.min(50,z[i]+(rand()<.5?-1:1)*(k%7===0?3:1)));}let w=val(z);if(w.rate>v.rate||rand()<.025*Math.exp(-3000*(v.rate-w.rate))){x=z;v=w;}if(w.rate>best.rate){best=w;Y=z;}if(k%1370===1369){x=Y.map(a=>Math.max(1,a+Math.round(rand()*8-4)));v=val(x);}}
return {n,k0:y.k,...best,weights:Y};}
if(typeof module!=='undefined')module.exports={searchC,repairC,improve};