
function localValley(n,cap=5000000){
 const labels=new Uint16Array(n),memo=new Set(),parts=[];
 const min=Array.from({length:n+1},(_,h)=>Math.ceil((Math.sqrt(8*(n-h)+1)-1)/2));
 const y0=q=>Math.floor(q/(n+1)),s0=q=>q%(n+1);
 let visits=0,unknown=false,answer=[];
 function DFS(){
  if(++visits>cap){unknown=true;return false;}
  let best=null,x0=-1,Y=0,d=0;
  for(let a=0;a<n;){
   let y=y0(labels[a]),b=a+1;
   while(b<n&&y0(labels[b])===y)b++;
   if(y===n||(a>0&&y0(labels[a-1])<=y)||(b<n&&y0(labels[b])<=y)){a=b;continue;}
   if(b-a<min[y])return false;
   const ok=new Uint8Array(b-a+1);ok[b-a]=1;let S=[];
   for(let i=b-1;i>=a;i--){
    let limit=Math.min(n-y,b-i),support=n;
    for(let s=1;s<=limit;s++){
     support=Math.min(support,s0(labels[i+s-1]));
     if(support<=s)break;
     if(s>=min[y]&&ok[i-a+s]){ok[i-a]=1;if(i===a)S.push(s);}
    }
   }
   if(!S.length)return false;
   if(!best||S.length<best.length||S.length===best.length&&b-a<d){best=S;d=b-a;x0=a;Y=y;}
   a=b;
  }
  if(!best)return true;
  const key=String.fromCharCode(...labels);if(memo.has(key))return false;
  const old=labels.slice(x0,x0+d);
  for(let i=best.length-1;i>=0;i--){
   let s=best[i];labels.fill((n+1)*(Y+s)+s,x0,x0+s);
   if(DFS())return true;
   labels.set(old.subarray(0,s),x0);if(unknown)return false;
  }
  if(memo.size<550000)memo.add(key);return false;
 }
 function F(pos){
  if(unknown)return;
  if(pos===n){if(parts.length<3)return;const old=labels.slice();if(DFS())answer.push(parts.slice());labels.set(old);return;}
  for(let k=min[0];k<n&&pos+k<=n;k++){if(n-pos-k>0&&n-pos-k<min[0])continue;labels.fill((n+2)*k,pos,pos+k);parts.push(k);F(pos+k);parts.pop();}
 }
 F(0);return {n,visits,unknown,answer};
}
module.exports=localValley;
