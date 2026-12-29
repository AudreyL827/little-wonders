window.createEpisode=T=>{
 const {K,TAU,smooth,mix,pathShape,draw,stroke,curve,dot,spark,stage,backdrop,finalGlint}=T,B=stage(19041),D=8.5,impact=2.72;
 const match=pathShape(90,380,g=>{g.moveTo(33,73);g.lineTo(56,73);g.lineTo(54,343);g.lineTo(36,343);g.closePath();g.moveTo(45,22);g.bezierCurveTo(12,27,17,83,45,87);g.bezierCurveTo(75,83,77,27,45,22);g.closePath();},{seed:1801,brightness:211,feather:3.8,shade:.3,orientation:'brush'});
 const flame=pathShape(190,270,g=>{g.moveTo(96,19);g.bezierCurveTo(116,58,74,81,122,117);g.bezierCurveTo(166,151,169,196,135,226);g.bezierCurveTo(90,266,39,234,34,191);g.bezierCurveTo(30,154,44,120,71,98);g.bezierCurveTo(67,139,96,137,89,108);g.bezierCurveTo(72,78,96,48,96,19);g.closePath();},{seed:1802,brightness:244,feather:8,halo:13,smoothness:.82});
 const R=K.rng(1803),flies=Array.from({length:68},(_,i)=>({born:3.3+R()*1.35,a:R()*TAU,dist:55+R()*250,phase:R()*TAU,r:.6+R()*2.6}));
 function render(g,t){
  const reveal=smooth(impact,impact+.18,t);backdrop(g,B,t,reveal,.12+.88*reveal,.20*(1-reveal));
  const swing=smooth(.4,2.4,t),rot=mix(-.82,.05,swing)+T.K.CONTACT.damped(t-impact)*.04;
  const x=mix(205,360,swing),y=mix(764,650,swing),fA=smooth(impact,impact+.33,t)*(1-smooth(4.8,6.0,t));
  draw(g,match,x,y,1,rot);
  const flameX=x+Math.sin(rot)*153,flameY=y-Math.cos(rot)*153-74;
  draw(g,flame,flameX,flameY,fA,Math.sin(t*4.7)*.045,.91+.09*Math.sin(t*5.3),.94+.09*Math.sin(t*4.6));
  for(const p of flies){const dt=t-p.born;if(dt<0)continue;const q=T.clamp(dt/3.3),d=p.dist*T.easeOut(q),px=flameX+Math.cos(p.a)*d+Math.sin(t*2+p.phase)*12*q,py=flameY+Math.sin(p.a)*d*.65-95*q+Math.cos(t*1.9+p.phase)*13*q;
   const a=smooth(0,.18,dt)*(1-smooth(3.0,4.15,dt))*(.56+.44*Math.sin(t*2.4+p.phase)**2);dot(g,B.optics,px,py,p.r,a);if(p.r>2.6)spark(g,B.optics,px,py,p.r*.85,a*.8);}
  finalGlint(g,B.optics,t,D,flameX+80,flameY-72);
 }
 return {title:'A Little Light',duration:D,impact,render};
};
