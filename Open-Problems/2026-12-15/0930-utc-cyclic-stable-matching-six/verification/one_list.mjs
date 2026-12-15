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
const allow=new Uint32Array(6*64*23);
for(let k=0;k<720;k++){let mask=0;for(let p of perm[k]){for(let m=0;m<64;m++)if(!(m&mask)&&!(m&(1<<p)))allow[(p*64+m)*23+(k>>5)]|=1<<(k%32);mask|=1<<p;}}
function chk(da,db,dc,wantMissing){let d=[da,db,dc];let pref=new Uint8Array(108);
for(let s=0;s<3;s++)for(let i=0;i<7;i++)if(i!==d[s]){let mask=0;let row=6*(6*s+i-(i>d[s]));let del=d[(s+1)%3];for(let j of orig[s][i])if(j!==del){let x=j-(j>del);pref[row+x]=mask;mask|=1<<x;}}
let baserank=new Uint8Array(108);
for(let s=0;s<3;s++)for(let id=0;id<6;id++){let i=id+(id>=d[s]),d2=d[(s+1)%3];let list=orig[s][i].filter(j=>j!==d2).map(j=>j-(j>d2));for(let j=0;j<6;j++)baserank[(6*s+id)*6+list[j]]=j;}
const direct=(e,r,pa,pb,pc)=>{
 let R=baserank, v=inv[r];
 for(let a=0;a<6;a++) {let pAr=e===a?v:R, offAr=e===a?0:6*a;let ra=pAr[offAr+pa[a]];
 for(let b=0;b<6;b++){if(pAr[offAr+b]>=ra)continue;
 let pBr=e===6+b?v:R,offBr=e===6+b?0:36+6*b;let rb=pBr[offBr+pb[b]];
 for(let c=0;c<6;c++)if(pBr[offBr+c]<rb){let pCr=e===12+c?v:R,offCr=e===12+c?0:72+6*c;if(pCr[offCr+a]<pCr[offCr+pc[c]])return false;}
 }}
 return true;
};
let cForA=new Uint8Array(720*6);
for(let w=0;w<720;w++)for(let c=0;c<6;c++)for(let u=pref[72+6*c+perm[w][c]];u;u&=u-1){let a=31-Math.clz32(u&-u);cForA[6*w+a]|=1<<c;}
let cov=new Uint32Array(18*23),active=(1<<18)-1,covered=0,st=0;
for(let p=0;p<720;p++)for(let w=0;w<720;w++){
 let pp=perm[p],ww=perm[w],qq=perm[comp[720*p+w]],rem=active; if(!rem) return {covered:12960};
 for(let a=0;a<6&&rem;a++){let cs=cForA[6*w+a];if(!cs)continue;for(let bs=pref[6*a+pp[a]];bs&&rem;bs&=bs-1){let b=31-Math.clz32(bs&-bs);let t=cs&pref[36+6*b+qq[b]];if(t){let x=(1<<a)|(1<<(6+b));if(t& (t-1))rem&=x;else rem&=x|(t<<12);}}}
 for(;rem;rem&=rem-1){let e=31-Math.clz32(rem&-rem),s=(e/6)|0,i=e%6,part,forbid=0;
  if(s===0){part=pp[i];let cs=cForA[6*w+i];for(let b=0;b<6;b++)if(cs&pref[36+6*b+qq[b]])forbid|=1<<b;}
  else if(s===1){part=qq[i];for(let a=0;a<6;a++)if(pref[6*a+pp[a]]&(1<<i))forbid|=cForA[6*w+a];}
  else {part=ww[i];for(let a=0;a<6;a++)for(let bs=pref[6*a+pp[a]];bs;bs&=bs-1){let b=31-Math.clz32(bs&-bs);if(pref[36+6*b+qq[b]]&(1<<i)){forbid|=1<<a;break;}}}
  forbid&=~(1<<part);let start=(part*64+forbid)*23,k0=23*e;let whole=true;
  for(let k=0;k<23;k++){let fresh=(allow[start+k]&~cov[k0+k])>>>0;
   while(fresh){let ix=31-Math.clz32(fresh&-fresh);fresh=(fresh&(fresh-1))>>>0; if(!direct(e,32*k+ix,pp,qq,ww))throw Error("literal blocker "+[da,db,dc,e,32*k+ix,p,w]);}
   cov[k0+k]|=allow[start+k];if(cov[k0+k]!==((k==22)?65535:4294967295))whole=false;}
  if(whole)active&=~(1<<e);
 }
}
let missing=[];
for(let e=0;e<18;e++)for(let k=0;k<720;k++)if(!(cov[e*23+(k>>5)]&(1<<(k%32))))missing.push([e,k]);
return {covered:12960-missing.length,missing};
}
let total=0, failures=[];
for(let da=0;da<7;da++)for(let db=0;db<7;db++)for(let dc=0;dc<7;dc++){
 const z=chk(da,db,dc); total+=z.covered; if(z.covered!==12960)failures.push({da,db,dc,missing:z.missing});
}
console.log(JSON.stringify({total,failures}));
