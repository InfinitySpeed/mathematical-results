
const bit=(i)=>1<<i, cnt=x=>{let n=0;while(x){x&=x-1;n++}return n};let gs=0, colorings=0, checks=0, hard=0, three=0, nonjoin=null;
function test(n,A,colors,all){
 const full=(1<<n)-1, masks=colors.reduce((a,c,i)=>(a[0]|=c!==1?bit(i):0,a[1]|=c!==0?bit(i):0,a),[0,0]);
 const cache=[new Int8Array(1<<n),new Int8Array(1<<n)];
 function brute(U,t){if(cache[t][U])return cache[t][U]===1;let val=false;for(let i=0;i<n;i++)if(masks[t]&bit(i)){let R=U&~A[i];if(R!==U&&!brute(R,t^1)){val=true;break}}cache[t][U]=val?1:2;return val}
 function criterion(U,t){for(let i=0;i<n;i++)if(masks[t]&bit(i)){let R=U&~A[i];if(!R)return !!U;if(R===U)continue;let good=true;for(let j=0;j<n;j++)if(masks[t^1]&bit(j)&&!(R&~A[j])){good=false;break}if(good){if(U===full)three++;return true}}return false}
 for(let U=all?0:full;U<=full;U++)for(let t=0;t<2;t++){let v=brute(U,t),w=criterion(U,t);if(all&&v!==w)throw [A,colors,U,t,v,w];if(!all&&v!==w&&!nonjoin)nonjoin={A,colors,U,t,v,w};checks++;}
}
for(let n=2;n<=5;n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 for(let m=0;m<1<<E.length;m++){let A=Array.from({length:n},(_,i)=>bit(i)),F=(1<<n)-1;E.forEach(([i,j],k)=>{if(m&bit(k)){A[i]|=bit(j);A[j]|=bit(i)}});
  let c=1;while(true){let d=c;for(let i=0;i<n;i++)if(c&bit(i))d|=F&~A[i];if(d===c)break;c=d}
  if(c===F){if(!nonjoin)for(let z=0;z<3**n;z++){let p=z;let C=A.map(()=>{let u=p%3;p=Math.floor(p/3);return u;});test(n,A,C,false);}continue}
  gs++;
  for(let z=0;z<3**n;z++){let p=z,C=A.map(()=>{let u=p%3;p=Math.floor(p/3);return u;});test(n,A,C,true);colorings++}
 }
}
let seed=431641;const rand=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>8)%n;
for(let k=0;k<120;k++){let n=6+rand(6),q=1+rand(n-1),A=Array.from({length:n},(_,i)=>bit(i));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(i<q&&j>=q||rand(3)===0){A[i]|=bit(j);A[j]|=bit(i)}test(n,A,A.map(()=>rand(3)),true);hard++;}
console.log(JSON.stringify({gs,colorings,hard,checks,three,nonjoin}));
