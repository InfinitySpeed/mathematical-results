console.log((function(){
const E=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]], opp=[5,4,3,2,1,0];
const perms=[];for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++)for(let d=0;d<4;d++)if(new Set([a,b,c,d]).size===4)perms.push([a,b,c,d]);
const norm=(m,h)=>perms.map(p=>E.map(([a,b])=>{let k=E.findIndex(([c,d])=>c===Math.min(p[a],p[b])&&d===Math.max(p[a],p[b]));return (16*m[k]+h[k]).toString(16).padStart(3,"0");}).join("")).sort()[0];
let work=0,out=[];
for(let t=0;t<=6;t++){let set=new Set(),m=Array(6).fill(1),h=Array(6).fill(0);
 function fill(k,left){if(!left){
  let d=[0,0,0,0];E.forEach(([a,b],i)=>{d[a]+=m[i];d[b]+=m[i];});
  if(Math.max(...d)!==t+3)return;mark(0,t+3);return;
 }if(k===6)return;for(let s=0;s<=left;s++){m[k]=s+1;fill(k+1,left-s);}m[k]=1;
 }
 function mark(k,need){if(k===6){if(need)return;work++;let live=m.every((x,i)=>x===1||h[i]===x)&&h.every((x,i)=>x+h[opp[i]]>0);if(live)set.add(norm(m,h));return;}
  for(let i=0;i<=Math.min(m[k],need);i++){h[k]=i;mark(k+1,need-i);}
 }
 fill(0,t);if(set.size!==2+2*Math.floor(t/2)+Math.floor((t*t+3)/12))throw Error('count');out.push(set.size);
}return {out,work};
})());
