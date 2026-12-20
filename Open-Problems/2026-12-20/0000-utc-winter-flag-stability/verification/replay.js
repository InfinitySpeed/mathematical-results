const assert=(x,m)=>{if(!x)throw Error(m)};
console.log((()=>{
const assert=(x,m)=>{if(!x)throw Error(m)};
const A=(n,k)=>{let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n+1-i)/BigInt(i);return r;};
const fac=i=>{let v=1n;while(i)v*=BigInt(i--);return v;};
const out=[];let literal=0,corner=0,edge=0;
for(let d=2;d<=102;d+=4){const m=(d-2)/4,D=BigInt(d),C=2n**D;let u=0n,k=0n,s=0n,p=0n;
for(let j=0;j<=m;j++){let b=A(d,j);u+=b;k+=b*BigInt(d-4*j);s+=b*((j%2)?-1n:1n)*BigInt(d-4*j)**D;}
p=A(d,m)*BigInt(d-m);
const v=C-2n*u+2n*p,den0=fac(d)*4n**D;
const num=(den0-2n*s)*(C*D+2n*k),den=den0*D*v;
assert(num>0n&&num<=den,'Winter');
if(d<=18){let ui=0n,pi=0n,ki=0n;for(let z=0;z<1<<d;z++){let j=0;for(let x=z;x;x&=x-1)j++;
 if(4*j<d){ui++;ki+=BigInt(d-4*j);for(let q=0;q<d;q++){let y=z^1<<q,l=0;for(;y;y&=y-1)l++;if(4*l>d)pi++;edge++;}}corner++;
 }assert(ui===u&&ki===k&&pi===p,'literal vertices/polar sectors');literal++;}
if([2,6,10,18,30,50,102].includes(d))out.push([d,String(v),Number((den-num)*10n**18n/den)/1e18]);
}
let allocation=0;
for(let den=2;den<=24;den++)for(let n=den;n*3<4*den;n++)for(let ln=0;ln<=den;ln++)for(let mn=0;mn+ln<=den;mn++){if(BigInt(n)*BigInt(den+ln-3*mn)<BigInt(2*den*den))continue;assert(BigInt(n)*(BigInt(ln-mn)*BigInt(2*n-2*den)+BigInt(den-ln-mn)*BigInt(n))<BigInt(n*den*den),'two-level control');allocation++;}
return {out,literal,corner,edge,allocation};
})());
console.log((()=>{
const assert=(x,m)=>{if(!x)throw Error(m)};
const F=n=>n?BigInt(n)*F(n-1):1n;
let polys=[[1n]],checks=0,monotone=true,last;
for(let d=1;d<=102;d++){
 let q=Array(d+1).fill(0n);for(let i=0;i<polys[0].length;i++){q[i]+=polys[0][i];q[i+1]+=polys[0][i];}polys=[q];
 if(d%4!==2)continue;
 const e=q.reduce((s,c,j)=>s+((d-4*j)>0?c:0n),0n);
 const interval=q.reduce((s,c,j)=>s+((d-4*j)>0?BigInt(d-4*j)*c:0n),0n);
 const cube=2n**BigInt(d),D=BigInt(d);
 let V=0n;for(let j=0;j<=d;j++)if(Math.abs(d-2*j)*2<d)V+=q[j];
 for(let j=0;j<d;j++)if((d-2*j)*2>d&&(d-2*j-2)*2<d)V+=2n*q[j]*BigInt(d-j);
 const left=q.reduce((s,c,j)=>s+((d>4*j)?(j%2?-1n:1n)*c*BigInt(d-4*j)**D:0n),0n);
 const scale=F(d)*4n**D,Q=scale*D*V,P=(scale-2n*left)*(cube*D+2n*interval);
 // Exact Chernoff check using fourth powers, (2/3^(3/4))^d.
 const U=2n**(4n*D), W=3n**(3n*D);
 assert(e**4n*W<=cube**4n*U,'discrete tail');
 assert(left**4n*W<=scale**4n*U,'continuous tail');
 assert((Q-P)**4n*W<=(2n*(D+1n)*Q)**4n*U,'deficit bound');
 if(last&&(Q-P)*last[1] > last[0]*Q)monotone=false;last=[Q-P,Q];checks++;
}
return {checks,monotone};
})());
