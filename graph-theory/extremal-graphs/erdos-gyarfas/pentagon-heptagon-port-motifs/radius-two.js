
function seven(flag){
 let P=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)P.push([i,j]);
 let I=(i,j)=>P.findIndex(([a,b])=>a===i&&b===j);
 let T=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)for(let k=j+1;k<7;k++){
 let x=[i,j,k];if(!flag||j-i===1||k-j===1||k-i===6)T.push([x,(1<<I(i,j))|(1<<I(i,k))|(1<<I(j,k))]);}
 let best=42,W=null,hist={},nodes=0,t=new Uint8Array(7),m=new Uint8Array(21),S=[];
 function pair(mask,k,z){
  if(k===P.length){
   nodes++;const w=42-2*S.length-z;
   if(w<best){best=w;W={S:S.map(j=>T[j][0]),pairs:P.map((p,j)=>[...p,m[j]]).filter(q=>q[2])};}
   hist[w]=(hist[w]||0)+1;return;
  }
  if(mask>>k&1)return pair(mask,k+1,z);
  let [i,j]=P[k],b=Math.min(2,6-t[i],6-t[j]);
  for(let s=0;s<=b;s++){m[k]=s;t[i]+=s;t[j]+=s;pair(mask,k+1,z+s);t[i]-=s;t[j]-=s;}m[k]=0;
 }
 function rec(j,mask){
   // Below 4 triples, size 19 or lower is impossible regardless of signs.
   if(S.length>=4&&S.length<=7)pair(mask,0,0);
   for(let i=j;i<T.length;i++)if(!(mask&T[i][1])){for(let v of T[i][0])t[v]++;S.push(i);rec(i+1,mask|T[i][1]);S.pop();for(let v of T[i][0])t[v]--;}
 }rec(0,0);return {flag,best,W,nodes,hist};
}

const a=seven(0),b=seven(1);if(a.best!==20||b.best!==20||a.nodes!==29740230||b.nodes!==10791496)throw Error('radius two');console.log(JSON.stringify([a,b]));
