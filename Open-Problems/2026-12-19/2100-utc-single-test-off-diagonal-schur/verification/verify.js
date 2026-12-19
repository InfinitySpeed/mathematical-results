const W=[
  {
    "m": 10,
    "k": 6,
    "z": 10,
    "b": -10,
    "xy": [
      1,
      9
    ],
    "col": "2200111002"
  },
  {
    "m": 10,
    "k": 7,
    "z": 10,
    "b": -10,
    "xy": [
      1,
      9
    ],
    "col": "2200111002"
  },
  {
    "m": 10,
    "k": 8,
    "z": 10,
    "b": -10,
    "xy": [
      1,
      9
    ],
    "col": "2200111002"
  },
  {
    "m": 11,
    "k": 6,
    "z": 11,
    "b": -11,
    "xy": [
      1,
      10
    ],
    "col": "22001111002"
  },
  {
    "m": 11,
    "k": 7,
    "z": 11,
    "b": -11,
    "xy": [
      1,
      10
    ],
    "col": "22001111002"
  },
  {
    "m": 11,
    "k": 8,
    "z": 11,
    "b": -11,
    "xy": [
      1,
      10
    ],
    "col": "22001111002"
  },
  {
    "m": 11,
    "k": 9,
    "z": 11,
    "b": -11,
    "xy": [
      1,
      10
    ],
    "col": "22001111002"
  },
  {
    "m": 12,
    "k": 8,
    "z": 10,
    "b": -9,
    "xy": [
      1,
      10
    ],
    "col": "220011110022"
  },
  {
    "m": 12,
    "k": 9,
    "z": 10,
    "b": -18,
    "xy": [
      1,
      1
    ],
    "col": "220011110022"
  },
  {
    "m": 21,
    "k": 7,
    "z": 9,
    "b": 0,
    "xy": [
      9,
      9
    ],
    "col": "220011100222201111002"
  },
  {
    "m": 22,
    "k": 13,
    "z": 10,
    "b": -10,
    "xy": [
      5,
      5
    ],
    "col": "2011020211202112020110"
  },
  {
    "m": 23,
    "k": 7,
    "z": 10,
    "b": 0,
    "xy": [
      10,
      10
    ],
    "col": "22001111002222001111002"
  },
  {
    "m": 23,
    "k": 8,
    "z": 10,
    "b": 0,
    "xy": [
      10,
      10
    ],
    "col": "22001111002222001111022"
  },
  {
    "m": 23,
    "k": 13,
    "z": 11,
    "b": -11,
    "xy": [
      5,
      6
    ],
    "col": "20110220110220110220110"
  },
  {
    "m": 23,
    "k": 14,
    "z": 11,
    "b": -11,
    "xy": [
      5,
      6
    ],
    "col": "20110220110220110220110"
  },
  {
    "m": 23,
    "k": 19,
    "z": 10,
    "b": -18,
    "xy": [
      1,
      1
    ],
    "col": "22001111002222001111002"
  },
  {
    "m": 23,
    "k": 20,
    "z": 10,
    "b": -6,
    "xy": [
      1,
      13
    ],
    "col": "22001111002222001111002"
  },
  {
    "m": 24,
    "k": 13,
    "z": 9,
    "b": 12,
    "xy": [
      10,
      20
    ],
    "col": "201102011220102201022110"
  },
  {
    "m": 24,
    "k": 14,
    "z": 10,
    "b": -10,
    "xy": [
      3,
      7
    ],
    "col": "201201021120102102012210"
  }
];
const result=((W)=>{
const assert=(x,m)=>{if(!x)throw Error(m)};
const BASE=n=>9*n-4-(n%5===1);
let residueChecks=0,finiteChecks=0,scans=0,triples=0;
const detailed=[];
for(const w of W){
 const {m,k,z,b,col}=w,G=[...col].flatMap((c,i)=>c==='2'?[i||m]:[]);
 for(let i=0;i<m;i++)for(let j=0;j<m;j++)if(col[i]!=='2'&&col[i]===col[j]){assert(col[(i+j)%m]!==col[i],'monochromatic red/blue');residueChecks++;}
 let need=6,attained=false;
 for(const x of G)for(const y of G)for(const zz of G){triples++;
  if(col[(x+y+(k-2+m)*zz)%m]!=='2')continue;
  const bb=x+y-2*zz;
  assert(zz>=z,'lower slope');
  if(zz===z){assert(bb>=b,'lower intercept');attained||=bb===b;}else need=Math.max(need,Math.ceil((b-bb)/(zz-z)));
 }
 assert(attained,'not sharp for coloring');
 const k0=need+((k-need)%m+m)%m;
 const start=Array.from({length:5},(_,i)=>k0+i*m);
 for(const K of start){
  const max=z*K+b;const L=Array.from({length:max+1},(_,x)=>x>0&&col[x%m]==='2'),G2=L.flatMap((s,i)=>s?[i]:[]);
  const S=new Uint8Array(max+1);for(let i=0;i<G2.length;i++)for(let j=i;j<G2.length;j++){let t=G2[i]+G2[j];if(t>max)break;S[t]=1;scans++;}
  let first=Infinity;for(const z of G2){let lower=(K-2)*z;if(lower+2*G2[0]>max)break;
    for(let i=2*G2[0];i+lower<=max;i++)if(S[i]&&L[i+lower]){first=Math.min(first,i+lower);break;}
  }
  assert(first===max,'literal integer mismatch');finiteChecks++;
 }
 const firstImprovement=(()=>{for(let x=k0;x<k0+50*m;x+=m)if(z*x+b>BASE(x))return x;return null;})();
 detailed.push({...w,k0,firstImprovement});
}
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a;};
const old=detailed.filter(x=>x.m===11),Period=detailed.reduce((z,w)=>z*w.m/gcd(z,w.m),1);
const ds={P:Period,covered:0,old:0,new:0,stable:0,track:{}};
for(let n=0;n<Period;n++){const cand=detailed.filter(w=>n%w.m===w.k);if(cand.length){ds.covered++;const s=Math.max(...cand.map(w=>w.z));ds.track[s]=(ds.track[s]??0)+1;}
 if(old.some(w=>n%w.m===w.k))ds.old++;else if(cand.length)ds.new++;
}
let sum=0;
const groups=new Map();for(const x of detailed)groups.set(x.m,[...(groups.get(x.m)??[]),x.k]);
const parts=[...groups];
function CRT(i,mod,res,parity){
 if(i===parts.length){if(mod>1)sum+=parity*Period/mod;return;}
 const [m,rs]=parts[i];CRT(i+1,mod,res,parity);
 const d=gcd(m,mod);
 for(const r of rs)if((res-r)%d===0){
 let r2=res;while(r2%m!==r)r2+=mod;
 CRT(i+1,mod*m/d,r2,-parity);
 }
}
CRT(0,1,0,-1);
assert(sum===ds.covered,'CRT count');
const ex=[];for(let k=6;k<=150;k++){
 const cand=detailed.filter(w=>k%w.m===w.k&&k>=w.k0);
 if(cand.length&&!old.some(w=>k%w.m===w.k)){const lo=Math.max(...cand.map(w=>w.z*k+w.b));if(lo>BASE(k))ex.push([k,BASE(k),lo]);}
}
return {detailed,ds,ex,residueChecks,finiteChecks,scans,triples};

})(W);
console.log(JSON.stringify(result,null,2));
