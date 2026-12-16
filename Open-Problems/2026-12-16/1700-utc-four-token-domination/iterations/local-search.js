function solve(m,k,mode,seed,total,warm){let R=seed>>>0;function rng(n){R^=R<<13;R^=R>>>17;R^=R<<5;return (R>>>0)%n;}
 const N=[],V=[];for(let v=0;v<(1<<(m+2));v++)if(pop(v)===4)V.push(v);
 function pop(x){let n=0;for(;x;x&=x-1)n++;return n;}
 for(let v of V)N.push(V.flatMap((w,i)=>{let x=w^v;return !x||pop(x)===2&&(x&3)===1||x&&pop(x)===2&&(x&3)===2?[i]:[];}));
 const n=V.length,I=new Map(V.map((x,i)=>[x,i])),D=new Uint8Array(n),cov=new Uint16Array(n),W=new Float64Array(n).fill(1), dropped=new Int32Array(n).fill(-100),sel=[];
 function add(i){if(D[i])throw Error('already chosen');D[i]=1;sel.push(i);for(let j of N[i])cov[j]++;}
 function drop(i){if(!D[i])throw Error('not chosen');D[i]=0;sel.splice(sel.indexOf(i),1);for(let j of N[i])cov[j]--;}
 if(warm)for(let v of warm) add(I.get(v));
 while(sel.length>k){let loss=i=>N[i].filter(j=>cov[j]===1).length;drop(sel.reduce((a,b)=>loss(a)<=loss(b)?a:b));}
 while(sel.length<k){let i=rng(n);if(!D[i])add(i);}
 let best=n+1,bestD;
 for(let t=0;t<total;t++){
  let holes=[];for(let j=0;j<n;j++)if(!cov[j])holes.push(j);
  if(holes.length<best){best=holes.length;bestD=sel.map(i=>V[i]);if(!best)return {best,w:bestD,it:t};}
  let h=holes[rng(holes.length)],gain=i=>N[i].reduce((z,j)=>z+(!cov[j]?W[j]:0),0),loss=i=>N[i].reduce((z,j)=>z+(cov[j]===1?W[j]:0),0);
  let u=-1,v=-1,score=-Infinity;
  if(mode===0||mode===2){let least=Infinity;for(let j of sel){let x=loss(j);if(x<least||x===least&&rng(2)){v=j;least=x;}}
    drop(v);dropped[v]=t;for(let j of N[h])if(!D[j]&&j!==v){let x=gain(j);if(x>score||x===score&&rng(2)){u=j;score=x;}}if(u<0)u=v;
  }else{for(let j of N[h])if(!D[j]){
     add(j);let g=N[j].reduce((z,y)=>z+(cov[y]===1?W[y]:0),0);
     for(let q of sel)if(q!==j){let x=g-loss(q)-(t-dropped[j]<4?.2:0);if(x>score||x===score&&rng(2)){u=j;v=q;score=x;}}
     drop(j);
    }drop(v);dropped[v]=t;
  }
  add(u);
  for(let j of holes)if(!cov[j])W[j]++;
  if(t%275===274&&mode!==2)for(let j=0;j<n;j++)W[j]=Math.max(1,W[j]*.66);
  if(mode===2&&t%2000===1999)W.fill(1);
 }
 return {best,w:bestD,it:total};
}
// solve(m, cap, mode in 0..2, integer seed, update budget, optional mask list)
