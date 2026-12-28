function Lu(s){let m=(s-1)/2,n=3*s,mod=x=>(x%n+n)%n,P=[];if(s%6===1){for(let j=2;j<=m;j++)P.push([j,j+m,j+2*m,s*j]);P.push([1,-3*m-1,-2*m-1,s],[0,m+1,-m-1,0])}else{for(let j=1;j<=m-2;j++)P.push([j,j-2*m-2,j+2*m+2,-s*j]);P.push([-m-3,m,-m-2,0],[-3*m-1,1-m,-m-1,s],[0,-2*m-2,2*m+2,0])}
let S=P.concat(P.map(([x,y,z,t])=>[-x,-z,-y,-t])),M=new Map();for(let [x,y,z,t] of S)for(let i=0;i<3;i++){let v=[x,y,z].slice(i).concat([x,y,z].slice(0,i)).concat(t+i*s).map(mod);M.set(v.join(','),v)}let L=[...M.values()];if(L.length!==n)throw Error('size');return L}
function testLin(L,co){let n=L.length,mod=x=>(x%n+n)%n,masks=Array.from({length:4},()=>new Uint8Array(n));for(let row of L){let [x,y,z,t]=row,b=co.reduce((a,b,i)=>a+b*row[i],0),v=[b-y,b+y,t-x-b-z,t-x-b+z].map(mod);for(let i=0;i<4;i++){if(masks[i][v[i]])return false;masks[i][v[i]]=1;}}return true}
function exactPC(L,limit){let n=L.length,mod=x=>(x%n+n)%n,all=[],by=Array.from({length:5*n},()=>[]);for(let j=0;j<n;j++){let [x,y,z,t]=L[j];for(let b=0;b<n;b++){let v=[j,n+mod(b-y),2*n+mod(b+y),3*n+mod(t-x-b-z),4*n+mod(t-x-b+z)];let i=all.length;all.push({j,b,v});for(let k of v)by[k].push(i)}}
let blocked=new Uint8Array(all.length),used=new Uint8Array(5*n),out=[],nodes=0,cap=false;function rec(){if(++nodes>limit){cap=true;return false}if(out.length===n)return true;let best=null;for(let i=0;i<5*n;i++)if(!used[i]){let v=by[i].filter(k=>!blocked[k]);if(!v.length)return false;if(best===null||v.length<best.length){best=v;if(v.length===1)break;}}for(let k of best){let r=all[k];out.push(r);for(let i of r.v){used[i]=1;for(let h of by[i])blocked[h]++}if(rec())return true;out.pop();for(let i of r.v){used[i]=0;for(let h of by[i])blocked[h]--}if(cap)return false}return false;}
let r=all[0];out.push(r);for(let i of r.v){used[i]=1;for(let h of by[i])blocked[h]++}let ok=rec();return{n,nodes,cap,b:ok?out.sort((a,b)=>a.j-b.j).map(x=>x.b):null}}
function verifyResidue(s,full){let L=Lu(s),n=3*s,m=s,N=n*m,mod=(a,n)=>(a%n+n)%n,lookup=new Map();
const a1=[[1,2,2,0],[2,2,1,2],[2,1,2,1],[2,2,0,2],[2,0,2,1],[0,2,2,0],[2,1,1,0],[1,1,2,2],[1,2,1,1],[1,0,1,1],[0,1,1,0],[1,1,0,2]],b1=[0,0,0,1,0,2,0,1,1,1,1,2];
const a2=[[1,2,2,1],[2,2,1,2],[2,1,2,0],[0,1,2,0],[1,2,0,1],[2,0,1,2],[2,1,1,2],[1,1,2,0],[1,2,1,1]],b2=[0,1,0,1,0,0,0,2,2];(s%6===5?a1:a2).forEach((v,i)=>lookup.set(v.join(','),(s%6===5?b1:b2)[i]));
let residues=L.map(row=>{let r=row.map(x=>mod(x,3));if(r[0]===r[1]&&r[1]===r[2])return mod(-r[3],3);let b=lookup.get(r.join(','));if(b===undefined)throw Error('unknown type');return b});
let expected=new Set(residues),allclasses=0,allrows=0,allpoints=0,checks=0;
let tri=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++)tri.push([i,j,k]);let seen=full?tri.map(()=>new Uint8Array(N**3)):null;
for(let c=0;c<(full?n:1);c++){
 let batches=Array.from({length:3},()=>[]),counts=Array.from({length:3},()=>Array.from({length:5},()=>new Int16Array(n)));
 for(let j=0;j<n;j++){let [x,y,z,t]=L[j],a=mod(c+x,n);for(let b=0;b<n;b++){let k=mod(b-residues[j],3),row=[a+x,b-y,b+y,t-a-b-z,t-a-b+z].map(x=>mod(x,n)),off=row.map((x,i)=>counts[k][i][x]++);batches[k].push({row,off});}}
 for(let k=0;k<3;k++){if(batches[k].length!==N)throw Error('batch size');for(let a of counts[k])if(!a.every(x=>x===s))throw Error('not regular');}
 for(let u=0;u<(full?s:1);u++)for(let k=0;k<3;k++)for(let v=0;v<(full?s:1);v++)for(let w=0;w<(full?s:1);w++){let pc=Array.from({length:5},()=>new Uint8Array(N));for(let {row,off}of batches[k]){let out=[c*s+u,...row.map((x,i)=>x*s+mod(u*i*i+v*i+w+off[i],s))];allrows++;for(let i=0;i<5;i++){if(pc[i][out[i+1]]++)throw Error('repeat parallel');allpoints++;}if(full)for(let t=0;t<tri.length;t++){let [i,j,k]=tri[t],v=out[i]*N*N+out[j]*N+out[k];if(seen[t][v]++)throw Error('duplicate triple');checks++;}}allclasses++;}
}
if(full&&allrows!==N**3)throw Error('size');return{s,n,N,allclasses,allrows,allpoints,checks}}

let rows=[verifyResidue(5,true),...Array.from({length:48},(_,i)=>5+2*i).filter(s=>s%3).map(s=>verifyResidue(s,false))]; console.log(JSON.stringify(rows));
