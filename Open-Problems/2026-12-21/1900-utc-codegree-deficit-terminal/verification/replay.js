// Independent check 1
console.log((()=>{

const A=['13','35','51','24','46','62'],B=['14','43','32','25','56','61'],J=new Set(['123','125','136','145','345','356','146','234','246','256']);
const act=new Set(A.concat(B)),pairs=[[0,1],[0,2],[1,2]];
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const tr=(a,b)=>a===b?-1:act.has(''+a+b)?1:act.has(''+b+a)?0:-1;
function base(L,m){
 const d=new Set(L).size,cyc=m===5||m===2;
 if(d===1)return cyc;
 if(d===2)return cyc&&tr(L[0],L[2])>=0;
 let mask=0,num=0,rev=0;
 for(let k=0;k<3;k++){let [i,j]=pairs[k],p=tr(L[i],L[j]);if(p<0)continue;num++;if((m>>k&1)!==p)rev++}
 if(num===2)return J.has(L.join(''))&&!rev;
 return cyc&&(J.has(L.join(''))||rev>=2);
}
const ms=(n,k,L=[],s=1)=>k===0?[L]:Array.from({length:n-s+1},(_,i)=>i+s).flatMap(i=>ms(n,k-1,[...L,i],i));
const X=ms(6,3), Y=ms(6,4), labels=X.map(z=>z.join('')), E4=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]], P4=[0,1,2,3].map(x=>[0,1,2,3].filter(y=>y!==x));
const quads=[];
for(let L of Y)for(let m=0;m<64;m++){
 const a=P4.map(P=>{const k=labels.indexOf(P.map(i=>L[i]).join(''));let t=0;for(let e=0;e<3;e++){let [i,j]=pairs[e],e4=E4.findIndex(([a,b])=>a===P[i]&&b===P[j]);t|=(m>>e4&1)<<e;}return k*8+t;});
 quads.push(a);
}
const selected=X.flatMap(L=>Array.from({length:8},(_,m)=>base(L,m)));
if(quads.some(Q=>Q.filter(i=>selected[i]).length>2))throw Error("bad original");
let additions=[];
for(let k=0;k<selected.length;k++)if(!selected[k]&&quads.every(Q=>Q.filter(i=>i===k||selected[i]).length<=2))additions.push(k);
return {quads:quads.length,patterns:selected.length,selected:selected.filter(Boolean).length, additions:additions.map(k=>[labels[k>>3],k%8])};
})());

