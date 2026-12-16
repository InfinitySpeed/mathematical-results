
'use strict';
const fs=require('node:fs'),readline=require('node:readline'), crypto=require('node:crypto');
const check=(x,s)=>{if(!x)throw Error(s)};
const path='solutions_uptoRadical_10000000.txt';
function bit(x){let b=0;for(let p of [2n,3n])while(x%p===0n){x/=p;b^=1;}return [x,b];}
(async()=>{
 const D=new Set(), forced=new Set();let checks=0,F=0,total=0;
 const r=readline.createInterface({input:fs.createReadStream(path)});
 for await(const l of r){
 let m=/^(\d+): (\d+) \+ (\d+) = (\d+) /.exec(l);if(!m)continue;total++;
 let rad=Number(m[1]);for(let p of [2,3])while(rad%p===0)rad/=p;
 if(rad===1)continue;
 // Only prime extras whose entire {2,3,q} catalog is inside the radical cutoff.
 if(rad>1666666||rad%2===0)continue;
 let prime=true;for(let d=3;d*d<=rad;d+=2)if(rad%d===0){prime=false;break;}
 if(!prime)continue;D.add(rad);
 const a=m.slice(2).map(BigInt), b=a.map(bit), z=b.findIndex(x=>x[0]!==1n);
 check(a[0]+a[1]===a[2]&&z>=0&&b.filter(x=>x[0]!==1n).length===1,"primitive");
 const L=b.filter(x=>x[0]===1n); checks++;
 if(rad!==5){
  const res=a.map(x=>[1n,4n].includes(x%5n)?0:1);
  check(new Set(res).size===2,"mod five witness");
 }
 if(L[0][1]!==L[1][1])continue;
 let e=0,x=b[z][0],q=BigInt(rad);while(x%q===0n){x/=q;e++;}
 check(x===1n,"prime power");
 if(rad!==5){
  const force=1^L[0][1]^b[z][1];
  check(e===1&&force===[2,3].includes(rad%5)*1,"non-unit or mismatched force");
  forced.add(rad);
 }else F++;
 }
 check(total===432408&&forced.size===71&&F===13,"census secondary");
 const prime=new Uint8Array(1666667);for(let p=2;p*p<=1666666;p++)if(!prime[p])for(let q=p*p;q<=1666666;q+=p)prime[q]=1;let pn=0;for(let p=5;p<=1666666;p++)if(!prime[p])pn++;
 check(pn===125794,"prime census");
 console.log(JSON.stringify({total,primeSupports:pn,representedExtraPrimes:D.size,force:forced.size,free:pn-forced.size-1,checkedRows:checks,fiveForce:F}));
})();
