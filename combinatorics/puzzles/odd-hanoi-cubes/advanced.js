
function clippedValley(n,cap=4000000,minParts=3){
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
  const K=[],H=Array.from(labels,y0);
  for(let i=0;i<n;i++){
    if(H[i]===n){K.push((n+1)*n);continue;}
    let a=i-1,b=i+1;while(a>=0&&H[a]<=H[i])a--;while(b<n&&H[b]<=H[i])b++;
    K.push((n+1)*H[i]+Math.min(s0(labels[i]),n-H[i]+1,b-a));
  }
  const runs=[];for(let i=0;i<n;){let j=i+1;while(j<n&&K[j]===K[i])j++;runs.push(K[i],j-i);i=j;}
  const key=String.fromCharCode(...runs);if(memo.has(key))return false;
  const old=labels.slice(x0,x0+d);
  for(let i=best.length-1;i>=0;i--){
   let s=best[i];labels.fill((n+1)*(Y+s)+s,x0,x0+s);
   if(DFS())return true;
   labels.set(old.subarray(0,s),x0);if(unknown)return false;
  }
  if(memo.size<2800000)memo.add(key);return false;
 }
 function F(pos){
  if(unknown)return;
  if(pos===n){if(parts.length<minParts||parts.join(',')>parts.slice().reverse().join(','))return;const old=labels.slice();if(DFS())answer.push(parts.slice());labels.set(old);return;}
  for(let k=min[0];k<n&&pos+k<=n;k++){if(n-pos-k>0&&n-pos-k<min[0])continue;labels.fill((n+2)*k,pos,pos+k);parts.push(k);F(pos+k);parts.pop();}
 }
 F(0);return {n,visits,unknown,answer};
}
function rectangleProfiles(w,h,limit,cap=12000000){
 const U=h+2, labels=new Uint16Array(w), memo=new Set(),parts=[],stack=[];
 const min=Array.from({length:h+1},(_,y)=>Math.ceil((Math.sqrt(8*(h-y)+1)-1)/2));
 const height=q=>Math.floor(q/U), size=q=>q%U;let calls=0,unknown=false,profiles=[];
 function run(){
  if(++calls>cap){unknown=true;return false;}
  const H=Array.from(labels,height);let X=-1,Y=0,k0=0,choice=null;
  for(let a=0;a<w;){
   let y=H[a],b=a+1;while(b<w&&H[b]===y)b++;
   if(y===h||(a>0&&H[a-1]<=y)||(b<w&&H[b]<=y)){a=b;continue;}
   const OK=new Uint8Array(b-a+1);OK[b-a]=1;const S=[];
   for(let x=b-1;x>=a;x--){
    let t=U;
    for(let s=1;s<=b-x&&s<=h-y;s++){
     t=Math.min(t,size(labels[x+s-1]));if(t<=s)break;
     if(s>=min[y]&&OK[x-a+s]){OK[x-a]=1;if(x===a)S.push(s);}
    }
   }
   if(!S.length)return false;
   if(!choice||S.length<choice.length||S.length===choice.length&&b-a<k0){choice=S;X=a;Y=y;k0=b-a;}
   a=b;
  }
  if(!choice)return true;
  let K=[];
  for(let i=0;i<w;i++){
   let y=H[i];
   if(y===h){K.push(U*h);continue;}
   let a=i-1,b=i+1;while(a>=0&&H[a]<=y)a--;while(b<w&&H[b]<=y)b++;
   K.push(U*y+Math.min(size(labels[i]),h-y+1,b-a));
  }
  let Z=[];for(let i=0;i<w;){let j=i+1;while(j<w&&K[j]===K[i])j++;Z.push(K[i],j-i);i=j;}
  let code=String.fromCharCode(...Z);if(memo.has(code))return false;
  const saved=labels.slice(X,X+k0);
  for(let j=choice.length-1;j>=0;j--){
   let s=choice[j];labels.fill(U*(Y+s)+s,X,X+s);stack.push([X,Y,s]);
   if(run())return true;
   stack.pop();labels.set(saved.subarray(0,s),X);
   if(unknown)return false;
  }
  if(memo.size<700000)memo.add(code);
  return false;
 }
 function base(x){
   if(unknown)return;
   if(x===w){
    if(parts.join(",")>parts.slice().reverse().join(","))return;
    const b=labels.slice();if(run())profiles.push({parts:parts.slice(),cap:stack.slice()});stack.length=0;labels.set(b);return;
   }
   for(let s=min[0];s<=limit&&s<=w-x&&s<=h;s++){
    if(w-x-s>0&&w-x-s<min[0])continue;
    labels.fill(U*s+s,x,x+s);parts.push(s);base(x+s);parts.pop();
   }
 }
 base(0);return {w,h,limit,calls,unknown,profiles};
}
function floorMosaics(n,prof,cap=1000000){
  let A=[],keys=new Set();
  for(const p of prof)for(const q of [p,p.slice().reverse()])if(!keys.has(q.join(","))){keys.add(q.join(","));A.push(q);}
  const I=Array.from({length:n},()=>new Map());
  for(let k=0;k<A.length;k++){let x=0;for(const s of A[k]){I[x].set(s,(I[x].get(s)||0n)|(1n<<BigInt(k)));x+=s;}}
  const R=Array(n).fill((1n<<BigInt(A.length))-1n),C=R.slice(),H=new Uint16Array(n),tiles=[],mosaics=[];
  let calls=0,stopped=false;
  function run(){
    if(++calls>cap){stopped=true;return;}
    let x=-1,y=n;
    for(let i=0;i<n;i++)if(H[i]<y){x=i;y=H[i];}
    if(x<0){mosaics.push(tiles.slice());return;}
    let max=0;while(x+max<n&&H[x+max]===y&&y+max<n)max++;
    for(const [s,M] of I[x]){
      const L=I[y].get(s)||0n;if(s>max||!L)continue;
      let ok=true;
      for(let i=0;i<s;i++)if(!(R[y+i]&M)||!(C[x+i]&L)){ok=false;break;}
      if(!ok)continue;
      const rr=R.slice(y,y+s),cc=C.slice(x,x+s);
      for(let i=0;i<s;i++){R[y+i]&=M;C[x+i]&=L;}
      H.fill(y+s,x,x+s);tiles.push([x,y,s]);run();tiles.pop();H.fill(y,x,x+s);
      for(let i=0;i<s;i++){R[y+i]=rr[i];C[x+i]=cc[i];}
      if(stopped)return;
    }
  }
  run();return {n,calls,stopped,mosaics};
}
function rowCounts(n,A){
 const values=[...new Set(A.flat())].sort((a,b)=>a-b),v=A.map(a=>values.map(s=>a.filter(x=>x===s).length));
 const sums=Array(values.length).fill(0),x=[],solutions=[];
 function go(i,r){
  if(i===A.length){if(!r&&sums.every((x,j)=>x%values[j]===0))solutions.push(x.slice());return;}
  const from=i===A.length-1?r:0;
  for(let k=from;k<=r;k++){
   x.push(k);for(let j=0;j<sums.length;j++)sums[j]+=k*v[i][j];
   go(i+1,r-k);
   for(let j=0;j<sums.length;j++)sums[j]-=k*v[i][j];x.pop();
  }
 }
 if(A.length)go(0,n);
 return {n,values,solutions};
}
module.exports={clippedValley,rectangleProfiles,floorMosaics,rowCounts};
