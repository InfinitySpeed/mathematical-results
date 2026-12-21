
function forwardWide(n,h,w){
 const B=[];let k=0;
 for(let r=0;r<h;r++){let row=[];for(let j=0;j<n-r;j++)row.push(2**k++);B.push(row);}
 const levels=Array.from({length:k+1},()=>[]);
 function direct(r,last,mask,m){
  if(r===h){levels[m].push(mask);return;}
  const len=n-r,L=(1<<len)-1;
  let must=(last&(last>>1))&L,may=(last|(last>>1))&L,opt=may^must;
  for(let f=opt;;f=(f-1)&opt){
   const t=f|must; let v=mask,c=m;
   for(let j=0;j<len;j++)if(t&(1<<j)){v+=B[r][j];c++;}
   direct(r+1,t,v,c);if(f===0)break;
  }
 }
 for(let b=0;b<(1<<n);b++){
  let ok=true;for(let j=0;j<n-1;j++){
   const L=(b>>j)&1,R=(b>>(j+1))&1,up=(w>>j)&1;
   if(up?L<R:L>R){ok=false;break;}
  }
  if(ok){let c=0;for(let x=b;x;x&=x-1)c++;direct(1,b,b,c);}
 }
 let old=new Map([[0,1n]]);
 const cut=1<<28;
 for(let i=1;i<=k;i++){
  const now=new Map();
  for(const s of levels[i]){
   let val=0n;
   for(let x=s%cut;x;x&=x-1)val+=old.get(s-(x&-x))??0n;
   for(let x=Math.floor(s/cut);x;x&=x-1)val+=old.get(s-(x&-x)*cut)??0n;
   if(val)now.set(s,val);
  }
  old=now;
 }
 return old.get(2**k-1)??0n;
}
const sample9={"0":"69705856","1":"482393059776","7":"2535902106178752","9":"60315006927252448160","18":"3167226103539715010592","28":"16776599545060699616","44":"8333112110744332750016","52":"8333112110744332750016","85":"114410364773272639560704","106":"56105919052097108558656","119":"244453812120462223680","127":"482393059776"};
for(const [w, count] of Object.entries(sample9)) {
 if(forwardWide(9,5,Number(w)).toString()!==count)throw Error(w);
}
const src="DUDDUUDDU",dst="DUDDUDUUD";
const code=s=>[...s].reduce((w,v,i)=>w+(v==="U"?1<<i:0),0);
for(const [s,v] of [[src,"2477697864463506613178794752"],[dst,"7018296054628709217521546752"]]){
 if(forwardWide(10,5,code(s)).toString()!==v)throw Error(s);
}
console.log("12 direct width-nine checks and the targeted width-ten reversal");
