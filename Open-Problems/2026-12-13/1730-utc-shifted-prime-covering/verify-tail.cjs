"use strict";
// Compute an infinite smooth tail by Euler product minus an explicit finite sum.
// Independent of the Python tail's recursive geometric decomposition.
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function Q(n,d){let g=gcd(n,d);return [n/g,d/g]}
function mul([a,b],[c,d]){return Q(a*c,b*d)}
const cut=50000000n;
const primes=[2n,3n,5n,7n,11n,13n,17n];
const D=primes.reduce((z,p)=>{let r=1n;while(r*p<=cut)r*=p;return z*r;},1n);
let acc=0n,count=0;
function enumProducts(i,d){
 if(i===primes.length){acc+=D/d;count++;return}
 for(let r=d;r<=cut;r*=primes[i])enumProducts(i+1,r)
}
enumProducts(0,1n);
const [a,b]=primes.reduce((z,p)=>mul(z,[p,p-1n]),[1n,1n]);
const raw=Q(a*D-acc*b,2n*b*D);
const cap=[[20n,11n],[20n,13n],[25n,13n],[2n,1n],[2n,1n]].reduce((z,w)=>mul(z,w),[1n,1n]);
const [n,d]=mul(raw,cap);
if(count!==21913||n!==1099421972724505377454750039461588839028873422161n||d!==600612279739869117010332728592254768967106560000000n)throw Error('Incorrect exact tail');
console.log(count,n.toString()+'/'+d.toString());
