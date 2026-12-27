// Exact twin-class profile census of one-extra-hub graphs.
const names=["a","X-a","A-X","b","Y-b","B-Y","C","D","U","V","z"],sizes=[1,2,25,1,2,25,23,22,5,4,1],g=11;
let adj=Array.from({length:g},()=>Array(g).fill(false));
for(let I of [[0,1,2],[3,4,5],[6],[7],[8,9,10]])for(let i of I)for(let j of I)adj[i][j]=true;
function join(I,J){for(let i of I)for(let j of J)adj[i][j]=adj[j][i]=true}
join([0],[3]);join([8,9,10],[0,1,3,4]);join([8],[6]);join([9],[7]);
let profiles=0,hubCases=0,valid=0,min=99,best=[],singleMax=null,maxHist={},classHist={},independent=0;
const del=Array(g).fill(0);
function components(rem){let seen=new Set(),comp=[];for(let i=0;i<g;i++)if(rem[i]&&!seen.has(i)){let Q=[i];seen.add(i);for(let j=0;j<Q.length;j++)for(let k=0;k<g;k++)if(rem[k]&&adj[Q[j]][k]&&!seen.has(k)){seen.add(k);Q.push(k)}comp.push(Q)}return comp}
function literal(rem,q){let vs=[];for(let i=0;i<g;i++)for(let j=0;j<rem[i];j++)vs.push(i);
let seen=new Set(),out=[];for(let i=0;i<vs.length;i++)if(!seen.has(i)){let Q=[i];seen.add(i);for(let j=0;j<Q.length;j++)for(let k=0;k<vs.length;k++)if(k!==Q[j]&&!seen.has(k)&&adj[vs[Q[j]]][vs[k]]){seen.add(k);Q.push(k)}out.push([Q.length,Q.filter(k=>adj[q][vs[k]]).length])}return out.sort((a,b)=>a[0]-b[0]||a[1]-b[1])}
function test(){profiles++;let r=sizes.map((x,i)=>x-del[i]); for(let q=0;q<g;q++)if(r[q]){hubCases++;r[q]--;let C=components(r).map(Q=>[Q.reduce((a,i)=>a+r[i],0),Q.reduce((a,i)=>a+(adj[q][i]?r[i]:0),0)]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);if(C.every(([n])=>n<=28)){valid++;let k=Math.max(...C.map(x=>x[1]));maxHist[k]=(maxHist[k]||0)+1;classHist[names[q]]=(classHist[names[q]]||0)+1;if(k<min){min=k;best=[];singleMax=null}if(k===min){let p={del:del.slice(),q:names[q],C};best.push(p);let maxComps=C.filter(x=>x[1]===k);if(maxComps.length===1)singleMax=p;
if(JSON.stringify(C)!==JSON.stringify(literal(r,q)))throw Error("literal mismatch");independent++}}r[q]++}}
function go(i,left){if(i===g){if(!left)test();return}for(let t=0;t<=Math.min(left,sizes[i]);t++){del[i]=t;go(i+1,left-t)}}go(0,10);
const out={profiles,hubCases,valid,min,bestCount:best.length,singleMax,maxHist,classHist,independent};
if(typeof console!=="undefined")console.log(out);else globalThis.result=out;
