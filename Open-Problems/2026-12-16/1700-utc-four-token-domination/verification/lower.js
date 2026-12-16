function scan(cap){
const P=[],C=[],T=[];for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)P.push([i,j]);
for(let a=0;a<=cap;a++)for(let f=0;f<=cap;f++)for(let p=0;p<=cap-a-f;p++){
 let tri=Math.max(0,84-7*p,Math.ceil((36-p)*(63-4*p)/27), p>=12&&p<=15?4*(16-p):0);
 if(f+a<30||6*f+5*a<180||6*f+a<126+Math.ceil(Math.max(0,3*f-36)/2)||3*f<36-p)continue;
 let r=Math.max(0,tri-4*a,16-p-2*a,25-a-4*p);
 for(;r<=f&&a+f+p+r<=cap;r++)C.push({a,f,p,r,sc:a+f+p+r,count:[0,0,0,0],sample:null});
}
function bitcount(x){let z=0;for(;x;x&=x-1)z++;return z;}
const E=Array.from({length:9},(_,i)=>511^(1<<i)), choices=[];
for(let p of new Set(C.map(q=>q.p))){
 let profiles=C.filter(q=>q.p===p),vis=0;const change=(i)=>{let [x,y]=P[i];E[x]^=1<<y;E[y]^=1<<x;};
 function go(i,d){
 if(d){for(let j=i;j+d<=P.length;j++){change(j);choices.push(j);go(j+1,d-1);choices.pop();change(j);}return;}
 vis++;let tr=0,s=0,even=Array(9).fill(0),F=0;
 for(let i=0;i<9;i++){F+=Math.ceil(bitcount(E[i])/2);for(let j=i+1;j<9;j++)if(E[i]>>j&1){let g=bitcount(E[i]&E[j]),h=Math.ceil(g/2);tr+=g;s+=h;even[i]+=h;even[j]+=h;}}
 if(tr%3)throw Error('triangle identity');
 tr/=3;let V=even.reduce((z,x)=>z+Math.ceil(x/3),0);
 for(let q of profiles){let {a,f,r}=q;q.count[0]++;if(4*a+r<tr)continue;q.count[1]++;
  if(6*a+3*r<s||4*a+3*r<V||3*f<F)continue;q.count[2]++;
  // In the equality case all A0 are cliques of size four in H,
  // and every H triangle is covered once (r=0).
  if(r===0&&4*a===tr&&s>tr*3/2)continue;q.count[3]++;if(!q.sample)q.sample=choices.slice();
 }
 }
 if(p){change(0);choices.push(0);go(1,p-1);choices.pop();change(0);}else go(0,0);
 T.push([p,vis]);
}
return {C,T};
}
console.log(JSON.stringify(scan(40)));
