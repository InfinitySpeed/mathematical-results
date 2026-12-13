
function census(extra,third){
 const n=10+extra,P=[[1,4],[1,5],[2,6],[2,7],[3,8],[3,9]], forced=[[0,1],[0,2],[0,3],...P], variable=[];
 for(let i=4;i<n;i++)for(let j=i+1;j<n;j++) variable.push([i,j]);
 if(third)forced.push([1,10]); const count={raw:0,deg:0,c4:0,mark:0,pass:0}, C=[], D=[];
 for(let m=0;m<1<<variable.length;m++){
   count.raw++;
   let a=Array(n).fill(0);
   for(let [i,j] of forced){a[i]|=1<<j;a[j]|=1<<i}
   for(let i=0;i<variable.length;i++)if(m>>i&1){let [j,k]=variable[i];a[j]|=1<<k;a[k]|=1<<j}
   const pc=x=>{let b=0;while(x){x&=x-1;b++}return b}
   if(a.some(x=>pc(x)<3))continue; count.deg++;
   let nok=false;
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(pc(a[i]&a[j])>=2)nok=true;
   if(nok)continue;count.c4++;
   let cycles=Array.from({length:n+1},()=>new Set);
   for(let s=0;s<n;s++){function f(v,S,l){if(l>=3&&(a[v]>>s&1))cycles[l].add(S);let opts=a[v]&~S&~((1<<(s+1))-1);while(opts){let bit=opts&-opts;opts^=bit;f(Math.log2(bit),S|bit,l+1)}}f(s,1<<s,1)}
   for(let mask=1;mask<1<<n;mask+=2)if(pc(mask)===5&&a.every((x,i)=>!(mask>>i&1)||pc(x)===3)){
     count.mark++;let ok=true;
     
     for(let l=3;l<=n;l++){for(let b of cycles[l]){let k=pc(b&mask);if(!k){if([4,8].includes(l))ok=false;continue}
       if([4,8,16,32].some(d=>l+3*k<=d&&d<=l+6*k))ok=false;
       }if(!ok)break}
     if(ok){count.pass++;C.push({m,mask});}
   }
   D.push(m);
 }
 return {count,C,D};
}

for(const [extra,third] of [[0,0],[1,0],[1,1]]) console.log(census(extra,third).count)
