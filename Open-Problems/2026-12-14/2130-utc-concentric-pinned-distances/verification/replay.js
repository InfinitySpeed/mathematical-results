function run(){
let cases=0,distinct=0,equalEven=0,equalOdd=0,crit=0,proper=0,generic=0,inequalities=0;
const pi=Math.PI;
const uniq=a=>a.sort((x,y)=>x-y).filter((x,i,b)=>!i||x-b[i-1]>1e-10).length;
function pts(n,r,h){return Array.from({length:n},(_,i)=>[r*Math.cos(2*pi*i/n+h),r*Math.sin(2*pi*i/n+h)]);}
function d(P,i){return uniq(P.filter((_,k)=>k!==i).map(q=>(q[0]-P[i][0])**2+(q[1]-P[i][1])**2));}
function convex(P){let C=P.slice().sort((x,y)=>Math.atan2(x[1],x[0])-Math.atan2(y[1],y[0]));for(let i=0;i<C.length;i++){const [a,b,c]=[C[i],C[(i+1)%C.length],C[(i+2)%C.length]];if((b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])<=0)return false;}return true;}
for(let m=3;m<=160;m++){let h=pi/m,c=Math.cos(h);
for(let f of [.03,.19,.4,.6,.81,.97]){let r=c+(1-c)*f,P=pts(m,1,0).concat(pts(m,r,h));if(!convex(P))throw Error('convex');
cases++;if(d(P,m%2?m:0)!==m)throw Error('equal '+m); if(m%2)equalOdd++;else equalEven++;
for(let j=0;j<Math.ceil(m/2);j++){let t=(2*j+1)*h, L=2-2*Math.cos(t-h),U=2-2*Math.cos(t+h),z=1+r*r-2*r*Math.cos(t);
if(t<=pi-h+1e-13&&!(L<z&&z<U))throw Error('outer interlace');
if(m%2&&t<pi-1e-13&&!(r*r*L<z&&z<r*r*U))throw Error('inner interlace');inequalities++;}
let Q=pts(m,1,0).concat(pts(m,r,.61*h));cases++;if(d(Q,0)<m)throw Error('generic');generic++;
}
if(m%2){let r=2*Math.cos(h/2)-1,P=pts(m,1,0).concat(pts(m,r,h));if(!convex(P)||d(P,0)!==m-1||d(P,m)!==m)throw Error('critical');crit++;}
for(let n=3;n<m;n++)if(m%n===0){let r=c+(1-c)*.37;for(let flip of [false,true]){let P=pts(m,flip?r:1,0).concat(pts(n,flip?1:r,h));if(!convex(P))throw Error('proper convex');let found=false;for(let i=0;i<m&&!found;i++)found=d(P,i)>=Math.floor((m+n)/2);if(!found)throw Error('proper threshold');proper++;}}
}
return {cases,equalEven,equalOdd,crit,proper,generic,inequalities};}

console.log(JSON.stringify(run()));
