'use strict';
const $=q=>document.querySelector(q);
const $$=q=>[...document.querySelectorAll(q)];
const root=document.documentElement;
const tr=(a,b)=>root.dataset.lang==='zh'?b:a;
const remember=(k,v)=>{try{localStorage.setItem('yw.'+k,v)}catch{}};
const icon=n=>'<svg class="icon" aria-hidden="true"><use href="#i-'+n+'"/></svg>';
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const external=(url,content)=>'<a target="_blank" rel="noopener" href="'+esc(url)+'">'+content+'</a>';
const items=$('#papers'), query=$('#query'), statusLine=$('#status');
const modal=$('#cite');
const showAllOnLoad=new URLSearchParams(location.search).get('papers')==='all';
let filter=showAllOnLoad?'all':'featured', selectedURL='', clearNotice;
const topics={network:['Infrastructure resilience','基础设施韧性'],damage:['Damage assessment','灾害损伤评估'],seismic:['Earthquake engineering','地震工程']};
const highlights={network:'wang2027rdgagent',damage:'wang2026bdachat',seismic:'wang2023demand'};
const order=Object.values(highlights);
const figLabel=f=>tr('Fig. ','图 ')+f.number;
function thumb(id){
 const f=FIGURES[id];
 const label=tr('Enlarge ','放大查看')+figLabel(f)+' · '+tr(...f.caption);
 return '<button class="thumb" type="button" aria-haspopup="dialog" data-figure="'+id+'" aria-label="'+esc(label)+'" title="'+esc(label)+'" style="--ratio:'+f.width+'/'+f.height+'"><img alt="'+esc(tr(...f.caption))+'" width="'+f.width+'" height="'+f.height+'">'+icon('zoom-in')+'</button>';
}
function loadThumbs(container){
 for(const b of container.querySelectorAll('.thumb')){
  const img=b.querySelector('img');
  if(container===items && filter!=='featured' && location.protocol!=='file:')img.loading='lazy';
  img.decoding='async';
  img.src=FIGURES[b.dataset.figure].src;
 }
}
function paperCard(p){
 const author=p.authors.map(n=>n==='Yong Wang'||n==='王勇'?'<b>'+n+'</b>':esc(n)).join(/[\u4e00-\u9fa5]/.test(p.title)?'，':', ');
 const title=p.url?external(p.url,esc(p.title)+icon('arrow-up-right')):esc(p.title);
 const venue='<em>'+esc(p.journal)+'</em>'+(p.onlineFirst?' · '+tr('Online first, 20 March 2026','2026 年 3 月 20 日网络首发'):', '+p.vol+', '+p.pages+' ('+p.year+')'+(p.online?' · '+tr('Online '+p.online,p.online+' 年在线发表'):''));
 const f=FIGURES[p.id];
 const figureLink=f?'<button type="button" aria-haspopup="dialog" data-figure="'+p.id+'" title="'+esc(tr(...f.caption))+'">'+icon('image')+figLabel(f)+(f.model?tr(' · Model',' · 模型'):'')+'</button>':'';
 const resources=p.url?'<div class="resources">'+external(p.url,icon('file')+tr('Paper','论文'))+figureLink+(p.code?external(p.code,icon('code')+tr('Code','代码')):'')+'<button type="button" aria-haspopup="dialog" data-bib="'+p.id+'">'+icon('quote')+'BibTeX</button></div>':'';
 const picture=!!f;
 const marker=picture?thumb(p.id):'<time>'+p.year+'</time>';
 return '<article class="pub '+(picture?'':'simple')+'">'+marker+'<div><h3>'+title+'</h3><p class="by">'+author+'</p><p class="venue">'+venue+'</p>'+resources+'</div></article>';
}
function render(){
 const q=query.value.trim().toLowerCase();
 let rows=PAPERS.filter(p=>{
   if(filter==='featured'&&!p.featured)return false;
   if(filter==='first'&&p.authors[0]!=='Yong Wang')return false;
   if(filter==='cn'&&!p.authors.includes('王勇'))return false;
   if(topics[filter]&&filter!==p.topic)return false;
   const content=[p.id,p.title,...p.authors,p.journal,p.year,p.online,p.vol,p.pages,p.url,p.bib,...(topics[p.topic]||[]),p.code?'BDAChat 遥感':'',p.id==='wang2027rdgagent'?'RDG-Agent 动态博弈':'',p.id==='zhai2026cascading'?'级联失效':'',p.id==='wang2023demand'?'核电厂 易损性':''].join(' ').toLowerCase();
   return q.split(/\s+/).every(word=>content.includes(word));
 });
 if(filter==='featured')rows.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id));
 else rows.sort((a,b)=>(b.online||b.year)-(a.online||a.year));
 items.innerHTML=rows.map(paperCard).join('');
 loadThumbs(items);
 $$('.tabs button').forEach(b=>b.setAttribute('aria-pressed',String(filter===b.dataset.filter)));
 $$('.areas a').forEach(a=>a.classList.toggle('active',a.dataset.topic===filter));
 $('#more').hidden=filter==='all' || !!q;
 statusLine.hidden=!(topics[filter]||q);
 const label=topics[filter]?tr(...topics[filter])+' · ':'';
 const result=rows.length?tr(rows.length+(rows.length===1?' paper':' papers'),rows.length+' 篇论文'):tr('No matching publications','没有找到匹配的论文');
 statusLine.innerHTML=label+result+' <button type="button" id="reset">'+tr('Clear filters','清除筛选')+'</button>';
}
function choose(next,scroll=false){
 filter=next;
 query.value='';
 render();
 if(scroll)$('#publications').scrollIntoView();
}
$$('[data-filter]').forEach(b=>b.onclick=()=>choose(b.dataset.filter));
$$('[data-topic]').forEach(a=>a.addEventListener('click',()=>choose(a.dataset.topic)));
$('#more').onclick=()=>choose('all',true);
statusLine.onclick=e=>{if(e.target.id==='reset')choose('all')};
query.oninput=()=>{if(query.value.trim()&&filter==='featured')filter='all';render()};
function language(){
 $('#query').placeholder=tr('Search papers','搜索论文');
 $('#query').setAttribute('aria-label',$('#query').placeholder);
 $('#theme').title=tr('Switch color theme','切换深浅色');
 $('#theme').setAttribute('aria-label',$('#theme').title);
 $('#menu').setAttribute('aria-label',tr('Menu','菜单'));
 $('#nav').setAttribute('aria-label',tr('Sections','页面导航'));
 $('#close').setAttribute('aria-label',tr('Close','关闭'));
 $('#dismiss').setAttribute('aria-label',tr('Close figure','关闭图片'));
 $('#close-wechat').setAttribute('aria-label',tr('Close','关闭'));
 $('.wechat-code img').alt=tr('Yong Wang’s WeChat QR code','王勇的微信二维码');
 $('#wechat').title=tr('Show WeChat QR code','查看微信二维码');
 $('#scholar').href='https://scholar.google.com/citations?user=FPSVxQ4AAAAJ&hl='+tr('en','zh-CN');
 $('#email').title=tr('Send email','发送邮件');
 $('#copy-email').title=tr('Copy email address','复制邮箱地址');
 $('#copy-email').setAttribute('aria-label',$('#copy-email').title);
 for(const a of $$('[data-topic]')){
  a.parentElement.querySelector('.thumb')?.remove();
  a.insertAdjacentHTML('beforebegin',thumb(highlights[a.dataset.topic]));
 }
 loadThumbs($('.areas'));
 $('#language').title=tr('切换到中文','Switch to English');
 document.title=tr('Yong Wang · 王勇 | Harbin Institute of Technology','王勇 · Yong Wang | 哈尔滨工业大学');
 render();
}
$('#language').onclick=()=>{
 const next=tr('zh','en');
 const ref=$('#nav .current');
 const section=ref&&$(ref.hash), y=section?.getBoundingClientRect().top;
 root.lang=next==='zh'?'zh-CN':'en';
 root.dataset.lang=next;
 remember('lang',next);
 try {const u=new URL(location.href);u.searchParams.set('lang',next);history.replaceState(null,'',u.href)}catch{}
 language();
 if(section&&scrollY>45)window.scrollBy({top:section.getBoundingClientRect().top-y,behavior:'instant'});
};
$('#theme').onclick=()=>{
 root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
 remember('theme',root.dataset.theme);
};
function menu(open){
 $('#nav').classList.toggle('show',open);
 $('#menu').setAttribute('aria-expanded',String(open));
}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('show'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const navLinks=$$('#nav a');
function track(){
 const limit=$('.mast').offsetHeight+75;
 let active=navLinks[0];
 for(const link of navLinks)if($(link.hash).getBoundingClientRect().top<=limit)active=link;
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)active=navLinks.at(-1);
 navLinks.forEach(link=>{
  link.classList.toggle('current',link===active);
  if(link===active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');
 });
}
const wechatCard=$('#wechat-card');
$('#wechat').onclick=()=>wechatCard.showModal();
$('#close-wechat').onclick=()=>wechatCard.close();
let emailNotice;
$('#copy-email').onclick=async()=>{
 const ok=await copyText($('#email span'));
 $('#mail-status').textContent=ok?tr('Email copied','邮箱已复制'):tr('Select and copy the address','请选中邮箱复制');
 $('#copy-email').innerHTML=icon(ok?'check':'copy');
 clearTimeout(emailNotice);
 emailNotice=setTimeout(()=>{$('#mail-status').textContent='';$('#copy-email').innerHTML=icon('copy')},1900);
};
function resetCopy(){$('#copy span').textContent=tr('Copy BibTeX','复制 BibTeX')}
items.onclick=e=>{
 const b=e.target.closest('button[data-bib]');
 if(!b)return;
 const p=PAPERS.find(v=>v.id===b.dataset.bib);
 $('#entry').textContent=p.bib;
 selectedURL=URL.createObjectURL(new Blob([p.bib+'\n'],{type:'text/plain;charset=utf-8'}));
 $('#download').href=selectedURL;$('#download').download=p.id+'.bib';
 resetCopy(); modal.showModal();
};
$('#close').onclick=()=>modal.close();
modal.onclose=()=>{clearTimeout(clearNotice);URL.revokeObjectURL(selectedURL)};
for(const dialog of $$('dialog'))dialog.onclick=e=>{
 if(e.target!==dialog)return;
 const a=dialog.getBoundingClientRect();
 if(e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom)dialog.close();
};
async function copyText(node){
 let ok=false;
 try{await navigator.clipboard.writeText(node.textContent);ok=true}
 catch{
  const range=document.createRange();range.selectNodeContents(node);
  const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
  try{ok=document.execCommand('copy')}catch{}
  if(ok)selection.removeAllRanges();
 }
 return ok;
}
$('#copy').onclick=async()=>{
 const ok=await copyText($('#entry'));
 $('#copy span').textContent=ok?tr('Copied','已复制'):tr('Press Ctrl+C','请按 Ctrl+C');
 clearTimeout(clearNotice);clearNotice=setTimeout(resetCopy,2200);
};
const viewer=$('#viewer'),canvas=$('#canvas'),zoom=$('#zoom');
function magnify(large,fx=0.5,fy=0.5){
 canvas.classList.toggle('actual',large);
 zoom.setAttribute('aria-pressed',String(large));
 zoom.innerHTML=large?icon('zoom-out')+tr('Fit','适应窗口'):icon('zoom-in')+tr('Actual size','原始大小');
 canvas.scrollLeft=canvas.scrollWidth*fx-canvas.clientWidth/2;
 canvas.scrollTop=canvas.scrollHeight*fy-canvas.clientHeight/2;
}
zoom.onclick=()=>magnify(!canvas.classList.contains('actual'));
$('#dismiss').onclick=()=>viewer.close();
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-figure]');
 if(!b)return;
 const id=b.dataset.figure,f=FIGURES[id],p=PAPERS.find(v=>v.id===id);
 const img=new Image(f.width,f.height);
 if(f.vector)img.className='vector';
 img.src=f.src;
 img.alt=tr(...f.caption);
 img.draggable=false;
 canvas.replaceChildren(img);
 const title=figLabel(f)+' · '+img.alt;
 $('#fig-title').textContent=title;
 canvas.setAttribute('aria-label',title);
 const link=$('#fig-source a');
 link.href=p.url;
 link.innerHTML=esc(p.title)+' '+icon('arrow-up-right');
 const where=f.page?tr('PDF p. '+f.page,'PDF 第 '+f.page+' 页'):f.vector?tr('Author’s vector figure','作者矢量原图'):tr('Publisher’s figure','期刊原图');
 $('#fig-source p').textContent=p.journal+' · '+(p.vol?p.vol+' ('+p.year+')':tr('Online first, 2026','2026 年网络首发'))+' · '+where;
 viewer.style.setProperty('--ratio',f.width/f.height);
 magnify(false);
 viewer.showModal();
});
let drag=null,moved=false;
canvas.onpointerdown=e=>{
 moved=false;
 if(!canvas.classList.contains('actual')||e.pointerType!=='mouse'||e.button!==0||e.target===canvas)return;
 drag={x:e.clientX,y:e.clientY,left:canvas.scrollLeft,top:canvas.scrollTop};
 canvas.setPointerCapture(e.pointerId);
};
canvas.onpointermove=e=>{
 if(!drag)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(Math.abs(dx)+Math.abs(dy)>4)moved=true;
 if(moved){canvas.scrollLeft=drag.left-dx;canvas.scrollTop=drag.top-dy}
};
canvas.onlostpointercapture=canvas.onpointercancel=()=>{drag=null};
canvas.onclick=e=>{
 if(moved)return;
 if(canvas.classList.contains('actual'))return magnify(false);
 const r=canvas.firstChild.getBoundingClientRect();
 if(e.target===canvas)return;
 magnify(true,(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);
};
viewer.onclose=()=>{drag=null;canvas.replaceChildren()};
language(); track();
if(showAllOnLoad&&!location.hash)$('#publications').scrollIntoView({behavior:'instant'});
window.addEventListener('scroll',track,{passive:true});
window.addEventListener('resize',track);
