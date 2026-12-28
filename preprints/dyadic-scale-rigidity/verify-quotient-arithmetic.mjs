
function isPow(x){return x>0&&(x&(x-1))===0}
function attainable(r,w){for(let p=1;p<=4*r+w;p*=2)if(p>=r+w&&(p-r-w)%3===0)return true;return false}
let arithmetic=0;
for(let r=0;r<=1000000;r++)for(let w=1;w<=4;w++){if(attainable(r,w)!==((r+w)%3!==0))throw Error([r,w]);arithmetic++;}
let sets=[[0]];
for(let n=3;n<=18;n+=3)for(let d=1;d<=Math.floor(n/2);d++)sets.push(d===n-d?[d]:[d,n-d]);
let portCases=0;
for(let cfg of [[1,1],[2,1],[2,2],[2,3],[3,3],[3,4],[4,4]]){
 const [k,w]=cfg;
 function rec(arr,sum){
  if(arr.length===k){
    let any=false,allZero=arr.every(x=>x.every(r=>r%3===0));
    function go(i,s){if(i===k){any ||= attainable(s,w);return;}for(let r of arr[i])go(i+1,s+r)}
    go(0,0);
    if(w!==3?!any:any===allZero)throw Error(JSON.stringify({arr,w,any,allZero}));
    portCases++;return;
  }for(let s of sets)rec([...arr,s],sum)
 }rec([],0);
}
console.log({arithmetic,portCases,portTypes:sets.length});
