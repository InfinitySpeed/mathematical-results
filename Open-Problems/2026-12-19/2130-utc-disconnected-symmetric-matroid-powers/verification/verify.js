'use strict';
const U=(()=>{
const gcd=(a,b)=>{if(a<0n)a=-a;while(b)[a,b]=[b,a%b];return a<0n?-a:a;};
const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error('pole');if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return[a/g,b/g];};
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const V=(a,b)=>[R(a),R(b)],ap=(a,b)=>a.map((x,i)=>add(x,b[i])),sp=(a,b)=>a.map((x,i)=>sub(x,b[i]));
const one=R(1),zero=R(0);
const names=['O','I','C','J','x0','x1','x2','y0','y1','y2','w','u','v','a','ap','b','bp','e','ep','g','gp','d0','d1','d2','d3','lam','mu','rho'];
function pair(t,z,kind=0){
 const f=Array.from({length:4},(_,j)=>add(one,mul(z,R(t[0]**BigInt(j),t[1]**BigInt(j))))),h=div(t,sub(t,one)),beta=div(f.reduce((s,x)=>add(s,sub(x,one)),zero),add(f[0],f[3]));
 const B={O:V(0,0),I:V(1,1),C:V(1,0),J:V(0,1)};
 const A={};
 for(let j=0;j<3;j++){A['x'+j]=[mul(h,f[j]),h];A['y'+j]=sp(B.I,A['x'+j]);}
 A.a=[neg(mul(beta,f[3])),zero];A.ap=[add(one,mul(beta,f[0])),one];A.b=[zero,beta];A.bp=[one,sub(one,beta)];A.w=[mul(sub(h,beta),f[3]),h];A.u=sp(ap(A.a,A.ap),A.w);A.v=sp(ap(A.b,A.bp),A.w);
 let dirs=f.map(x=>[x,one]);if(kind){for(let k in A)A[k]=A[k].slice().reverse();dirs=dirs.map(x=>x.slice().reverse());for(const [a,b] of [['a','b'],['ap','bp'],['u','v']])[A[a],A[b]]=[A[b],A[a]];}
 const [x,y]=A.x0;
 A.e=[div(x,sub(one,y)),zero];A.g=[zero,div(y,sub(one,x))];A.ep=sp(B.I,A.e);A.gp=sp(B.I,A.g);
 for(let j=0;j<4;j++)B['d'+j]=dirs[j];
 B.lam=sp(A.x0,B.C);B.mu=sp(A.x0,B.J);B.rho=sp(A.x0,A.ep);
 Object.assign(B,A);
 const C={};for(const k of names){
 const q=B[k];if(q.every(v=>v[0]===0n)&&names.indexOf(k)>=21)throw Error('zero direction');
 C[k]=[q[0][0]*q[1][1],q[1][0]*q[0][1],names.indexOf(k)>=21?0n:q[0][1]*q[1][1]];
 }return C;
}
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const dot=(a,b)=>a.reduce((z,x,i)=>z+x*b[i],0n);
function pattern(C,ns){let z=new Set();for(let i=0;i<ns.length;i++)for(let j=i+1;j<ns.length;j++){
 const p=cross(C[ns[i]],C[ns[j]]);if(!p.some(q=>q))return null;
 for(let k=j+1;k<ns.length;k++)if(dot(p,C[ns[k]])===0n)z.add([ns[i],ns[j],ns[k]].sort().join(';'));
}return z;}
function eq(C,ns){
 const af=ns.filter(x=>names.indexOf(x)<21),di=ns.filter(x=>names.indexOf(x)>=21),M=[];
 for(let i=0;i<af.length;i++)for(let j=i;j<af.length;j++)M.push([af[i],af[j]]);
 const L=af.map(a=>Object.fromEntries(af.map(b=>[b,di.reduce((z,d,j)=> z|(dot(cross(C[a],C[b]),C[d])===0n?1<<j:0),0)])));
 function mask(a,b){return L[af.indexOf(a)][b];}
 const vv=M.map(([a,b])=>M.map(([c,d])=>(mask(a,c)&mask(b,d))|(mask(a,d)&mask(b,c))));
 const P=M.map((_,i)=>i),find=i=>{while(P[i]!==i)i=P[i];return i;};
 let changed=true;
 while(changed){changed=false;for(let i=0;i<M.length;i++){const A=new Map();
  for(let j=0;j<M.length;j++)if(vv[i][j]){
   const k=find(j);if(find(i)===k)continue;const z=vv[i][j]|(A.get(k)??0);
   if(z&(z-1)){P[find(i)]=k;changed=true;break;}A.set(k,z);
  }
 }}
 const ID=Object.fromEntries(M.map((a,i)=>[a.slice().sort().join(';'),find(i)]));return (a,b,c,d)=>ID[[a,b].sort().join(';')]===ID[[c,d].sort().join(';')];
}
const needed=[['C','J'],['e','ep'],['g','gp'],['x0','y0'],['x1','y1'],['x2','y2']];
function checks(C,ns){
 const e=eq(C,ns);return needed.map(([a,b])=>ns.includes(a)&&ns.includes(b)&&e(a,b,'O','I')).concat(e('w','u','a','ap'),e('w','v','b','bp'));
}
return {pair,pattern,checks,names,R,cross,dot,add,sub,mul,div,neg};
})();
const base=((U)=>{
const {R,names,pair,pattern,cross,dot,checks}=U;
const first=[pair(R(-3),R(-3,4),0),pair(R(-6,19),R(3,2),1)];
const ns=names.filter(x=>x!=='rho'),corn=['O','I','C','J'],extra=['e','ep','g','gp','lam','mu','rho'];
const privateNew=names.filter(x=>!extra.includes(x)&&!corn.includes(x));
const D=[[-2,1,-1,3],[2,1,1,3],[3,1,5,1],[4,1,2,7],[-5,2,3,7],[7,2,-1,3],[5,4,3,8],[6,1,1,4],[5,1,2,5]];
const require=(x,m)=>{if(!x)throw Error(m)};
const same=(A,B)=>A&&B&&A.size===B.size&&[...A].every(k=>B.has(k));
const mat=first.map(p=>pattern(p,ns));require(same(...mat)&&mat[0].size===106,'27 points');
const svec=(p,a,b)=>[p[a][0]*p[b][2]+p[b][0]*p[a][2],p[a][1]*p[b][2]+p[b][1]*p[a][2],p[a][2]*p[b][2]];
const ranks=first.map(p=>['u','v'].map(x=>cross(svec(p,'w',x),svec(p,'O','I')).some(y=>y)?2:1));
require(JSON.stringify(ranks)==='[[2,1],[1,2]]','rank pair');
for(const [i,p] of first.entries()){
 require(checks(p,ns).every(Boolean),'forcing');
 require(cross(p.rho,p.d0).every(z=>z===0n),'merged marked direction');
 require(dot(cross(p.I,p.C),p.J)!==0n,'basis');
}
const newnames=privateNew.map(x=>x+'@');let merged=[],count=0;
function carriers(a){const [x,y,z]=a;return +(x===0n)+2*(x===z)+4*(y===0n)+8*(y===z)+16*(z===0n);}
for(let i=0;i<2;i++)for(let j=0;j<2;j++){
 let found;
 for(const [a,b,c,d] of D){count++;
   try{
    const p=pair(R(a,b),R(c,d),j),CC={...first[i]};for(const k of privateNew)CC[k+'@']=p[k];
    const NN=[...ns,...newnames],S=pattern(CC,NN);if(!S)continue;
    const mixed=new Set([...S].filter(w=>{const s=w.split(';');return s.some(x=>x.endsWith('@'))&&s.some(x=>!x.endsWith('@')&&!corn.includes(x));}));
    const expected=new Set();for(let x=0;x<NN.length;x++)for(let y=x+1;y<NN.length;y++)for(let z=y+1;z<NN.length;z++){
     const a=[NN[x],NN[y],NN[z]];
     if(a.some(x=>x.endsWith('@'))&&a.some(x=>!x.endsWith('@')&&!corn.includes(x))&&(carriers(CC[a[0]])&carriers(CC[a[1]])&carriers(CC[a[2]])))expected.add(a.sort().join(';'));
    }
    if(!same(mixed,expected))continue;
    found={i,j,parameter:[a,b,c,d],triples:S.size,mixed:mixed.size};break;
   }catch(e){if(!/pole|zero direction/.test(e.message))throw e;}
 }
 require(found,'no generic mixed witness '+[i,j]);merged.push(found);
}
return {firstTriples:mat[0].size,ranks,cartesianTests:count,merged,points:first.map(p=>Object.fromEntries(ns.map(k=>[k,p[k].map(String)])))};
})(U);
const det=(a,b,c)=>a[0]*b[1]*c[2]+a[1]*b[2]*c[0]+a[2]*b[0]*c[1]-a[2]*b[1]*c[0]-a[1]*b[0]*c[2]-a[0]*b[2]*c[1];
const sigs=base.points.map(P=>{const n=Object.keys(P).sort(); const C=n.map(k=>P[k].map(BigInt));let d=[];for(let i=0;i<n.length;i++)for(let j=i+1;j<n.length;j++)for(let k=j+1;k<n.length;k++)if(det(C[i],C[j],C[k])===0n)d.push([n[i],n[j],n[k]].join(';'));return d;});
if(sigs[0].length!==106||JSON.stringify(sigs[0])!==JSON.stringify(sigs[1]))throw Error('independent determinant check');
console.log(JSON.stringify(base,null,2));
