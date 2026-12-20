
function reverseTop(E,p,reach,variant,g){
const clauses=[], I=new Map(E.map((v,i)=>[v.join(),i]));
function add(c,arr){clauses.push([c,...new Set(arr)]);}
for(let c=0;c<2;c++)for(let i=0;i<E.length;i++)for(let j=i;j<E.length;j++)for(let a=1;a<=p[c];a++)for(let b=i===j?0:1;b<=p[c]-a;b++){
if(i===j&&b>0)break;
const x=E[i],y=E[j],A=a*x[0]+b*y[0],B=a*x[1]+b*y[1];
for(const s of reach[c][p[c]-a-b]){const k=I.get(A+','+(B+s));if(k!==undefined)add(c,[i,j,k]);}
}
for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)for(let k=j+1;k<E.length;k++){
const x=E[i],y=E[j],z=E[k];if((x[0]+y[0]+z[0])*g>23)break;
if(variant>=3){const t=I.get((x[0]+y[0]+z[0])+','+(x[1]+y[1]+z[1]));if(t!==undefined)add(0,[i,j,k,t]);}
if(variant>=4&&(x[0]+y[0]+z[0]+4)*g<=23)for(let a=1;a<=5;a++)for(let b=1;b<=6-a;b++){const c=7-a-b;const t=I.get((a*x[0]+b*y[0]+c*z[0])+','+(a*x[1]+b*y[1]+c*z[1]));if(t!==undefined)add(1,[i,j,k,t]);}
}
return clauses;
}
function scanSolve(clauses,n){
const xs=new Int8Array(n).fill(-1);let nodes=0;
function rec(x){nodes++;
while(true){let change=false;for(const [c,...vs] of clauses){let count=0,y=-1;for(const v of vs){if(x[v]===1-c){count=2;break;}if(x[v]<0){count++;y=v;if(count>1)break;}}if(!count)return false;if(count===1){x[y]=1-c;change=true;}}if(!change)break;}
let sel=-1;for(const [c,...vs] of clauses){if(vs.some(z=>x[z]===1-c))continue;sel=vs.find(z=>x[z]<0);if(sel!==undefined)break;}
if(sel<0||sel===undefined)return true;for(let c=0;c<2;c++){const y=x.slice();y[sel]=c;if(rec(y))return true;}return false;
}
return [rec(xs),nodes];
}
function different(g,B,variant){
const p=[3,7],E=[],S=7*g,N=183,symbolic=!!B;
if(symbolic){for(let a=1;a*g<=23;a++)for(let b=-B;b<=B;b++)if(a*S+b>=S&&a*S+b<=N&&!(a===1&&b<0))E.push([a,b]);}
else for(let i=0;i<=N-S;i++)E.push([1,i]);
let bnodes=0,tnodes=0,good=0;
function run(w,C){
bnodes++;if(w.length<g-1){const x=w.length+1;for(let c=0;c<2;c++){
if(C[c][p[c]].has(x))continue;const D=C.map(h=>h.map(z=>new Set(z)));
for(let r=1;r<=p[c];r++)for(const u of D[c][r-1])if(u+x<=Math.max(183,7*g))D[c][r].add(u+x);
run(w+c,D);
}return;}
let H;if(symbolic)H=reverseTop(E,p,C,variant,g);else{
H=[];for(let c=0;c<2;c++)for(const delta of C[c][p[c]-1])if(delta>0)for(let i=0;i+delta<E.length;i++)H.push([c,i,i+delta]);}
const z=scanSolve(H,E.length);tnodes+=z[1];good+=+z[0];}
run('',p.map(k=>[new Set([0]),...Array.from({length:k},()=>new Set())]));
return {g,B,variant,bnodes,tnodes,good};
}
const failures=[];const rows=[];for(let g=8;g<=23;g++)rows.push(different(g,0,0));for(const [g,B,v] of [[2,6,2],[3,18,4],[4,13,2],[5,14,2],[6,20,3],[7,24,3]])rows.push(different(g,B,v));for(const r of rows)if(r.good!==0)failures.push(r);if(failures.length)throw Error(JSON.stringify(failures));console.log(JSON.stringify({cases:rows.length,bnodes:rows.reduce((s,x)=>s+x.bnodes,0),tnodes:rows.reduce((s,x)=>s+x.tnodes,0),rows}));
