
const B=[[0,27,28,23,22,19],[27,31,14,12,12,21],[28,14,5,8,10,15],[23,12,8,7,8,12],[22,12,10,8,7,10],[19,21,15,12,10,9]];
const rows=B.map(r=>r.reduce((n,x)=>n+x,0));
const pos=Array(11).fill(0), neg=Array(11).fill(0);
for(let i=0;i<6;i++)for(let j=0;j<6;j++){pos[j-i+5]+=B[i][j];neg[i+j]+=B[i][j];}
const p=314159265n,P=p+1n,R=100000000n,M=360n,D=1000000n,N=541n;
const jlo=4116282877675156884492n,jden=1266637395197952000000n;
const threshold=process.argv[2]==="3255"?3255n:3260n,c=threshold===3255n?1510805n:1509646n;
const z=1512021n, compared=1512060n;
const lq=(t)=>N*N*p*p*D*D*1000n > 3n*threshold*(t*M*R)**2n;
const uq=(t)=>N*N*P*P*D*D*jden < 3n*jlo*(t*M*R)**2n;
const a=Math.max(...rows),b=Math.max(...pos),g=Math.max(...neg);
if(rows.reduce((z,x)=>z+x,0)!==541||a!==119||b!==67||g!==87)throw Error('line mass');
if(!lq(c)||!uq(z)||!uq(compared))throw Error('endpoint arithmetic');
if(!(119n*c*360n<120n*D*N))throw Error('line budget at chosen scale');
console.log({lineMax:[a,b,g],lower:String(c),upper:String(z),units:"millionths",targetEnergyNumerator:String(threshold)});
