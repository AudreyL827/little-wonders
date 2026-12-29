window.createEpisode=T=>{
 const {K,TAU,smooth,mix,pathShape,draw,stroke,curve,dot,spark,ring,stage,backdrop,finalGlint}=T,B=stage(19041),D=9.2,impact=3.05;
 const body=pathShape(490,240,g=>{g.moveTo(35,60);g.bezierCurveTo(35,20,455,20,455,60);g.lineTo(455,169);g.bezierCurveTo(455,221,35,221,35,169);g.closePath();},{seed:1601,brightness:213,feather:8,shade:.8,orientation:'brush',halo:5});
 const top=pathShape(490,140,g=>g.ellipse(245,70,210,44,0,0,TAU),{seed:1602,brightness:237,feather:6,shade:.32,orientation:'brush'});
 const dancer=pathShape(330,410,g=>{
   g.moveTo(166,29);g.arc(166,42,22,0,TAU);
   g.moveTo(158,58);g.bezierCurveTo(136,92,140,122,144,145);g.bezierCurveTo(105,157,86,185,55,217);g.bezierCurveTo(115,239,209,239,277,216);g.bezierCurveTo(250,186,211,158,185,145);g.bezierCurveTo(188,119,191,88,174,58);g.closePath();
   g.moveTo(146,88);g.bezierCurveTo(94,79,57,41,48,27);g.lineTo(39,36);g.bezierCurveTo(66,82,97,101,143,113);g.closePath();
   g.moveTo(184,89);g.bezierCurveTo(221,80,252,46,267,24);g.lineTo(277,30);g.bezierCurveTo(255,75,225,104,187,111);g.closePath();
   g.moveTo(157,228);g.lineTo(170,228);g.lineTo(168,351);g.lineTo(181,368);g.lineTo(158,368);g.closePath();
   g.moveTo(183,227);g.lineTo(195,227);g.bezierCurveTo(198,273,235,298,247,314);g.lineTo(239,323);g.bezierCurveTo(206,300,178,276,183,227);g.closePath();
 },{seed:1604,brightness:243,feather:3.4,shade:.42,halo:5,smoothness:.72});
 function render(g,t){
  const reveal=smooth(impact,impact+.24,t);backdrop(g,B,t,.5+.5*reveal,.4+.6*reveal);
  const turn=smooth(.35,2.8,t),spin=(t-impact)*2.3,ready=smooth(2.55,3.2,t),sx=Math.cos(Math.max(0,spin));
  draw(g,body,360,694);draw(g,top,360,611);
  ring(g,360,611,191,37,.45,1.25);ring(g,360,728,203,36,.25,1.4);
  const keyAngle=turn*TAU*1.4;
  stroke(g,[[578,680],[626,680]],5.5,.78);ring(g,632+9*Math.cos(keyAngle),680,18*Math.abs(Math.cos(keyAngle))+.9,20,.78,3);ring(g,632-9*Math.cos(keyAngle),680,18*Math.abs(Math.sin(keyAngle))+.9,20,.78,3);
  const dy=428+Math.sin(t*1.4)*3+T.K.CONTACT.damped(t-impact)*3;
  draw(g,dancer,360,dy,ready,Math.sin(spin)*.02,Math.sign(sx)*(.30+.70*Math.abs(sx)),1);
  for(let k=0;k<5;k++){const a=(t*2.2+k*TAU/5);const b=ready;curve(g,u=>{const q=a-u*1.1;return[360+Math.cos(q)*(104+u*22),490+Math.sin(q)*30-u*16]},1.1,b*.35,28);spark(g,B.optics,360+Math.cos(a)*104,490+Math.sin(a)*30,3.0,b);}
  for(let i=0;i<22;i++){const a=i*2.4+t*.44,p=clamp01((t-impact-i*.047)/2.3);if(p<=0)continue;const x=360+Math.cos(a)*(70+p*190),y=500+Math.sin(a)*45-p*260;dot(g,B.optics,x,y,1.2,ready*(1-p)*.9);}
  finalGlint(g,B.optics,t,D,360,323);
 }
 function clamp01(x){return Math.max(0,Math.min(1,x))}
 return {title:'The Midnight Music Box',duration:D,impact,render};
};
