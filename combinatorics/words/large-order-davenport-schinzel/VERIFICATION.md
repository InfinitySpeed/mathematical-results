# Verification

Exact replay: independent streaming run counts vs literal merged position lists matched for each pair: 250 random skeletons, 374,920 pair projections, alphabet sizes 3–256, 40 actual expanded random words (236,380 letters), complete pair verification and length bound; all deterministic diagonal words n=2..40 tested directly, plus deterministic skeleton n=2..128 (all matches) and independent base-four exhaustive 46,080 order/orientation choices with optimum max4. Random sample max run 90–111 on m256, mean17.27; numerical samples do not establish asymptotic threshold, analytic proof above does.

Run individual JavaScript blocks using Node.js. Blocks are independent; top-level return expressions are wrapped in a function for standalone execution.

# Reproducibility JavaScript (standalone; no dependencies)

```js

const revWord=W=>[...W].reverse();
function cross(A,B){if(A.length===1){return [A[0],B[0]]}let h=A.length/2,a=A.slice(0,h),b=A.slice(h),c=B.slice(0,h),d=B.slice(h);return [...cross(a,c),...revWord(cross(a,d)),...cross(b,d),...revWord(cross(b,c))]}
function firstOrder(w,S){let set=new Set(S),seen=new Set;for(let a of w)if(set.has(a))seen.add(a);return [...seen]}
function adaptCross(A,B,lastA,lastB){const U=cross(A,B),M=new Map;let x=firstOrder(U,A),y=firstOrder(U,B);x.forEach((v,i)=>M.set(v,lastA[i]));y.forEach((v,i)=>M.set(v,lastB[i]));return U.map(v=>M.get(v))}
function full(S){if(S.length===2)return S.slice();let h=S.length/2,A=S.slice(0,h),B=S.slice(h),U=full(A),V=full(B),firstA=firstOrder(revWord(U),A),firstB=firstOrder(revWord(V),B);return [...U,...V,...adaptCross(A,B,firstA,firstB)]}
function rs(w,n){let r=Array.from({length:n},()=>new Uint32Array(n)),last=new Int32Array(n*n).fill(-1);for(let a of w)for(let b=0;b<n;b++)if(b!==a){let i=Math.min(a,b),j=Math.max(a,b),z=i*n+j;if(last[z]!==a){last[z]=a;r[i][j]++}}return r}
function stats(w,n){let r=rs(w,n),max=0,tot=0,counts={};for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let v=r[i][j];max=Math.max(max,v);tot+=v;counts[v]=(counts[v]||0)+1}return{n,max,tot,counts}}
function literal(w,n){let pos=Array.from({length:n},()=>[]);w.forEach((v,i)=>pos[v].push(i));let r=Array.from({length:n},()=>new Uint32Array(n));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let i=0,j=0,last=-1,c=0;while(i<pos[a].length||j<pos[b].length){let x;if(j>=pos[b].length||i<pos[a].length&&pos[a][i]<pos[b][j]){x=a;i++}else{x=b;j++}if(x!==last){last=x;c++}}r[a][b]=c}return r}
function verify(w,n){let seen=new Set;for(let i=0;i<w.length;i+=2){let a=w[i],b=w[i+1],p=Math.min(a,b)*n+Math.max(a,b);if(a===b||seen.has(p))throw Error("pair");seen.add(p)}if(seen.size!==n*(n-1)/2)throw Error("missing");let a=rs(w,n),b=literal(w,n);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(a[i][j]!==b[i][j])throw Error("projection");return stats(w,n)}

function reverseOrder(W,S){return firstOrder(revWord(W),S)}
function remap(W,A,B,desiredA,desiredB){let M=new Map;let x=firstOrder(W,A),y=firstOrder(W,B);(desiredA||x).forEach((v,i)=>M.set(x[i],v));(desiredB||y).forEach((v,i)=>M.set(y[i],v));return W.map(x=>M.get(x))}
function rect(A,B){
 if(A.length===1||B.length===1){let w=[];for(let a of A)for(let b of B)w.push(a,b);return w}
 const h=Math.floor(A.length/2),k=Math.floor(B.length/2),a=A.slice(0,h),b=A.slice(h),c=B.slice(0,k),d=B.slice(k);
 let U=rect(a,c),V=remap(rect(a,d),a,d,reverseOrder(U,a),null);
 let X=remap(rect(b,d),b,d,null,reverseOrder(V,d));
 let Y=remap(rect(b,c),b,c,reverseOrder(X,b),reverseOrder(U,c));
 return [...U,...V,...X,...Y];
}
const tiny4=[0,1,1,2,2,0,0,3,2,3,3,1];
function allPairs(S){
 if(S.length<2)return [];if(S.length===2)return S.slice();if(S.length===3)return [S[0],S[1],S[1],S[2],S[2],S[0]];if(S.length===4)return tiny4.map(x=>S[x]);
 let h=Math.floor(S.length/2),A=S.slice(0,h),B=S.slice(h),U=allPairs(A),V=allPairs(B),W=remap(rect(A,B),A,B,reverseOrder(U,A),reverseOrder(V,B));return [...U,...V,...W];
}

let seed=987654321;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
function shuffle(S){let A=S.slice();for(let i=A.length-1;i>0;i--){let j=rand(i+1);[A[i],A[j]]=[A[j],A[i]]}return A}
function randomRect(A,B){if(A.length===1||B.length===1){let w=[];for(let a of A)for(let b of B)w.push(a,b);return w}A=shuffle(A);B=shuffle(B);let h=A.length>>1,k=B.length>>1,a=A.slice(0,h),b=A.slice(h),c=B.slice(0,k),d=B.slice(k);return [...randomRect(a,c),...randomRect(a,d),...randomRect(b,d),...randomRect(b,c)]}
function randomFull(S){if(S.length<2)return [];if(S.length===2)return S.slice();let h=S.length>>1,A=S.slice(0,h),B=S.slice(h);return [...randomFull(A),...randomFull(B),...randomRect(A,B)]}
function expand(w,n,s){const r=rs(w,n);let result=[];for(let k=0;k<w.length;k+=2){let x=w[k],y=w[k+1],v=r[Math.min(x,y)][Math.max(x,y)];if(v>s+1)throw Error("cannot expand");let len=2+2*Math.floor((s+1-v)/2);for(let j=0;j<len;j++){let a=j%2?y:x;if(result.at(-1)!==a)result.push(a)}}return result}

let totals=[],checks=0,pairs=0,expanded=0,wordlen=0;
for(let n of [3,4,5,7,8,11,16,23,32,47,64,95,128,256]){
 let max=0,total=0,minmax=1e9,trial=n>=128?5:20;
 for(let i=0;i<trial;i++){let w=randomFull([...Array(n).keys()]),t=verify(w,n);max=Math.max(max,t.max);minmax=Math.min(minmax,t.max);total+=t.tot;checks++;pairs+=n*(n-1)/2;
 if(n<=47&&i<4){let s=Math.max(n,t.max),W=expand(w,n,s),r=literal(W,n),N=n*(n-1)/2;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(r[a][b]>s+1)throw Error("expanded invalid");for(let k=1;k<W.length;k++)if(W[k]===W[k-1])throw Error("repeat");if(W.length<N*(s+1)-t.tot+1)throw Error("lower bound");expanded++;wordlen+=W.length}
 }
 totals.push({n,trial,minmax,max,meanRun:total/(trial*n*(n-1)/2)})
}
let exact=[];
for(let n=2;n<=40;n++){let w=allPairs([...Array(n).keys()]);let t=verify(w,n),W=expand(w,n,n),N=n*(n-1)/2,r=literal(W,n);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(r[i][j]>n+1)throw Error("det diagonal invalid");if(W.length<N*(n+1)-t.tot+1)throw Error("det lower invalid");exact.push({n,len:W.length,upper:n*N+1,max:t.max,tot:t.tot})}
console.log(JSON.stringify({totals,checks,pairs,expanded,wordlen,exact}));
for(let n=2;n<=128;n++){let t=verify(allPairs([...Array(n).keys()]),n);if(t.max>n+1)throw Error("max");}

```

