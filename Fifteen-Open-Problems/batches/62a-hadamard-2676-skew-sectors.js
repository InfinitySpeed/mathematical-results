const f=x=>x*x*x+x*x-2*x-1;
if(Array.from({length:191},(_,x)=>x).some(x=>f(x)%191===0))throw Error("cubic not irreducible");
function test(){let av=[],bv=[];for(let i=-47;i<=47;i+=2){if((i-3)%5===0)av.push(i);if(i%5===0)bv.push(i);}let patterns=0,sums=0,mag=0,sur=[];
 for(let a of av)for(let b of av)for(let c of av){let u=1-2*(a+b+c);if(Math.abs(u)>47||u%2===0||(u-3)%5!==0)continue;const A=[u,a,b,c,c,b,a];
 for(let d of bv)for(let e of bv)for(let f of bv){let B=[1,d,e,f,-f,-e,-d];patterns++;
 const C=k=>A.reduce((s,x,i)=>s+x*A[(i+k)%7]+B[i]*B[(i+k)%7],0);
 if(C(0)!==2294)continue;sums++;
 if(C(1)!==-382||C(2)!==-382||C(3)!==-382)continue;sur.push([A,B]);
 }}
 return {av,bv,patterns,sums,count:sur.length,sample:sur.slice(0,20)};
}
console.log(test());