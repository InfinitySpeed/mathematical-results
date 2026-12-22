function rect(max,king) {
const m=new Map, k=(a,b)=>a+","+b;
for(let a=1;a<=max;a++)for(let b=1;b<=max;b++){
let out=Array(a*b).fill(null); if(a*b===1){out[0]=[];m.set(k(a,b),out);continue;}
for(let dir=0;dir<2;dir++)for(let cut=1;cut<(dir?b:a);cut++){
 let ar=dir?a:cut,br=dir?cut:b,as=dir?a:a-cut,bs=dir?b-cut:b;
 let p=m.get(k(ar,br)),q=m.get(k(as,bs));
 let fm=(i,w,second)=>[Math.floor(i/w)+(second&&!dir?cut:0),i%w+(second&&dir?cut:0)];
 for(let i=0;i<p.length;i++) if(p[i])for(let j=0;j<q.length;j++) if(q[j]){
 let [x,y]=fm(i,br,false),[z,t]=fm(j,bs,true);
 let dx=Math.abs(x-z),dy=Math.abs(y-t);
 if(king?Math.max(dx,dy)!==1:dx+dy!==1)continue;
 let ip=x*b+y,jp=z*b+t;
 let cv=(seq,w,s)=>seq.map(move=>move.map(v=>{let [x,y]=fm(v,w,s);return x*b+y}));
 let seq=[...cv(p[i],br,false),...cv(q[j],bs,true)];
 if(ar*br>=as*bs&&!out[ip])out[ip]=[...seq,[jp,ip]];
 if(as*bs>=ar*br&&!out[jp])out[jp]=[...seq,[ip,jp]];
 }
}
m.set(k(a,b),out)
}return m; }
function search(a,b,king,tries,seed,goal=1) {
 let n=a*b,rnd=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296};
 let list=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j).filter(j=>{let dx=Math.abs((i/b|0)-(j/b|0)),dy=Math.abs(i%b-j%b);return king?Math.max(dx,dy)===1:dx+dy===1}));
 let best=n,seqBest=[],heat=new Array(n+1).fill(0),cc=0,exact=0,clipped=0;
 function tail(w,left,max) {
   let seen=new Set(),nc=0,cap=false;
   function rec(left){
      if(left===1)return [];
      if(++nc>max){cap=true;return null;}
      let key=w.join(",");if(seen.has(key))return null;seen.add(key);
      let active=[];for(let i=0;i<n;i++)if(w[i])active.push(i);
      if(active.some(i=>list[i].every(j=>!w[j])))return null;
      let moves=[];for(let i of active)for(let j of list[i])if(w[j]>=w[i])moves.push([i,j,w[i]+w[j]]);
      moves.sort((a,b)=>a[2]-b[2]);
      for(let [i,j] of moves){
         let z=w[i];w[i]=0;w[j]+=z;
         let path=rec(left-1);w[i]=z;w[j]-=z;
         if(path)return [[i,j],...path];
         if(cap)return null;
      }
      return null;
   }
   let p=rec(left);cc+=nc;exact++;clipped+=cap;return p;
 }
 for(let rr=0;rr<tries;rr++){
   let root=list.map((l,i)=>[i,l.length]).filter(v=>v[1]===(king?8:4));
   let O=root.length?root[rnd()*root.length|0][0]:rnd()*n|0;
   let d=list.map((_,i)=>Math.max(Math.abs((i/b|0)-(O/b|0)),Math.abs(i%b-O%b)));
   let w=new Array(n).fill(1), nleft=n, seq=[];
   let A=[0.35,0.6,0.8,-0.25,1.2][rr%5],B=[0,0.3,1,1.3,-0.3][rr/5%5|0],C=[0,0.5,-0.5,0.9][rr/25%4|0],D=[0.1,1,2][rr/100%3|0];
   while(nleft>goal){
     if(nleft===10){const p=tail(w,nleft,1300);if(p){seq.push(...p);nleft=1;break;}}
     let top=-Infinity,x=-1,y=-1;
     for(let i=0;i<n;i++)if(i!==O&&w[i]){
       let deg=0;for(let j of list[i])if(w[j])deg++;
       for(let j of list[i])if(w[j]>=w[i]){
         let s=A*(d[i]-d[j])+.15*d[i]+(j===O?.35:0)+B*Math.log2(1+w[i]) +C*Math.log2(w[i]/w[j])+.25/(deg||1)-D*Math.log(-Math.log(rnd()||1e-10));
         if(s>top){top=s;x=i;y=j;}
       }
     }
     if(x<0)break;
     w[y]+=w[x];w[x]=0;nleft--;seq.push([x,y]);
   }
   if(nleft<best){best=nleft;seqBest=seq;}
   heat[nleft]++; if(best<=goal)return {best,seq:seqBest,heat,cc,exact,clipped,runs:rr+1}
 }
 return {best,seq:seqBest,heat,cc,exact,clipped,runs:tries}
}
function generic(list,tries,seed,goal=1) {
 let n=list.length,rnd=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296}; const deg=Math.max(...list.map(l=>l.length)); const dists=list.map((_,s)=>{let d=new Int16Array(n).fill(-1),q=[s];d[s]=0;for(let i=0;i<q.length;i++)for(let v of list[q[i]])if(d[v]<0){d[v]=d[q[i]]+1;q.push(v)}return d});
 let best=n,seqBest=[],heat=new Array(n+1).fill(0),cc=0,exact=0,clipped=0;
 function tail(w,left,max) {
   let seen=new Set(),nc=0,cap=false;
   function rec(left){
      if(left===1)return [];
      if(++nc>max){cap=true;return null;}
      let key=w.join(",");if(seen.has(key))return null;seen.add(key);
      let active=[];for(let i=0;i<n;i++)if(w[i])active.push(i);
      if(active.some(i=>list[i].every(j=>!w[j])))return null;
      let moves=[];for(let i of active)for(let j of list[i])if(w[j]>=w[i])moves.push([i,j,w[i]+w[j]]);
      moves.sort((a,b)=>a[2]-b[2]);
      for(let [i,j] of moves){
         let z=w[i];w[i]=0;w[j]+=z;
         let path=rec(left-1);w[i]=z;w[j]-=z;
         if(path)return [[i,j],...path];
         if(cap)return null;
      }
      return null;
   }
   let p=rec(left);cc+=nc;exact++;clipped+=cap;return p;
 }
 function keep(w,x){
 let total=0,o=-1;for(let i=0;i<n;i++)if(i!==x&&w[i]){total++;o=i;}
 let work=[o],vis=new Uint8Array(n);vis[x]=1;vis[o]=1;
 for(let h=0;h<work.length;h++)for(let j of list[work[h]])if(w[j]&&!vis[j]){vis[j]=1;work.push(j);}
 return work.length===total;
 }
 for(let rr=0;rr<tries;rr++){
   let root=list.map((l,i)=>[i,l.length]).filter(v=>v[1]>=deg-(rr%3));
   let O=root.length?root[rnd()*root.length|0][0]:rnd()*n|0;
   let d=dists[O];
   let w=new Array(n).fill(1), nleft=n, seq=[];
   let A=[0.35,0.6,0.8,-0.25,1.2][rr%5],B=[0,0.3,1,1.3,-0.3][rr/5%5|0],C=[0,0.5,-0.5,0.9][rr/25%4|0],D=[0.1,1,2][rr/100%3|0];
   while(nleft>goal){
     if(nleft===11){const p=tail(w,nleft,1800);if(p){seq.push(...p);nleft=1;break;}}
     let top=-Infinity,x=-1,y=-1;
     for(let i=0;i<n;i++)if(i!==O&&w[i]){
       let deg=0;for(let j of list[i])if(w[j])deg++;
       for(let j of list[i])if(w[j]>=w[i]){
         let s=A*(d[i]-d[j])+.15*d[i]+(j===O?.35:0)+B*Math.log2(1+w[i]) +C*Math.log2(w[i]/w[j])+.25/(deg||1)-D*Math.log(-Math.log(rnd()||1e-10));
         if((rr%4!==1||nleft>16||keep(w,i))&&s>top){top=s;x=i;y=j;}
       }
     }
     if(x<0)break;
     w[y]+=w[x];w[x]=0;nleft--;seq.push([x,y]);
   }
   if(nleft<best){best=nleft;seqBest=seq;}
   heat[nleft]++; if(best<=goal)return {best,seq:seqBest,heat,cc,exact,clipped,runs:rr+1}
 }
 return {best,seq:seqBest,heat,cc,exact,clipped,runs:tries}
}
function path(n){return Array.from({length:n},(_,i)=>[i-1,i+1].filter(j=>j>=0&&j<n))} function cat(k){let g=path(2*k);for(let i=0;i<k;i++){g.push([2*i]);g[2*i].push(2*k+i)}return g} function prod(G,H,k){return Array.from({length:G.length*H.length},(_,i)=>{let p=i/H.length|0,q=i%H.length;return [...G[p].map(a=>a*H.length+q),...H[q].map(b=>p*H.length+b),...(k?G[p].flatMap(a=>H[q].map(b=>a*H.length+b)):[])]})}function starCat(k){let g=[[1,2],[0],[0]];for(let i=1;i<k;i++){let x=g.length;g[0].push(x);g.push([0,x+1],[x,x+2],[x+1])}return g}
