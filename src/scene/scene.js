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
function glowWin(g,x,y,w,h){g.save();g.shadowColor='rgba(255,190,90,.9)';g.shadowBlur=16;const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,'#FFE9A8');q.addColorStop(1,'#F2A94A');g.fillStyle=q;g.fillRect(x,y,w,h);g.restore();g.fillStyle='#3a2316';g.fillRect(x+w/2-.7,y,1.4,h);g.fillRect(x,y+h/2-.7,w,1.4);g.fillStyle='#EEF4FF';g.fillRect(x-1.5,y+h,w+3,2.5);g.fillStyle='#3a2316';g.fillRect(x-1,y-1.5,w+2,1.5)}
function house(g,x,y,w,h){
  const pool=g.createRadialGradient(x+w/2,y+h,2,x+w/2,y+h,w*.9);pool.addColorStop(0,'rgba(255,190,90,.38)');pool.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=pool;g.fillRect(x-w*.5,y+h-w*.3,w*2,w*.9);
  const rh=h*.85;
  g.fillStyle='#6b3a2c';g.fillRect(x+w*.7,y-rh*.78,w*.13,rh*.5);g.fillStyle='#EEF4FF';g.fillRect(x+w*.68,y-rh*.82,w*.17,w*.04);
  const lg=g.createLinearGradient(0,y,0,y+h);lg.addColorStop(0,'#6a432a');lg.addColorStop(1,'#2e1a10');g.fillStyle=lg;g.fillRect(x,y,w,h);
  g.fillStyle='rgba(0,0,0,.3)';for(let i=1;i<7;i++)g.fillRect(x,y+i*h/7,w,1.2);
  g.fillStyle='#2b2230';g.beginPath();g.moveTo(x-w*.1,y+3);g.lineTo(x+w/2,y-rh);g.lineTo(x+w*1.1,y+3);g.fill();
  const sg=g.createLinearGradient(x,y-rh,x+w,y);sg.addColorStop(0,'#FFFFFF');sg.addColorStop(1,'#BFD1EA');g.fillStyle=sg;
  g.beginPath();g.moveTo(x-w*.15,y+6);g.quadraticCurveTo(x+w*.12,y-rh*.2,x+w/2,y-rh-5);g.quadraticCurveTo(x+w*.88,y-rh*.2,x+w*1.15,y+6);
  const n=9;for(let i=n;i>=0;i--){const px=x-w*.15+(w*1.3)*i/n;g.quadraticCurveTo(px+w*.07,y+6+(i%2?w*.05:w*.015),px,y+5)}g.closePath();g.fill();
  g.fillStyle='rgba(225,240,255,.9)';for(let i=0;i<14;i++){const px=x-w*.1+i*w*1.2/13,l=3+((i*7)%5)*w*.012+2;g.beginPath();g.moveTo(px-1.4,y+6);g.lineTo(px+1.4,y+6);g.lineTo(px,y+6+l);g.fill()}
  const cols=['#FFD27A','#FF6B5A','#FFFFFF','#7CC8FF'];for(let i=0;i<=12;i++){const t=i/12,px=x-w*.1+w*1.2*t,py=y+8+Math.sin(t*Math.PI*6)*1.5;g.save();g.shadowColor=cols[i%4];g.shadowBlur=7;g.fillStyle=cols[i%4];g.beginPath();g.arc(px,py,1.4,0,7);g.fill();g.restore()}
  const ww=w*.2,wh=h*.34;glowWin(g,x+w*.13,y+h*.28,ww,wh);glowWin(g,x+w*.67,y+h*.28,ww,wh);
  const dw=w*.2,dh=h*.5,dx=x+w*.4;g.fillStyle='#7a2b25';g.beginPath();g.moveTo(dx,y+h);g.lineTo(dx,y+h-dh+dw/2);g.arc(dx+dw/2,y+h-dh+dw/2,dw/2,Math.PI,0);g.lineTo(dx+dw,y+h);g.fill();
  g.save();g.shadowColor='rgba(255,190,90,.8)';g.shadowBlur=10;g.strokeStyle='#2f7a4a';g.lineWidth=2.4;g.beginPath();g.arc(dx+dw/2,y+h-dh+dw*.5,dw*.26,0,7);g.stroke();g.restore();g.fillStyle='#D43A3A';g.beginPath();g.arc(dx+dw/2,y+h-dh+dw*.76,1.8,0,7);g.fill();
  g.fillStyle='#EAF2FF';g.beginPath();g.moveTo(x-w*.1,y+h+3);g.quadraticCurveTo(x+w*.25,y+h-h*.1,x+w*.5,y+h+2);g.quadraticCurveTo(x+w*.8,y+h-h*.08,x+w*1.1,y+h+3);g.lineTo(x+w*1.1,y+h+8);g.lineTo(x-w*.1,y+h+8);g.fill();
}
function church(g,x,y,s){g.fillStyle='#4a3326';g.fillRect(x-7*s,y-34*s,14*s,34*s);g.fillStyle='#2b2230';g.beginPath();g.moveTo(x-9*s,y-33*s);g.lineTo(x,y-78*s);g.lineTo(x+9*s,y-33*s);g.fill();g.fillStyle='#EEF4FF';g.beginPath();g.moveTo(x-4.5*s,y-55*s);g.lineTo(x,y-78*s);g.lineTo(x+4.5*s,y-55*s);g.fill();g.save();g.shadowColor='#FFD27A';g.shadowBlur=10;g.fillStyle='#FFE0A0';g.fillRect(x-2*s,y-26*s,4*s,9*s);g.restore()}
function tree(g,x,y,h,lights){
  const T=5,w0=h*.3,step=h*.8/T;g.fillStyle='#2b1a10';g.fillRect(x-h*.025,y-h*.1,h*.05,h*.1);
  for(let k=0;k<T;k++){const by=y-h*.08-k*step*.78,ty=by-step*1.6,wk=w0*(1-k*.17);
    const gr=g.createLinearGradient(x-wk,0,x+wk,0);gr.addColorStop(0,'#07202a');gr.addColorStop(.55,'#0e3640');gr.addColorStop(1,'#16505a');g.fillStyle=gr;g.beginPath();g.moveTo(x,ty);g.lineTo(x-wk,by);g.quadraticCurveTo(x,by+step*.18,x+wk,by);g.closePath();g.fill();
    const my=ty+(by-ty)*.5;g.fillStyle='#EAF2FF';g.beginPath();g.moveTo(x,ty);g.lineTo(x-wk*.52,my);g.quadraticCurveTo(x-wk*.33,my+h*.03,x-wk*.16,my);g.quadraticCurveTo(x,my+h*.04,x+wk*.16,my);g.quadraticCurveTo(x+wk*.33,my+h*.03,x+wk*.52,my);g.closePath();g.fill();
    if(lights){const c=['#FFD27A','#FF6B5A','#FFFFFF','#7CC8FF'];for(let j=0;j<5;j++){const px=x-wk*.9+j*wk*1.8/4,py=by-Math.abs(j-2)*step*.1+step*.04;g.save();g.shadowColor=c[(j+k)%4];g.shadowBlur=8;g.fillStyle=c[(j+k)%4];g.beginPath();g.arc(px,py,Math.max(1.2,h*.011),0,7);g.fill();g.restore()}}}
  if(lights){const sy=y-h*.08-(T-1)*step*.78-step*1.6;g.save();g.shadowColor='#FFE9A8';g.shadowBlur=14;g.fillStyle='#FFE9A8';g.beginPath();for(let i=0;i<10;i++){const r=i%2?h*.018:h*.045,a=i*Math.PI/5-Math.PI/2;g.lineTo(x+Math.cos(a)*r,sy+Math.sin(a)*r)}g.fill();g.restore()}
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
  church(g,W*.62,hz+16*S,1.5*S);[[.27,.9],[.4,.8],[.5,.7],[.72,.85]].forEach(([p,sc])=>house(g,W*p,hz+10*S,62*S*sc,38*S*sc));for(const p of [.34,.47,.66,.76])tree(g,W*p,hz+36*S,95*S,true);house(g,W*.02,hz+54*S,150*S,86*S);house(g,W*.8,hz+72*S,170*S,98*S);
  
  tree(g,W*.012,H*1.03,260*S,true);tree(g,W*.99,H*1.03,280*S,true);tree(g,W*.93,H*1.01,170*S,true);tree(g,W*.15,H*1.0,150*S,true);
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
