function present(){
 const gold=silk(-60,-65,60,55,'#8a451d','#fff5bc','#d99648','#fff3bc','#b76827');
 paint('M-55 -98 Q-30 -83 0 -61 Q32 -83 55 -98',null,gold,1.45);
 const loop=new Path2D();loop.ellipse(0,-52,8,13,0,0,Math.PI*2);
 paint(loop,null,gold,4);
 const heart=new Path2D('M0 80 C-15 64 -86 23 -86 -20 C-86 -69 -31 -82 0 -44 C31 -82 86 -69 86 -20 C86 23 15 64 0 80Z');
 paint(heart,silk(-57,-52,46,70,'#ffb2c4','#f83778','#860435','#f9406f','#ffb8aa'),gold,4);
 c.shadowBlur=0;c.save();c.clip(heart);
 const outline=[[-87,-20],[-57,-69],[0,-44],[56,-69],[86,-19],[63,28],[0,80],[-63,28]];
 const inner=[[-53,-14],[-38,-41],[0,-22],[38,-41],[53,-14],[37,18],[0,44],[-37,18]];
 for(let i=0;i<8;i++){
  let j=(i+1)%8;
  paint('M'+outline[i]+'L'+inner[i]+'L'+outline[j]+'Z',i%2?'#fff9d967':'#59002067');
  paint('M'+inner[i]+'L'+inner[j]+'L'+outline[j]+'Z',i%2?'#69043442':'#ffeff64f')
 }
 c.restore();c.lineCap='round';
 paint('M-71 -23Q-66 -54 -39 -52',null,'#fff5eda8',4);
 c.globalCompositeOperation='lighter';
 crown(-61,-44,10,c.globalAlpha*(.75+.25*Math.cos(t*3)));
 crown(48,38,6,c.globalAlpha*.75)
}
