
const small = {
2:["0","1"],
3:["0 0","1 3"],
4:["0 0 0","1 0 4","1 1 6","1 3 7"],
5:["0 0 0 0","1 1 4 12","1 3 7 17"],
6:["0 0 0 0 0","1 0 4 0 20","1 3 0 10 30","1 1 4 2 30","1 1 1 16 16","1 1 5 12 26","1 1 7 7 36","1 3 7 17 37"],
7:["0 0 0 0 0 0","1 1 4 2 20 50","1 3 5 3 34 72","1 3 7 17 37 77"],
8:["0 0 0 0 0 0 0","1 0 4 0 20 0 100","1 1 6 0 20 20 140","1 1 4 2 20 10 140","1 3 7 0 20 60 160","1 1 1 10 24 52 26","1 1 1 14 12 6 160","1 1 1 1 36 36 36","1 1 5 15 12 62 146","1 1 5 13 6 54 162","1 3 3 7 13 74 174","1 1 5 13 27 56 136","1 1 7 7 37 37 176","1 3 7 17 37 77 177"],
9:["0 0 0 0 0 0 0 0","1 3 0 10 0 30 40 240","1 1 4 2 20 10 100 240","1 3 1 11 24 12 154 162","1 3 1 1 34 32 124 252","1 1 3 15 24 12 144 342","1 1 1 17 17 17 176 176","1 3 5 13 27 17 174 372","1 3 7 17 37 77 177 377"]
};
function octal(s){let A=s.split(" ").map(x=>parseInt(x,8));A.unshift(0);for(let j=1;j<A.length;j++)for(let i=0;i<j;i++)if((A[j]>>i)&1)A[i]|=1<<j;return A;}
function graph6(s){let n=s.charCodeAt(0)-63,A=Array(n).fill(0),z=0;for(let j=1;j<n;j++)for(let i=0;i<j;i++,z++){let d=s.charCodeAt(1+Math.floor(z/6))-63;if((d>>(5-z%6))&1)A[i]|=1<<j,A[j]|=1<<i;}return A;}
function pop(x){let z=0;while(x){x&=x-1;z++;}return z;}
function iso(A,B,a0=null,b0=null){
 let n=A.length, sz=A.map(x=>pop(x)),tw=B.map(x=>pop(x));
 let pair=Z=>Z.map((x,i)=>Z.map((y,j)=>2*pop(x&y)+((x>>>j)&1)));
 let U=pair(A),V=pair(B),sign=(u,s)=>u.map((x,i)=>s[i]+":"+x.filter((z,j)=>i!==j).sort((a,b)=>a-b).join(","));
 let rt=sign(U,sz),st=sign(V,tw);
 if([...rt].sort().join("|")!==[...st].sort().join("|"))return null;
 let m=new Array(n).fill(-1),used=Array(n).fill(false),done=0;
 if(a0!==null){if(rt[a0]!==st[b0])return null;m[a0]=b0;used[b0]=true;done++;}
 function rec(c){
  if(c===n)return true;let pick=-1,choices=null;
  for(let i=0;i<n;i++)if(m[i]<0){let l=[];for(let j=0;j<n;j++)if(!used[j]&&rt[i]===st[j]){
    let ok=true;for(let k=0;k<n;k++)if(m[k]>=0&&U[i][k]!==V[j][m[k]]){ok=false;break;}if(ok)l.push(j);
   }
   if(!l.length)return false;
   if(choices===null||l.length<choices.length){pick=i;choices=l;if(l.length===1)break;}
  }
  for(let j of choices){m[pick]=j;used[j]=true;if(rec(c+1))return true;used[j]=false;m[pick]=-1;}return false;
 }
 if(!rec(done))return null;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(((A[i]>>j)&1)!==((B[m[i]]>>m[j])&1))throw Error("bad isomorphism witness");
 return m;
}
function crown(m){return Array.from({length:2*m},(_,i)=>{let r=0;for(let j=0;j<2*m;j++)if((i<m)!==(j<m)&&i%m!==j%m)r|=1<<j;return r;});}
function literal(A) {
 let n=A.length,F=1<<n,L=[],rank=Array(n+1).fill(0);
 for(let x=0;x<F;x++){let yes=true;for(let i=0;i<n;i++)if((x>>i&1)&&(x&A[i])){yes=false;break;}if(yes){L.push(x);rank[pop(x)]++;}}
 let peak=Math.max(...rank),E=new Map();
 for(let x of L)E.set(x,L.filter(y=>y!==x&&(x&y)===y));
 let use=new Int32Array(F).fill(-1), seen=new Int32Array(F), stamp=0,c=0;
 function aug(x){for(let y of E.get(x))if(seen[y]!==stamp){seen[y]=stamp;if(use[y]<0||aug(use[y])){use[y]=x;return true;}}return false;}
 for(let x of L){stamp++;if(aug(x))c++;}
 let uniq=new Set();for(let i=0;i<F;i++)if(use[i]>=0){let x=use[i];if(uniq.has(x)||x===i||(x&i)!==i||!E.has(x)||!E.has(i))throw Error("incorrect matching");uniq.add(x);}
 if(uniq.size!==c)throw Error("incorrect flow cardinality");
 return {width:L.length-c,peak,rank};
}
function run(data){
 const desired=[0,1,2,2,4,3,8,4,14,9,22,8,74,14,56,48,286];
 let results=[];
 for(let n=1;n<=12;n++){
  let A=n===1?[[0]]:n<=9?small[n].map(octal):data.find(x=>x[0]===n)[2].map(graph6);
  if(A.length!==desired[n])throw Error("coverage "+n);
  let rows=[],bad=[];
  for(let i=0;i<A.length;i++){
   let x=A[i];
   if(x.length!==n||x.some((a,j)=>a&(1<<j)))throw Error("format");
   for(let j=0;j<n;j++)if(!iso(x,x,0,j))throw Error("not transitive "+[n,i,j]);
   for(let j=0;j<i;j++)if(iso(x,A[j]))throw Error("duplicate "+[n,i,j]);
   let z=literal(x);
   if(z.width>z.peak)bad.push({id:i,...z,crown:n%2===0&&!!iso(x,crown(n/2))});rows.push(z);
  }
  results.push({n,graphs:A.length,bad});
 }
 return results;
}

const fs=require("node:fs"), zlib=require("node:zlib");
const data=JSON.parse(zlib.gunzipSync(Buffer.from(fs.readFileSync(process.argv[2]||__dirname+"/holt-royle-10-16.base64","ascii"),"base64")));
console.log(JSON.stringify(run(data),null,2));
