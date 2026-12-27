'use strict';
const assert = (b, m) => {if (!b) throw new Error(m);};
const parity = x => {let p=0; while(x){p^=1; x&=x-1;} return p;};
const pop = x => {let p=0; while(x){p++; x&=x-1;} return p;};
const range = n => Array.from({length:n}, (_,i)=>i);
const neighbors = (v,n) => range(n).map(i=>v^(1<<i));
const closed = (v,n) => [v,...neighbors(v,n)];

function predicates(C,n) {
    const V=range(1<<n), sig=V.map(x=>closed(x,n).filter(y=>C.has(y)).sort((a,b)=>a-b).join(','));
    const dominated=sig.every(x=>x.length>0);
    const separated=V.every(x=>neighbors(x,n).every(y=>sig[x]!==sig[y]));
    return dominated && separated;
}
function literalWitness(C,n) {
    const V=range(1<<n);
    const sig=V.map(x=>[...C].filter(c=>pop(x^c)<=1).sort((a,b)=>a-b).join(','));
    assert(sig.every(s=>s.length>0), 'literal dominance');
    let edges=0;
    for(const a of V)for(let b=a+1;b<V.length;b++)if(pop(a^b)===1){
        edges++;assert(sig[a]!==sig[b],'literal separation');
    }
    return [V.length,edges];
}
function hammingSyndrome(x) {
    let v=0;for(let i=0;i<7;i++)if(x>>i&1)v^=i+1;return v;
}
const code9=new Set(range(512).filter(x=>hammingSyndrome(x)===0));
assert(code9.size===64 && predicates(code9,9),'Hamming witness');
const witnessCounts=literalWitness(code9,9);

function components(C,n){
    const rem=new Set(C), comps=[];
    while(rem.size) {
        const first=rem.values().next().value, todo=[first];
        rem.delete(first);
        for(let i=0;i<todo.length;i++)for(const y of neighbors(todo[i],n))if(rem.delete(y))todo.push(y);
        comps.push(todo);
    }
    return comps;
}
function structural(C,n) {
    const all=range(1<<n), iso=[...C].filter(x=>!neighbors(x,n).some(y=>C.has(y)));
    const big=components(C,n).filter(x=>x.length>1);
    assert(big.every(x=>x.length>=3),'component two');
    const Ts=big.map(a=>new Set(a.flatMap(x=>closed(x,n))));
    assert(Ts.every((t,i)=>t.size<=(n-2)*big[i].length+4),'territory');
    const territory = new Set(Ts.flatMap(x=>[...x]));
    const out=all.filter(x=>!territory.has(x));
    assert(out.every(x=>iso.includes(x) || iso.filter(y=>pop(x^y)===1).length>=2),'outside multiplicity');
    assert(out.length<=iso.length*iso.length, 'pair budget');
    const info=[0,1].map(p=>{
        const half=[...C].filter(x=>parity(x)===p), other=all.filter(x=>parity(x)!==p);
        const open = y => neighbors(y,n).some(x=>half.includes(x));
        const holes = other.filter(y=>!open(y));
        assert(holes.join(',')===other.filter(y=>iso.includes(y)).join(','),'holes = isolates');
        for(const z of iso.filter(x=>parity(x)===p))
            assert(other.every(y=>open(y)===neighbors(y,n).some(x=>x!==z&&half.includes(x))),'single isolate redundancy');
        assert(other.every(y=>open(y)===half.some(x=>pop((x^y)&((1<<(n-1))-1))<=1)),'puncture identity');
        return [half.length, holes.length];
    });
    return [iso.length,info];
}
const small=[];
for(let n=2;n<=4;n++) {
    let count=0, isolates=0, one=0, multi=0;
    for(let b=0;b<(1<<(1<<n));b++) {
        const C=new Set(range(1<<n).filter(x=>b>>x&1));
        if(!predicates(C,n))continue;
        count++; const [s]=structural(C,n); isolates+=s;one+=s===1;multi+=s>=2;
    }
    small.push([n,count,isolates,one,multi]);
}
structural(code9,9);
assert(small.map(x=>x[1]).join(',')==='7,149,38299','small counts');

let hcount=0, good=0,candidateCount=0,q9=[];
for(let r=1;r<=3;r++)for(let n=2;n<=9;n++) {
    const q=1<<r, curr=[];
    function enumerate(j,last) {
        if(j<n){for(let x=last;x<q;x++){curr[j]=x;enumerate(j+1,x);}return;}
        hcount++;
        const count=range(q).map(s=>curr.filter(x=>x===s).length);
        if(count.slice(1).some(x=>x===0))return; // direct domination is impossible if missing syndrome, full-rank restriction implicit in every retained matrix
        candidateCount++;
        const C=new Set(range(1<<n).filter(x=>{
            let s=0;for(let i=0;i<n;i++)if(x>>i&1)s^=curr[i];return s===0;
        }));
        const exact=predicates(C,n);
        const formula=count[0]>=2 || (count[0]===0 && count.slice(1).every(x=>x>=2));
        assert(exact===formula, 'affine criterion');
        if(exact){good++;if(n===9&&r===3)q9.push(curr.join(','));}
    }
    enumerate(0,0);
}
assert(q9.join('')==='0,0,1,2,3,4,5,6,7','unique rank-three histogram');
const lower = [];
for(let s=0;s<=63;s++){
    const a=63-s, T=7*a+4*Math.floor(a/3);
    const shareScaled=2*T+11*s, pair=T+s*s;
    if(s>=4)assert(shareScaled<1024,'many isolates');
    if(s===2||s===3)assert(pair<512,'two or three isolates');
    if(s<=4)lower.push([s,shareScaled,pair]);
}
console.log(JSON.stringify({witnessCounts,small,hcount,candidateCount,good,q9,lower}));
