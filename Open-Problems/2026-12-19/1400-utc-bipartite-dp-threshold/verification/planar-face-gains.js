console.log((()=>{
function gridData(r,c){
 let E=[],F=[],U=(r-1)*(c-1),idx=(i,j)=>i<0||i>=r-1||j<0||j>=c-1?U:i*(c-1)+j;
 for(let i=0;i<r;i++)for(let j=0;j<c;j++){
 const x=i*c+j;
 if(j+1<c){E.push([x,x+1]);F.push([idx(i,j),idx(i-1,j)]);}
 if(i+1<r){E.push([x,x+c]);F.push([idx(i,j-1),idx(i,j)]);}
 }
 return {E,F,U};
}
function assessGrid(r,c,mask,g,stats){
 const {E,F,U}=g,p=Array.from({length:U+1},(_,i)=>i),find=x=>p[x]===x?x:find(p[x]);
 for(let i=0;i<E.length;i++)if(!(mask>>i&1)){const [l,a]=F[i];p[find(l)]=find(a);}
 const root=find(U),rep=[...new Set(p.map((_,i)=>find(i)))],A=new Map(rep.map(i=>[i,[]]));
 for(let i=0;i<E.length;i++)if(mask>>i&1){const [l,rr]=F[i].map(find);if(l!==rr){A.get(l).push([rr,i,1]);A.get(rr).push([l,i,-1]);}}
 const e=Array(E.length).fill(0), seen=new Set([root]);
 function go(i){let m=i===root?0:1;for(const [j,z,sign] of A.get(i))if(!seen.has(j)){seen.add(j);const d=go(j);e[z]=-d*sign;m+=d;}return m;}
 const f=go(root);if(f!==rep.length-1)throw Error('dual disconnect');
 for(const i of rep)if(i!==root&&A.get(i).reduce((a,[j,z,s])=>a+e[z]*s,0)!==1)throw Error('face residual');
 stats.graphs++;if(f)stats.nonforest++;
 const adj=Array.from({length:r*c},()=>[]);
 for(let i=0;i<E.length;i++)if(mask>>i&1){const [a,b]=E[i];adj[a].push([b,e[i]]);adj[b].push([a,-e[i]]);}
 let count=0;
 function dfs(x,start,visited,p,s){
  for(const [u,w] of adj[x]){
   if(u===start){if(p.length>=4&&p[1]<x){
     count++;const b=s+w;
     if(!b||Math.abs(b)>f)throw Error('cycle phase'); 
     // Ray to the right from cell center, using the literal primal cycle and first cell of each dual face.
     let sum=0;for(const j of rep)if(j!==root){
      const k=Array.from({length:U},(_,i)=>i).find(i=>find(i)===j), X=Math.floor(k/(c-1))+.5,Y=k%(c-1)+.5;
      let cross=0;
      for(let z=0;z<p.length;z++){
        const a=p[z],b=p[(z+1)%p.length],u1=Math.floor(a/c),u2=Math.floor(b/c);
        if((u1>X)!==(u2>X)&&a%c>Y)cross++;
      }
      sum+=cross%2;
     }
     if(Math.abs(b)!==sum)throw Error('Jordan-face count');
   }continue;
   }
   if(u<=start||visited>>u&1)continue;
   p.push(u);dfs(u,start,visited|1<<u,p,s+w);p.pop();
  }
 }
 for(let s=0;s<r*c;s++)dfs(s,s,1<<s,[s],0);
 if((f>0)!==(count>0))throw Error('face-cycle');
 stats.cycles+=count;stats.maxF=Math.max(stats.maxF,f);
}
let stats={graphs:0,cycles:0,maxF:0,nonforest:0};
for(let [r,c] of [[2,2],[2,3],[2,4],[3,3],[3,4],[4,4]]){
 const D=gridData(r,c);
 if(D.E.length<=12){for(let x=0;x<1<<D.E.length;x++)assessGrid(r,c,x,D,stats);}
 else {assessGrid(r,c,(1<<D.E.length)-1,D,stats);let st=29;for(let i=0;i<200;i++){st=(Math.imul(st,1664525)+1013904223)|0;assessGrid(r,c,(st>>>5)&((1<<D.E.length)-1),D,stats);}}
}
return stats;
})());
