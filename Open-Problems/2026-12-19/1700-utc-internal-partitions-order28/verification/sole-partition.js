const n=28,F=(1<<28)-1,pc=x=>{x-=(x>>>1)&0x55555555;x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24};
function cert(A,cap=100){let nodes=0,count=0,w=null,W=[];
function rec(R,B){nodes++;while(true){let r=R,b=B;for(let i=0;i<28;i++){let s=1<<i,a=A[i],x=pc(a&R),y=pc(a&B);
if(x>6){if(b&s)return;r|=s}if(y>6){if(r&s)return;b|=s}
if((r&s)&&y===6)r|=a&~B;if((b&s)&&x===6)b|=a&~R;
if(r&b)return;
}if(r===R&&b===B)break;R=r;B=b}if(!B&&R===F)return;
let u=F&~(R|B);if(!u){count++;w=R;W.push(R);return}let s=0,best=-1;while(u){let t=u&-u;u^=t;let i=31-Math.clz32(t);let k=pc(A[i]&(R|B));if(k>best){s=t;best=k}}
rec(R|s,B);if(count<cap)rec(R,B|s);}
rec(1,0);return {count,nodes,w,W};}


function literal(A) {let passes=[],c=0;for(let s=1;s<F;s+=2){let t=F^s,d=pc(s);if(d<7||d>21)continue;c++;let rem=F;while(rem){let v=rem&-rem;rem^=v;let i=31-Math.clz32(v);if(pc(A[i]&(s&v?s:t))<6)break;if(!rem)passes.push(s);}}return {tested:c,passes};}

const A=[8190,17473293,8187,8183,154152717,8867597,52245005,68316941,142689471,71371007,201462207,43000511,102384719,167020752,124359072,200499202,175686496,120362146,234496096,247943234,15055056,165142544,180216320,92055840,111599698,223074368,193877632,107848976];
if(A.some((a,i)=>pc(a)!==12||(a>>i&1)||A.some((b,j)=>(a>>j&1)!==(b>>i&1))))throw new Error('not simple regular');
let reach=1;while(true){let p=reach;for(let i=0;i<28;i++)if(p>>i&1)reach|=A[i];if(p===reach)break;}if(reach!==F)throw new Error('disconnected');
const c=cert(A,3),d=literal(A);if(c.count!==1||c.w!==4031||d.passes.length!==1||d.passes[0]!==4031)throw new Error('invalid partition counts');
console.log(JSON.stringify({branching:c,literal:d}));