function reverse(s,n){let r=0;for(let i=0;i<n;i++)r=r*2+((s>>i)&1);return r}
function word(s,w){return Array.from({length:w},(_,j)=>(s>>j)&1?'D':'U').join('')}
function orbit(s,n){let N=(1<<n)-1,r=reverse(s,n);return Math.min(s,N^s,r,N^r)}
function fast(n,h,s,cap=20000000){
 let off=[0];for(let i=0;i<h;i++)off.push(off[i]+n-i);
 let powers=Array.from({length:off[h]},(_,i)=>2**i),M=off.slice(0,h).map((_,i)=>(1<<(n-i))-1);
 let S=new Map([[0,1n]]),states=0,steps=0,rows=[];
 for(let k=0;k<off[h];k++){
 let T=new Map();states+=S.size;
 if(states>cap)return null;
 for(let [a,w] of S){for(let i=0;i<h;i++)rows[i]=(a / powers[off[i]]) & M[i];
 for(let i=0;i<h;i++){let R=rows[i],add=M[i]^R;
 if(i)add&=rows[i-1]|(rows[i-1]>>>1);
 if(i+1<h){let R1=rows[i+1];add&=~(((R>>>1)&~R1&M[i+1])|(((R<<1)&~(R1<<1))&M[i]));}
 if(i===0)add&=~(((~(R>>>1)&s)&(M[0]>>>1))|((~R&~s&(M[0]>>>1))<<1));
 for(;add;add&=add-1){let v=a+powers[off[i]+31-Math.clz32(add&-add)];T.set(v,(T.get(v)||0n)+w);steps++;}
 }
 } S=T;
 }
 return [S.get(2**off[h]-1)||0n,states+1,steps]
}
function literal(n,h,s,cap=20000000){
 let p=[],triads=[],edges=[];
 for(let r=0;r<h;r++){p.push([]);for(let j=0;j<n-r;j++)p[r].push(2**(p.flat().length));}
 for(let r=1;r<h;r++)for(let j=0;j<n-r;j++)triads.push([p[r][j],p[r-1][j],p[r-1][j+1]]);
 for(let j=0;j<n-1;j++)edges.push((s>>j)&1?[p[0][j+1],p[0][j]]:[p[0][j],p[0][j+1]]);
 let all=p.flat(),F=2**all.length-1,check=all.map(x=>[triads.filter(t=>t.includes(x)),edges.filter(t=>t.includes(x))]),L=new Map([[F,1n]]),states=0;
 const bit=(u,b)=>Math.floor(u/b)%2;
 for(let k=0;k<all.length;k++){
  let N=new Map();states+=L.size;if(states>cap)return null;
  for(let [v,c] of L)for(let i=0;i<all.length;i++)if(bit(v,all[i])){let u=v-all[i],[tt,ee]=check[i];if(tt.every(([a,b,d])=>{let k=bit(u,b)+bit(u,d);return k===1||bit(u,a)===k/2})&&ee.every(([a,b])=>bit(u,b)<=bit(u,a)))N.set(u,c+(N.get(u)||0n));}
  L=N;
 }
 return [L.get(0)||0n,states+1]
}
function census(n,h,alg=fast,cap=2e7){
 let N=1<<(n-1),tab=new Array(N),max=0n,states=0,steps=0,todo=0;
 for(let s=0;s<N;s++)if(orbit(s,n-1)===s){let c=alg(n,h,s,cap);if(!c){todo++;continue;}for(let t of [s,N-1^s,reverse(s,n-1),N-1^reverse(s,n-1)])tab[t]=c[0];states+=c[1];steps+=c[2]||0;}
 let bad=[],tests=0,best=[],worst=null;
 for(let s=0;s<N;s++)if(tab[s]!==undefined){
 if(tab[s]>max){max=tab[s];best=[s]}else if(tab[s]===max)best.push(s);
 for(let j=0;j<n-2;j++)if(((s>>j)&1)===((s>>(j+1))&1)){let t=s^((N-1)^((1<<(j+1))-1));if(tab[t]===undefined)continue;let gap=tab[t]-tab[s];if(worst===null||gap<worst)worst=gap;if(gap<=0n)bad.push([word(s,n-1),j+1,word(t,n-1),tab[s].toString(),tab[t].toString()]);tests++;}
 }
 return {n,h,states,steps,todo,tests,bad,max:String(max),best:best.map(s=>word(s,n-1)),worst:String(worst),tab:tab.map(x=>String(x))}
}
function down(n,h,s,cap=20000000) {
 let off=[0];for(let j=0;j<h;j++)off.push(off[j]+n-j);
 let P=Array.from({length:off[h]},(_,i)=>2**i),M=off.slice(0,h).map((_,i)=>(1<<(n-i))-1);
 let S=new Map([[2**off[h]-1,1n]]),count=0,steps=0,R=[];
 for(let k=off[h]-1;k>=0;k--){
 let T=new Map();count+=S.size;
 if(count>cap)return null;
 for(let [state,w] of S){for(let i=0;i<h;i++)R[i]=(state/P[off[i]])&M[i];
 for(let i=0;i<h;i++){
 let A=R[i],go=A;
 if(i)go &= ~(R[i-1] & (R[i-1]>>>1));
 if(i+1<h)go &= ~((R[i+1] & ~(A>>>1)) | ((R[i+1]<<1)&~(A<<1)));
 if(!i)go &= ~(((A>>>1)&~s&((1<<(n-1))-1))|((A&s)<<1));
 for(;go;go&=go-1){let u=state-P[off[i]+31-Math.clz32(go&-go)];T.set(u,w+(T.get(u)||0n));steps++;}
 }
 } S=T;
 }
 return [S.get(0)||0n,count+1,steps]
}
function verify(expected){
 let report=[];
 for(let e of expected){
  let a=census(e.n,5),b=census(e.n,5,down);
  if(JSON.stringify(a)!==JSON.stringify(e)||JSON.stringify(b)!==JSON.stringify(e))throw Error('table mismatch '+e.n);
  if(e.n<=8){let c=census(e.n,5,literal);if(JSON.stringify(c.tab)!==JSON.stringify(e.tab)||c.states!==e.states)throw Error('literal '+e.n);}
  let w=e.n-1,N=1<<w,m=[];
  for(let s=0;s<N;s++)for(let j=0;j<w-1;j++)if((s>>j&1)===(s>>(j+1)&1)){
   let t=s^((N-1)^((1<<(j+1))-1)),d=BigInt(e.tab[t])-BigInt(e.tab[s]);
   if(d<=0n)throw Error('repair');if(String(d)===e.worst)m.push([s,j]);
  }
  if(m.length!==4||!m.every(([s,j])=>(s===0||s===N-1)&&(j===0||j===w-2)))throw Error('end witnesses');
  report.push({n:e.n,exactComparisons:e.tests,states:e.states,transitions:e.steps,min:e.worst,max:e.max});
 }
 return report;
}
function testH8(){
 const u="DDDUDDUU",v="DDDUDUDD",j=4,n=9,h=8;
 function encode(w){return Array.from(w, (ch,i)=>ch==="D"?2**i:0).reduce((a,b)=>a+b,0)}
 const a=encode(u),b=encode(v);if(u[j]!==u[j+1]||(a^((1<<(n-1))-1)^((1<<(j+1))-1))!==b)throw Error('not a repair');
 const wanted=["23929076493197616995989273136","22440864872698382623003532608"],report=[];
 for(const [i,s] of [a,b].entries()){
   const x=fast(n,h,s).map(String),y=down(n,h,s).map(String);
   if(x[0]!==wanted[i]||x.join()!=y.join())throw Error('height 8 disagreement');
   report.push(x);
 }
 if(BigInt(report[0][0])-BigInt(report[1][0])!==1488211620499234372985740528n)throw Error('bad difference');
 return report;
}
if(typeof process!=="undefined"&&process.argv[1])console.log(JSON.stringify(process.argv.includes('--height8')?testH8():verify(require('./counts.json'))));
