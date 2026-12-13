// Santa, moon, village, snow and glitter trail (canvas). Kept apart from the music logic.
export function createScene(cv,isPlaying){

let raf;const ctx=cv.getContext('2d');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let W,H,dpr,S,bg,mobile;
const R=(a,b)=>a+Math.random()*(b-a);
const stars=[],snow=[],parts=[];
function resize(){
  dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;
  mobile=W<700;S=Math.max(.5,Math.min(1.15,W/1100));
  stars.length=0;for(let i=0;i<(mobile?110:220);i++)stars.push({x:R(0,W),y:R(0,H*.7),r:R(.3,1.4),p:R(0,6.3),s:R(.5,2)});
  snow.length=0;for(let i=0;i<(reduce?30:mobile?60:120);i++)snow.push(flake());
  buildBg();
}
function flake(){return{x:R(0,W),y:R(-H,H),r:R(.8,3),v:R(.25,1)*40,d:R(0,6.3),six:Math.random()<.18}}
// ---- static background (mountains, village) pre-rendered
function house(g,x,y,w,h,lit){
  g.fillStyle='#2a1c18';g.fillRect(x,y,w,h);
  g.fillStyle='#3a2620';for(let i=0;i<h;i+=6)g.fillRect(x,y+i,w,1);
  g.fillStyle='#E8F0FA';g.beginPath();g.moveTo(x-w*.12,y+3);g.lineTo(x+w/2,y-h*.7);g.lineTo(x+w*1.12,y+3);g.quadraticCurveTo(x+w/2,y-h*.25,x-w*.12,y+3);g.fill();
  g.fillStyle='#4a5f7e';g.fillRect(x+w*.7,y-h*.55,w*.12,h*.4);
  const win=(wx,wy,ws)=>{g.save();g.shadowColor='#F7DFA0';g.shadowBlur=14;g.fillStyle=lit?'#F7DFA0':'#8a7448';g.fillRect(wx,wy,ws,ws*1.2);g.restore()};
  win(x+w*.15,y+h*.3,w*.2);win(x+w*.62,y+h*.3,w*.2);
  g.fillStyle='#6a2a2a';g.fillRect(x+w*.42,y+h*.5,w*.16,h*.5);
  g.fillStyle='rgba(247,223,160,.9)';for(let i=0;i<=w;i+=7){g.beginPath();g.arc(x+i,y+4+Math.sin(i)*1.5,1.3,0,7);g.fill()}
}
function tree(g,x,y,h,lights){
  g.fillStyle='#0c2230';for(let k=0;k<4;k++){const w=h*.32*(1+k*.45),yy=y-h+k*h*.26;g.beginPath();g.moveTo(x,yy);g.lineTo(x-w,yy+h*.36);g.lineTo(x+w,yy+h*.36);g.fill();g.fillStyle='#d8e6f5';g.beginPath();g.moveTo(x,yy);g.lineTo(x-w*.7,yy+h*.2);g.lineTo(x+w*.7,yy+h*.2);g.fill();g.fillStyle='#0c2230'}
  if(lights){g.fillStyle='#F7DFA0';for(let i=0;i<9;i++){g.beginPath();g.arc(x+R(-h*.3,h*.3),y-h*R(.1,.85),1.4,0,7);g.fill()}}
}
function buildBg(){
  bg=document.createElement('canvas');bg.width=W*dpr;bg.height=H*dpr;const g=bg.getContext('2d');g.scale(dpr,dpr);
  const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#071321');gr.addColorStop(.6,'#0B1930');gr.addColorStop(.88,'#2a2a45');gr.addColorStop(1,'#12243B');g.fillStyle=gr;g.fillRect(0,0,W,H);
  const hz=H*.74;
  const glow=g.createLinearGradient(0,hz-H*.2,0,hz);glow.addColorStop(0,'rgba(200,100,40,0)');glow.addColorStop(1,'rgba(214,110,50,.28)');g.fillStyle=glow;g.fillRect(0,hz-H*.2,W,H*.2);
  [[.5,'#1d3050',.22],[.8,'#16253f',.15]].forEach(([ph,col,hh],li)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,hz+30);for(let x=0;x<=W;x+=12){const y=hz-H*hh*(.5+.5*Math.sin(x/W*(4+li*3)+ph*6)+.25*Math.sin(x*.013+li))-li*0;g.lineTo(x,y)}g.lineTo(W,hz+30);g.fill();
    g.strokeStyle='rgba(220,231,244,.25)';g.lineWidth=1.5;g.stroke()});
  g.fillStyle='#d6e3f3';g.beginPath();g.moveTo(0,hz);for(let x=0;x<=W;x+=20)g.lineTo(x,hz+8+Math.sin(x*.01)*6);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  const sg=g.createLinearGradient(0,hz,0,H);sg.addColorStop(0,'rgba(18,36,59,.55)');sg.addColorStop(1,'rgba(7,19,33,.9)');g.fillStyle=sg;g.fillRect(0,hz,W,H-hz);
  const n=Math.ceil(W/(mobile?90:120));
  for(let i=0;i<n;i++)tree(g,(i+.3)*W/n+R(-20,20),hz+14,R(40,70)*S*1.1,false);
  house(g,W*.03,hz+40*S,125*S,72*S,true);house(g,W*.79,hz+62*S,150*S,86*S,true);
  
  tree(g,W*.05,H*1.0,140*S,true);tree(g,W*.95,H*1.0,150*S,true);tree(g,W*.2,H*.98,90*S,true);
}
// ---- moon
function moon(){
  const x=W*(mobile?.74:.76),y=H*(mobile?.2:.22),r=Math.min(W,H)*(mobile?.14:.125);
  let g=ctx.createRadialGradient(x,y,r*.8,x,y,r*5);g.addColorStop(0,'rgba(235,243,255,.55)');g.addColorStop(.3,'rgba(205,224,255,.18)');g.addColorStop(1,'rgba(205,224,255,0)');ctx.fillStyle=g;ctx.fillRect(x-r*5,y-r*5,r*10,r*10);
  g=ctx.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);g.addColorStop(0,'#FFFFFF');g.addColorStop(1,'#DCE7F4');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
  ctx.fillStyle='rgba(120,140,175,.14)';[[-.3,-.25,.12],[.3,.15,.14],[-.1,.5,.08],[.45,-.35,.07]].forEach(([a,b,c])=>{ctx.beginPath();ctx.arc(x+a*r,y+b*r,c*r,0,7);ctx.fill()});
}
// ---- reindeer & Santa (local coords, +x = forward)
function leg(hx,hy,a,b){const kx=hx+Math.sin(a)*9,ky=hy+Math.cos(a)*9,fx=kx+Math.sin(a+b)*9,fy=ky+Math.cos(a+b)*9;ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(kx,ky);ctx.lineTo(fx,fy);ctx.stroke()}
function deer(x,y,ph,col,sc,walk){
  ctx.save();ctx.translate(x,y);ctx.scale(sc,sc);ctx.lineCap='round';ctx.lineJoin='round';
  const sw=walk?.5:.9,lift=walk?.3:1.1;
  ctx.strokeStyle=col[1];ctx.lineWidth=3;
  leg(-12,5,Math.sin(ph+Math.PI)*sw-.1,lift*.5*Math.max(0,Math.sin(ph+Math.PI)));
  leg(12,5,Math.sin(ph)*sw,lift*.5*Math.max(0,Math.sin(ph)));
  ctx.strokeStyle=col[0];ctx.lineWidth=3.4;
  leg(-10,5,Math.sin(ph)*sw-.2,-lift*.6*Math.max(0,Math.sin(ph+1)));
  leg(14,5,Math.sin(ph+Math.PI)*sw+.1,-lift*.6*Math.max(0,Math.sin(ph+Math.PI+1)));
  ctx.fillStyle=col[0];ctx.beginPath();ctx.ellipse(0,0,20,9,0,0,7);ctx.fill();
  ctx.lineWidth=7;ctx.strokeStyle=col[0];ctx.beginPath();ctx.moveTo(14,-3);ctx.lineTo(24,-14);ctx.stroke();
  ctx.beginPath();ctx.ellipse(28,-16,6,3.6,.5,0,7);ctx.fill();
  ctx.fillStyle='#D44';ctx.beginPath();ctx.arc(33,-15,1.4,0,7);ctx.fill();
  ctx.strokeStyle='#cdb28a';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(25,-19);ctx.lineTo(22,-29);ctx.moveTo(23,-24);ctx.lineTo(28,-28);ctx.moveTo(23,-27);ctx.lineTo(19,-30);ctx.stroke();
  ctx.strokeStyle=col[0];ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-19,-2);ctx.quadraticCurveTo(-24,-5,-22,-9);ctx.stroke();
  ctx.restore();
}
function sleigh(t){
  const pal=['#e2c79c','#b99a6c'];
  // reindeer (6) in a line, with reins
  const gait=t*9;
  for(let i=3;i>=0;i--){
    const x=84+i*66,bob=Math.sin(t*4.5+i*.6)*5-i*1.5,ph=gait+i*.45;
    ctx.strokeStyle='rgba(247,223,160,.75)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(8,-12+Math.sin(t*1.3)*2);
    ctx.quadraticCurveTo(x*.5,-6+bob*.4+Math.sin(t*3+i)*2,x+14,bob-2);ctx.stroke();
    deer(x,bob,ph,pal,1.15,false);
  }
  // sleigh body
  ctx.save();ctx.rotate(Math.sin(t*1.7)*.03);
  ctx.strokeStyle='#E8B96C';ctx.lineWidth=2.4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-34,22);ctx.lineTo(24,22);ctx.quadraticCurveTo(38,22,34,8);ctx.stroke();
  ctx.beginPath();ctx.moveTo(-26,22);ctx.lineTo(-24,12);ctx.moveTo(10,22);ctx.lineTo(10,12);ctx.stroke();
  ctx.fillStyle='#7a1f24';ctx.beginPath();ctx.moveTo(-34,-4);ctx.lineTo(-30,14);ctx.quadraticCurveTo(0,20,26,12);ctx.quadraticCurveTo(30,0,26,-8);ctx.lineTo(-34,-4);ctx.fill();
  ctx.strokeStyle='#E8B96C';ctx.lineWidth=1.4;ctx.stroke();
  // Santa
  ctx.fillStyle='#C23030';ctx.beginPath();ctx.ellipse(-6,-8,11,12,0,0,7);ctx.fill();
  ctx.fillStyle='#F2D2B8';ctx.beginPath();ctx.arc(-2,-24,6,0,7);ctx.fill();
  ctx.fillStyle='#F5F8FF';ctx.beginPath();ctx.ellipse(1,-19,6,6,0,0,3.2);ctx.fill();
  ctx.fillStyle='#C23030';ctx.beginPath();ctx.moveTo(-8,-26);ctx.quadraticCurveTo(-6,-38,-14,-34);ctx.quadraticCurveTo(-4,-32,6,-26);ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-14,-34,2.4,0,7);ctx.fill();ctx.fillRect(-9,-27,15,3);
  const arm=-.35+Math.sin(t*1.3)*.35+Math.max(0,Math.sin(t*.55))*.4;
  ctx.strokeStyle='#C23030';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(2,-12);ctx.lineTo(2+Math.cos(arm)*15,-12+Math.sin(arm+.9)*10);ctx.stroke();
  ctx.restore();
}
// ---- flight
let fl=null,wait=.6,pTime=0,prevT=performance.now();
function spawn(){
  const dir=Math.random()<.5?1:-1,a=dir>0?-120:W+120,b=dir>0?W+120:-120;
  fl={dir,t:0,dur:R(6,22),w:R(-.8,.8),p:[{x:a,y:R(H*.3,H*.5)},{x:(a+b)/2+R(-W*.2,W*.2),y:R(H*.02,H*.5)},{x:b,y:R(H*.08,H*.4)}]};
}
function bez(f,u){const[p0,p1,p2]=f.p,k=1-u;return{x:k*k*p0.x+2*k*u*p1.x+u*u*p2.x,y:k*k*p0.y+2*k*u*p1.y+u*u*p2.y}}
const COLS=['247,223,160','232,185,108','245,248,255','170,200,255','255,240,200'];
function emit(x,y,n,spread){for(let i=0;i<n;i++)parts.push({x:x+R(-spread,spread),y:y+R(-spread,spread*1.6),vx:R(-8,8),vy:R(2,18),l:0,m:R(1.4,3.4),r:R(.5,2.4),c:COLS[Math.random()*5|0],tw:R(0,6)})}
// ---- playing mode: gifts + walking reindeer
let mode=0,gifts=[];for(let i=0;i<3;i++)gifts.push({x:R(.08,.92),y:R(.3,.55),s:R(9,13),p:R(0,6),c:['#A83232','#E8B96C','#3d6a9a','#d8e6f5'][i%4],r:['#E8B96C','#A83232','#F5F8FF','#E8B96C'][i%4],rot:R(-.4,.4)});
function gift(g,t){const y=g.y*H+Math.sin(t*.9+g.p)*8,x=g.x*W+Math.sin(t*.5+g.p)*6,s=g.s*S*1.2;
  ctx.save();ctx.globalAlpha=mode*.9;ctx.translate(x,y);ctx.rotate(g.rot+Math.sin(t*.7+g.p)*.1);ctx.shadowColor='rgba(247,223,160,.5)';ctx.shadowBlur=12;
  ctx.fillStyle=g.c;ctx.fillRect(-s/2,-s/2,s,s);ctx.shadowBlur=0;ctx.fillStyle=g.r;ctx.fillRect(-s*.07,-s/2,s*.14,s);ctx.fillRect(-s/2,-s*.07,s,s*.14);
  ctx.fillStyle=g.c;ctx.fillRect(-s*.56,-s*.68,s*1.12,s*.18);ctx.fillStyle=g.r;ctx.fillRect(-s*.07,-s*.68,s*.14,s*.18);ctx.beginPath();ctx.arc(-s*.15,-s*.78,s*.14,0,7);ctx.arc(s*.15,-s*.78,s*.14,0,7);ctx.fill();ctx.restore()}
