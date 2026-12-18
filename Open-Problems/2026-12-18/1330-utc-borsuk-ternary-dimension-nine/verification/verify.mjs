import {readFileSync} from 'node:fs';
const f=(r)=>{
const count=r=>r.toString(2).replace(/0/g,"").length;let p=0,vertices=0,N=0;
for(const [key,{vertices:V,col}] of Object.entries(r.witnesses)){
 const [[d,k],ty]=key.split(":").map(s=>s.split(",").map(Number)), groups=Array.from({length:10},()=>[]), w=x=>Array.from({length:9},(_,i)=>(x>>i&1)-(x>>(i+9)&1)), a=9-d,s=Array.from({length:9},(_,i)=>i<a?-1:0),t=ty?Array.from({length:9},(_,i)=>i<ty[1]?0:i<ty[1]+ty[2]?1:i<a?-1:i<a+ty[0]?1:0):null;
 const dist=(x,y)=>x.reduce((z,u,j)=>z+(u-y[j])**2,0),L=new Set();
 for(let i=0;i<V.length;i++){
  const x=w(V[i]),z=x.filter(u=>!u).length;
  if(col[i]<0||col[i]>9||z<d||((z-d)&1)||dist(x,s)>k||t&&dist(x,t)>k||L.has(V[i]))throw Error(key);
  for(const y of groups[col[i]]){p++;if(dist(x,y)===k)throw Error("edge "+key);}
  groups[col[i]].push(x);L.add(V[i]);vertices++;
 }
 let expect=0;
 for(let x=0;x<19683;x++){let v=x,y=[];for(let j=0;j<9;j++){y.push(v%3-1);v=Math.floor(v/3);}
  const z=y.filter(u=>!u).length;
  if(z>=d&&!((z-d)&1)&&dist(y,s)<=k&&(!t||dist(y,t)<=k))expect++;}
 if(expect!==V.length)throw Error(["count",key,expect,V.length]);N++;
}
return {N,p,vertices};
};
console.log(f({witnesses:JSON.parse(readFileSync(new URL('./colorings.json',import.meta.url),'utf8'))}));
