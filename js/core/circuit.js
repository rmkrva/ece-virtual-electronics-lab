const NS="http://www.w3.org/2000/svg";
function el(tag,attrs={},text=""){const n=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));if(text)n.textContent=text;return n}
export function buildCircuit(svg,withCap){
 svg.innerHTML="";
 const g=el("g",{fill:"none",stroke:"#314b66","stroke-width":3,"stroke-linecap":"round","stroke-linejoin":"round"});
 const paths=["M95 150 H245","M330 150 H510 H650 V245 H95 V205","M510 150 V245","M650 150 V245","M95 150 V149"];
 paths.forEach(d=>g.appendChild(el("path",{d})));
 g.appendChild(el("circle",{cx:95,cy:177,r:28,fill:"#fff"}));
 g.appendChild(el("path",{d:"M76 177 C83 158 89 158 95 177 S107 196 114 177"}));
 g.appendChild(el("path",{d:"M260 130 L260 170 L320 150 Z",fill:"#e8f1fb"}));
 g.appendChild(el("path",{d:"M330 128 V172"}));
 if(withCap){g.appendChild(el("path",{d:"M490 125 H530 M490 137 H530",stroke:"#1769aa","stroke-width":4}));}
 g.appendChild(el("path",{d:"M650 150 V166 L638 176 L662 190 L638 204 L662 218 L650 228 V245"}));
 g.appendChild(el("path",{d:"M95 245 V260 M78 260 H112 M83 268 H107 M89 276 H101"}));
 svg.appendChild(g);
 const labels=[["AC source",30,112],["D1",274,112],["Rₗ",675,195],["+ Vout −",575,125]];
 if(withCap)labels.push(["C",495,105]);
 labels.forEach(([t,x,y])=>svg.appendChild(el("text",{x,y,fill:"#17263b","font-size":17,"font-weight":700},t)));
 const particles=el("g",{id:"particles"});for(let i=0;i<8;i++)particles.appendChild(el("circle",{r:4,fill:"#f3bb36",cx:0,cy:0,opacity:0}));svg.appendChild(particles);
 return particles;
}
export function animateParticles(group,conducting,phase){
 const dots=[...group.children],route=conducting?[[95,150],[245,150],[260,150],[330,150],[510,150],[650,150],[650,245],[95,245]]:[[510,150],[650,150],[650,245],[95,245],[95,177]];
 dots.forEach((dot,i)=>{let u=(phase*1.8+i/dots.length)%1;let seg=u*(route.length-1),j=Math.min(route.length-2,Math.floor(seg)),q=seg-j;dot.setAttribute("cx",route[j][0]+(route[j+1][0]-route[j][0])*q);dot.setAttribute("cy",route[j][1]+(route[j+1][1]-route[j][1])*q);dot.setAttribute("opacity",conducting?1:.5);dot.setAttribute("fill",conducting?"#f4b82e":"#36a5d8")});
}
