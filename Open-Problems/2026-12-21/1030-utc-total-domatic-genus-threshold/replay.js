const result=(()=>{
const ax=(x,m)=>{if(!x)throw Error(m)};
const T=[];for(let i=0;i<4;i++){let u=3+i,v=7+i;T.push([u,v,0,1],[u,v,1,2],[u,v,0,2]);}T.push([3,4,5,6]);for(let i=0;i<4;i++)T.push([3+i,...[7,8,9,10].filter(x=>x!==7+i)]);for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)T.push([7+i,7+j,...[3,4,5,6].filter(x=>x!==3+i&&x!==3+j)]);
const F=Array.from({length:7},(_,i)=>[i,(i+1)%7,(i+3)%7]);
function nonB(n,E){for(let z=0;z<(1<<(n-1));z++)if(E.every(S=>S.some(x=>z>>x&1)&&S.some(x=>!(z>>x&1))))return false;return true}
let state=8121731, fixtures=0, cornerControls=0, linkControls=0;
function rnd(d){state=(Math.imul(state,1664525)+1013904223)|0;return (state>>>0)%d;}
function graph(n,E){
 for(let a of E)for(let v of a)ax(E.some(b=>a!==b&&b.includes(v)&&a.filter(x=>b.includes(x)).length===1),"critical singleton");
 let d=Array(n).fill(0);for(let e of E)for(let x of e)d[x]++;
 let a=Array.from({length:n+E.length},()=>[]);
 for(let i=0;i<E.length;i++)for(let x of E[i]){a[x].push(n+i);a[n+i].push(x);}
 for(let L of a)for(let i=L.length-1;i>0;i--){let j=rnd(i+1);[L[i],L[j]]=[L[j],L[i]];}
 let ed=new Map;
 function faces(A){const seen=new Set;let f=0;for(let x=0;x<A.length;x++)for(let y of A[x]){let key=x+","+y;if(seen.has(key))continue;f++;
 let u=x,v=y;do{let k=u+","+v;ax(!seen.has(k),"dart collision");seen.add(k);let L=A[v],w=L[(L.indexOf(u)+1)%L.length];u=v;v=w;}while(x!==u||y!==v);
 }return f;}
 const A=a.map(L=>L.map(x=>[x,0]));
 // Place two parallel port arcs on every spoke. Use distinct ids for rim occurrences.
 let b=a.map((L,i)=>[]);let R=[];
 for(let e=n;e<a.length;e++)for(let i=0;i<a[e].length;i++){
 let x=a[e][i],y=a[e][(i+1)%a[e].length];R.push([x,y,e,i]);let first=x<y?x+","+y:y+","+x;ed.set(first,true);cornerControls++;
 }
 // Rotation graph with each rim edge subdivided at its own temporary marker;
 // at every point use before-spoke successor and after-spoke predecessor.
 for(let x=0;x<a.length;x++)for(let e of a[x]){
 if(x>=n){b[x].push(e);continue;}
 let i=a[e].indexOf(x),u=R.findIndex(t=>t[2]===e&&t[3]===i),v=R.findIndex(t=>t[2]===e&&t[3]===(i+a[e].length-1)%a[e].length);
 b[x].push(a.length+u,e,a.length+v);linkControls+=2;
 }
 for(let [x,y] of R)b.push([x,y]);
 ax(faces(b)===faces(a)+R.length,"rim changes genus");
 let rim=Array(n).fill(0);for(let e of ed.keys()){let [x,y]=e.split(",").map(Number);rim[x]++;rim[y]++;}
 ax(rim.every((r,i)=>r>=4&&r+d[i]>=6),"degree");
 ax(nonB(n,E),"obstruction");fixtures++;
}
for(let j=0;j<100;j++){graph(7,F);graph(11,T);}
function G(s){return 2*Math.ceil((s-3)*(s-4)/12)}
let checked=0;
for(let k=7;k<=60;k++){
 let s=k-1;
 for(let m of [k,2*k,400,1000,1800]){
 for(let n=k;n<=m;n++){let q=n/s|0,r=n%s;let direct=(k-1)*m-n+1+q*(G(s)+2*(s-1))+(r?G(k+1)+2*(r-1):0), h=k*m+1+Math.floor(m/s)*(G(s)-2)+(G(k+1)-2);ax(direct<=h,"worst embedding");checked++}
 }
}
return {fixtures,cornerControls,linkControls,checked};
})();
const expected={"fixtures":200,"cornerControls":11300,"linkControls":22600,"checked":169452};
if(JSON.stringify(result)!==JSON.stringify(expected))throw Error('replay differs');
console.log(JSON.stringify(result,null,2));
