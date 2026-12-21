document.querySelectorAll('canvas').forEach((canvas,steel)=>{
 const c=canvas.getContext('2d'),pi=Math.PI,{sin,cos}=Math;
 let angle=steel?.55:-.35;
 function render(){
 c.resetTransform();c.clearRect(0,0,850,470);c.translate(425,225);
 const shadow=c.createRadialGradient(0,0,0,0,0,1);shadow.addColorStop(0,'#000d');shadow.addColorStop(1,'#0000');c.save();c.translate(0,steel?150:193);c.scale(steel?380:212,36);c.fillStyle=shadow;c.fillRect(-1,-1,2,2);c.restore();
 const a=cos(angle),b=sin(angle);
 if(steel){
 const bars=[];
 for(let j=-2;j<=2;j++)for(let i=0;i<5-Math.abs(j);i++){
 let z=(i-(4-Math.abs(j))/2)*47,y=j*41;
 bars.push({x:-b*z,y:y*.96+.28*a*z,d:a*z*.96-y*.28});
 }
 bars.sort((u,v)=>u.d-v.d).forEach(({x,y})=>{
 c.save();c.translate(x,y);c.rotate(Math.atan2(.28*b,a));
 const scale=Math.hypot(a,.28*b),L=310*scale,R=22*Math.abs(.96*b);
 const grad=c.createLinearGradient(0,-22,0,22);
 ['#666b71','#e9e9e9','#848990','#464b52','#15171b','#585a60'].forEach((s,i)=>grad.addColorStop(i/5,s));
 c.fillStyle=grad;c.beginPath();c.ellipse(0,0,L+R,22,0,0,2*pi);c.fill();c.fillRect(-L,-22,L*2,44);
 for(let x=-L;x<L-8*scale;x+=24*scale){
 for(const k of [0,3]){
 c.beginPath();c.moveTo(x+k,-21);c.quadraticCurveTo(x+18*scale+k,-5,x+k,21);c.strokeStyle=k?'#ffffff70':'#111722cc';c.lineWidth=k?2:5;c.stroke()}
 }
 c.fillStyle='#97999b';c.strokeStyle='#d8d9dc';c.beginPath();c.ellipse(L*Math.sign(b),0,Math.max(R,.1),22,0,0,2*pi);c.fill();c.stroke();c.restore()
 });
 }else{
 function face(u,v,w,depth,side){
 if(u<=0)return;
 c.save();c.transform(u,.19*v,0,.982,-depth*v,depth*.19*u);
 c.beginPath();c.moveTo(-w,-186);c.quadraticCurveTo(0,-173,w,-186);c.quadraticCurveTo(w+10,0,w,186);c.quadraticCurveTo(0,179,-w,186);c.quadraticCurveTo(-w-10,0,-w,-186);c.clip();
 c.fillStyle='#eee9dc';c.fillRect(-160,-200,320,400);c.fillStyle='#12274b';c.fillRect(-160,40,320,160);c.fillStyle='#ca3427';c.fillRect(-160,-13,320,53);
 c.textAlign='center';c.font='bold 36px display,Arial';
 if(!side){
 for(let i=-5;i<=5;i++){c.save();c.translate(0,-86);c.rotate(i*.29);c.beginPath();c.moveTo(-7,-24);c.lineTo(0,-70);c.lineTo(7,-24);c.fill();c.restore()}
 c.beginPath();c.arc(0,-86,24,pi,2*pi);c.fill();c.fillStyle='#12274b';c.fillText('NAGARJUNA',0,-28,220);c.fillStyle='white';c.fillText('C E M E N T',0,25,210);
 }else{c.save();c.rotate(-pi/2);c.fillStyle='#12274b';c.font='bold 24px display';c.fillText('NAGARJUNA',96,9,135);c.fillStyle='white';c.fillText('CEMENT',-109,9);c.restore()}
 const shade=c.createLinearGradient(-w,0,w,0);['#15131488','#0001','#fff2','#0001','#0006'].forEach((s,i)=>shade.addColorStop(i/4,s));c.fillStyle=shade;c.fillRect(-160,-200,320,400);
 for(let i=-185;i<186;i+=4){c.fillStyle='#0001';c.fillRect(-160,i,320,1)}
 c.restore()
 }
 c.fillStyle='#bcb6ab';c.beginPath();for(let [x,z] of [[-130,-58],[130,-58],[130,58],[-130,58]])c.lineTo(a*x-b*z,-181+.19*(b*x+a*z));c.fill();
 face(a,b,130,58,false);face(-a,-b,130,58,false);face(-b,a,58,130,true);face(b,-a,58,130,true);
 }
 }
 function turn(delta){angle+=delta;render()}
 let start=null;
 canvas.onpointerdown=e=>{start=e.clientX;canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(start!==null){turn((e.clientX-start)*.016);start=e.clientX}};
 canvas.onlostpointercapture=()=>start=null;
 canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn(e.key==='ArrowRight'?.28:-.28)}};
 canvas.parentNode.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>turn(i?.48:-.48));
 render();document.fonts.ready.then(render);
});
