window.createEpisode=T=>{
 const {K,W,H,TAU,smooth,mix,draw,pathShape,circle,stroke,curve,dot,spark,stage,backdrop,finalGlint}=T;
 const B=stage(19041),R=K.rng(704),D=8.8,impact=2.8;
 const core=pathShape(110,110,g=>circle(g,55,55,29),{seed:705,feather:5,brightness:218,shade:.3});
 const seeds=Array.from({length:68},(_,i)=>{const a=i*2.399963,rad=32+Math.sqrt(i/68)*100;return {a,rad,x:Math.cos(a)*rad,y:Math.sin(a)*rad,born:2.8+R()*1.68,dx:90+R()*215,dy:-80-R()*230,phase:R()*TAU,sz:.70+R()*.5};});
 // The destination is an original constellation shaped like a loose ascending arc.
 function seed(g,x,y,a,scale,alpha){g.save();g.translate(x,y);g.rotate(a);g.scale(scale,scale);
  stroke(g,[[0,11],[0,-1]],.85,alpha*.83);for(let n=0;n<7;n++){const b=-Math.PI*.94+n*Math.PI*.88/6;stroke(g,[[0,-1],[Math.cos(b)*12,-1+Math.sin(b)*12]],.65,alpha*.7);}
  dot(g,B.optics,0,-1,1.25,alpha*.8);g.restore();}
 function render(g,t){
  const reveal=smooth(impact,impact+.2,t);backdrop(g,B,t,reveal,reveal*.82);
  const sway=Math.sin(t*1.7)*12+Math.sin(t*4.1)*3,headX=326+sway,headY=421+Math.sin(t*1.6)*4;
  curve(g,u=>[350-17*u+(headX-333)*u*u,776-(776-headY)*u],3.8,.82,64);
  curve(g,u=>[339-75*Math.sin(Math.PI*u)*u,695-102*u],2.0,.62);
  curve(g,u=>[344+77*Math.sin(Math.PI*u)*u,718-88*u],1.8,.59);
  draw(g,core,headX,headY,1,0);
  for(let i=0;i<seeds.length;i++){const p=seeds[i],age=t-p.born;
   const sx=headX+p.x,sy=headY+p.y*.88;
   if(age<0){stroke(g,[[headX,headY],[sx,sy]],.68,.42);seed(g,sx,sy,p.a+Math.PI/2,p.sz,.84);}
   else {const life=2.8, q=T.clamp(age/life),f=T.easeOut(q),wave=Math.sin(age*3+p.phase)*30*q;
    const targetX=392+(i%8)*37,targetY=196+(i%8)*16+Math.sin(i*.85)*46;
    const flyX=sx+p.dx*f+wave,flyY=sy+p.dy*f+Math.sin(age*3+p.phase)*18*q;
    const settle=smooth(.62,1,q),x=mix(flyX,targetX,settle),y=mix(flyY,targetY,settle);
    const a=1-smooth(2.5,3.3,age);seed(g,x,y,p.a+age*.85,p.sz*(1-.4*q),a);
    if(q>.45)spark(g,B.optics,x,y,1.1+p.sz*1.6,smooth(.45,.9,q)*(.65+.35*Math.sin(t*2+p.phase)));
   }
  }
  const constellation=smooth(5.6,6.5,t);for(let i=0;i<7;i++){const x=402+i*36,y=190+i*16+Math.sin(i*.85)*46;spark(g,B.optics,x,y,3.1,constellation);if(i>0){const px=402+(i-1)*36,py=190+(i-1)*16+Math.sin((i-1)*.85)*46;stroke(g,[[px,py],[x,y]],.6,constellation*.25);}}
  finalGlint(g,B.optics,t,D,618,285);
 }
 return {title:'Make a Wish',duration:D,impact,render};
};
