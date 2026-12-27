// A distinct support-mask census: choose the hub vertex first, then enumerate deletion multiplicities.
// Compute connected components from induced support masks by transitive bitset reachability.
const N=[1,2,25,1,2,25,23,22,5,4,1],L=11,adj=[0b111,0b111,0b111,0b111000,0b111000,0b111000,1<<6,1<<7,0b11100000000,0b11100000000,0b11100000000];
function join(a,b){for(let i of a)for(let j of b){adj[i]|=1<<j;adj[j]|=1<<i}}
join([0],[3]);join([8,9,10],[0,1,3,4]);join([8],[6]);join([9],[7]);
const components=[];for(let mask=0;mask<1<<L;mask++){let left=mask,parts=[];while(left){let reached=left&-left,last;do{last=reached;for(let i=0;i<L;i++)if((reached>>i)&1)reached|=adj[i]&left}while(reached!==last);parts.push(reached);left^=reached}components[mask]=parts}
let attempted=0,valid=0,hist={},rows=[];
for(let q=0;q<L;q++){
const cap=N.map((v,i)=>v-(i===q));let D=Array(L).fill(0);
function recurse(i,remaining){if(i===L){if(remaining)return;attempted++;let x=cap.map((v,j)=>v-D[j]);let mask=x.reduce((a,v,j)=>a|(v?1<<j:0),0);let pairs=[];for(let c of components[mask]){let a=0,b=0;for(let j=0;j<L;j++)if((c>>j)&1){a+=x[j];if((adj[q]>>j)&1)b+=x[j]}if(a>28)return;pairs.push([a,b])}valid++;let k=Math.max(...pairs.map(p=>p[1]));hist[k]=(hist[k]||0)+1;rows.push({q,D:D.slice(),k,pairs});return}
for(let t=0;t<=Math.min(cap[i],remaining);t++){D[i]=t;recurse(i+1,remaining-t)}}
recurse(0,10)}
if(attempted!==487784||valid!==31||hist[3]!==2||hist[1]||hist[2])throw Error("census disagreement");
let cert=rows.filter(r=>r.k===3);let out={attempted,valid,hist,cert};if(typeof console!=="undefined")console.log(out);else globalThis.result=out;
