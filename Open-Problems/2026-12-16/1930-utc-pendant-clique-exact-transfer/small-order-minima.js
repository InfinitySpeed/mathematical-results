console.log(JSON.stringify((()=>{
function E(n){let a=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)a.push([i,j]);return a}
const clique=E(4), paw=[[0,1],[0,2],[1,2],[0,3]],triangle=E(3);
const shapes=[["K4",4,clique],["pendant",5,clique.concat([[0,4]])],["two leaves",6,clique.concat([[0,4],[0,5]])],["tail",6,clique.concat([[0,4],[4,5]])],["clique plus edge",6,clique.concat([[4,5]])],["K3",3,triangle],["paw",4,paw]];
function masktable(n,k,F){
 const A=E(n),w=1<<A.length,idx=Array.from({length:n},()=>Array(n));A.forEach(([i,j],z)=>idx[i][j]=idx[j][i]=z);
 const hits=new Set();
 function inject(x,p,u){if(x===k){hits.add(F.reduce((m,[i,j])=>m|1<<idx[p[i]][p[j]],0));return;}for(let z=0;z<n;z++)if(!(u>>z&1))inject(x+1,p.concat(z),u|1<<z);}
 inject(0,[],0);
 let T=new Uint8Array(w);for(let root of hits){let v=w-1^root;for(let s=v;;s=(s-1)&v){T[s|root]=1;if(!s)break;}}return T;
}
function pc(x){let z=0;for(;x;x&=x-1)z++;return z;}
function minima(n,T){
 let out=Array(E(n).length+1).fill(null),tests=0;for(let x=0;x<T.length;x++)if(!T[x]){tests++;let missing=T.length-1^x,s=0;for(let y=missing;y;y&=y-1)s+=T[x|(y&-y)];
 let m=pc(x);out[m]=out[m]===null?s:Math.min(out[m],s);}return {out,tests};}
const table={};for(let n=3;n<=6;n++)table[n]=Object.fromEntries(shapes.map(([name,k,F])=>[name,minima(n,masktable(n,k,F))]));
return table;
})()));
