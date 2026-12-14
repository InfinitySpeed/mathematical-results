// Independently enumerable finite strict-half witnesses. Node >= 18.
const args=process.argv.slice(2).map(Number);
const pop=x=>{let k=0;while(x){x&=x-1;k++;}return k};
function run(n,k,max=Number.MAX_SAFE_INTEGER,dense=true){
 const N=1<<n,M=N-1,r=new Int32Array(n),inr=new Int32Array(n);
 const bs=Array.from({length:n},(_,i)=>1<<i);
 const cuts=[];for(let s=1;s<M;s++)if(pop(s)<=2||pop(M^s)<=2)cuts.push(s);
 const rem=cuts.map(side=>2*pop(side)*(n-pop(side))-1);
 function constr(u,v){
  const mods=[[],[],[]],a=bs[u],b=bs[v];
  for(let i=0;i<cuts.length;i++){const x=!!(cuts[i]&a), y=!!(cuts[i]&b);if(x===y)continue;
   mods[0].push([i,3]);mods[1].push([i,x?0:2]);mods[2].push([i,x?2:0]);}
  return mods;
 }
 function apply(mods,sign){let pass=true;for(const [i,d] of mods)if((rem[i]+=d*sign)<0)pass=false;return pass;}
 const P=[]; const profiles=new Int32Array(n);const undec=new Int32Array(n), absent=new Int32Array(n);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  const m=constr(i,j);
  if(j<k){
   const t=j===i+1?1:i===0&&j===k-1?2:0;
   if(!apply(m[t],-1))return {n,k,nodes:0,ends:0};
   if(t===0){absent[i]|=bs[j];absent[j]|=bs[i]} if(t===1){r[i]|=bs[j];inr[j]|=bs[i]}else if(t===2){r[j]|=bs[i];inr[i]|=bs[j]}
  }else { P.push([i,j,m]);undec[i]|=bs[j];undec[j]|=bs[i]; }
 }
 P.sort(([i,j],[a,b])=>j-b||i-a);
 let nodes=0,ends=0,answer;
 const keys=Array.from({length:3**k},(_,v)=>{
  let w=v,b=v;for(let j=1;j<k;j++){w=(w%3)*3**(k-1)+Math.floor(w/3);b=Math.min(b,w);}return b;
 });
 const cache=new Int16Array(N),holes=new Int16Array(N),pcs=new Int8Array(N);
 for(let s=1;s<N;s++)pcs[s]=pcs[s&(s-1)]+1;
 function verify(){
  for(let s=1;s<N;s++){
   const rest=s&(s-1),i=31-Math.clz32(s^rest);
   cache[s]=cache[rest]+pcs[r[i]]-pcs[(r[i]|inr[i])&rest];
  }
  for(let s=1;s<M;s++){
   const f=cache[s],b=cache[M^s],H=pcs[s]*(n-pcs[s])-f-b;
   if(2*Math.min(f,b)<=H)return false;
  }
  return true;
 }
 function rec(i){
  if(++nodes>max)throw 'budget';
  if(i===P.length){ends++;if(verify()){answer=Array.from(r);return true;}return false;}
  const [u,v,m]=P[i];
  undec[u]^=bs[v];undec[v]^=bs[u];
  for(let tt=0;tt<3;tt++){let t=(tt+1)%3;
   let x=t===1?u:v,y=t===1?v:u;
   if(t&&r[y]&inr[x])continue;
   let delta=u<k?t*3**u:0; if(delta)profiles[v]+=delta;
   const admissible=u!==k-1||(v===k?profiles[v]===keys[profiles[v]]:profiles[v]>=profiles[v-1]);
   if(!admissible){profiles[v]-=delta;continue;}
   let ok=apply(m[t],-1);
   if(ok){if(t){r[x]|=bs[y];inr[y]|=bs[x];}
    if(!t){absent[u]|=bs[v];absent[v]|=bs[u];}
    let poss=true;
    for(let a=0;a<n&&poss;a++){
     const out=r[a]|undec[a];
     let bits=absent[a];
     while(bits){let w=bits&-bits,b=31-Math.clz32(w);bits^=w;if(!(out&(inr[b]|undec[b]))){poss=false;break;}}
    }
    if(poss&&rec(i+1))return true;
    if(!t){absent[u]^=bs[v];absent[v]^=bs[u];}
    if(t){r[x]^=bs[y];inr[y]^=bs[x];}
   }apply(m[t],1);profiles[v]-=delta;
  }undec[u]^=bs[v];undec[v]^=bs[u];return false;
 }
 try{rec(0)}catch(e){if(e!=='budget')throw e;return {n,k,nodes,ends,budget:true}}return {n,k,nodes,ends,answer};
}
for(let n=args[0]||7;n<=(args[1]||9);n++)for(let k=4;k<=n;k++){let a=run(n,k,args[2]||1e7);console.log(JSON.stringify(a));if(a.answer)process.exit();}
module.exports={run};
