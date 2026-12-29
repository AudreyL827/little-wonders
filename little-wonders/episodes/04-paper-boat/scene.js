window.createEpisode=T=>{
 const {K,W,TAU,smooth,mix,pathShape,polygon,draw,stroke,curve,dot,spark,ring,stage,backdrop,finalGlint}=T,B=stage(19041),D=9,impact=3.15;
 // Three paper folds use different brightness, giving the silhouette depth.
 const hull=pathShape(440,245,g=>polygon(g,[[24,95],[416,95],[320,193],[121,193]]),{seed:1221,brightness:218,feather:5,shade:.84,orientation:'brush'});
 const sail=pathShape(440,245,g=>polygon(g,[[82,104],[212,23],[352,105],[236,162]]),{seed:1222,brightness:240,feather:4,shade:.28,halo:5});
 const fold=pathShape(440,245,g=>polygon(g,[[24,95],[236,162],[416,95],[321,193],[121,193]]),{seed:1223,brightness:225,feather:4,shade:.86});
 const R=K.rng(1224),water=Array.from({length:78},()=>({x:25+R()*670,y:655+R()*218,w:5+R()*25,p:R()*TAU}));
 function boat(g,x,y,rot,a=1){draw(g,hull,x,y,a,rot);draw(g,sail,x,y,a,rot);draw(g,fold,x,y,a*.88,rot);}
 function render(g,t){
  const reveal=smooth(impact,impact+.17,t);backdrop(g,B,t,reveal,reveal*.8);
  const wave=Math.sin(t*2.0)*9,boatX=345+Math.sin(t*.85)*25+35*smooth(4.5,7.7,t),boatY=569+wave,rot=Math.sin(t*1.5)*.047+T.K.CONTACT.damped(t-impact)*.035;
  for(let i=0;i<9;i++){const yy=640+i*27;curve(g,u=>[u*W,yy+Math.sin(u*TAU*2.7+t*1.25+i*.6)*(5+i*.5)],1.1,.17+reveal*.12,75);}
  g.save();g.translate(0,2*650);g.scale(1,-.45);boat(g,boatX,boatY+794,rot,.11);g.restore();
  boat(g,boatX,boatY,rot);
  // A droplet falls into the water beside the boat and sends expanding rings across it.
  if(t<impact){const q=smooth(.55,impact,t),y=mix(110,652,q);curve(g,u=>[505,y-46*(1-u)],1.5,q*.32,10);dot(g,B.optics,505,y,3.1,q*.8);}
  else {const d=t-impact;for(let j=0;j<4;j++){const a=d-j*.24;if(a>0&&a<2.7)ring(g,505,650,12+a*140,4+a*30,(1-a/2.7)*.67,1.1);}for(let i=0;i<17;i++){const a=i*2.399;const age=d;if(age<.52){const x=505+Math.cos(a)*age*75,y=650-Math.abs(Math.sin(a))*age*110+125*age*age;dot(g,B.optics,x,y,1.8,(1-age/.52));}}}
  for(const p of water){const y=p.y+Math.sin(t*1.1+p.p)*2,x=p.x+Math.sin(t*.8+p.p)*5;stroke(g,[[x-p.w*.5,y],[x+p.w*.5,y]],.65,reveal*.2*(.5+.5*Math.sin(t*2+p.p)**2));if(p.w>28)spark(g,B.optics,x,y,2.0,reveal*.65);}
  finalGlint(g,B.optics,t,D,557,721);
 }
 return {title:'A Paper Boat’s Journey',duration:D,impact,render};
};
