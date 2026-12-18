function compute(p) {
 let A=(1<<p)-1,k=Math.ceil(p/4),h=(p-1)/2;
 let M=Array.from({length:h+1},(_,r)=>Array.from({length:p},(_,s)=>{let m=0; for(let j=0;j<p;j++)if((j*r+s)%p<k)m|=1<<j;return m;}));
 let yes=0,no=0,examples=[],classes=new Set;
 for(let a=1;a<=h;a++)for(let b=a;b<=h;b++)for(let c=b;c<=h;c++)for(let d=c;d<=h;d++){
 let f=false;
 loop:for(let x of M[b])for(let y of M[c]){let q=x|y|M[a][0];for(let z of M[d])if((q|z)===A){f=true;break loop;}}
 if(true){let inv=r=>{for(let x=1;x<p;x++)if((r*x)%p===1)return x;};let S=r=>Array.from({length:p},(_,s)=>Array.from({length:k},(_,i)=>(s+i*inv(r))%p).reduce((m,j)=>m|1<<j,0));let w=S(a)[0],l=S(b).map(x=>x|w),v=[];for(let x of S(c))for(let y of S(d))v.push(x|y);
 if(f!==l.some(x=>v.some(y=>(x|y)===A)))throw Error("mismatch");}
 if(f){yes++;let c0=[a,b,c,d];let v=[];for(let g=1;g<=h;g++)v.push(c0.map(r=>Math.min((r*g)%p,p-(r*g)%p)).sort((x,y)=>x-y).join(','));classes.add(v.sort()[0]);}else{no++;if(examples.length<6)examples.push([a,b,c,d]);}
 }
 return {p,k,yes,no,examples,classes:[...classes].sort()};
}
for (const p of [5,7,11,13,17,19,23,29]) console.log(JSON.stringify(compute(p)));
