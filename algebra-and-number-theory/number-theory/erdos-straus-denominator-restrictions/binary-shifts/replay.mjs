const N=1e7, sp=new Int32Array(N+1),H=new Set([1,121,169,289,361,529]),stats={count:0,ladder:[0,0,0,0],terminal:[0,0,0,0],examples:{},by:{}}
for(let n=2;n*n<=N;n++)if(!sp[n])for(let z=n*n;z<=N;z+=n)if(!sp[z])sp[z]=n;
function D(x,k){let S=[1];while(x>1){let q=sp[x]||x,e=0;do{x/=q;e++;}while(x%q===0);let T=[...S],a=1;for(let i=1;i<=k*e;i++){a*=q;for(const t of T)S.push(t*a)}}return S}
for(let p=1009;p<=N;p+=24){
 if(sp[p]||!H.has(p%840))continue;
 stats.count++;
 let ch=0,f=0,all=0;
 for(let b=4;(p-1)%b===0;b*=2){
  let c=b-1,x=(p+c)/4,d=D(x,1),v=D(x,2),ci=d.find(a=>(4*a+1)%c===0),cii=d.find(a=>(a+1)%c===0);
  let I=v.find(a=>(4*a+1)%c===0),II=v.find(a=>(a+x)%c===0),cod=(I?1:0)+(II?2:0);
  ch||=!!(ci||cii);all|=cod;
  if((p-1)%(2*b)===0)continue;
  const g=stats.by[b]??=[0,0,0,0];g[cod]++;
  stats.terminal[cod]++;
  (stats.examples["terminal"+b+"-"+cod]??=[p,c,x,I??null,II??null]);f=cod;
 }
 stats.ladder[all]++;
 if(!ch&&f)stats.examples.terminalBeyondChains??=p;
 if(!all)stats.examples.noLadder??=p;
}
console.log(JSON.stringify(stats));
