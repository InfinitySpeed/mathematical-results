// Exact independent graph walks and arc-length verifier; run with Node.

const arc=(n,a,b)=>{const d=(b-a+n)%n;return [d,n-d]};
const si=(n,a,b)=>Math.min(...arc(n,a,b));
const valid=(p,q,i,j)=>!arc(p,0,i).some(a=>arc(q,0,j).some(b=>[4,8,16].includes(a+b+2)));
const pairs=(n,v)=>Array.from({length:n},(_,i)=>i).filter(i=>i!==v).flatMap(i=>Array.from({length:n},(_,j)=>j).filter(j=>j!==v&&i!==j).map(j=>[i,j]));
const dy=x=>x>=4&&(x&(x-1))===0;
function paths(q,a,b){return [1,-1].map(d=>{let m=1<<a,n=0;let z=a;while(z!==b){z=(z+d+q)%q;n++;m|=1<<z;}return[m,n];});}
function star(p,q,t){
 const M=new Map(), F=new Map();let total=0,safe=0,safe2=0;
 for(const A of pairs(p,0))for(const B of pairs(t,0))for(const [a,b] of pairs(q,0))for(let v=1;v<q;v++){
 if(v===a||v===b)continue;total++;
 if(!valid(p,q,si(p,...A),si(q,0,v))||!valid(q,t,si(q,a,b),si(t,...B)))continue;safe++;
 if(paths(q,0,a).some(([m,h])=>paths(q,v,b).some(([u,k])=>!(m&u)&&arc(p,...A).some(l=>arc(t,...B).some(r=>dy(h+k+l+r+4)))))
 ||paths(q,0,b).some(([m,h])=>paths(q,v,a).some(([u,k])=>!(m&u)&&arc(p,...A).some(l=>arc(t,...B).some(r=>dy(h+k+l+r+4))))))continue;
 safe2++;let mask=0;for(let i=0;i<2;i++)for(let j=0;j<2;j++)
 for(const x of arc(p,0,A[i]))for(const y of arc(q,[0,v][i],[a,b][j]))for(const z of arc(t,B[j],0))mask|=1<<(x+y+z+3);
 M.set(mask,[A,B,0,v,a,b]); F.set(mask,1+(F.get(mask)||0));
 }
 return {p,q,t,total,safe,safe2,M,F};
}
function sweep(M,r){
 const opts=[[2,3],[3,1],[2,5],[3,3],[4,1]],n=r-3;let count=0,miss=0,first;
 const pts=[r,2*r,4*r];for(let a=0;a<=n;a++)for(let b=0;b<=n-a;b++)for(let c=0;c<=n-a-b;c++)for(let d=0;d<=n-a-b-c;d++){
 const v=[a,b,c,d,n-a-b-c-d];let off=0,m=1n;for(let i=0;i<5;i++){off+=opts[i][0]*v[i];for(let j=0;j<v[i];j++)m|=m<<BigInt(opts[i][1]);}
 let demand=0;for(let k=6;k<=21;k++)if(pts.some(l=>l>=off+k&&(m>>BigInt(l-off-k)&1n)))demand|=1<<k;
 for(const [x,ports] of M){count++;if(!(x&demand)){miss++;first??={r,v,ports,x,demand};}}
 }
 return {r,count,miss,first};
}

function oracle(){
let profiles=0,rejected=0,signs=new Set(),lens=new Map();
for(const A of pairs(7,0))for(const B of pairs(7,0))for(const [a,b] of pairs(5,0))for(let v=1;v<5;v++){
 if(v===a||v===b)continue;profiles++;
 const G=Array.from({length:19},()=>[]);
 function e(x,y){G[x].push(y);G[y].push(x);}
 for(const [k,n] of [[0,7],[7,5],[12,7]])for(let i=0;i<n;i++)e(k+i,k+(i+1)%n);
 e(A[0],7);e(A[1],7+v);e(7+a,12+B[0]);e(7+b,12+B[1]);
 let bad=false;function cyc(s,x,m,d){for(const y of G[x]){if(y===s&&[4,8,16].includes(d))return true;if(y>s&&!(m>>y&1)&&d<16&&cyc(s,y,m|1<<y,d+1))return true;}return false;}
 for(let i=0;i<19&&!bad;i++)bad=cyc(i,i,1<<i,1);
 if(bad){rejected++;continue;}
 let mask=0;function path(x,len,m){if(x===12){mask|=1<<(len+1);return;}for(const y of G[x])if(!(m>>y&1))path(y,len+1,m|1<<y);}
 path(0,0,1);signs.add(mask);lens.set(mask,1+(lens.get(mask)||0));
}
return {profiles,rejected,signs:[...signs].sort((a,b)=>a-b),lens:[...lens].sort((a,b)=>a[0]-b[0])};}

const direct=oracle(),ar=star(7,5,7);
if(direct.profiles!==21600||direct.rejected!==18400||String(direct.signs)!==String([...ar.M.keys()].sort((a,b)=>a-b)))throw Error('replay');
if(JSON.stringify(direct.lens)!==JSON.stringify([...ar.F].sort((a,b)=>a[0]-b[0])))throw Error('multiplicity');
for(const mask of direct.signs){const a=Array.from({length:22},(_,i)=>i).filter(i=>mask>>i&1);
if(![11,12,13,14].every(x=>a.includes(x))||a.some(x=>x<6||x>19))throw Error('interval');
const residues=Array.from(new Set(a.map(x=>x%5))).sort().join('');if(residues!==(mask===490368?'1234':'01234'))throw Error('residues');}
const finite=[4,8,16,32].map(r=>sweep(ar.M,r));if(finite.some((x,i)=>x.miss!==(i===3?1:0)))throw Error('ring');
console.log(JSON.stringify({direct,finite}));
