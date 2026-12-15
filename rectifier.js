import {mean,rms} from "../core/math.js";
export function simulateRectifier(p,mode,cycles=5,pointsPerCycle=700){
  const total=cycles*pointsPerCycle,dt=1/(p.frequency*pointsPerCycle);
  const omega=2*Math.PI*p.frequency;
  let vc=0,rows=[];
  for(let i=0;i<total;i++){
    const t=i*dt,vin=p.peak*Math.sin(omega*t),available=vin-p.diodeDrop;
    let conducting=false;
    if(available>vc && vin>0){vc=available;conducting=true;}
    else if(mode==="hwr-c") vc*=Math.exp(-dt/(p.resistance*p.capacitance));
    else vc=Math.max(0,available);
    const vout=mode==="hwr-c"?Math.max(0,vc):Math.max(0,available);
    rows.push({t,vin,vout,conducting,vc});
  }
  const steady=rows.slice(-2*pointsPerCycle);
  const out=steady.map(x=>x.vout),peak=Math.max(...out),min=Math.min(...out),avg=mean(out),vrms=rms(out);
  const ripple=peak-min,acRms=Math.sqrt(Math.max(0,vrms*vrms-avg*avg));
  return {rows,metrics:{average:avg,rms:vrms,peak,ripple,loadCurrent:avg/p.resistance,rippleFactor:avg?acRms/avg:0}};
}
