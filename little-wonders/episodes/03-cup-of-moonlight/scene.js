window.createEpisode=T=>{
 const {K,smooth,mix,pathShape,draw,stroke,curve,dot,spark,ring,stage,backdrop,finalGlint}=T,B=stage(19041),D=8.6,impact=3.35;
 const cup=pathShape(350,280,g=>{g.moveTo(44,70);g.bezierCurveTo(41,170,82,226,165,228);g.bezierCurveTo(246,229,290,167,293,70);g.bezierCurveTo(270,48,65,48,44,70);g.closePath();},{seed:441,feather:8,brightness:224,shade:.85,halo:7,orientation:'brush'});
 const handle=pathShape(150,150,g=>{g.moveTo(19,35);g.bezierCurveTo(128,5,141,113,25,118);g.lineTo(24,97);g.bezierCurveTo(103,91,105,39,25,57);g.closePath();},{seed:442,feather:4,brightness:228,shade:.45});
 const saucer=pathShape(450,95,g=>{g.ellipse(225,48,191,22,0,0,Math.PI*2);},{seed:444,feather:5,brightness:205,shade:.74,orientation:'brush'});
 const moon=pathShape(320,320,g=>{g.moveTo(214,43);g.bezierCurveTo(99,43,51,129,67,212);g.bezierCurveTo(88,300,196,303,264,229);g.bezierCurveTo(186,246,123,201,126,129);g.bezierCurveTo(126,90,158,53,214,43);g.closePath();},{seed:449,feather:9,brightness:244,halo:11,smoothness:.8});
 const R=K.rng(447),steam=Array.from({length:95},()=>({f:R(),drift:(R()-.5)*44,phase:R()*6.28,r:.6+R()*1.7}));
 function render(g,t){
  const reveal=smooth(impact,impact+.35,t);backdrop(g,B,t,.58+.42*reveal,.55+.4*reveal);
  const cupY=638+Math.sin(t*1.35)*2.4;
  draw(g,saucer,360,766,.72);draw(g,handle,525,cupY-10,.92);draw(g,cup,345,cupY,1);
  ring(g,339,cupY-69,115,17,.48,2.1);ring(g,339,cupY-65,105,12,.28,1.2);
  // Steam spirals grow from the cup, then converge into the rising lunar silhouette.
  const moonA=smooth(3.35,4.5,t),moonY=346-34*smooth(4.5,6.3,t)+Math.sin(t*1.4)*5;
  for(let j=0;j<4;j++)curve(g,u=>{const v=u*(1-.38*moonA),y=cupY-86-v*312;return[339+Math.sin(v*7.8-t*2.1+j*.36)*48*v+(j-1.5)*15*(1-v),y]},1.5,(.22+.1*Math.sin(t*1.8+j))*(1-.85*moonA),60);
  for(const p of steam){let q=(p.f+t*.26)%1,x=340+Math.sin(q*8-t*1.9+p.phase*.2)*46*q+p.drift*q,y=cupY-83-q*315;
   const a=Math.sin(Math.PI*q)*.5*(1-.72*moonA);dot(g,B.optics,x,y,p.r,a);if(reveal>0&&q>.7)spark(g,B.optics,x,y,1.6,a*reveal);}
  draw(g,moon,370,moonY,moonA,Math.sin(t*1.1)*.035,.9+.1*moonA);
  for(let i=0;i<9;i++){const a=i*2.399+t*.12;const f=smooth(3.6,4.6,t);spark(g,B.optics,370+Math.cos(a)*(110+i*8),moonY+Math.sin(a)*(110+i*8),1.7+(i%3)*.65,f*(.4+.6*Math.sin(t*1.3+i)**2));}
  finalGlint(g,B.optics,t,D,469,moonY+26);
 }
 return {title:'A Cup of Moonlight',duration:D,impact,render};
};
