const w=6,F=63,N=4096,pc=x=>x.toString(2).replaceAll('0','').length,p=Array.from({length:64},(_,i)=>pc(i)),R=x=>(x<<1&F)|x>>5,L=x=>x>>1|(x&1)<<5;
const V=Array.from({length:N},(_,i)=>{let a=i>>6,b=i&63,C=(~(a|R(b)|L(b)))&63;return Array.from({length:64},(_,c)=>c).filter(c=>(c&C)===C).map(c=>b*64+c);});
const T=Array.from({length:N},()=>0);let passes=0;
while(true){let change=0;for(let i=0;i<N;i++)for(let j of V[i])if(T[i]+5*p[i&63]-8<T[j]){T[j]=T[i]+5*p[i&63]-8;change++}passes++;if(!change)break;if(passes>N)throw Error('negative cycle');}
const W=V.map((z,i)=>z.map(j=>[j,5*p[i&63]-8+T[i]-T[j]]));
function languages(e,W){
 let C=Array.from({length:64},(_,i)=>{let a=i,b=0;for(let j=0;j<6;j++)if(i>>j&1)b|=1<<(5-j);let v=[];for(let j=0;j<6;j++){v.push(a,b);a=R(a);b=R(b);}return v;});
 // Reduced slack can vary under symmetry (potentials need not be invariant), so do not identify anchors.
 let hist={},all=Array(150).fill(0),cy=[],count=0;
 for(let i=0;i<N;i++)for(let [j,d] of W[i]){
 if(!d||d>e)continue;
 let S=[j*(e+1)+d],M=new Map,ok=[];
 for(let q=1;;q++){
  let key=S.join(',');if(M.has(key)){let start=M.get(key),period=q-start;
   if(ok.length){hist[start+':'+period]=(hist[start+':'+period]??0)+1;cy.push({i,j,d,start,period,ok});for(let l=1;l<150;l++){let a=l<q?l:start+(l-start)%period;if(ok.includes(a))all[l]++;}}break;}
  if(q>1200)throw Error('cap');
  M.set(key,q);
  if(S.includes(i*(e+1)+e))ok.push(q);
  let D=new Set;
  for(let u of S){let z=u%(e+1);for(let[v,k]of W[(u-z)/(e+1)])if(z+k<=e)D.add(v*(e+1)+z+k);}
  S=[...D].sort((a,b)=>a-b);
 }
 count++;
 }
 return {hist,all,cy,count};
}

const assert=(x)=>{if(!x)throw Error('certificate failed');};
assert(passes===6);
const B=Array.from({length:N},()=>[]);
for(let a=0;a<64;a++)for(let b=0;b<64;b++)for(let c=0;c<64;c++){
 const t=Array.from({length:6},(_,r)=>(a>>r&1)||(c>>r&1)||(b>>((r+1)%6)&1)||(b>>((r+5)%6)&1)).every(Boolean);
 assert(t===((a|c|R(b)|L(b))===63));
 if(t){let i=64*a+b,j=64*b+c;B[j].push([i,5*p[b]-8+T[i]-T[j]]);}
}
for(const Z of [W,B]){
 assert(Z.flat().every(([,d])=>Number.isInteger(d)&&d>=0));
 for(let e of [1,3]){
  let v=languages(e,Z),rr=e===1?3:9;
  assert(v.count===(e===1?4278:14502)&&v.cy.length===(e===1?6:12));
  assert(v.cy.every(z=>z.period===10&&z.start<=rr&&z.ok.length===1&&z.ok[0]===rr));
 }
}
const fixture=[[3,1,[65,[1,28,1],[1,28,0,35,8,8,35,0,28,1]]],[4,8,[3,[3,24,60,0],[3,24,0,39,0,24,3,0,60,0]]],[5,0,[9,[9,9,0,54,0],[9,9,0,54,0,9,9,0,54,0]]],[6,2,[3,[3,24,3,0,60,0],[3,24,0,39,0,24,3,0,60,0]]],[7,4,[3,[3,24,0,39,0,60,0],[3,24,0,39,0,24,3,0,60,0]]],[8,6,[3,[3,24,3,24,3,0,60,0],[3,24,0,39,0,24,3,0,60,0]]],[9,3,[7,[7,16,16,7,16,18,2,56,0],[7,16,16,7,0,56,2,2,56,0]]],[10,0,[3,[3,24,0,39,0,24,3,0,60,0],[3,24,0,39,0,24,3,0,60,0]]],[11,2,[9,[9,9,0,54,0,9,9,9,0,54,0],[9,9,0,54,0,9,9,0,54,0]]],[12,4,[3,[3,24,0,39,0,24,3,24,3,0,60,0],[3,24,0,39,0,24,3,0,60,0]]],[13,1,[7,[7,16,16,7,0,56,2,2,56,2,2,56,0],[7,16,16,7,0,56,2,2,56,0]]],[14,8,[3,[3,24,0,39,0,24,3,0,60,0,3,24,60,0],[3,24,0,39,0,24,3,0,60,0]]]], es=[0,2,4,1,8,0,2,4,6,3];
function check(A,e){
 let n=A.length, cost=A.reduce((s,x)=>s+p[x],0);assert(5*cost===8*n+e);
 for(let j=0;j<n;j++)for(let h=0;h<6;h++){
  assert([[j+1,h],[j-1,h],[j,h+1],[j,h-1]].some(([c,r])=>A[(c+n)%n]>>((r+6)%6)&1));
 }
}
for(let [n,e,[i,a,b]] of fixture){
 assert(a.length===n&&e===es[n%10]);
 assert(i===64*a.at(-1)+a[0]&&i===64*b.at(-1)+b[0]);
 check(a,e);check(b,0);
 for(let k=0;k<=20;k++){let C=a.concat(...Array(k).fill(b));check(C,es[C.length%10]);}
}
console.log("Width 6: exact all n >= 3; 252 literal concatenation checks and exact periodic slack languages.");
