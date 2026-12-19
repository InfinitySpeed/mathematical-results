const result=(()=>{
const out=[];
for(let m=2;m<=27;m++){
 let ct=0,steps=0,good=Array(m).fill(0),reps=Array(m).fill(null),curr=Array(m).fill(2),best=Array(m).fill(null);
 const C=Array.from({length:m},()=>[]),full=(1<<m)-1;
 for(let i=1;i<m;i++)for(let j=i;j<m;j++){let t=(i+j)%m;if(t===0)continue;let M=(1<<i)|(1<<j)|(1<<t);C[Math.max(i,j,t)].push(M)}
 const rot=(x,r)=>((x<<r)|(x>>>(m-r)))&full;
 function check(G){
  let sum=0,reach=0;
  for(let x=G;x;x&=x-1){const i=31-Math.clz32(x&-x);sum|=rot(G,i);if(sum===full)return;}
  for(let x=sum;x;x&=x-1){const i=31-Math.clz32(x&-x);reach|=rot(G,(m-i)%m);if(reach===full)return;}
  for(let k=0;k<m;k++){
   let ok=true;for(let z=1;z<=8;z++)if((G>>(z%m)&1)&&(reach>>(((k-2+m)*z)%m)&1)){ok=false;break;}
   if(ok){good[k]++;if(!reps[k])reps[k]=curr.join('');let a=[];
 for(let z=1;z<=m;z++)if(G>>(z%m)&1)a.push(z);
 let first;
 for(const z of a){let min=Infinity,xy;for(const x of a)for(const y of a)if((G>>((x+y+(k-2+m)*z)%m)&1)&&min>x+y){min=x+y;xy=[x,y];}
 if(Number.isFinite(min)){first={z,b:min-2*z,xy,col:curr.join('')};break;}}
 if(!first)throw Error('z=m always');
 if(!best[k]||first.z>best[k].z||first.z===best[k].z&&first.b>best[k].b)best[k]=first;
 }
  }
 }
 function go(i,R,B,G,g){
  steps++;if(i===m){ct++;check(G);return;}
  const bit=1<<i;
  if(2*(g+1)<=m){curr[i]=2;go(i+1,R,B,G|bit,g+1);}
  curr[i]=0;const r=R|bit;if(C[i].every(x=>(x&r)!==x))go(i+1,r,B,G,g);
  curr[i]=1;const b=B|bit;if(R&&C[i].every(x=>(x&b)!==x))go(i+1,R,b,G,g);
 }
 go(1,0,0,1,1);out.push({m,ct,steps,good,reps,best});
}
return out;

})();
console.log(JSON.stringify(result,null,2));