function sixflake(x,y,r,a){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.strokeStyle='rgba(245,248,255,.85)';ctx.lineWidth=.8;ctx.beginPath();for(let i=0;i<6;i++){ctx.rotate(Math.PI/3);ctx.moveTo(0,0);ctx.lineTo(0,r*2.2);ctx.moveTo(0,r*1.3);ctx.lineTo(r*.7,r*1.9);ctx.moveTo(0,r*1.3);ctx.lineTo(-r*.7,r*1.9)}ctx.stroke();ctx.restore()}
// ---- main loop
let T=0;
function frame(now){
  const dt=Math.min(.05,(now-prevT)/1000);prevT=now;T+=dt;
  mode+=((isPlaying()?1:0)-mode)*Math.min(1,dt*1.6);
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.drawImage(bg,0,0,W,H);
  ctx.save();ctx.globalAlpha=1;
  for(const s of stars){const a=.35+.65*Math.abs(Math.sin(T*s.s+s.p));ctx.fillStyle=`rgba(245,248,255,${a})`;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,7);ctx.fill()}
  ctx.restore();
  moon();
  // soft clouds near moon
  ctx.fillStyle='rgba(220,231,244,.05)';for(let i=0;i<5;i++){ctx.beginPath();ctx.ellipse(((T*6+i*W*.28)%(W+300))-150,H*(.12+i*.07),130*S,24*S,0,0,7);ctx.fill()}
  if(!reduce){
    if(!fl){wait-=dt;if(wait<=0)spawn()}
    else{
      fl.t+=dt;const u=fl.t/fl.dur,e=Math.min(1,u+fl.w*Math.sin(6.2832*u)/6.2832),pos=bez(fl,e),pn=bez(fl,Math.min(1,e+.01));
      const ang=Math.atan2(pn.y-pos.y,(pn.x-pos.x)*fl.dir)*.7;
      const s=S*1.05,c=Math.cos(ang),sn=Math.sin(ang);
      const bobx=Math.sin(fl.t*1.4)*6,boby=Math.sin(fl.t*2.1)*7;
      const x=pos.x+bobx,y=pos.y+boby;
      // emit trail from tail & along team
      const tx=x+fl.dir*(c*-40*s-sn*14*s),ty=y+(sn*-40*s*1+c*14*s);
      emit(tx,ty,mobile?3:5,4*s);
      ctx.save();ctx.translate(x,y);ctx.scale(fl.dir,1);ctx.rotate(ang);ctx.scale(s,s);
      const g=ctx.createRadialGradient(40,0,5,40,0,170);g.addColorStop(0,'rgba(247,223,160,.16)');g.addColorStop(1,'rgba(247,223,160,0)');ctx.fillStyle=g;ctx.fillRect(-120,-170,520,340);
      ctx.globalAlpha=Math.min(1,u*12,(1-u)*12);sleigh(fl.t);ctx.restore();
      if(u>=1){fl=null;wait=R(1,6)}
    }
  }
  // trail particles
  ctx.globalCompositeOperation='lighter';
  for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.l+=dt;if(p.l>p.m){parts.splice(i,1);continue}
    p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.99;const k=1-p.l/p.m,a=k*k*(.6+.4*Math.sin(T*9+p.tw));
    ctx.fillStyle=`rgba(${p.c},${a})`;ctx.beginPath();ctx.arc(p.x,p.y,p.r*(.4+k),0,7);ctx.fill();
    if(p.r>1.9&&a>.3){ctx.strokeStyle=`rgba(${p.c},${a*.6})`;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(p.x-p.r*3,p.y);ctx.lineTo(p.x+p.r*3,p.y);ctx.moveTo(p.x,p.y-p.r*3);ctx.lineTo(p.x,p.y+p.r*3);ctx.stroke()}}
  ctx.globalCompositeOperation='source-over';
  // snow
  for(const f of snow){f.y+=f.v*dt*(.6+f.r/3);f.x+=Math.sin(T*.7+f.d)*14*dt;if(f.y>H+5){f.y=-5;f.x=R(0,W)}
    if(f.six&&mode>.05)sixflake(f.x,f.y,f.r*1.6,T*.3+f.d);else{ctx.fillStyle=`rgba(245,248,255,${.5+f.r/6})`;ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,7);ctx.fill()}}
  if(mode>.02){
    for(let i=0;i<14;i++){const x=(i*173+T*(8+i))%W,y=(i*97+T*(14+i%4*3))%H;ctx.fillStyle=`rgba(247,223,160,${.45*mode*Math.abs(Math.sin(T+i))})`;ctx.beginPath();ctx.arc(x,y,1.8,0,7);ctx.fill()}
    gifts.forEach(g=>gift(g,T));
    // small walking reindeer on the snow
    const wx=((T*28)%(W+160))-80,wy=H*.93;ctx.save();ctx.globalAlpha=mode;deer(wx,wy+Math.sin(T*7)*1.2,T*5,['#d9bd92','#a88a60'],1.25*S+.35,true);ctx.restore();
  }
  raf=requestAnimationFrame(frame);
}

addEventListener('resize',resize);resize();raf=requestAnimationFrame(frame);
return()=>{cancelAnimationFrame(raf);removeEventListener('resize',resize)}
}
