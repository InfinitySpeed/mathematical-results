const orig=[
[[1,3,4,5,0,2,6],[0,1,3,4,5,6,2],[0,2,3,5,4,1,6],[2,1,3,4,5,6,0],[2,1,3,4,5,6,0],[4,5,3,1,6,0,2],[4,0,1,5,6,3,2]],
[[2,0,3,5,4,1,6],[1,2,4,0,5,3,6],[1,2,4,3,5,6,0],[0,3,5,1,6,4,2],[0,3,4,5,6,1,2],[4,3,0,5,6,1,2],[4,3,5,2,1,6,0]],
[[2,3,0,4,1,5,6],[1,2,0,5,6,4,3],[0,1,3,4,5,6,2],[0,3,4,1,5,2,6],[1,3,4,5,6,0,2],[2,3,4,5,6,0,1],[2,5,4,6,1,3,0]]];
const perm=[],inv=[];
function gen(arr,mask){if(mask==63){perm.push(arr);let iv=[0,0,0,0,0,0];arr.forEach((v,j)=>iv[v]=j);inv.push(iv);return;}for(let i=0;i<6;i++)if(!(mask&(1<<i)))gen([...arr,i],mask|1<<i);}
gen([],0);
const indices={};for(let k=0;k<720;k++)indices[perm[k].join("")]=k;
const comp=new Uint16Array(720*720);
for(let p=0;p<720;p++)for(let w=0;w<720;w++)comp[720*p+w]=indices[inv[p].map(a=>inv[w][a]).join("")];
function checkRobust(da,db,dc){
let d=[da,db,dc],pref=new Uint8Array(108);
for(let s=0;s<3;s++)for(let i=0;i<7;i++)if(i!==d[s]){let mask=0;let row=6*(6*s+i-(i>d[s]));let del=d[(s+1)%3];for(let j of orig[s][i])if(j!==del){let x=j-(j>del);pref[row+x]=mask;mask|=1<<x;}}
let cForA=new Uint8Array(720*6);
for(let w=0;w<720;w++)for(let c=0;c<6;c++)for(let u=pref[72+6*c+perm[w][c]];u;u&=u-1){let a=31-Math.clz32(u&-u);cForA[6*w+a]|=1<<c;}
let stable=0,good=new Uint8Array(1<<18),req=new Uint32Array(216),freq=new Uint32Array(19),mult=0;
for(let p=0;p<720;p++)outer: for(let w=0;w<720;w++){
 let pp=perm[p],ww=perm[w],qq=perm[comp[720*p+w]];
 for(let a=0;a<6;a++){let cs=cForA[6*w+a];if(!cs)continue;for(let bs=pref[6*a+pp[a]];bs;bs&=bs-1){let b=31-Math.clz32(bs&-bs);if(cs&pref[36+6*b+qq[b]])continue outer;}}
 ++stable; let single=0,count=0;
 for(let a=0;a<6;a++)for(let b=0;b<6;b++){
  if(pp[a]===b)continue;
  let A=pref[6*a+pp[a]]&(1<<b),C=cForA[6*w+a];
  for(let c=0;c<6;c++){
   if(qq[b]===c||ww[c]===a)continue;
   let m=(!A?(1<<a):0)|(!(pref[36+6*b+qq[b]]&(1<<c))?(1<<(6+b)):0)|(!(C&(1<<c))?(1<<(12+c)):0);
   if(m&(m-1))req[count++]=m;else single|=m;
  }
 }
 let free=262143^single,n=0;for(let j=0;j<count;j++)if(!(req[j]&single))req[n++]=req[j];
 for(let m=free;;m=(m-1)&free){
  if(!good[m]){let ok=1;for(let j=0;j<n;j++)if((m&req[j])===req[j]){ok=0;break;}if(ok){good[m]=1;let p=0;for(let q=m;q;q&=q-1)++p;++freq[p];}}
  if(!m)break;
 }
}
return {freq:[...freq],stable};
}
let maxHist=Array(19).fill(0), agg=Array(19).fill(0), st=0;for(let da=0;da<7;da++)for(let db=0;db<7;db++)for(let dc=0;dc<7;dc++) {const p=checkRobust(da,db,dc); st+=p.stable; for(let i=0;i<19;i++)agg[i]+=p.freq[i];++maxHist[p.freq.findLastIndex(x=>x>0)];}console.log(JSON.stringify({agg,maxHist,st}));