Results:
{"totals":[{"n":3,"trial":20,"minmax":4,"max":4,"meanRun":3.6666666666666665},{"n":4,"trial":20,"minmax":6,"max":6,"meanRun":4.5},{"n":5,"trial":20,"minmax":7,"max":8,"meanRun":5.24},{"n":7,"trial":20,"minmax":8,"max":11,"meanRun":6.152380952380953},{"n":8,"trial":20,"minmax":9,"max":12,"meanRun":6.453571428571428},{"n":11,"trial":20,"minmax":12,"max":15,"meanRun":7.47},{"n":16,"trial":20,"minmax":15,"max":19,"meanRun":8.48125},{"n":23,"trial":20,"minmax":20,"max":28,"meanRun":9.635375494071146},{"n":32,"trial":20,"minmax":27,"max":32,"meanRun":10.578024193548387},{"n":47,"trial":20,"minmax":32,"max":46,"meanRun":11.842321924144311},{"n":64,"trial":20,"minmax":39,"max":56,"meanRun":12.774627976190477},{"n":95,"trial":20,"minmax":52,"max":70,"meanRun":14.096416573348264},{"n":128,"trial":5,"minmax":61,"max":71,"meanRun":15.00834153543307},{"n":256,"trial":5,"minmax":90,"max":111,"meanRun":17.274129901960784}],"checks":250,"pairs":374920,"expanded":40,"wordlen":236380,"exact":[{"n":2,"len":2,"upper":3,"max":2,"tot":2},{"n":3,"len":6,"upper":10,"max":3,"tot":8},{"n":4,"len":14,"upper":25,"max":4,"tot":20},{"n":5,"len":26,"upper":51,"max":6,"tot":47},{"n":6,"len":48,"upper":91,"max":7,"tot":75},{"n":7,"len":84,"upper":148,"max":7,"tot":113},{"n":8,"len":124,"upper":225,"max":8,"tot":159},{"n":9,"len":186,"upper":325,"max":10,"tot":224},{"n":10,"len":262,"upper":451,"max":10,"tot":294},{"n":11,"len":366,"upper":606,"max":11,"tot":373},{"n":12,"len":484,"upper":793,"max":12,"tot":460},{"n":13,"len":644,"upper":1015,"max":13,"tot":563},{"n":14,"len":814,"upper":1275,"max":14,"tot":669},{"n":15,"len":1034,"upper":1576,"max":15,"tot":795},{"n":16,"len":1262,"upper":1921,"max":16,"tot":925},{"n":17,"len":1572,"upper":2313,"max":16,"tot":1082},{"n":18,"len":1870,"upper":2755,"max":16,"tot":1238},{"n":19,"len":2268,"upper":3250,"max":18,"tot":1414},{"n":20,"len":2654,"upper":3801,"max":18,"tot":1595},{"n":21,"len":3144,"upper":4411,"max":19,"tot":1799},{"n":22,"len":3630,"upper":5083,"max":20,"tot":2002},{"n":23,"len":4228,"upper":5820,"max":23,"tot":2230},{"n":24,"len":4808,"upper":6625,"max":24,"tot":2459},{"n":25,"len":5550,"upper":7501,"max":23,"tot":2716},{"n":26,"len":6252,"upper":8451,"max":24,"tot":2966},{"n":27,"len":7112,"upper":9478,"max":27,"tot":3243},{"n":28,"len":7952,"upper":10585,"max":28,"tot":3520},{"n":29,"len":8956,"upper":11775,"max":24,"tot":3839},{"n":30,"len":9934,"upper":13051,"max":25,"tot":4139},{"n":31,"len":11116,"upper":14416,"max":31,"tot":4483},{"n":32,"len":12194,"upper":15873,"max":32,"tot":4809},{"n":33,"len":13608,"upper":17425,"max":32,"tot":5182},{"n":34,"len":14840,"upper":19075,"max":32,"tot":5538},{"n":35,"len":16436,"upper":20826,"max":32,"tot":5926},{"n":36,"len":17840,"upper":22681,"max":32,"tot":6309},{"n":37,"len":19628,"upper":24643,"max":32,"tot":6738},{"n":38,"len":21228,"upper":26715,"max":33,"tot":7154},{"n":39,"len":23208,"upper":28900,"max":35,"tot":7607},{"n":40,"len":24998,"upper":31201,"max":36,"tot":8050}]}

