export function drawScope(canvas,rows,key,color,phase=0){
 const ctx=canvas.getContext("2d"),w=canvas.width,h=canvas.height;
 ctx.clearRect(0,0,w,h);ctx.fillStyle="#0e1b2b";ctx.fillRect(0,0,w,h);
 const pad={l:42,r:12,t:12,b:24},vals=rows.map(r=>r[key]);
 let max=Math.max(1,...vals.map(Math.abs));if(key==="vout")max=Math.max(2,max*1.12);
 const min=key==="vin"?-max:0;
 ctx.strokeStyle="#26394d";ctx.lineWidth=1;
 for(let i=0;i<=8;i++){let x=pad.l+i*(w-pad.l-pad.r)/8;ctx.beginPath();ctx.moveTo(x,pad.t);ctx.lineTo(x,h-pad.b);ctx.stroke()}
 for(let i=0;i<=4;i++){let y=pad.t+i*(h-pad.t-pad.b)/4;ctx.beginPath();ctx.moveTo(pad.l,y);ctx.lineTo(w-pad.r,y);ctx.stroke()}
 const X=i=>pad.l+i/(rows.length-1)*(w-pad.l-pad.r),Y=v=>h-pad.b-(v-min)/(max-min)*(h-pad.t-pad.b);
 ctx.beginPath();ctx.strokeStyle=color;ctx.lineWidth=2.3;
 vals.forEach((v,i)=>i?ctx.lineTo(X(i),Y(v)):ctx.moveTo(X(i),Y(v)));ctx.stroke();
 const cursor=pad.l+(phase%1)*(w-pad.l-pad.r);ctx.setLineDash([5,4]);ctx.strokeStyle="#f4c34e";ctx.beginPath();ctx.moveTo(cursor,pad.t);ctx.lineTo(cursor,h-pad.b);ctx.stroke();ctx.setLineDash([]);
 ctx.fillStyle="#a9bacb";ctx.font="11px Arial";ctx.fillText("V",8,16);ctx.fillText("TIME →",w-65,h-7);
}
