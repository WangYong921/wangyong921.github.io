/* Illustrations for Meet me. All coordinates and series are illustrative. */
const ResearchScenes=(()=>{
 const cv=$('#diagram'),c=cv.getContext('2d'),tau=2*Math.PI;
 let width,height,scale,night,zh,land,ink,muted,teal,mint,pale,paper,fire,peach;
 function setup(chinese){
  const size=RiverArt.fit(cv);
  if(!size)return;
  zh=chinese;
  [width,height]=size;
  scale=Math.min(width/520,height/348);
  night=root.dataset.theme==='dark';
  [ink,muted,teal,mint,pale,paper,fire,peach]=night?
    ['#d7f0e9','#76a09e','#7cdbc4','#478f88','#254851','#10252e','#ff9965','#864e3b']:
    ['#164558','#6a9896','#097e70','#84cabe','#ccede5','#fcfdfb','#ec7039','#ffccb1'];
  land=null;
 }
 function path(points,tone,w=1,fill=''){
  c.beginPath();for(const [x,y] of points)c.lineTo(x,y);
  if(fill){c.closePath();c.fillStyle=fill;c.fill()}
  if(w){c.lineWidth=w;c.strokeStyle=tone;c.stroke()}
 }
 const line=(x,y,u,v,tone,w)=>path([[x,y],[u,v]],tone,w);
 function dot(x,y,r,color,outline,w=1){
  c.beginPath();c.arc(x,y,r,0,tau);
  if(color){c.fillStyle=color;c.fill()}
  if(outline){c.strokeStyle=outline;c.lineWidth=w;c.stroke()}
 }
 function txt(x,y,text,color=ink,size=15,align='center'){
  c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.font='600 '+size+'px "Source Sans","Microsoft YaHei",sans-serif';
  c.fillText(text,x,y);
 }
 function grid(){
  c.save();c.globalAlpha=.38;
  for(let i=20;i<510;i+=20)for(let j=14;j<340;j+=20)dot(i,j,1,muted);
  c.restore();
 }
 const mix=(a,b,k)=>a+(b-a)*k;
 const unit=a=>Math.min(1,Math.max(0,a));
 function river(t){
  if(!land){
   const el=document.createElement('canvas');
   el.width=Math.ceil(870*scale);el.height=Math.ceil(310*scale);
   land={el,ctx:el.getContext('2d'),render:RiverArt.panorama(el.width,el.height,night)};
  }
  land.render(land.ctx,t*1.35);
  c.save();c.translate(260,171);
  for(let j=0;j<90;j++){
   c.rotate(tau/90);
   line(0,158,0,j%5===0?169:163,j%5?mint:teal,j%5?1:1.75);
  }
  dot(0,0,151,null,mint,1.3);
  c.beginPath();c.arc(0,0,146,0,tau);c.clip();
  c.fillStyle=night?'#0e1a22':'#fcfdfb';c.fillRect(-150,-150,300,300);
  c.drawImage(land.el,-391,-144,870,310);
  c.restore();
  for(let side of [-1,1]){
   const a=98*side+260,y=side===1?288:54,edge=260+217*side;
   line(a,y,edge,y,muted);line(edge,y,edge,y-8,muted);
   dot(a,y,4.5,fire,paper,1.5);
   txt(edge,y-18,side===1?'126.6° E':'45.8° N',teal,15,side===1?'right':'left');
  }
 }
 // The trace and displaced frame are sampled from the same damped function.
 function response(t){
  grid();
  const wave=u=>{
   const phase=((u%4.5)+4.5)%4.5;
   return Math.sin(tau*5*phase/4.5)*Math.exp(-.37*phase);
  };
  const a=wave(t+.22);
  const point=(j,k)=>[126+(k-1)*60+34*a*(1-Math.cos(j*Math.PI/14)),263-30*j];
  c.setLineDash([4,5]);
  for(let k=0;k<3;k++)line(126+60*(k-1),53,126+60*(k-1),263,muted,1);
  line(65,53,488,53,muted);line(249,194,487,194,muted);c.setLineDash([]);
  for(let i=0;i<7;i++){
   const p=[point(i,0),point(i+1,0),point(i+1,2),point(i,2)];
   path(p,teal,1,i%2?pale:paper);
   for(let j=0;j<=2;j++)path([point(i,j),point(i+1,j)],ink,3.8);
   path([point(i,0),point(i,2)],teal,4);
   for(let j=0;j<2;j++)for(let s of [0,1])path([point(i,j+s),point(i+1,j+1-s)],mint,1.5);
  }
  const [x,y]=point(7,2);
  path([point(7,0),[x,y]],ink,5);
  dot(x,y,10,fire+'30');dot(x,y,5,fire,paper,2);
  line(43,267,209,267,ink,6);
  for(let j=0;j<13;j++)line(54+13*j,271,46+13*j,280,muted,1.3);
  let sample=[];
  for(let j=0;j<=230;j++)sample.push([255+j,194-wave(t+.22+(j-230)*.027)*65]);
  path(sample,teal,2.4);dot(...sample.at(-1),6,fire,paper,2);
  path([[x+7,y],[235,53],[254,93],[484,93]],fire,1.4);
  txt(367,75,zh?'顶部位移':'Roof displacement',ink,18);
  txt(126,309,zh?'结构响应':'Structural response',ink,17);
  line(259,272,485,272,muted,1.5);path([[477,267],[485,272],[477,277]],muted,1.5);
  txt(372,309,zh?'时间':'Time',muted,17);
 }
 function detection(t){
  const iso=(i,j,z=0)=>[260+(i-j)*40,89+(i+j-4)*20+77-z];
  const tile=(i,j,a,z=0)=>[iso(i-a,j-a,z),iso(i+a,j-a,z),iso(i+a,j+a,z),iso(i-a,j+a,z)];
  const scan=(t/6+.42)%1*6.4-1;
  const heights=[[33,54,23,36,13],[25,10,54,35,28],[53,25,38,12,39],[35,52,10,30,51],[21,34,25,45,24]];
  for(let i=0;i<5;i++)for(let j=0;j<5;j++)path(tile(i,j,.493),paper,1.5,pale);
  for(let i=0;i<5;i++)for(let j=0;j<5;j++){
   const h=heights[i][j],a=tile(i,j,.36),b=tile(i,j,.36,h);
   const flagged=h<18,passed=scan+.2>=i;
   const stroke=passed?flagged?fire:teal:muted;
   path([a[3],a[2],b[2],b[3]],stroke,1.25,passed?flagged?peach:mint:pale);
   path([a[1],a[2],b[2],b[1]],stroke,1.25,passed?flagged?fire:teal:mint);
   path(b,stroke,1.5,passed&&flagged?peach:paper);
   for(let u=8;u<h-4;u+=10)line(b[3][0]+5,b[3][1]+u+3,b[2][0]-4,b[2][1]+u-2,stroke,1.7);
   if(passed&&flagged){
    let [x,y]=iso(i,j,h);
    line(x-7,y-3,x+7,y+3,fire,2.2);line(x-7,y+3,x+7,y-3,fire,2.2);
    line(x,y-5,x,y-37,fire,1.5);dot(x,y-38,5.4,fire,paper,2);
   }
  }
  const slice=[iso(scan,-.55),iso(scan,4.55),iso(scan,4.55,84),iso(scan,-.55,84)];
  path(slice,teal,1.4,teal+'20');path(slice.slice(2),teal,3);
  dot(...slice[2],3.7,teal);dot(...slice[3],3.7,teal);
  dot(61,306,5,fire);txt(75,306,zh?'疑似受损':'Possible damage',ink,16,'left');
 }
 // Breadth-first traversal of a small illustrative service graph.
 const nodes=[[80,55],[182,35],[298,62],[427,40],[124,162],[243,158],[361,158],[445,203],[76,272],[188,297],[303,265],[407,297]];
 const edges=[[0,1],[0,4],[1,2],[1,4],[2,3],[2,5],[2,6],[3,6],[3,7],[4,5],[4,8],[4,9],[5,6],[5,9],[5,10],[6,7],[6,10],[7,11],[8,9],[9,10],[10,11]];
 const depth=[],queue=[0];depth[0]=0;
 for(const i of queue)for(const e of edges){
  if(!e.includes(i))continue;
  const next=e[0]===i?e[1]:e[0];
  if(depth[next]===undefined){depth[next]=depth[i]+1;queue.push(next)}
 }
 function cascade(t){
  grid();
  let step=(t*.61+1.55)%5.7;
  for(let [i,j] of edges){
   if(depth[i]>depth[j])[i,j]=[j,i];
   const [x,y]=nodes[i],[a,b]=nodes[j],k=unit(step-depth[i]);
   line(x,y,a,b,mint,2.6);
   if(depth[i]===depth[j])continue;
   if(k>0)line(x,y,mix(x,a,k),mix(y,b,k),fire,2.5);
   if(k>0&&k<1)dot(mix(x,a,k),mix(y,b,k),5,fire,paper,1.5);
  }
  nodes.forEach(([x,y],i)=>{
   const level=depth[i],lit=level<=step,col=lit?fire:teal;
   if(lit)dot(x,y,25+4*Math.sin(t*3-level),fire+'22');
   dot(x,y,18,paper,col,2.2);
   c.save();c.translate(x,y);
   if(i<4)path([[3,-11],[-7,1],[0,1],[-3,11],[7,-2],[1,-2]],col,1.1,col);
   else if(i<8){
    c.beginPath();c.moveTo(0,-10);c.bezierCurveTo(-3,-5,-8,0,-7,4);c.bezierCurveTo(-5,12,6,12,7,4);c.bezierCurveTo(8,0,4,-4,0,-10);c.fillStyle=col;c.fill();
   }else{
    path([[-9,-1],[0,-9],[9,-1],[7,0],[7,8],[-7,8],[-7,0],[-9,-1]],col,1.1,col);
    line(0,7,0,2,paper,3.5);
   }
   c.restore();
  });
  dot(zh?211:196,337,5,fire);txt(zh?225:210,337,zh?'服务受影响':'Service disrupted',ink,15,'left');
 }
 function recovery(t){
  // Two illustrative trajectories with different repair schedules.
  const k=unit((t+2.6)/10);
  const schedules=[[0,.10,.55,.57,.78,.9,1],[0,.05,.22,.35,.48,.7,1]];
  function sample(s,x){
   const u=unit(x)*6,i=Math.min(5,Math.floor(u)),f=u-i;
   return mix(s[i],s[i+1],f*f*(3-2*f));
  }
  const X=v=>64+402*v,Y=v=>281-175*v;
  for(let i=0;i<5;i++){
   let y=Y(i*.25);
   c.setLineDash([3,5]);line(64,y,478,y,muted,1);c.setLineDash([]);
  }
  const y=sample(schedules[0],k);
  // Lit windows represent restored services.
  for(let i=0;i<20;i++){
   const h=17+Math.floor((1+Math.sin(i*12.761)+Math.sin(i*2.7))*15+12),x=64+i*20.3;
   c.fillStyle=i/20<y?teal:mint;c.fillRect(x,90-h,18,h);
   for(let a=3;a<17;a+=5)for(let b=5;b<h-1;b+=7){
    c.fillStyle=i/20<y?'#ffdf95':pale;c.fillRect(x+a,90-b,2.7,3.9);
   }
  }
  line(64,90,467,90,teal,2);
  path([[64,100],[64,281],[475,281]],ink,1.8);

  let curves=schedules.map(s=>Array.from({length:121},(_,i)=>[X(i/120),Y(sample(s,i/120))]));
  path([...curves[0],...curves[1].slice().reverse()],teal,0,teal+'19');
  curves.forEach((v,i)=>{if(i)c.setLineDash([6,5]);path(v,i?fire:teal,3.5);c.setLineDash([])});
  line(X(k),99,X(k),281,ink,1.2);
  schedules.forEach((s,i)=>dot(X(k),Y(sample(s,k)),6,i?fire:teal,paper,2));
  line(70,314,93,314,teal,3);txt(103,314,zh?'方案 A':'Plan A',ink,16,'left');
  line(191,314,214,314,fire,3);txt(224,314,zh?'方案 B':'Plan B',ink,16,'left');
  txt(466,314,zh?'恢复时间  →':'Recovery time  →',ink,16,'right');
 }
 function paint(i,t){
  if(!width)return;
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,width,height);
  c.setTransform(scale,0,0,scale,(width-520*scale)/2,(height-348*scale)/2);
  c.lineCap=c.lineJoin='round';
  c.save();
  if(i===4){
   c.translate(25,193);c.rotate(-Math.PI/2);txt(0,0,zh?'服务水平':'Service level',ink,16);c.restore();c.save();
  }
  [river,response,detection,cascade,recovery][i](t);
  c.restore();
 }
 return {setup,paint};
})();
