'use strict';
const check=(x,m)=>{if(!x)throw Error(m)};
const pc=x=>{x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return ((x+(x>>>4)&0x0F0F0F0F)*0x01010101)>>>24};
const items=x=>{let a=[];for(let r=x;r;r&=r-1)a.push(31-Math.clz32(r&-r));return a;};
const whole=n=>(1<<n)-1;
function make(n,e){const a=Array(n).fill(0);for(const [i,j] of e){a[i]|=1<<j;a[j]|=1<<i;}return a;}
function init(a){const b=a.map((x,i)=>x|1<<i),c=b.map(x=>items(x).reduce((s,j)=>s|b[j],0));return [b,c];}
function connected(a){const [b]=init(a);let s=1;while(true){const q=items(s).reduce((v,j)=>v|b[j],0);if(q===s)return q===whole(a.length);s=q;}}
function long(a){function f(t,u,l){if(l===6)return true;for(const j of items(a[u]&~t))if((a[j]&t)===(1<<u)&&f(t|1<<j,j,l+1))return true;return false;}return a.some((x,i)=>f(1<<i,i,1));}
function exact(a){const [B,C]=init(a),g=new Map([[0,0]]),p=new Map([[0,0]]);
 function dom(m){if(g.has(m))return g.get(m);let s=items(m).map(i=>B[i]).sort((a,b)=>pc(a)-pc(b))[0],r=Infinity;for(const i of items(s))r=Math.min(r,1+dom(m&~B[i]));g.set(m,r);return r;}
 function pack(m){if(p.has(m))return p.get(m);let i=31-Math.clz32(m&-m);let r=Math.max(pack(m^(1<<i)),1+pack(m&~C[i]));p.set(m,r);return r;}
 const m=whole(a.length);return [dom(m),pack(m)];
}
function brute(a){const [B,C]=init(a),n=a.length,m=whole(n);let g=n,r=0;
 for(let s=1;s<=m;s++){const k=pc(s),ix=items(s);if(k<g&&ix.reduce((z,i)=>z|B[i],0)===m)g=k;if(k>r&&ix.every(i=>(C[i]&s)===(1<<i)))r=k;}
 return [g,r];
}
let all=0,agree=0,free=0,witness=[],saturation=0;
for(let n=2;n<=6;n++){const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);for(let m=0;m<(1<<E.length);m++){
 const a=make(n,E.filter((_,i)=>m>>i&1));all++;
 if(!connected(a)||long(a))continue;free++;const d=Math.max(...a.map(pc));if(d<4)continue;const x=exact(a),y=brute(a);check(x.join()===y.join(),'brute');agree++;
 check(x[0]<=2*d-2,'global'); if(x[0]===2*d-2)saturation++;
 if(d>=5&&x[1]<=d-3)check(x[0]<=2*d-4,'restricted');
}}
function edges(a,b){return Array.from({length:a},(_,i)=>Array.from({length:b},(_,j)=>[i,a+j])).flat();}
for(let d=3;d<=8;d++){const n=2*d-2,E=edges(d-1,d-1);const a=make(2*n,E.concat(Array.from({length:n},(_,i)=>[i,n+i])));check(!long(a),'corona P6');const x=exact(a);check(x[0]===n&&x[1]===n,'corona');witness.push({d,n:2*n,g:x[0],r:x[1]});}
const near=[];let total=0,verified=0,both=0,rg=1;
function rnd(k){rg=(Math.imul(rg,1664525)+1013904223)|0;return (rg>>>8)%k;}
for(let d=4;d<=7;d++)for(let shape=0;shape<3;shape++){
 const a=d-1,b=d-1-(shape===1),m=a+b;let max=0,small=0,t=0,c=0;
 for(let k=0;k<110;k++){
  const E=edges(a,b),attach=Array.from({length:m},(_,i)=>[i,m+i]);let n=2*m;
  if(shape===2){n--;attach[1][1]=attach[0][1]; // renumber one shared point, preserving all other literals
    const names=[...new Set(attach.map(e=>e[1]))].sort((a,b)=>a-b);
    attach.forEach(e=>e[1]=m+names.indexOf(e[1]));
  }
  E.push(...attach);
  if(shape===1)for(let j=0;j<a;j++)if(rnd(3)===0)E.push([j,m+a+rnd(b)]);
  for(let j=0;j<(k%7);j++){let u=m+rnd(n-m),v=m+rnd(n-m);if(u!==v)E.push([u,v]);}
  const G=make(n,E);if(Math.max(...G.map(pc))!==d)continue;
  const [g,r]=exact(G);if(n<=16&&k<18){check([g,r].join()===brute(G).join(),'shell brute');both++;}
  total++;if(d>=5&&g>=2*d-3)check(r>=d-2,'packing exchange'); // only the given dominating biclique is needed
  if(long(G))continue;verified++;t++;max=Math.max(max,g);if(r<=d-3){c++;small=Math.max(small,g);}
 }
 near.push({d,shape,n:m,t,c,max,small});
}

const C=Array.from({length:6},(_,i)=>[i,(i+1)%6]);let cycleChecks=0,cycleAccepted=0;
for(let mask=1;mask<64;mask++){
 const A=C.concat(items(mask).map(i=>[i,6]));
 const a=make(7,A);cycleChecks++;if(!long(a)){cycleAccepted++;check(pc(mask)>=2&&!(pc(mask)===2&&C.some(([i,j])=>((1<<i)|(1<<j))===mask)),'cycle attachment invariant');}
}
const lift=make(12,C.flatMap(([i,j])=>[[i,j],[6+i,6+j],[6+i,j],[i,6+j]]));
check(!long(lift)&&exact(lift).join()==='4,2'&&brute(lift).join()==='4,2','cycle sharp');
const dense={tries:0,connectedP6Free:0,lowPacking:0,doubleChecks:0,max:0};
for(let n=7;n<=11;n++)for(let j=0;j<320;j++){
 const E=[];for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(rnd(12)<4+j%5)E.push([u,v]);
 const a=make(n,E),d=Math.max(...a.map(pc));dense.tries++;
 if(d<5||!connected(a)||long(a))continue;
 dense.connectedP6Free++;const [g,r]=exact(a);check(g<=2*d-2,'random upper');
 if(r<=d-3){dense.lowPacking++;dense.max=Math.max(dense.max,g);check(g<=2*d-4,'random low pack');}
 if(j<70){check(brute(a).join()===[g,r].join(),'random two oracles');dense.doubleChecks++;}
}
console.log(JSON.stringify({all,free,agree,saturation,witness,total,verified,both,near,cycleChecks,cycleAccepted,dense},null,2));

