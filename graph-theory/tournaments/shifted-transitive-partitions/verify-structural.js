
function structuralCheck(){
let seed=131519;function rng(m){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%m}function perm(n){let a=Array.from({length:n},(_,i)=>i);for(let j=n-1;j>0;j--){let i=rng(j+1);[a[i],a[j]]=[a[j],a[i]]}return a}
let binaryCases=0,compressedCases=0,compressedComparisons=0,rankCases=0,rankPairChecks=0,rankChecks=0,crossChecks=0,contigCases=0,contigComparisons=0;
for(let k of [3,5,7,9,11,15,21,25,27,35,45])for(let q of [3,5,7,9]){
let n=k*q;
for(let z=0;z<8;z++){
let r=rng(k),bits=Array.from({length:q},()=>rng(2)),s=Array.from({length:n},(_,x)=>bits[Math.floor(((x+n-r-1)%n)/k)]);binaryCases++;
for(let d=1;d<k;d++)if(k%d===0)for(let c=0;c<d;c++){let R=new Set();for(let y=0;y<n/d;y++){let x=c+d*y;if(s[x]!==s[(x+d)%n])R.add(y%(k/d));compressedComparisons++;}
if(R.size>1)throw Error("divisor reversal");compressedCases++;}
}
}
for(let k of [3,5,7,9,11,15,21,25])for(let q of [3,5,7,9,11])for(let z=0;z<5;z++){
let n=k*q,N=(n-1)/2,h=new Int32Array(n),M=Array.from({length:k},()=>new Int32Array(k));let r,sign,ones=0,counts=[];
for(let t=1;t<=N;t++){
r=rng(k);let bs=Array.from({length:q},()=>rng(2));ones=bs.reduce((a,b)=>a+b,0);let cc=new Int32Array(k);
for(let x=0;x<n;x++){let y=(x+t)%n,s=bs[Math.floor(((x+n-r-1)%n)/k)];cc[x%k]+=s;if(s){h[x]++;M[x%k][y%k]++}else{h[y]++;M[y%k][x%k]++}rankPairChecks++;}
if(cc.some(a=>a!==ones))throw Error("distance balance");counts.push(ones);
}
for(let s=0;s<k;s++){let v=0;for(let x=s;x<n;x+=k)v+=h[x];if(v!==q*N)throw Error("rank sum");rankChecks++;for(let j=0;j<k;j++)if(s!==j){if(M[s][j]!==M[0][(j-s+k)%k]||M[s][j]+M[j][s]!==q*q)throw Error("circulant cross");crossChecks++;}}
rankCases++;
}
for(let m of [3,5,7,9,11,13,15,17,19,21])for(let d of [3,5,7,9])for(let z=0;z<30;z++){
let base=perm(m),hb=Array(m);base.forEach((x,i)=>hb[x]=i);
let n=m*d,o=[];for(let a of base)o.push(...perm(d).map(s=>d*a+s));let h=new Int32Array(n);o.forEach((x,i)=>h[x]=i);
let fullg=n;function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let counts=[];for(let u=1;u<m;u++){let c=0;for(let x=0;x<m;x++)c+=+(hb[x]>hb[(x+u)%m]);counts.push(c);}
let u=counts.findIndex((c,j)=>j+1<counts.length&&c!==counts[j+1])+1;
if(u<1||u>m-2)throw Error("odd quotient difference");
for(let v=1;v<d;v++){let t=d*u+v,R=new Set(),first=-1;for(let x=0;x<n;x++){let y=(x+t)%n;if((h[x]<h[y])!==(h[(x+1)%n]<h[(y+1)%n])){R.add(x%d);if(first<0)first=x;else fullg=gcd(fullg,x-first);}contigComparisons++;}
if(!R.has(d-v-1)||!R.has(d-1)||R.size<2)throw Error("contiguous no-go");}
if(fullg!==1)throw Error('part-count gcd');contigCases++;
}
return {binaryCases,compressedCases,compressedComparisons,rankCases,rankPairChecks,rankChecks,crossChecks,contigCases,contigComparisons};
}

console.log(JSON.stringify(structuralCheck(),null,2));
