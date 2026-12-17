function direct(Y,port,M){
 let arr=[Y.length];
 for(let k=0;k<Y.length;k++){
  const v=Y[k],a=port[v][Y[(k+Y.length-1)%Y.length]],b=port[v][Y[(k+1)%Y.length]],c=Math.abs(a-b);
  arr=arr.flatMap(x=>[x+c,x+M[v]-c]);
 }
 return arr.some(x=>x>=4&&(x&(x-1))===0);
}
function check(Y,port,M){
 let mask=1n<<BigInt(Y.length);
 for(let k=0;k<Y.length;k++){
  const v=Y[k],a=port[v][Y[(k+Y.length-1)%Y.length]],b=port[v][Y[(k+1)%Y.length]],cw=(b-a+M[v])%M[v];
  mask=(mask<<BigInt(cw))|(mask<<BigInt(M[v]-cw));
 }
 return !!(mask&(1n<<4n|1n<<8n|1n<<16n|1n<<32n));
}

function general(edges,mode,limit=1e6,Ms){
 let n=Math.max(...edges.flat())+1,adj=Array.from({length:n},()=>[]);
 edges.forEach(([a,b])=>{adj[a].push(b);adj[b].push(a);});
 const cy=[];
 for(let s=0;s<n;s++){
  function rec(a){for(let j of adj[a.at(-1)]){if(j===s&&a.length>=3&&a[1]<a.at(-1))cy.push(a.slice());if(j>s&&!a.includes(j))rec(a.concat(j));}}
  rec([s]);
 }
 let port=adj.map(a=>Object.fromEntries(a.map(j=>[j,-1]))),V=adj.map((_,i)=>i);
 if(mode===1)V.reverse();
 let N=0,leaves=0,w=null,cuts=0;
 let brackets=V.map((_,i)=>cy.filter(Y=>Math.max(...Y.map(x=>V.indexOf(x)))===i));
 let tuples=adj.map((a,i)=>{let L=[];function r(W,used){if(W.length===a.length){L.push(W);return;}for(let z=0;z<Ms[i];z++)if(!(used>>z&1)&&((W.length===0)?z===0:(W.length!==1||z<=(Ms[i]>>1))))r(W.concat(z),used|1<<z);}r([],0);return L;});
 function visit(j){
 if(++N>limit)return -1;
 if(j===n){leaves++;w=port.map(z=>({...z}));return 1;}
 let a=V[j];for(let A of tuples[a]){
 adj[a].forEach((v,i)=>{port[a][v]=A[i]});
 if(brackets[j].some(Y=>(mode?check:direct)(Y,port,Ms))){cuts++;continue;}
 const r=visit(j+1);if(r)return r;
 }return 0;
 }
 let got=visit(0);return {n,ncy:cy.length,N,leaves,cuts,got,w};
}
const k=(a,b)=>Array.from({length:a},(_,i)=>Array.from({length:b},(_,j)=>[i,a+j])).flat();

const stats=[];for(let mode of [0,1]){ const tests=[];
for(let E of [k(2,4),k(3,3).slice(1)]){
 let good=[],bad=[];
 for(let m=0;m<64;m++){
 const M=Array.from({length:6},(_,i)=>m>>i&1?7:5);
 const r=general(E,mode,1000000,M);
 if(r.got<0)throw Error('timeout '+m);
 (r.got?bad:good).push(m);
 }
 tests.push({good,bad}); 
}
const expected0=[3,60],expected1=[7,22,38,50,52,56];
if(tests[0].bad.join()!==expected0.join()||tests[1].bad.join()!==expected1.join())throw Error('layouts');
stats.push(tests);
}
console.log(JSON.stringify(stats));