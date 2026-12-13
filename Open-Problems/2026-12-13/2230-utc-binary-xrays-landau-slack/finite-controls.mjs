function controls(){
 let rows=[];
 for(let n=1;n<=10;n++){
  let A=new Set,B=new Set,p=Array(n),visited=0;
  function perms(i,M,S){if(i===n){visited++;let x=p.slice().sort((a,b)=>a-b).map((v,j)=>v-j);if(x.every((v,j)=>v>=0&&v<n&&(!j||x[j-1]<=v)))A.add(x.join());return;}
   for(let c=0;c<n;c++){let a=1<<c,b=1<<(i+c);if(!(a&M)&&!(b&S)){p[i]=i+c;perms(i+1,M|a,S|b);}}}
  let x=Array(n);function score(i,b,s){if(i===n){if(s===n*(n-1)/2)B.add(x.join());return;}
   for(let z=b;z<n;z++){let t=s+z;if(t<(i+1)*i/2||t+(n-i-1)*z>n*(n-1)/2)continue;x[i]=z;score(i+1,z,t);}}
  perms(0,0,0);score(0,0,0);if(A.size!==B.size||[...B].some(x=>!A.has(x)))throw Error('control mismatch '+n);rows.push([n,A.size,visited]);
 }return rows;
}
const expected=[[1,1,1],[2,1,1],[3,2,3],[4,4,7],[5,9,23],[6,22,83],[7,59,405],[8,167,2113],[9,490,12657],[10,1486,82297]];
function run(){const r=controls();if(JSON.stringify(r)!==JSON.stringify(expected))throw Error(JSON.stringify(r));console.log(JSON.stringify(r));}
if(typeof process!=='undefined'&&process.argv[1]?.endsWith('finite-controls.mjs'))run();
