function altBottom(n,CAP=4000000){
 let labels=new Uint16Array(n),bad=new Set(),count=0,unknown=false,found=[];
 const top=k=>Math.floor(k/(n+1)),side=k=>k%(n+1);
 const paint=(start,s,y)=>labels.fill((n+1)*(y+s)+s,start,start+s);
 function run(){
  if(++count>CAP){unknown=true;return false;}
  let x=-1,y=n;
  for(let i=0;i<n;i++){const w=top(labels[i]);if(w<n&&w<=y){y=w;x=i;}}
  if(x<0)return true;
  const key=String.fromCharCode(...labels);
  if(bad.has(key))return false;
  const saved=labels.slice(0,x+1);
  for(let s=Math.min(x+1,n-y,side(labels[x])-1);s*(s+1)/2>=n-y;s--){
   let ok=true;
   for(let i=x-s+1;i<=x;i++)if(top(labels[i])!==y||side(labels[i])<=s){ok=false;break;}
   if(!ok)continue;
   paint(x-s+1,s,y);
   if(run())return true;
   labels.set(saved.subarray(x-s+1),x-s+1);
   if(unknown)return false;
  }
  if(bad.size<300000)bad.add(key);
  return false;
 }
 function floor(x,parts){
  if(unknown)return;
  if(!x){
   if(parts.length<3)return;
   const saved=labels.slice();if(run())found.push(parts.slice().reverse());labels.set(saved);return;
  }
  for(let s=Math.min(x,n-1);s*(s+1)/2>=n;s--){
   if(x>s&&(x-s)*(x-s+1)/2<n)continue;
   paint(x-s,s,0);parts.push(s);floor(x-s,parts);parts.pop();
  }
 }
 floor(n,[]);return {n,count,unknown,found};
}
function allBottom(n,cap=5000000){
 let h=new Uint16Array(n),t=new Uint16Array(n);t.fill(n);
 let seen=new Set(),fails=0,tries=0,ans=[],stop=false;
 const min=Array.from({length:n+1},(_,j)=>Math.ceil((Math.sqrt(8*j+1)-1)/2));
 function finish(){
   if(++tries>cap){stop=true;return false;}
   let x=-1,y=n;
   for(let i=0;i<n;i++)if(h[i]<y){x=i;y=h[i];}
   if(x<0)return true;
   let key=String.fromCharCode(...h.map((w,i)=>w*(n+1)+t[i]));
   if(seen.has(key))return false;
   let q=0,limit=n-y;
   for(let i=x;i<n&&h[i]===y;i++){limit=Math.min(limit,t[i]-1);if(q+1>limit)break;q++;}
   const t0=t.slice(x,x+q);
   for(let s=q;s>=min[n-y];s--){
    h.fill(y+s,x,x+s);t.fill(s,x,x+s);
    if(finish())return true;
    h.fill(y,x,x+s);t.set(t0.subarray(0,s),x);
    if(stop)return false;
   }
   if(seen.size<350000)seen.add(key);
   fails++;return false;
 }
 const minS=min[n];
 function base(x,parts){
   if(stop)return;
   if(x===n){let H=h.slice(),T=t.slice();if(finish())ans.push(parts.slice());h.set(H);t.set(T);return;}
   for(let s=minS;s<n&&s<=n-x;s++){
    if(n-x-s>0&&n-x-s<minS)continue;
    h.fill(s,x,x+s);t.fill(s,x,x+s);parts.push(s);base(x+s,parts);parts.pop();
    if(stop)return;
   }
 }
 base(0,[]);return {n,ans,tries,fails,stop};
}

module.exports={altBottom,allBottom};
