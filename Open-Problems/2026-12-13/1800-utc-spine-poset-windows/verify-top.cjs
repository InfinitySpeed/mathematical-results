
function pop(m){let w=0;while(m){m&=m-1;w++}return w}
function top(k,feet){
 let v=new Map([[0,1]]),base=feet.length+1,p=Array.from({length:k+1},(_,x)=>base**x);
 for(let [l,h] of feet){
  const n=new Map();for(let [z,c] of v)for(let g=l+1;g<h;g++)n.set(z+p[g],(n.get(z+p[g])||0)+c);v=n;
 }
 const M=new Map();
 for(let [z,c] of v){
  let g=0,mask=0;
  for(let i=1;i<=k;i++){
   let x=Math.floor(z/p[i])%base;
   for(let j=0;j<x;j++)mask|=1<<(g+j);
   g+=x+1;
  }
  M.set(mask,c);
 }
 return M;
}
function audit(k,f){
 const I=[];for(let l=0;l<=k-1;l++)for(let h=l+2;h<=k+1;h++)I.push([l,h]);
 let profiles=0,extensions=0,topct=0,terms=0;
 function check(P){
  const out=top(k,P),old=new Map(), n=k+f;
  let rank=[],lab=0;for(let g=0;g<=k;g++){if(g)rank[g-1]=lab++;for(let j=0;j<f;j++)if(P[j][0]===g)rank[k+j]=lab++}
  function perms(L,F){
   if(L.length===f)return F(L)
   for(let a=0;a<f;a++)if(!L.includes(a))perms([...L,a],F)
  }
  perms([],order=>{
   function gaps(i,g,W){
    if(i===f){
     const letters=[];let ix=0;for(let j=0;j<=k;j++){if(j)letters.push(j-1);while(ix<f&&W[ix]===j)letters.push(k+order[ix++]);}
     let set=0;for(let p=0;p+1<n;p++)if(rank[letters[p]]>rank[letters[p+1]])set|=1<<p;
     if(pop(set)===f){old.set(set,(old.get(set)||0)+1);topct++}else if(pop(set)>f)throw Error('too many desc');
     extensions++;return;
    }
    const [l,h]=P[order[i]];for(let s=Math.max(l,g);s<h;s++)gaps(i+1,s,[...W,s]);
   }
   gaps(0,0,[]);
  });
  if(old.size!==out.size||[...old].some(([m,v])=>v!==out.get(m)))throw Error(JSON.stringify(P));
  // reconstruct occupancy on each window directly from the actual descent masks
  let V=[...old].map(([m])=>{let b=Array(k+1).fill(0),j=0;for(let i=0;i<n;i++){if(i>0&&(m>>(i-1)&1))b[j]++;else j++;}return b});
  for(let a=0;a<=k+1;a++)for(let b=a;b<=k+1;b++){
   let m=Math.min(...V.map(v=>v.slice(a+1,b).reduce((x,y)=>x+y,0)));
   let t=P.filter(([l,h])=>a<=l&&h<=b).length;
   if(m!==t)throw Error([P,m,t])
  }
  terms+=old.size;profiles++;
 }
 function gen(i,P){if(P.length===f)return check(P);for(let z=i;z<I.length;z++)gen(z,[...P,I[z]])}
 gen(0,[]);return {k,f,profiles,extensions,topct,terms};
}

for(const [k,f,n] of [[1,6,1],[2,5,21],[3,4,126],[4,4,715],[5,4,3060],[6,3,1771],[7,3,4060]]){const out=audit(k,f);if(out.profiles!==n)throw Error('wrong interval multiset population');console.log(JSON.stringify(out));}
