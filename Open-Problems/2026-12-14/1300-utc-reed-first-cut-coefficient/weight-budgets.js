const A=[[0,1],[2,3],[0,4],[1,4],[4,2],[4,3],[2,5],[3,5],[5,0],[5,1],[0,6],[2,6],[6,1],[6,3]];
const B=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)if(j-i===1)B.push([j,i]);else if(j-i>=3)B.push([i,j]);
function c(ar){
 const m=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)if(!ar.some(a=>(a[0]===i&&a[1]===j)||(a[0]===j&&a[1]===i)))m.push([i,j]);
 const o=[];for(let k=1;k<127;k++)o.push([ar.filter(([i,j])=>(k>>i&1)&&!(k>>j&1)),m.filter(([i,j])=>(k>>i&1)!==(k>>j&1))]);
 return o;
}
function best(w,O){let F=1,H=0;for(const [a,b] of O){let f=0,h=0;for(const [i,j] of a)f+=w[i]*w[j];for(const [i,j] of b)h+=w[i]*w[j];if(!f&&!h)return [0,1];if(h&&(H===0||f*H<F*h)){F=f;H=h;}}return [F,H];}
const O=[c(A),c(B)];
for(let t=0;t<2;t++)for(let n=7;n<=28;n++){
 let record=[0,1],w=null, count=0;function rec(s,m,W){if(m===1){const U=[...W,s];const [f,h]=best(U,O[t]);if(f*record[1]>h*record[0]){record=[f,h];w=U;}count++;return;}for(let j=1;j<=s-m+1;j++)rec(s-j,m-1,[...W,j]);}
 rec(n,7,[]); console.log(JSON.stringify({t,n,record,w,count}));if(record[0]*2>record[1]&&n>=25)break;
}