// Independent check 2
console.log((()=>{

const A=['13','35','51','24','46','62'],B=['14','43','32','25','56','61'],J=new Set(['123','125','136','145','345','356','146','234','246','256']);
const act=new Set(A.concat(B)),pairs=[[0,1],[0,2],[1,2]];
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const tr=(a,b)=>a===b?-1:act.has(''+a+b)?1:act.has(''+b+a)?0:-1;
function base(L,m){
 const d=new Set(L).size,cyc=m===5||m===2;
 if(d===1)return cyc;
 if(d===2)return cyc&&tr(L[0],L[2])>=0;
 let mask=0,num=0,rev=0;
 for(let k=0;k<3;k++){let [i,j]=pairs[k],p=tr(L[i],L[j]);if(p<0)continue;num++;if((m>>k&1)!==p)rev++}
 if(num===2)return J.has(L.join(''))&&!rev;
 return cyc&&(J.has(L.join(''))||rev>=2);
}
const ms=(n,k,L=[],s=1)=>k===0?[L]:Array.from({length:n-s+1},(_,i)=>i+s).flatMap(i=>ms(n,k-1,[...L,i],i));
const X=ms(6,3), Y=ms(6,4), labels=X.map(z=>z.join('')), E4=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]], P4=[0,1,2,3].map(x=>[0,1,2,3].filter(y=>y!==x));
const quads=[];
for(let L of Y)for(let m=0;m<64;m++){
 const a=P4.map(P=>{const k=labels.indexOf(P.map(i=>L[i]).join(''));let t=0;for(let e=0;e<3;e++){let [i,j]=pairs[e],e4=E4.findIndex(([a,b])=>a===P[i]&&b===P[j]);t|=(m>>e4&1)<<e;}return k*8+t;});
 quads.push(a);
}
const selected=X.flatMap(L=>Array.from({length:8},(_,m)=>base(L,m)));

const c6=[1,2,3,4,5,6];
const p6=[];for(let i=1;i<=6;i++)for(let j=i+1;j<=6;j++)p6.push([i,j]);
function matches(L){if(!L.length)return [[]];return L.slice(1).flatMap((b,i)=>matches(L.filter((x,k)=>k!==0&&k!==i+1)).map(M=>[[L[0],b],...M]));}
const lists=X.map((L,i)=>new Set(L).size!==3?null:{L,i,J:J.has(L.join('')),es:pairs.map(([a,b])=>p6.findIndex(([u,v])=>u===L[a]&&v===L[b]))}).filter(Boolean);
const idx=new Map();for(let i=0;i<quads.length;i++)for(let j of new Set(quads[i])){if(!idx.has(j))idx.set(j,[]);idx.get(j).push(quads[i])}
let assign=0,valid=0,allFO=0,examples=[],stats=[],rules=[];
for(let M of matches(c6)){
 let ignored=new Set(M.map(z=>z.join(''))), active=p6.map((z,i)=>ignored.has(z.join(''))?-1:i).filter(i=>i>=0);
 let map=active.map((u,pos)=>[u,pos]);
 let configs=0,firsts=0;
 for(let h=0;h<1<<12;h++){
  assign++;
  let o=new Int8Array(15).fill(-1);for(let [u,b] of map)o[u]=h>>b&1;
  let def=lists.map(({es})=>es.map(j=>o[j]));
  let good=true;
  for(let k=0;k<lists.length;k++)if(lists[k].J){
    let d=def[k],p=d.indexOf(-1);
    if(p<0){if(!([5,2].includes(d[0]+2*d[1]+4*d[2]))){good=false;break;}}
    else{let mid=p===0?2:p===1?1:0;let dir=pairs.flatMap(([a,b],i)=>i===p?[]:a===mid?[d[i]]:b===mid?[1-d[i]]:[]);if(dir[0]===dir[1]){good=false;break}}
  }
  if(!good)continue;
  const sel=X.flatMap(L=>Array.from({length:8},(_,m)=>new Set(L).size===1?(m===5||m===2):new Set(L).size===2?!ignored.has(''+L[0]+L[2])&&(m===5||m===2):false));
  for(let k=0;k<lists.length;k++)if(lists[k].J){
    let i=lists[k].i;for(let m=0;m<8;m++)if(def[k].every((v,j)=>v===-1||v===(m>>j&1)))sel[i*8+m]=true;
  }
  if(quads.some(Q=>Q.filter(i=>sel[i]).length>2))throw Error("bad baseline");
  valid++;configs++;rules.push(Array.from(o).join(','));
  for(let k=0;k<lists.length;k++)for(let m=0;m<8;m++){
   let i=lists[k].i*8+m;if(sel[i])continue;
   if(def[k].filter((v,j)=>v!==-1&&v!==(m>>j&1)).length!==1)continue;
   if(idx.get(i).every(Q=>Q.filter(j=>j===i||sel[j]).length<=2)){allFO++;firsts++;examples.push([M,h,lists[k].L,m]);}
  }
 }
 stats.push([M,configs,firsts]);
}

const perm=L=>!L.length?[[]]:L.flatMap((x,k)=>perm(L.filter((_,i)=>i!==k)).map(Q=>[x,...Q]));
const aut=perm(c6).filter(P=>[...J].every(t=>J.has([...t].map(i=>P[+i-1]).sort().join(''))));
const O=p6.map(([a,b])=>tr(a,b));
const images=aut.map(P=>{let T=Array(15).fill(-1);for(let i=0;i<15;i++){let [a,b]=p6[i].map(u=>P[u-1]);const j=p6.findIndex(([u,v])=>u===Math.min(a,b)&&v===Math.max(a,b));T[j]=O[i]<0?-1:a<b?O[i]:1-O[i];}return T.join(',');});
const image=new Set(images);
if(image.size!==rules.length||rules.some(O=>!image.has(O)))throw Error("isomorphism");
return {assign,valid,allFO,examples:examples.slice(0,20),stats,aut:aut.length,images:image.size};
})());

