const out=(()=>{
function assert(x){if(!x)throw Error('assertion');}
function seed(m,L){
 const v=m+1n,H=2n*(v**6n-1n),J=L*L-6n*H*m*m;
 return [J+12n*v**3n*m*L,v*J-12n*v*m*L+12n*v*H*m*m,J-12n*v**3n*m*L,v*J+12n*v*m*L+12n*v*H*m*m];
}
function coeff(m){const v=m+1n,H=2n*(v**6n-1n);return [(v-1n)**2n,12n*v*m*(v-1n)*(v+1n)**2n,6n*H*m*m*(v+1n)**3n/(v-1n)];}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a;}
function sqrt(x){if(x<1n)return 0n;let y=1n<<BigInt((x.toString(2).length+1)>>1);for(;;){let z=(y+x/y)>>1n;if(z>=y)return y;y=z;}}
let checks=0,modControls=0,positive=0,different=0,quotient=0,pell=0,nonsquare=0,finite=[];
for(let m=1n;m<=80n;m++){
 const v=m+1n,H=2n*(v**6n-1n),[a,b,c]=coeff(m),h=b*b/(2n*a),R=h*(2n*c-h);
 assert(b*b%(2n*a)===0n&&R>0n&&4n*a*c-b*b===48n*m*m*(v+1n)**6n*(v-1n)**4n);
 for(let j=0n;j<13n;j++){
  const L=1n+m*j,[x,y,z,t]=seed(m,L);
  assert(x**3n+y**3n===z**3n+t**3n);checks++;
  assert([x,y,z,t].every(r=>(r-1n)%m===0n));modControls++;
 }
 let L=1n+m*(R+c+h+2n)**2n;
 const [x,y,z,t]=seed(m,L),A=x+y,C=z+t,B=x-y,D=z-t,k=(A-C)/6n,U=B*B+12n*k*k,V=U+6n*k*C;
 assert(x>0n&&y>0n&&z>0n&&t>0n);positive++;
 assert(new Set([x,y,z,t]).size===4&&(A-C)%6n===0n&&k>0n);different++;
 const P=a*L*L-b*L+c,Q=a*L*L+b*L+c,S=a*L*L+c-h;
 assert(U*(v+1n)===P*C&&V*(v+1n)===Q*C&&P>0n);quotient++;
 assert(P*Q===S*S+R&&R<2n*S+1n&&sqrt(P*Q)===S);nonsquare++;
 const g=gcd(P,Q),p=Q/g,q=P/g,T=(q*D)**2n-p*q*B*B;
 assert(C*D*D===A*B*B+6n*k*C*C+36n*k*k*C+72n*k**3n);
 assert((q*D)**2n-p*q*B*B===T&&T>0n&&sqrt(p*q)**2n!==p*q);pell++;
}
for(const m of [2n,3n,4n,5n,6n,7n,8n,9n,10n,12n,16n,20n]){
 const D=new Map;
 for(let a=1n;a<=240n;a++)for(let b=a;b<=240n;b++){
  if((a-b)%m)continue;
  const k=[a%m,a**3n+b**3n].join(',');if(D.has(k)){const p=D.get(k);assert(p[0]**3n+p[1]**3n===a**3n+b**3n);}else D.set(k,[a,b]);
 }
 finite.push([String(m),D.size]);
}
return {checks,modControls,positive,different,quotient,pell,nonsquare,finite};
})();
console.log(JSON.stringify(out));
