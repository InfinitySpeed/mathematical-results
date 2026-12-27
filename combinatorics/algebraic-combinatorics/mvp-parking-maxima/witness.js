'use strict';
function f(w,expected){
 const n=w.length,final=Array(n);w.forEach((car,p)=>final[car]=p);
 const a=Array(n).fill(-1),mem=new Map;let states=0,trans=0;
 function rec(k){
  if(k===n){for(let i=0;i<n;i++)if(a[i]!==w[i])return 0;return 1;}
  // Different partial arrangements of the same k have different base-(n+1) keys.
  let key=0;for(let i=0;i<n;i++)key=key*(n+1)+a[i]+1;
  if(mem.has(key))return mem.get(key);
  let num=0;states++;
  for(let p=0;p<=final[k];p++){
    const old=a[p];let h=p;
    while(h<n&&a[h]!==-1)h++;
    if(h===n||old>=0&&h>final[old])continue;
    trans++;a[p]=k;if(old>=0)a[h]=old;
    num+=rec(k+1);
    a[p]=old;if(old>=0)a[h]=-1;
  }
  mem.set(key,num);return num;
 }
 const result=rec(0);if(result!==expected)throw Error('witness count mismatch');console.log(JSON.stringify({w,result,states,trans}));
}
let i=0;for(const w of [[8,9,7,5,6,4,3,2,1,0],[9,10,8,6,7,5,4,3,2,1,0],[10,9,11,7,8,6,5,4,3,2,1,0],[10,11,9,7,8,6,5,4,3,2,1,0]])f(w,[2400,6500,17726,17710][i++]);
