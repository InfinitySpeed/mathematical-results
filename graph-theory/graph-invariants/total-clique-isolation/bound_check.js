// Diagnostic numerical stresses of explicit inequalities; theorem proof uses analytic monotonic estimates.
let cases=0,minimumMargin=Infinity;
for(let j=0;j<50;j++){let D=10**(6+j/6),L=Math.log(D),eps=10*Math.sqrt(L/D),Delta=D*(1+eps);
let low=L-2*Math.log(L)-3,upper=Math.log(2*D)+1+Math.log(2*D)/(2*D);
let Dh=(1-1/(D*D))*(Math.log(Delta)-2*Math.log(Math.log(Delta))-3)/(1+eps)-1/D;
if(Dh<low-1||upper<low||eps>.04||10*L**1.5/Math.sqrt(D)+(L+D)/(D*D)>=1)throw Error("explicit inequality");
minimumMargin=Math.min(minimumMargin,Dh-(low-1));cases++}
let middle=0;
for(let l=2;l<=20;l++)for(let k=2;k<=30;k++){let h=l>>1,r0=2/(k+2*l),rT=5/(3*(k+l)+Math.ceil(3*l/2));let diff=5*(k+2*l)-2*(3*(k+l)+Math.ceil(3*l/2));if((diff>0)!==(k<2*h))throw Error("middle ratio");middle++}
let out={cases,minimumMargin,middle};if(typeof console!=="undefined")console.log(out);else globalThis.result=out;
