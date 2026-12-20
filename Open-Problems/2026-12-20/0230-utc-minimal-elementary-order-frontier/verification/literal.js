console.log((function(){
const E=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],OP=[[0,5],[1,4],[2,3]];
function predicted(m,s){return OP.every(([a,b])=>(m[a]<2||m[a]===s[a])&&(m[b]<2||m[b]===s[b])&&(s[a]+s[b]>0));}
function actual(m,s){let N=4,edges=[],direct=[];let add=(a,b)=>{edges.push([a,b]);return edges.length-1;};
 for(let k=0;k<6;k++){let [a,b]=E[k];for(let i=0;i<s[k];i++){let u=N++,v=N++;add(a,u);add(u,v);add(v,b);}for(let i=s[k];i<m[k];i++)direct.push(add(a,b));}
 const mask=(1<<N)-1,all=(1n<<BigInt(edges.length))-1n;
 function elementary(ban){const adj=Array.from({length:N},()=>[]);for(let i=0;i<edges.length;i++)if(i!==ban){let [a,b]=edges[i];adj[a].push([b,i]);adj[b].push([a,i]);}
  let union=0n,count=0;
  function go(x,z){if(!x){union|=z;count++;return;}const bit=x&-x,a=31-Math.clz32(bit);for(let [b,i] of adj[a])if(x>>b&1)go(x^bit^(1<<b),z|(1n<<BigInt(i)));}
  go(mask,0n);
  let u=1;for(let i=0;i<N;i++)for(let k=0;k<edges.length;k++)if(union>>BigInt(k)&1n){let [a,b]=edges[k],v=(1<<a)|(1<<b);if(u&v)u|=v;}
  return [u===mask,count,union];
 }
 if(elementary(-1)[2]!==all)throw Error('matching');
 // All other deletions have a leaf; literal union check tested when budget small.
 return !edges.some((_,i)=>elementary(i)[0]);
}
const permutations=[];function go(p,r){if(!r.length){permutations.push(E.map(([a,b])=>E.findIndex(([c,d])=>c===Math.min(p[a],p[b])&&d===Math.max(p[a],p[b]))));return;}
for(let x of r)go(p.concat(x),r.filter(y=>y!==x));}go([],[0,1,2,3]);
function canon(m,s){return permutations.map(P=>P.map(k=>m[k]+':'+s[k]).join(';')).sort()[0];}
const schemas=[];
for(let t=0;t<=100;t++){
 let sets=new Set(),p3=0;
 for(let a=t;a>=0;a--)for(let b=Math.min(a,t-a);b>=0;b--){let c=t-a-b;if(c<0||c>b)continue;if(c>0)p3++;
 for(let mask=0;mask<8;mask++){let m=[1+a,1+b,1+c,1,1,1],s=Array(6).fill(0);for(let [i,[j,k]] of OP.entries())s[(mask>>i&1)?k:j]=1;if(!predicted(m,s.map((v,k)=>v*m[k])))continue;
 s=s.map((v,k)=>v*m[k]);sets.add(canon(m,s));
 }}
 if(sets.size!==2+2*Math.floor(t/2)+p3||p3!==Math.floor((t*t+3)/12))throw Error('orbit type '+t);
 schemas.push(sets.size);
}
let n=0,pass=0;
function search(i,m,s,sub){if(i===6){let a=predicted(m,s),b=actual(m,s);if(a!==b)throw Error('literal '+[m,s]);n++;if(a)pass++;return;}
 for(let k=1;k<=2;k++)for(let h=0;h<=k;h++)if(sub+h<=6)search(i+1,m.concat(k),s.concat(h),sub+h);
}
search(0,[],[],0);
return {n,pass,schemas};
})());
