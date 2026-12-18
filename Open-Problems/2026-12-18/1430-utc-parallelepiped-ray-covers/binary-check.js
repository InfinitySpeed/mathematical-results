"use strict";
const arr=n=>Array.from({length:n},(_,i)=>i);
function det(a){
 a=a.map(x=>x.slice());const n=a.length;let sign=1,prev=1;
 for(let i=0;i<n-1;i++){
   let j=i;while(j<n&&!a[j][i])j++;if(j===n)return 0;
   if(j!==i){[a[j],a[i]]=[a[i],a[j]];sign=-sign;}
   const p=a[i][i];for(let r=i+1;r<n;r++)for(let c=i+1;c<n;c++)a[r][c]=(a[r][c]*p-a[r][i]*a[i][c])/prev;
   for(let r=i+1;r<n;r++)a[r][i]=0;prev=p;
 }return sign*a.at(-1).at(-1)
}

function binary(max){
 let codes=0,leaf=0,pivots=0;const hist=[];
 for(let n=1;n<=max;n++){
  const m=1<<n,db=new Map([["0",[0]]]),q=[[0]],E=arr(n).map(i=>arr(n).map(j=>2*(i===j)));
  for(let j=0;j<q.length;j++)for(let x=1;x<m;x++)if(!q[j].includes(x)){
    const c=q[j].concat(q[j].map(y=>y^x)).sort((a,b)=>a-b),k=c.join();if(!db.has(k)){db.set(k,c);q.push(c)}
  }
  let k=0;
  for(const C of q)if(!C.some(x=>x&&!(x&(x-1)))){
   k++;codes++;
   function go(S,M){
    if(M.length===1){
       let A=E.filter((_,i)=>(S>>i&1)===0);
       if(A.length!==n)return [A];
       return [A];
    }
    const v=M.find(x=>x&&!M.some(y=>y&&y!==x&&(x&y)===y)),ray=arr(n).map(i=>v>>i&1);
    let L=[];
    for(let j=0;j<n;j++)if(v>>j&1){
      pivots++;for(const A of go(S|(1<<j),M.filter(z=>!(z>>j&1))))L.push(A.concat([ray]));
    }return L;
   }
   for(const A of go(0,C)){if(A.length!==n||Math.abs(det(A))!==m/C.length)throw Error("binary determinant");
     if(!A.every(v=>C.includes(v.reduce((b,t,i)=>b|((t&1)<<i),0))))throw Error("membership");leaf++;
   }
  }hist.push([n,q.length,k]);
 }return {hist,codes,leaf,pivots}
}

console.log(JSON.stringify(binary(5),null,2));
