window.createEpisode=T=>{
 const {K,TAU,smooth,mix,pathShape,draw,stroke,curve,dot,spark,stage,backdrop,finalGlint}=T,B=stage(19041),D=9.1,impact=3.2;
 const left=pathShape(270,270,g=>{g.moveTo(252,62);g.bezierCurveTo(194,26,117,32,37,52);g.lineTo(37,209);g.bezierCurveTo(120,183,195,191,252,226);g.closePath();},{seed:1501,brightness:232,feather:5,shade:.44,orientation:'brush'});
 const right=pathShape(270,270,g=>{g.moveTo(18,62);g.bezierCurveTo(76,26,153,32,233,52);g.lineTo(233,209);g.bezierCurveTo(150,183,75,191,18,226);g.closePath();},{seed:1502,brightness:241,feather:5,shade:.35,orientation:'brush'});
 const cover=pathShape(530,245,g=>{g.moveTo(36,37);g.bezierCurveTo(141,12,200,31,265,72);g.bezierCurveTo(332,31,391,12,494,37);g.lineTo(494,207);g.bezierCurveTo(388,181,323,204,265,230);g.bezierCurveTo(205,204,142,181,36,207);g.closePath();},{seed:1503,brightness:177,feather:5,shade:.8,orientation:'brush'});
 const wing=pathShape(88,105,g=>{g.moveTo(74,52);g.bezierCurveTo(26,0,9,24,11,47);g.bezierCurveTo(12,73,41,69,47,67);g.bezierCurveTo(14,92,39,106,56,86);g.bezierCurveTo(68,76,72,67,74,52);g.closePath();},{seed:1504,brightness:241,feather:2.1,halo:3.4,shade:.2});
 const R=K.rng(1505),butterflies=Array.from({length:14},(_,i)=>({born:impact+i*.16,x:360+(R()-.5)*80,y:626,dx:(R()-.5)*520,dy:-220-R()*330,phase:R()*TAU,size:.30+R()*.35}));
 function butterfly(g,x,y,phase,size,alpha){const flap=.20+.80*Math.abs(Math.sin(phase)),rot=Math.sin(phase*.27)*.26;
  g.save();g.translate(x,y);g.rotate(rot);g.scale(size,size);draw(g,wing,-32*flap,0,alpha,0,flap,1);draw(g,wing,32*flap,0,alpha,0,-flap,1);stroke(g,[[0,-18],[0,19]],2,alpha);stroke(g,[[0,-14],[-9,-26]],1,alpha*.7);stroke(g,[[0,-14],[9,-26]],1,alpha*.7);g.restore();}
 function render(g,t){
  const reveal=smooth(impact,impact+.35,t);backdrop(g,B,t,.75+.25*reveal,.45+.55*reveal);
  const open=smooth(.25,2.1,t),bookY=658+Math.sin(t*1.2)*3;
  draw(g,cover,360,bookY+14,1,0,.32+.68*open,1);
  draw(g,left,360-117*open,bookY,1,0,.25+.75*open,1);
  draw(g,right,360+117*open,bookY,1,0,.25+.75*open,1);
  if(open>.5){for(let i=0;i<7;i++){const y=bookY-67+i*18;curve(g,u=>[145+u*190,y+12*u*u],.75,open*.24,22);curve(g,u=>[385+u*185,y+12*(1-u)**2],.75,open*.24,22);}}
  const flip=smooth(2.15,2.65,t)*(1-smooth(2.8,3.18,t));if(flip>.001)draw(g,right,360+67*flip,bookY-20*flip,.9,flip*-.18,.10+.9*Math.abs(Math.cos(flip*Math.PI*.85)),1);
  for(const p of butterflies){const dt=t-p.born;if(dt<0)continue;const q=T.clamp(dt/3.9),a=smooth(0,.2,dt)*(1-smooth(3.4,4.4,dt));const x=p.x+p.dx*T.easeOut(q)+Math.sin(dt*4+p.phase)*25*q,y=p.y+p.dy*T.easeOut(q)+Math.sin(dt*3.2+p.phase)*12;
    butterfly(g,x,y,dt*10+p.phase,p.size*(.8+.2*q),a);if(q>.18)dot(g,B.optics,x-12*Math.sin(dt*4),y+18,1.3,a*.52);}
  finalGlint(g,B.optics,t,D,380,330);
 }
 return {title:'Between the Pages',duration:D,impact,render};
};
