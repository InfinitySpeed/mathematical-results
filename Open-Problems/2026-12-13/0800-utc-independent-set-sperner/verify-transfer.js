
function choose(n,k){
 if(k<0||k>n)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z;
}
function layer(n,k){return choose(n-k+1,k);}
function widthFromRanks(n){let out={maximum:0n,ranks:[]};for(let k=0;k<=Math.ceil(n/2);k++){
 let v=layer(n,k);if(v>out.maximum){out.maximum=v;out.ranks=[k];}else if(v===out.maximum)out.ranks.push(k);
}return out;}
const a=widthFromRanks(37),b=widthFromRanks(38),c=widthFromRanks(39);
if(!a.ranks.includes(10)||!b.ranks.includes(11)||!c.ranks.includes(11)||a.maximum!==13123110n||b.maximum!==21474180n||c.maximum!==a.maximum+b.maximum||c.maximum!==34597290n)throw Error('P39 transfer identity failed');
console.log(JSON.stringify({parentOrders:[37,38],parentModes:[10,11],parentWidths:[String(a.maximum),String(b.maximum)],targetOrder:39,targetMode:11,targetWidth:String(c.maximum)}));
