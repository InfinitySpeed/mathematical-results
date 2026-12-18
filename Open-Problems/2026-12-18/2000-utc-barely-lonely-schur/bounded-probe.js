function run(H,seed,K,D,cap,reverse=false){
const B=Array.from({length:H+1},(_,i)=>1n<<BigInt(i)), all=(B[H]<<1n)-2n, chosen=seed.slice();let start=all;
function restrict(A,v){for(const w of chosen){if(v===w)continue;if(v+w<=H) A&=~B[v+w];if(Math.abs(v-w)!==v&&Math.abs(v-w)!==w&&v!==w)A&=~B[Math.abs(v-w)];}return A&~B[v];}
for(const v of seed)start=restrict(start,v);
const gcd=(a,b)=>b?gcd(b,a%b):a;
let C=new Map(); for(let d=2;d<=D;d++)for(let a=1;2*a<=d;a++)if(gcd(a,d)===1){let mask=0n,l=[];for(let v=1;v<=H;v++){let x=(a*v)%d;if(8*Math.min(x,d-x)<d){mask|=B[v];l.push(v);}}if(seed.some(v=>mask&B[v]))continue;mask&=start;l=l.filter(v=>mask&B[v]);if(!C.has(mask))C.set(mask,l);}
let clauses=[...C].sort((a,b)=>a[1].length-b[1].length || (reverse?(a[0]>b[0]?1:-1):(a[0]<b[0]?1:-1))).filter(([m],i,arr)=>!arr.slice(0,i).some(([q])=>(m&q)===q));
let n=0,out=[],leaves=0,limited=false;
function rec(A,C,k){
if(++n>cap){limited=true;return;}
if(k===1){for(const [m] of C){A&=m;if(!A)return;}for(let v=1;v<=H;v++)if(A&B[v])out.push([...chosen,v].sort((a,b)=>a-b));leaves++;return;}
if(!C.length){limited=true;return;} let bi=0,best=1e9;
 for(let i=0;i<Math.min(C.length,10);i++){let score=0;for(const v of C[i][1])if(A&B[v])score++;if(score<best){bi=i;best=score;if(!best)return;}}
for(const v of C[bi][1])if(A&B[v]){let b=B[v],next=restrict(A,v);A&=~b;chosen.push(v);rec(next,C.filter(([m])=>!(m&b)),k-1);chosen.pop();if(limited)return;}
}
rec(start,clauses,K-seed.length);return {H,seed,K,D,n,leaves,limited,out:out.slice(0,20), survivors:out.length};
}
for (const x of [[20,[20],8,40,1000000],[24,[24],8,48,1000000],[257,[1,257],8,55,300000],[257,[2,257],8,55,300000],[257,[3,257],8,55,300000]]) console.log(JSON.stringify(run(...x)));
