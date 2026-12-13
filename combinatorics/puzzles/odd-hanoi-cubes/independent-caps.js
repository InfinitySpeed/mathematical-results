
function independentCaps(W,H,maxSize,cap=4500000){
 const label=new Uint16Array(W),C=H+2,fails=new Set();let calls=0,unknown=false,yes=[];
 const h=a=>Math.floor(a/C),t=a=>a%C;
 const tri=s=>s*(s+1)/2;
 function dfs(){
  if(++calls>cap){unknown=true;return false;}
  const heights=Array.from(label,h);let y=H,x=-1;
  for(let i=0;i<W;i++)if(heights[i]<H&&heights[i]<=y){y=heights[i];x=i;}
  if(x<0)return true;
  for(let a=0;a<W;){
   const z=heights[a];let b=a+1;while(b<W&&heights[b]===z)b++;
   if(z<H&&(a===0||heights[a-1]>z)&&(b===W||heights[b]>z)){
    const kmin=Math.ceil((Math.sqrt(8*(H-z)+1)-1)/2),len=b-a;
    if(len<kmin)return false;
    const can=new Uint8Array(len+1);can[0]=1;
    for(let u=0;u<len;u++)if(can[u])for(let sz=kmin;sz<=len-u&&sz<=H-z;sz++){
      let valid=true;for(let j=0;j<sz;j++)if(t(label[a+u+j])<=sz){valid=false;break;}
      if(valid)can[u+sz]=1;
    }
    if(!can[len])return false;
   }
   a=b;
  }

  const r=[];
  for(let i=0;i<W;i++){
   let q=heights[i];if(q===H){r.push(C*q);continue;}
   let a=i-1,b=i+1;while(a>=0&&heights[a]<=q)a--;while(b<W&&heights[b]<=q)b++;
   r.push(C*q+Math.min(t(label[i]),H-q+1,b-a));
  }
  const groups=[];for(let a=0;a<W;){let b=a+1;while(b<W&&r[b]===r[a])b++;groups.push(r[a],b-a);a=b;}
  const key=String.fromCharCode(...groups);
  if(fails.has(key))return false;
  let v=0,sup=H+1;
  for(let j=x;j>=0&&heights[j]===y;j--){sup=Math.min(sup,t(label[j]));if(v+1>=sup||y+v+1>H)break;v++;}
  const save=label.slice(x-v+1,x+1);
  for(let s=v;s>0&&tri(s)>=H-y;s--){
   label.fill(C*(y+s)+s,x-s+1,x+1);
   if(dfs())return true;
   label.set(save.subarray(v-s),x-s+1);
   if(unknown)return false;
  }
  if(fails.size<460000)fails.add(key);return false;
 }
 function bottom(x,list){
  if(unknown)return;
  if(x<0){
   if(list.join(",")>list.slice().reverse().join(","))return;
   const old=label.slice();if(dfs())yes.push(list.slice());label.set(old);return;
  }
  for(let s=Math.min(maxSize,x+1,H);s>0&&tri(s)>=H;s--){
   let remain=x+1-s;
   if(remain&&tri(remain)<H)continue;
   label.fill(C*s+s,x-s+1,x+1);list.push(s);bottom(x-s,list);list.pop();
  }
 }
 bottom(W-1,[]);yes.sort((a,b)=>a.join(",").localeCompare(b.join(",")));
 return {W,H,maxSize,calls,unknown,yes};
}
function literalCap(W,H,maxSize,tiles){
 const grid=new Uint16Array(W*H);
 for(const [x,y,s] of tiles){
  if(x<0||x+s>W||y<0||y+s>H||s<1||s>maxSize)throw Error("invalid literal bounds");
  for(let u=x;u<x+s;u++)for(let v=y;v<y+s;v++){const i=u*H+v;if(grid[i])throw Error("overlap");grid[i]=s;}
 }
 if(grid.some(v=>!v))throw Error("hole");
 for(const [x,y,s] of tiles)if(y)for(let u=x;u<x+s;u++)if(grid[u*H+y-1]<=s)throw Error("support");
 return tiles.length;
}
module.exports={independentCaps,literalCap};
