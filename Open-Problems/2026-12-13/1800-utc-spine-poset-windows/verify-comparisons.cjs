
function run(k,f,cap=1e9){
 const iv=[];for(let l=0;l<=k-1;l++)for(let h=l+2;h<=k+1;h++)iv.push([l,h]);
 const obj=[];let nt=0;
 function add(ids){
  const n=k+f, hist=new Map(), rank=Array(n), ll=ids.map(i=>iv[i][0]), hh=ids.map(i=>iv[i][1]);
  let t=0;for(let j=0;j<=k;j++){if(j)rank[j-1]=t++;for(let i=0;i<f;i++)if(ll[i]===j)rank[k+i]=t++}
  function dfs(j,used,last,m){
   let d=j+used.toString(2).replaceAll('0','').length;
   if(d===n){hist.set(m,(hist.get(m)||0)+1);nt++;return}
   if(j<k&&hh.every((h,i)=>h>j+1||((used>>i)&1)))dfs(j+1,used,j,m|(d&&rank[last]>rank[j]?1<<(d-1):0));
   for(let i=0;i<f;i++)if(!(used>>i&1)&&ll[i]<=j&&j<hh[i])dfs(j,used|1<<i,k+i,m|(d&&rank[last]>rank[k+i]?1<<(d-1):0));
  }
  dfs(0,0,-1,0);
  let w=iv.map(([l,h])=>ids.filter(i=>l<=iv[i][0]&&iv[i][1]<=h).length);
  let ent=[...hist].sort((a,b)=>a[1]-b[1]||a[0]-b[0]);obj.push({ids:[...ids],w,hist,ent})
 }
 function gen(i,a){if(a.length===f)return add(a);for(let z=i;z<iv.length;z++)gen(z,[...a,z])}
 gen(0,[]);
 let tests=0,compar=0,err=null;
 outer:for(let P of obj)for(let Q of obj){
 const W=P.w.every((v,i)=>v>=Q.w[i]);
 let sup=P.ent.every(([m])=>Q.hist.has(m));let pos=sup&&P.ent.every(([m,v])=>v<=Q.hist.get(m));
 tests++;compar+=W;
 if(W!==sup||W!==pos){err={P:P.ids.map(i=>iv[i]),Q:Q.ids.map(i=>iv[i]),W,sup,pos,p:P.ent,q:Q.ent};break outer;}
 if(tests>=cap)break outer;
 }
 return {k,f,objects:obj.length,tests,compar,nt,err};
}

const inputs=[[3,5,252,63504,8381],[4,5,2002,4008004,310747],[5,4,3060,9363600,647142],[7,3,4060,16483600,1110336],[8,3,8436,71166096,4199412]];
for(const [k,f,o,t,c] of inputs){const x=run(k,f);if(x.err||x.objects!==o||x.tests!==t||x.compar!==c)throw Error(JSON.stringify(x));console.log(JSON.stringify(x));}
