function literal(k,h){
 let n=1,E=[];function add(i){E.push([i,n]);return n++;}
 let x=0;for(let i=0;i<h;i++)x=add(x);
 for(let i=0;i<k;i++){let c=add(0);for(let j=0;j<2;j++)add(add(add(c)));}
 let N=new Uint32Array(n);for(let [i,j] of E){N[i]|=1<<j;N[j]|=1<<i}
 const seen=new Map([[0,[0,0]]]);let W=(2**n-1)>>>0;
 function solve(w){
 let u=0;for(let i=0;i<n;i++)if((w>>i&1)&&(w&N[i]))u|=1<<i;
 if(seen.has(u))return seen.get(u);
 let a=1e9,b=0;for(let i=0;i<n;i++)if(u&N[i]){let [x,y]=solve(u&~(N[i]|1<<i));a=Math.min(a,1+y);b=Math.max(b,1+x);}
 let r=[a,b];seen.set(u,r);return r;
 }
 const r=solve(W);return {k,h,r,count:seen.size};
}
const out=[[1,0],[1,1],[1,2],[2,0],[2,1],[2,2],[3,0],[3,1],[3,2],[4,0],[4,1],[4,2]].map(([k,h])=>literal(k,h));console.log(JSON.stringify(out));