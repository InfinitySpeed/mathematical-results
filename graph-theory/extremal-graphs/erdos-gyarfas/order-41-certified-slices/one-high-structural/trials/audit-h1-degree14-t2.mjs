const forbidden=new Set([4,8,16]);
const hits={theta:{cycle:0,labels:0,other:0},barbell:{cycle:0,labels:0,other:0}};
function count(k,a,b,c) {
 const L=[a,b,c], P=k==='theta'?[[0,1],[0,1],[0,1]]:[[0,0],[1,1],[0,1]];
 // These are all the simple cycles of the bicyclic core.
 const cy=k==='theta'?[a+b,b+c,a+c]:[a,b];
 let next=2;const lines=[];
 for(let i=0;i<3;i++){let [u,v]=P[i];let p=[u];for(let j=1;j<L[i];j++)p.push(next++);p.push(v);for(let j=1;j<p.length;j++)lines.push([p[j-1],p[j]]);}
 if(next>26||(26-next)%3!==0)return;
 if(cy.some(x=>forbidden.has(x))){hits[k].cycle++;return;}
 while(next<26){lines.push([next,next+1],[next+1,next+2],[next+2,next]);next+=3;}
 const A=Array.from({length:26},()=>new Set());
 for(const[u,v] of lines){if(u===v||A[u].has(v))throw Error('nonsimple');A[u].add(v);A[v].add(u);}
 const J=Array.from({length:26},()=>new Set());
 for(let u=2;u<26;u++){
  function go(p){
   if(p.length===5){const v=p[4];if(v>=2){J[u].add(v);J[v].add(u);}return;}
   for(const v of A[p.at(-1)])if(!p.includes(v))go(p.concat(v));
  }
  go([u]);
 }
 // A label class includes all vertices connected by the length-four relation.
 if(J.some(x=>x.size>1)){hits[k].labels++;return;}
 hits[k].other++;
}
for(let a=1;a<=9;a++)for(let b=a;b<=9;b++)for(let c=b;c<=9;c++)if(b!==1)count('theta',a,b,c);
for(let a=3;a<=9;a++)for(let b=a;b<=9;b++)for(let c=1;c<=9;c++)count('barbell',a,b,c);
if(JSON.stringify(hits)!==JSON.stringify({theta:{cycle:22,labels:32,other:0},barbell:{cycle:39,labels:45,other:0}}))throw Error(JSON.stringify(hits));
console.log(JSON.stringify(hits));
