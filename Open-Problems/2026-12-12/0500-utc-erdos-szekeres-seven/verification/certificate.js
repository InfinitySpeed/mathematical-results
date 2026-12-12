function certify(P,C){
 // This replay does not run the orientation-table builder or the sign-flip sweep.
 if(!P.every((p,i)=>!i||p[1]>P[i-1][1]))throw Error('need both coordinate orders');
 const M=new Map,W=[];
 function orient(a,b,c){let [x,y]=P[a].map(BigInt),[u,v]=P[b].map(BigInt),[w,z]=P[c].map(BigInt);return (u-x)*(z-y)-(v-y)*(w-x);}
 for(const E of C){
  if(E.length!==6||new Set(E).size!==6)throw Error('certificate polygon');
  let a=[];
  for(let k=0;k<6;k++){
   let u=E[k],v=E[(k+1)%6];if(!E.every(w=>w===u||w===v||orient(u,v,w)>0n))throw Error('nonconvex witness');
   const i=Math.min(u,v),j=Math.max(u,v),key=i*P.length+j;
   if(!M.has(key)){
    const [y,x]=P[i].map(BigInt),[v,u]=P[j].map(BigInt);M.set(key,{a:v-y,d:u-x,b:u*y-x*v,k:M.size});
   }
   a.push([M.get(key).k,u<v?-1:1]); // transpose reverses orientation
  }
  W.push(a);
 }
 const Q=[...M.values()];let checked=0,last=[-1,-1],nums=0;
 for(const L of Q){
  const events=[];
  for(const F of Q)if(F!==L){
   let u=F.b*L.d-L.b*F.d,v=L.a*F.d-F.a*L.d;
   if(!v)continue;
   if(v<0n){u=-u;v=-v;}
   events.push({u,v});
  }
  events.sort((x,y)=>{const a=x.u*y.v-y.u*x.v;return a<0n?-1:a>0n?1:0;});
  let previous=null;
  for(let i=0;;){
   const next=events[i]??null;
   let u=0n,v=1n;
   if(previous&&next){u=previous.u*next.v+next.u*previous.v;v=2n*previous.v*next.v;}
   else if(previous){u=previous.u+previous.v;v=previous.v;}
   else if(next){u=next.u-next.v;v=next.v;}
   const d=new Int8Array(Q.length);
   for(let h=0;h<2;h++){
    d[L.k]=h?1:-1;checked++;
    function works(k){
     let b=0;
     for(let [i,c] of W[k]){
      if(!d[i]){
       let F=Q[i],s=(L.a*u+L.b*v)*F.d-(F.a*u+F.b*v)*L.d;
       if(!s)throw Error('midpoint on another line');d[i]=s>0n?1:-1;nums++;
      }
      if(d[i]!==c&&++b>=2)return false;
     }
     return b===1;
    }
    if(last[h]<0||!works(last[h])){
      last[h]=W.findIndex((_,k)=>works(k));if(last[h]<0)throw Error('uncovered transposed interval');
    }
   }
   if(!next)break;
   previous=next;i++;while(i<events.length&&events[i].u*next.v===next.u*events[i].v)i++;
  }
 }
 return {witnesses:W.length,lines:Q.length,checked,exactSigns:nums};
}
const P=[[0,400000000],[1000,900000000],[1001,900001470],[1002,900001650],[1003,900001675],[1004,900001679],[2000,1600000000],[2001,1600000180],[2002,1600000205],[2003,1600000209],[2004,1600003192],[2005,1600003217],[2006,1600003221],[2007,1600003432],[2008,1600003436],[2009,1600003457],[3000,2500000000],[3001,2500000025],[3002,2500000029],[3003,2500000240],[3004,2500000244],[3005,2500000265],[3006,2500003192],[3007,2500003196],[3008,2500003217],[3009,2500003348],[4000,3600000000],[4001,3600000004],[4002,3600000025],[4003,3600000156],[4004,3600001099],[5000,4900000000]];
const W=[[26,27,28,29,30,31],[0,5,4,3,2,1],[0,1,9,8,7,6],[1,2,12,11,10,9],[7,8,10,18,17,16],[0,1,7,16,27,26],[1,2,12,11,10,7],[8,9,12,18,17,16],[0,1,8,16,27,26],[1,2,12,11,10,8],[6,7,10,20,19,18],[17,18,20,22,27,26],[6,7,10,23,22,20],[0,1,10,16,27,26],[11,12,14,18,17,16],[0,1,14,13,12,9],[11,12,13,18,17,16],[10,11,14,25,24,16],[0,1,15,14,11,6],[4,5,15,14,10,6],[0,1,13,16,27,26],[0,1,11,16,27,26],[19,20,21,22,27,26],[6,7,10,23,22,21],[19,20,21,23,27,26],[0,1,6,21,20,18],[6,7,10,23,22,19],[0,1,6,19,26,31],[0,1,6,17,26,31],[6,7,10,20,19,17],[0,1,6,24,23,19],[13,14,15,25,23,16],[0,1,6,25,24,19],[22,23,24,25,30,28],[0,1,6,16,29,28],[0,1,6,16,28,27],[16,17,19,25,30,29],[0,1,14,13,11,8],[16,17,19,23,30,27],[0,2,6,18,17,16],[16,17,19,24,28,26],[0,3,6,18,17,16],[3,4,6,20,19,17],[6,7,11,20,19,16],[3,4,9,8,7,6],[2,3,9,8,7,6]];
const result=certify(P,W);
if(result.witnesses!==46||result.lines!==119||result.checked!==24826)throw Error('certificate inventory');
console.log(result);