// Independent check 3
console.log((()=>{

const A=[1n,232n,-3400n],B=[1n,4872n,-55692n,218036n];
const bin=[[1n],[1n,1n],[1n,2n,1n],[1n,3n,3n,1n],[1n,4n,6n,4n,1n]];
const P=Array(5).fill(0n);
for(let i=0;i<A.length;i++)for(let j=0;j<A.length;j++)P[i+j]+=31963n*28n*A[i]*A[j];
for(let i=0;i<B.length;i++)P[i]-=160000n*B[i];
function cert(n){
 let D=128n*BigInt(n), min=null;
 for(let i=0n;i<BigInt(n);i++){
  let C=Array.from({length:5},(_,j)=>P.reduce((s,p,k)=>j>k?s:s+p*bin[k][j]*i**BigInt(k-j)*D**BigInt(4-k),0n));
  for(let j=0;j<5;j++){
   let c=C.slice(0,j+1).reduce((s,p,k)=>s+p*bin[j][k]*(12n/bin[4][k]),0n);
   if(min===null||c<min)min=c;
  }
 }
 return min;
}
let checked=[];
for(let n of [8,16,32,64,128,256,512,1024])checked.push([n,String(cert(n))]);
let D=128n, qnum=D*D+232n*D-3400n, qden=4n*D*D, tail=31963n*7n*qnum*qnum-90000n*qden*qden;
if(tail<=0n||cert(1024)<=0n)throw Error("certificate");
return {P:P.map(String),checked,tail:String(tail)};
})());

// Independent check 4
console.log((()=>{

const A=['13','35','51','24','46','62'],B=['14','43','32','25','56','61'],J=new Set(['123','125','136','145','345','356','146','234','246','256']);
const act=new Set(A.concat(B)),pairs=[[0,1],[0,2],[1,2]];
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const tr=(a,b)=>a===b?-1:act.has(''+a+b)?1:act.has(''+b+a)?0:-1;
function base(L,m){
 const d=new Set(L).size,cyc=m===5||m===2;
 if(d===1)return cyc;
 if(d===2)return cyc&&tr(L[0],L[2])>=0;
 let mask=0,num=0,rev=0;
 for(let k=0;k<3;k++){let [i,j]=pairs[k],p=tr(L[i],L[j]);if(p<0)continue;num++;if((m>>k&1)!==p)rev++}
 if(num===2)return J.has(L.join(''))&&!rev;
 return cyc&&(J.has(L.join(''))||rev>=2);
}
const ms=(n,k,L=[],s=1)=>k===0?[L]:Array.from({length:n-s+1},(_,i)=>i+s).flatMap(i=>ms(n,k-1,[...L,i],i));
const X=ms(6,3), Y=ms(6,4), labels=X.map(z=>z.join('')), E4=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]], P4=[0,1,2,3].map(x=>[0,1,2,3].filter(y=>y!==x));
const quads=[];
for(let L of Y)for(let m=0;m<64;m++){
 const a=P4.map(P=>{const k=labels.indexOf(P.map(i=>L[i]).join(''));let t=0;for(let e=0;e<3;e++){let [i,j]=pairs[e],e4=E4.findIndex(([a,b])=>a===P[i]&&b===P[j]);t|=(m>>e4&1)<<e;}return k*8+t;});
 quads.push(a);
}
const selected=X.flatMap(L=>Array.from({length:8},(_,m)=>base(L,m)));

let count=0;
for(let p=0n;p<=63n;p++){
 let D=8064n,den=2n*D,den3=den**3n,expected=(den3/4n)+6n*(13n*p*(D-13n*p)+16n*p*(D-16n*p))*(den3/(D*D));
 for(let L of X)if(new Set(L).size===3){
  for(let m=0;m<8;m++)if(base(L,m)){
    let w=1n;
    for(let i=0;i<3;i++){let [r,s]=pairs[i],a=L[r],b=L[s],t=tr(a,b),hi=(m>>i)&1;
      if(t<0){w*=D;continue;}
      let rnum=A.includes(''+a+b)||A.includes(''+b+a)?13n*p:16n*p;
      w*=2n*(t===hi?D-rnum:rnum);
    }
    expected+=w;
  }
 }
 const analytic=1n*D**3n+4872n*p*D*D-55692n*p*p*D+218036n*p*p*p;
 if((72n*den3-7n*expected)*28n*D**3n!==analytic*7n*den3)throw Error('direct orientation expectation');
 count++;
}
return count;
})());
