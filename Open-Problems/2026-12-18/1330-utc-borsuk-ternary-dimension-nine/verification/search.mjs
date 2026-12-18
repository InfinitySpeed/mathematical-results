const search=(lim=2700)=>{
const n=9,F=(1<<n)-1,pc=Array.from({length:F+1},(_,i)=>i.toString(2).replace(/0/g,"").length),X=[];
for(let p=0;p<=F;p++)for(let q=(F^p);;q=(q-1)&(F^p)){X.push([p,q,n-pc[p|q]]);if(!q)break;}
const D=(u,v)=>pc[(u[0]|u[1])^(v[0]|v[1])]+4*pc[(u[0]&v[1])|(u[1]&v[0])];
let tests=0, skip=0, edgeless=0, witnesses={}, res={}, failures=[];
function go(V,k,seed){
 const N=V.length;if(!N)return {c:0,col:[]};if(N>lim){skip++;return null;}tests++;
 const A=Array.from({length:N},()=>[]);for(let i=0;i<N;i++)for(let j=0;j<i;j++)if(D(V[i],V[j])===k){A[i].push(j);A[j].push(i);}
 if(!A.some(x=>x.length)){edgeless++;return {col:Array(N).fill(0),c:1};}
 for(let pass=0;pass<6;pass++){
  let col=new Int8Array(N).fill(-1), used=new Uint32Array(N), c=0;
  for(let t=0;t<N;t++){let p=-1,S=-1,Q=-1;
    for(let i=0;i<N;i++)if(col[i]<0){const u=used[i], s=pc[u&F]+pc[u>>>n], q=A[i].length+(pass>1?((Math.imul(i+seed+13,2654435761)^(Math.imul(i+37,pass*193)))>>>0)/4294967296*2:0);
    if(s>S||s===S&&(q>Q||pass===1&&q===Q)){p=i;S=s;Q=q;}}
    const r=31-Math.clz32((~used[p])&-(~used[p]));if(r>=10){c=11;break;}col[p]=r;c=Math.max(c,r+1);for(const j of A[p])used[j]|=1<<r;
  }
  if(c<=10)return {c,col:[...col],N,edges:A.reduce((z,a)=>z+a.length,0)/2};
 }
 return false;
}
function test(V,k,key,seed){const r=go(V,k,seed);if(r){witnesses[key]={...r,vertices:V.map(([x,y])=>x|(y<<n))};}if(!r)failures.push([key,V.length,r===null?"skip":"heuristic"]);return r;}
for(let d=0;d<n;d++)for(let k=2;k<=4*(n-d);k+=2){
 let a=n-d,s=[0,(1<<a)-1,d], key=d+","+k, types=[];
 for(let z=0;z<=d;z++)for(let u=z;u<=a;u++)for(let v=0;v<=a-u;v++)if(z+u+4*v===k)types.push([z,u,v]);
 if(!types.length)continue;
 const V=X.filter(x=>x[2]>=d&&!((x[2]-d)&1)&&D(x,s)<=k);
 let r=test(V,k,key,47);if(r){res[key]={closed:true,method:"whole",types:types.length};continue;}
 let closed=0;
 for(let j=0;j<types.length;j++){const [z,u,v]=types[j],t=[((1<<v)-1)<<u|((1<<z)-1)<<a,((1<<(a-v-u))-1)<<(u+v),d+u-z];
 if(D(t,s)!==k)throw Error("type");
 const B=V.filter(x=>D(x,t)<=k);
 if(test(B,k,key+":"+types[j].join(","),179+j))closed++;
 }
 res[key]={closed:closed===types.length,method:"edges",types:types.length,pass:closed};
}
return {tests,skip,edgeless,res,witnesses,failures};
};
const r=search();
console.log(JSON.stringify({...r,witnesses:Object.keys(r.witnesses)},null,2));