Base4 exhaustive {"cnt":46080,"best":4,"bestSum":20,"witness":[0,1,1,2,2,0,0,3,2,3,3,1],"stats":{"n":4,"max":4,"tot":20,"counts":{"2":1,"3":2,"4":3}}}
Deterministic skeleton [{"n":2,"max":2,"tot":2,"w":[0,1]},{"n":3,"max":3,"tot":8,"w":[0,1,1,2,2,0]},{"n":4,"max":4,"tot":20,"w":[0,1,1,2,2,0,0,3,2,3,3,1]},{"n":5,"max":6,"tot":47,"w":[0,1,2,3,3,4,4,2,1,2,1,4,1,3,0,3,0,4,0,2]},{"n":6,"max":7,"tot":75,"w":[0,1,1,2,2,0,3,4,4,5,5,3,0,3,0,5,0,4,2,4,2,5,1,5,1,4,1,3,2,3]},{"n":7,"max":7,"tot":113,"w":[0,1,1,2,2,0,3,4,4,5,5,3,3,6,5,6,6,4,0,4,0,6,0,5,0,3,2,3,2,5,1,5,1,3,1,6,1,4,2,4,2,6]},{"n":8,"max":8,"tot":159},{"n":9,"max":10,"tot":224},{"n":10,"max":10,"tot":294},{"n":11,"max":11,"tot":373},{"n":12,"max":12,"tot":460},{"n":13,"max":13,"tot":563},{"n":14,"max":14,"tot":669},{"n":15,"max":15,"tot":795},{"n":16,"max":16,"tot":925},{"n":32,"max":32,"tot":4809},{"n":48,"max":48,"tot":12273},{"n":64,"max":64,"tot":23585},{"n":80,"max":76,"tot":38872},{"n":96,"max":96,"tot":58765},{"n":112,"max":106,"tot":82793},{"n":128,"max":128,"tot":111569}]
