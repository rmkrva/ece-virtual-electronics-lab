export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export const mean=a=>a.reduce((s,x)=>s+x,0)/(a.length||1);
export const rms=a=>Math.sqrt(a.reduce((s,x)=>s+x*x,0)/(a.length||1));
export const fmt=(x,n=2)=>Number.isFinite(x)?x.toFixed(n):"—";
