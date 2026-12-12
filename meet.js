/* Five chapters, nine seconds each. No timer runs while the tab is hidden. */
(()=>{
 const story=$('#story'),play=$('#story-play'),prev=$('#story-prev'),next=$('#story-next');
 const swap=$('#story-lang'),exit=$('#story-exit'),close=$('#story-close'),action=$('#chapter-action');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const papers=id=>PAPERS.find(p=>p.id===id);
 const chapters=[
  {
   label:['About me','研究近况'],
   title:['How do cities recover after a disaster?','灾后，城市如何恢复？'],
   text:['I’m Yong Wang, a PhD student in civil engineering at HIT. I lead an HIT Idea Fund project and help develop AI agents for assessing earthquake resilience.','我是王勇，哈尔滨工业大学土木工程学院博士生。目前，我主持哈工大点子基金博士生项目，参与抗震韧性 AI 智能体平台研发。'],
   caption:['A river crossing · Parametric drawing','江上桥梁 · 参数化绘图'],
   link:['Recent news','查看近期动态'],url:'#news'
  },
  {
   label:['Earthquake engineering','地震工程'],
   title:['How much will a structure move?','地震时，结构如何振动？'],
   text:['My early work focused on nuclear power plants. I combined several measures of ground motion to estimate structural response and the probability of damage.','我的研究从核电厂抗震安全起步。我结合多种地震动强度指标，估计结构在不同地震作用下的响应和受损概率。'],
   caption:['Illustration · Damped oscillation','原理示意 · 阻尼振动'],
   link:['Read the seismic study','阅读抗震研究论文'],url:papers('wang2023demand').url
  },
  {
   label:['Damage assessment','智能感知'],
   title:['Which buildings show signs of damage?','哪些建筑受损了？'],
   text:['BDAChat compares satellite images from before and after a disaster. It grades the damage to each building and explains what it sees. I’ve made the code available on GitHub.','我们开发了 BDAChat。它对比灾前和灾后的卫星影像，逐栋评估建筑损伤等级，并解释判断依据。这项工作的代码已开源。'],
   caption:['Illustration · Scan line over an isometric city','原理示意 · 等轴测街区与扫描线'],
   link:['Explore BDAChat on GitHub','查看 BDAChat 源码'],url:papers('wang2026bdachat').code
  },
  {
   label:['Infrastructure networks','状态推演'],
   title:['Why can a power outage disrupt water service?','停电为何会影响供水？'],
   text:['Water pumps need electricity. My collaborators and I use knowledge graphs to represent links like this and trace how a disruption can spread across city services.','供水泵需要电力才能运转。我们把这类依赖关系组织成知识图谱，追踪一处故障如何波及其他系统，进而影响居民的日常生活。'],
   caption:['Illustration · Breadth-first traversal','原理示意 · 图的广度优先遍历'],
   link:['Read the cascading failure study','阅读级联失效研究'],url:papers('zhai2026cascading').url
  },
  {
   label:['Recovery decisions','韧性决策'],
   title:['What should we repair first?','先修哪里，恢复更快？'],
   text:['Two plans can restore the same services, yet leave people waiting very different amounts of time. I study how AI agents can adjust repair priorities as conditions change.','即使最终都能恢复服务，两种方案也可能让居民等待不同的时间。我用动态博弈研究智能体如何根据灾情变化调整修复顺序。'],
   caption:['Illustration · Interpolated recovery curves','原理示意 · 恢复曲线插值'],
   link:['Read the RDG-Agent paper','阅读 RDG-Agent 论文'],url:papers('wang2027rdgagent').url
  }
 ];
 const duration=9,total=chapters.length*duration;
 let zh=true,progress=0,playing=false,index=-1,frame=0,last=null,lastDraw=0;
 const t=pair=>pair[zh?1:0];
 const buttons=chapters.map((_,i)=>{
  const b=document.createElement('button');b.type='button';
  b.onclick=()=>jump(i);$('.chapters').append(b);return b;
 });
 function label(btn,value){btn.title=value;btn.setAttribute('aria-label',value)}
 function controls(){
  label(play,t(progress>=total?['Replay','重新播放']:playing?['Pause','暂停']:['Play','播放']));
  play.innerHTML=icon(progress>=total?'sync':playing?'pause':'play');
  label(close,t(['Close','关闭']));
  label(prev,t(['Previous chapter','上一节']));label(next,t(['Next chapter','下一节']));
  prev.disabled=index===0;next.disabled=index===chapters.length-1;
  label(swap,zh?'Switch to English':'切换到中文');
  swap.textContent=zh?'EN':'中文';
  exit.innerHTML=t(['Publications','查看论文'])+icon('arrow-right');
 }
 function chapter(){
  const item=chapters[index];
  story.lang=zh?'zh-CN':'en';
  $('#chapter-id').textContent='0'+(index+1)+' / 05　'+t(item.label);
  $('#chapter-title').textContent=t(item.title);
  $('#chapter-text').textContent=t(item.text);
  $('.sketch figcaption').textContent=t(item.caption);
  action.href=item.url;action.rel='noopener';
  const inner=item.url.startsWith('#');
  action.target=inner?'_self':'_blank';
  action.innerHTML=t(item.link)+icon(inner?'arrow-right':'arrow-up-right');
  $('.chapters').setAttribute('aria-label',t(['Chapters','章节']));
  buttons.forEach((b,j)=>{
   label(b,(j+1)+' · '+t(chapters[j].label));
   if(j===index)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
  });
  controls();
 }
 function display(){
  const current=Math.min(chapters.length-1,Math.floor(progress/duration));
  if(index!==current){index=current;chapter()}
  const secs='0:'+String(Math.floor(progress)).padStart(2,'0')+' / 0:45';
  if($('#clock').textContent!==secs)$('#clock').textContent=secs;
  buttons.forEach((b,i)=>b.style.setProperty('--progress',Math.max(0,Math.min(1,progress/duration-i))));
  ResearchScenes.paint(index,progress-index*duration);
 }
 function resize(){
  if(!story.open)return;
  ResearchScenes.setup(zh);display();
 }
 function jump(i){
  if(i<0||i>=chapters.length)return;
  progress=i*duration;last=null;
  display();controls();
 }
 function run(now){
  if(last!==null)progress=Math.min(total,progress+(now-last)/1000);
  last=now;
  if(progress===total){playing=false;display();controls();return}
  if(now-lastDraw>=30){display();lastDraw=now}
  frame=requestAnimationFrame(run);
 }
 function schedule(){
  cancelAnimationFrame(frame);last=null;
  if(story.open&&playing&&!document.hidden)frame=requestAnimationFrame(run);
 }
 function toggle(){
  if(progress>=total)jump(0);
  playing=!playing;controls();schedule();
 }
 $('#meet').onclick=()=>{
  zh=root.dataset.lang==='zh';playing=!reduced.matches;progress=0;index=0;
  chapter();story.showModal();story.scrollTop=0;resize();schedule();
 };
 swap.onclick=()=>{zh=!zh;chapter();resize()};
 close.onclick=()=>story.close();
 play.onclick=toggle;
 prev.onclick=()=>jump(index-1);next.onclick=()=>jump(index+1);
 function visit(anchor){
  story.close();location.hash=anchor;
  $(anchor).scrollIntoView({behavior:reduced.matches?'instant':'smooth'});
 }
 exit.onclick=()=>visit('#publications');
 action.onclick=e=>{
  if(action.getAttribute('href').startsWith('#')){e.preventDefault();visit(action.hash)}
  else if(playing)toggle();
 };
 story.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  if(e.key==='ArrowRight')jump(index+1);
  else if(e.key==='ArrowLeft')jump(index-1);
  else if(e.key===' '){if(!e.repeat)toggle()}
  else return;
  e.preventDefault();
 });
 story.addEventListener('close',()=>{playing=false;schedule()});
 document.addEventListener('visibilitychange',schedule);
 reduced.addEventListener('change',()=>{if(reduced.matches&&story.open&&playing)toggle()});
 new ResizeObserver(resize).observe($('#diagram'));
})();
