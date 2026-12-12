/* A river crossing. The static layers are cached at the device pixel ratio. */
const RiverArt=(()=>{
 const pi=Math.PI;
 // A hand-drawn pair of pixel whales, visible only when the water is tapped.
 const glyph=[
  '   +++   +++',
  '  +   + +   +',
  '      + +',
  '       +',
  '    ########',
  '  ############    ##   ##',
  ' ##############   ### ###',
  ' ################  #####',
  '###@##############  ###',
  '##########%###########',
  '##++#####%%%#########',
  ' +++++++++%%#######',
  '   ++++++++++++'
 ];
 let pair=null;
 function whale(ctx,x,y,s,t,dark){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  const color={'#':dark?'#82d9c8':'#146075','+':dark?'#fcfff2':'#ffffff','@':dark?'#123444':'#ffe899','%':dark?'#3ea294':'#1c8393'};
  for(let i=0;i<glyph.length;i++)for(let j=0;j<glyph[i].length;j++){
   const ch=glyph[i][j];if(ch===' ')continue;
   ctx.fillStyle=color[ch];ctx.fillRect(j-12,i-13+(i<4?Math.sin(t*4)*.7:0),1.06,1.06);
  }
  ctx.fillStyle=dark?'#89b7b9':'#8fc2bf';ctx.fillRect(-10,.2,18,.53);
  ctx.restore();
 }
 function seed(s){return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)}
 function fit(el){
  const {width:w,height:h}=el.getBoundingClientRect();
  if(!w||!h)return;
  const r=Math.min(2,window.devicePixelRatio||1);
  const a=Math.round(w*r),b=Math.round(h*r);
  if(el.width!==a)el.width=a;
  if(el.height!==b)el.height=b;
  return [a,b];
 }
 function panorama(px,py,dark){
  const W=px/py*240,S=py/240,H=174,mid=W*.46,R=Math.min(W*.154,246),D=H-47;
  const sunX=mid+.50*R,rand=seed(704);
  const land=document.createElement('canvas');
  land.width=px;land.height=py;
  const g=land.getContext('2d');
  g.scale(S,S);
  const col=(d,n)=>dark?n:d;
  const ink=col('#175058','#85c5c6'), steel=col('#357372','#599da6');
  const paint=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
  const line=(x,y,u,v,c,r=1)=>{g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle=c;g.lineWidth=r;g.stroke()};
  const circle=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,2*pi);g.fill()};
  const poly=(pts,c)=>{g.beginPath();for(const [x,y] of pts)g.lineTo(x,y);g.closePath();g.fillStyle=c;g.fill()};
  const grad=(a,b,...c)=>{let l=g.createLinearGradient(0,a,0,b);c.forEach((v,i)=>l.addColorStop(i/(c.length-1),v));return l};
  paint(0,0,W,H,grad(0,H,col('#fcfdfb00','#0e1a2200'),col('#e9f4f2','#193349'),col('#cce8e0','#344f64')));
  const glow=g.createRadialGradient(sunX,86,20,sunX,86,262);
  glow.addColorStop(0,col('#ffe0b6','#f3c77836'));glow.addColorStop(1,col('#fff5d400','#f3c77800'));
  paint(0,0,W,H,glow);
  g.save();g.globalCompositeOperation='destination-in';
  paint(0,0,W,H,grad(0,47,'#ffffff00','#fff'));g.restore();
  if(dark)for(let i=0;i<W/10;i++)circle(rand()*W,rand()*103,rand()*.9+.2,'#d7fbfdb0');
  circle(sunX,85,34,col(grad(51,119,'#f77c4a','#ffb46f'),'#ffedbc'));
  if(dark)circle(sunX+11,77,29,'#253c4a');
  for(let i=0;i<W/26;i++){
   let x=rand()*W,y=35+rand()*77;
   g.fillStyle=col('#ffffffe6','#96c0d918');
   g.beginPath();g.ellipse(x,y,rand()*52+12,.35+rand()*1.25,0,0,pi*2);g.fill();
  }
  for(let k=0;k<2;k++){
   let pts=[[0,H]];
   for(let x=0;x<W+4;x+=3){
    const y=114+k*17+10*Math.sin(x/79+1.6*k)+4*Math.cos(x/27)+4*Math.cos(x/14+k)+rand()*3;
    pts.push([x,y]);
   }
   pts.push([W,H]);
   poly(pts,col(k?'#b4d7cf':'#cfe6df',k?'#284457':'#375973'));
  }
  function buildings(k,base,tones){
   for(let x=-30;x<W;){
    const u=x/W,wt=Math.min(1,Math.abs((u-.46)*4.2));
    const area=.22+.78*wt*(.7+.3*Math.cos(23*u+1));
    const w=7+rand()*(12+9*k),h=(k?15:24)+rand()**1.5*area*(k?80:92);
    const y=base-h,c=tones[Math.floor(rand()*tones.length)],edge=col('#38565a22','#04162339');
    paint(x,y,w,h,c);
    paint(x,y,w*.27,h,edge);
    if(rand()>.36)paint(x+w*.16,y-3,w*.58,4,c);
    if(h>60&&rand()>.65)line(x+w*.32,y-11,x+w*.32,y,c,1);
    if(k){
     let style=rand();
     if(style<.34)for(let j=y+3;j<base;j+=5)paint(x+2,j,w-4,1.3,edge);
     else if(style<.64)for(let j=x+3;j<x+w-1;j+=4)paint(j,y+2,1.5,h-2,edge);
     else for(let j=x+3;j<x+w-1;j+=4)for(let b=y+4;b<base;b+=5)if(rand()>.38)paint(j,b,1.9,2,col('#eafffda1',rand()>.6?'#ffd293b5':'#73b3bd66'));
    }
    x+=w+rand()*7-2;
   }
  }
  buildings(0,H-11,dark?['#2a4b60','#3c5a6d','#395869']:['#c2dbd8','#a7ccc8','#bbd8d5']);
  buildings(1,H-3,dark?['#152f41','#1e394b','#132e42']:['#91bcbc','#88b7b4','#78abaa','#a3c9c3']);
  // A television tower and a riverside church, drawn as silhouettes.
  g.save();g.translate(W*.824,H);
  let tower=col('#528e91','#72959f');
  for(let k of [-1,1]){
   line(0,-120,k*15,0,tower,2.4);
   line(k*2,-94,k*8,0,tower,2);
  }
  for(let j=0;j<7;j++){
   let a=7+j*1.1;
   line(-a,-66+j*10,a+1,-56+j*10,tower,.8);
   line(a,-66+j*10,-a-1,-56+j*10,tower,.8);
  }
  paint(-2,-128,4,50,tower);line(0,-155,0,-117,tower,1.45);
  for(let j=0;j<3;j++){
   const a=[4,9,13][j],y=[-119,-100,-89][j];
   poly([[-a,y],[a,y],[a*.64,y+7],[-a*.64,y+7]],tower);
   paint(-a,y,a*2,1.3,col('#fbffff','#ffcf80'));
  }
  circle(0,-155,1.6,'#fa8350');g.restore();
  g.save();g.translate(W*.134,H);if(W<810)g.scale(.73,.73);
  const stone=col('#528c8b','#1c3547'),roof=col('#337270','#376270');
  function dome(x,y,a){
   g.save();g.translate(x,y);g.scale(a,a);
   paint(-13,0,26,38,stone);
   for(let i=-9;i<=9;i+=6)paint(i-1,4,2.2,12,roof);
   g.beginPath();g.moveTo(-14,0);g.bezierCurveTo(-22,-19,-6,-19,0,-34);g.bezierCurveTo(6,-19,22,-19,14,0);g.fillStyle=roof;g.fill();
   line(0,-41,0,-31,roof,1.5);line(-3,-38,3,-38,roof,1.25);
   paint(-16,-1,32,1.65,col('#a4c7b9','#deb976'));g.restore();
  }
  paint(-39,-30,78,30,stone);dome(0,-65,1.18);dome(-31,-39,.64);dome(31,-39,.64);
  poly([[-23,-26],[0,-53],[23,-26]],roof);
  for(let j=-14;j<=14;j+=7)paint(j-1,-27,3,18,roof);
  g.restore();
  // Layered parks on the opposite bank.
  for(let i=0;i<2;i++)for(let x=0;x<W+9;x+=3+rand()*4){
   let y=H-(i?3:12)-rand()*6-9*Math.cos(x/52)**2;
   const c=col(i?'#367772':'#5f9a91',i?'#0c2434':'#193647');
   const a=4+rand()*6;
   circle(x,y,a,c);paint(x-a,y,2*a,H-y,c);
  }
  const bank=col('#285e61','#0b2233');
  paint(0,H-4,W,4,bank);
  // Approaches, piers, cable fan, paired pylons and deck.
  const extent=Math.min(R*2.52,mid+14),lo=mid-extent,hi=mid+extent;
  for(let side of [-1,1]){
   let x=mid+side*R;
   for(let i=1;i<=3;i++){
    let a=x+side*i*R*.5;
    if(Math.abs(a-mid)>extent)break;
    paint(a-3,D,6,H-D,ink);paint(a-6,D,12,8,ink);paint(a-5,H-5,10,5,ink);
   }
   for(let k=0;k<2;k++){
    let a=x+(k?0:8),c=k?ink:steel;
    for(let i=1;i<=13;i++)for(let m of [-1,1]){
     const dx=m*R*i/14;
     line(a,20+(13-i)*4,a+dx,D-.5,k?col('#397174cc','#b0d7d2aa'):col('#65989166','#73a3ba55'),k?.86:.6);
    }
    poly([[a-2,16],[a+2,16],[a+5,D],[a+4,H],[a-5,H],[a-5,D]],c);
    paint(a-1,17,1.3,D-17,col('#d8e6d9','#d2aa78'));
    paint(a-5,D+16,10,3,c);circle(a,15,1.6,'#fc723b');
   }
   paint(x-7,H-8,22,8,ink);paint(x-10,H-3,28,4,bank);
   paint(x,30,8,3,ink);
  }
  paint(lo,D,2*extent,6,ink);paint(lo,D,extent*2,1,col('#f2fdf6','#eff8ef'));
  paint(lo,D+6,extent*2,1.3,steel);
  for(let x=lo;x<hi;x+=5)paint(x,D-3.5,.75,4,ink);
  line(lo,D-3.5,hi,D-3.5,ink,.88);
  for(let j=lo+18;j<hi;j+=47){
   line(j,D,j,D-13,ink,.93);line(j,D-13,j+3,D-14,ink,1);circle(j+3,D-14,1.25,col('#fff3cb','#ffcd72'));
  }
  for(let h of [-1,1]){
   let x=h<0?lo:hi;
   g.beginPath();g.moveTo(x,D+3);g.bezierCurveTo(x+h*R*.32,D+3,x+h*R*.48,H-10,x+h*R*.9,H-10);
   g.lineTo(h>0?Math.max(W,x+R*.9):Math.min(0,x-R*.9),H-10);
   g.strokeStyle=ink;g.lineWidth=7;g.stroke();
  }
  // The river dissolves back into the page at the bottom.
  paint(0,H,W,66,grad(H,240,...(dark?['#275260','#173340','#0e1a22']:['#94c6c4','#d2ebe4','#fcfdfb'])));
  g.save();
  for(let j=0;j<52;j+=2){
   let a=(rand()-.5)*(3+.6*j);
   g.globalAlpha=.4*(1-j/52);
   g.drawImage(land,0,(H-5-j*1.8)*S,px,3.8*S,a,H+j,W,2);
  }
  g.restore();
  const waves=Array.from({length:Math.round(W*.38)},()=>[rand()*W,H+rand()*56,rand()*22+3,rand()*pi*2]);
  const glints=Array.from({length:39},()=>[rand()*64-32,H+rand()*48,rand()*32+4,rand()*pi*2]);
  function render(ctx,t,reveal=false){
   ctx.setTransform(1,0,0,1,0,0);
   ctx.clearRect(0,0,px,py);
   ctx.drawImage(land,0,0);
   ctx.save();ctx.scale(S,S);
   for(let [x,y,w,phase] of waves){
    ctx.globalAlpha=(.28+.23*Math.cos(phase+t*1.3))*(1-(y-H)/56);
    ctx.fillStyle=phase<4?'#f4fff8':col('#3e9694','#71bdb7');
    ctx.fillRect(x+Math.sin(phase+t*.6)*8,y,w,1.15);
   }
   for(let [x,y,w,phase] of glints){
    ctx.globalAlpha=(.55+.33*Math.sin(phase+t*2))*(1-(y-H)/58);
    ctx.fillStyle=col('#fff6d8','#fbe5b9');
    ctx.fillRect(sunX+x+Math.cos(phase+t)*5-w*.5,y,w,1.65);
   }
   ctx.globalAlpha=1;
   // Electric train.
   ctx.save();ctx.beginPath();ctx.rect(lo,D-18,2*extent,18);ctx.clip();
   const train=lo-122+((extent+R*.55+122+t*36)%(extent*2+165));
   const n=W<930?3:5;
   for(let i=0;i<n;i++){
    const a=train-i*32;
    ctx.fillStyle=col('#fffdf0','#e6efe7');ctx.fillRect(a,D-11,31,9);
    ctx.fillStyle='#ed6b3b';ctx.fillRect(a,D-5,31,3);
    ctx.fillStyle=col('#10404c','#fbab4a');
    for(let j=2;j<30;j+=5)ctx.fillRect(a+j,D-9.5,3.5,2.7);
   }
   ctx.restore();
   // A small passenger ferry and wake.
   const ferry=W+80-((W*.37+80+t*12)%(W+170));
   ctx.save();ctx.translate(ferry,H+28+Math.sin(t*2)*.82);
   ctx.fillStyle=col('#ffffff','#92bbc1');
   for(let i=0;i<6;i++)ctx.fillRect(22+i*6,Math.sin(i-t*2)*2+i*.55,46-i*4,1);
   ctx.fillStyle=col('#154752','#73b2b2');ctx.beginPath();ctx.moveTo(-38,-10);ctx.lineTo(34,-8);ctx.lineTo(30,0);ctx.lineTo(-26,0);ctx.fill();
   ctx.fillStyle='#e87244';ctx.fillRect(-28,-3,58,2);
   ctx.fillStyle='#fff9e6';ctx.fillRect(-23,-17,48,7.5);ctx.fillRect(-11,-22,19,6);
   ctx.fillStyle='#245560';ctx.fillRect(-12,-23,22,1.6);ctx.fillRect(2,-30,1.15,8);ctx.fillRect(-9,-20,11,3);
   for(let j=-21;j<24;j+=6)ctx.fillRect(j,-15.5,4,3);
   ctx.fillStyle='#ff7447';ctx.fillRect(3,-30,8,4);ctx.restore();
   if(reveal&&pair){
    const x=pair.x*W+Math.sin((t-pair.at)*.52)*24;
    const y=H+49+2.6*Math.sin(t*1.6);
    whale(ctx,x-21,y,2.1,t,dark);
    whale(ctx,x+29,y+2.5*Math.cos(t*2),1.42,t+1.6,dark);
   }
   // Swooping birds.
   for(let [i,[x,y]] of [[-36,4],[-14,-8],[0,2],[19,12],[44,18],[26,1],[-28,17]].entries()){
    ctx.save();ctx.translate(W*.24+x+20*Math.sin(t*.27),y+43+Math.sin(t*.82+i*.6)*4);
    let b=Math.sin(i*2.4+t*3.1)*2.5;
    const size=.6+(i%3)*.17;ctx.scale(size,size);
    ctx.beginPath();ctx.moveTo(-8,b-2);ctx.quadraticCurveTo(-3,b-3,0,1);ctx.quadraticCurveTo(3,-4-b,8,-2-b);
    ctx.strokeStyle=ink;ctx.lineWidth=1.6;ctx.stroke();ctx.restore();
   }
   ctx.restore();
  }
  return render;
 }
 const cv=$('#river'),btn=$('#motion'),ctx=cv.getContext('2d'),pref=matchMedia('(prefers-reduced-motion: reduce)');
 let paused=pref.matches,visible=true,last=0,elapsed=0,raf=0,draw;
 function tick(time){
  if(time-last>=32){
   if(last)elapsed+=Math.min(.1,(time-last)/1000);
   last=time;draw?.(ctx,elapsed,true);
  }
  raf=requestAnimationFrame(tick);
 }
 function refresh(){
  cancelAnimationFrame(raf);last=0;
  if(!paused&&visible&&!document.hidden&&!$('dialog[open]'))raf=requestAnimationFrame(tick);
  btn.innerHTML=icon(paused?'play':'pause');
  btn.title=paused?tr('Play river animation','播放江景动画'):tr('Pause river animation','暂停江景动画');
  btn.setAttribute('aria-label',btn.title);
  const water=$('#whales');
  water.title=pair?tr('Hide the whales','让小鲸鱼潜入水中'):tr('Show two little whales','让两只小鲸鱼浮出水面');
  water.setAttribute('aria-label',water.title);
  water.setAttribute('aria-pressed',String(!!pair));
 }
 function reset(){
  const size=fit(cv);if(!size)return;
  draw=panorama(...size,root.dataset.theme==='dark');draw(ctx,elapsed,true);
 }
 new ResizeObserver(reset).observe(cv);
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;refresh()}).observe(cv);
 new MutationObserver(list=>{if(list.some(e=>e.attributeName==='data-theme'))reset();refresh()}).observe(root,{attributes:true,attributeFilter:['data-theme','data-lang']});
 const guard=new MutationObserver(refresh);
 for(const d of $$('dialog'))guard.observe(d,{attributes:true,attributeFilter:['open']});
 btn.onclick=()=>{paused=!paused;refresh()};
 $('#whales').onclick=e=>{
  const rect=cv.getBoundingClientRect();
  const x=e.detail?(e.clientX-rect.left)/rect.width:.3;
  pair=pair?null:{x:Math.min(.78,Math.max(.2,x)),at:elapsed};
  draw?.(ctx,elapsed,true);refresh();
 };
 pref.addEventListener('change',()=>{paused=pref.matches;refresh()});
 document.addEventListener('visibilitychange',refresh);
 refresh();
 return {panorama,fit};
})();
