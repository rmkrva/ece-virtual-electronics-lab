import {simulateRectifier} from "./experiments/rectifier.js";
import {drawScope} from "./core/draw.js";
import {buildCircuit,animateParticles} from "./core/circuit.js";
import {fmt} from "./core/math.js";
const $=id=>document.getElementById(id);
let mode="hwr",running=true,phase=0,last=performance.now(),data,particles;
function params(){return {peak:+$("vin").value,frequency:+$("freq").value,resistance:+$("resistance").value,capacitance:+$("capacitance").value*1e-6,diodeDrop:+$("diodeDrop").value,speed:+$("speed").value}}
function labels(){let p=params();$("vinVal").textContent=p.peak+" V";$("freqVal").textContent=p.frequency+" Hz";$("resVal").textContent=p.resistance>=1000?(p.resistance/1000)+" kΩ":p.resistance+" Ω";$("capVal").textContent=(p.capacitance*1e6)+" µF";$("dropVal").textContent=p.diodeDrop.toFixed(1)+" V";$("speedVal").textContent=p.speed.toFixed(2)+"×"}
function compute(){data=simulateRectifier(params(),mode);const m=data.metrics;$("avgV").textContent=fmt(m.average)+" V";$("rmsV").textContent=fmt(m.rms)+" V";$("peakV").textContent=fmt(m.peak)+" V";$("rippleV").textContent=fmt(m.ripple,3)+" V";$("loadI").textContent=fmt(m.loadCurrent*1000)+" mA";$("rippleFactor").textContent=fmt(m.rippleFactor*100)+" %";draw()}
function draw(){if(!data)return;drawScope($("inputScope"),data.rows,"vin","#35a6e2",phase);drawScope($("outputScope"),data.rows,"vout","#31d39a",phase)}
function setup(){particles=buildCircuit($("circuitSvg"),mode==="hwr-c");$("capControl").style.display=mode==="hwr-c"?"inline-block":"none";compute()}
function animate(now){let dt=Math.min(.05,(now-last)/1000);last=now;if(running){phase+=dt*params().frequency*params().speed/2;let idx=Math.floor((phase%1)*data.rows.length),sample=data.rows[idx];animateParticles(particles,sample.conducting,phase);$("diodeState").textContent="D1 · "+(sample.conducting?"FORWARD":"REVERSE");$("currentState").textContent="Current · "+(sample.conducting?"SOURCE → LOAD":mode==="hwr-c"?"CAPACITOR → LOAD":"≈ 0 A");$("capacitorState").textContent=mode==="hwr-c"?"Capacitor · "+(sample.conducting?"CHARGING":"DISCHARGING"):"Capacitor · Not connected";$("scopeReadout").textContent="Vout: "+fmt(sample.vout)+" V";draw();}requestAnimationFrame(animate)}
$("experimentSelect").addEventListener("change",e=>{mode=e.target.value;setup()});
["vin","freq","resistance","capacitance","diodeDrop"].forEach(id=>$(id).addEventListener("input",()=>{labels();compute()}));
$("speed").addEventListener("input",labels);
$("runBtn").addEventListener("click",()=>{running=!running;$("runBtn").textContent=running?"Ⅱ Pause":"▶ Run";$("runStatus").textContent=running?"Simulation running":"Simulation paused"});
$("stepBtn").addEventListener("click",()=>{running=false;phase+=.5;compute();$("runBtn").textContent="▶ Run";$("runStatus").textContent="Stepped"});
$("resetBtn").addEventListener("click",()=>{["12","50","1000","1000","0.7","1"].forEach((v,i)=>$(["vin","freq","resistance","capacitance","diodeDrop","speed"][i]).value=v);phase=0;running=true;labels();setup();$("runBtn").textContent="Ⅱ Pause";$("runStatus").textContent="Simulation reset"});
$("fullscreenBtn").addEventListener("click",()=>document.documentElement.requestFullscreen?.());
document.querySelectorAll(".nav-item:not(:disabled)").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".nav-item").forEach(x=>x.classList.remove("active"));b.classList.add("active")}));
labels();setup();requestAnimationFrame(animate);
