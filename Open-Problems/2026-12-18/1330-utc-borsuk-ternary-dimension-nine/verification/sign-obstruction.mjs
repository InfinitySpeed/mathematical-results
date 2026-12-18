const f=()=>{const n=9,pops=Array.from({length:512},(_,j)=>j.toString(2).replace(/0/g,"").length),hi=pops.map((x,j)=>[x,j]).filter(([x])=>x>=6).map(([,j])=>j);let cnt=0,best=10,W=null;
function go(a,l){if(a.length===n){cnt++;let m=0;for(const j of hi){let v=0;for(let i=0;i<n;i++)if(j>>i&1)v^=a[i];if(!v)m++;}if(m<best){best=m;W=a;}return;}for(let j=l;j<8;j++)go(a.concat(j),j);}
go([],0);return {cnt,best,W};};
console.log(JSON.stringify(f()));
