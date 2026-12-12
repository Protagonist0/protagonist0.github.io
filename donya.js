(()=>{
const $=s=>document.querySelector(s),reduce=matchMedia('(prefers-reduced-motion: reduce)');
function read(k,d){try{return JSON.parse(localStorage.getItem('ourUniverse7:'+k))??d}catch{return d}}
function animate(el,frames,ms){if(!reduce.matches)el.animate(frames,{duration:ms,easing:'ease-in-out'})}
function temporary(parent,cls,ms){
 const e=document.createElement('span');e.className=cls;e.setAttribute('aria-hidden','true');parent.append(e);setTimeout(()=>e.remove(),ms);return e
}
let last=0;
document.addEventListener('pointermove',e=>{
 if(leaving||motion?.playState==='running'||reduce.matches||e.pointerType==='touch'||e.timeStamp-last<48||$('#opening')||$('dialog[open]'))return;
 last=e.timeStamp;const p=temporary(document.body,'dust',850);p.textContent='✦';p.style.cssText='left:'+e.clientX+'px;top:'+e.clientY+'px;color:'+(Math.random()<.5?'#ffe09d':'#ffa5d5')+';font-size:'+(6+Math.random()*9)+'px'
});
let rapid=false;
function welcome(){
 if(reduce.matches||$('#opening')||document.hidden)return;
 const layer=temporary(document.body,'chapter-bloom',1650);
 const count=rapid?10:innerWidth<600?15:22;
 for(let i=0;i<count;i++){
  const a=i/count*Math.PI*2, r=i%2?.76+Math.random()*.23:.49+Math.random()*.22;
  const heart=document.createElement('i');
  heart.textContent=i%3?'♡':'♥';
  heart.style.cssText='--x:'+Math.cos(a)*r*54+'vw;--y:'+Math.sin(a)*r*54+'vh;--tilt:'+(Math.random()*70-35)+'deg;--wait:'+(i%2?Math.random()*85:95+Math.random()*105)+'ms;font-size:'+(i%2?16+Math.random()*16:11+Math.random()*11)+'px;color:'+['#ffd2df','#f195bb','#e0b4fb','#ffdebd'][i%4];
  layer.append(heart)
 }
}
// Run on every document reveal, including pages restored from the back/forward cache.
let chapter=$('body>main');
let motion=null,leaving=false;
const pageKey='ourUniverse7:last-chapter';
function clearMotion(){
 motion?.cancel();motion=null;
 leaving=false;
 document.querySelectorAll('.chapter-bloom,.link-heart:not(.tap-pager),.dust').forEach(e=>e.remove())
}
let waitingForVisibility=null;
function reveal(restored){
 clearMotion();
 clearTimeout(window.chapterFallback);
 const root=document.documentElement;
 try{
  const now=Date.now();
  rapid=now-Number(sessionStorage.getItem('last-reveal'))<2600;
  sessionStorage.setItem('last-reveal',String(now))
 }catch{}
 root.classList.toggle('fast-paging',rapid);
 const pending=root.classList.contains('chapter-pending');
 let previous='';
 try{previous=sessionStorage.getItem(pageKey)||'';sessionStorage.setItem(pageKey,path)}catch{}
 if(!previous&&document.referrer.startsWith(location.origin+'/'))previous=new URL(document.referrer).pathname;
 const backwards=$('.pager [rel=next]')?.pathname===previous;
 function enter(){
  waitingForVisibility=null;
  // Commit the first keyframe in the same task that releases the pre-paint guard.
  // If the slow-load fallback already showed the chapter, never hide it again.
  if(pending&&!leaving&&!reduce.matches&&!$('#opening')&&(restored||path!=='/'||previous)){
   motion=chapter.animate([
    {opacity:0,transform:'translate3d('+(backwards?'-14vw':'14vw')+',8px,0)'},
    {opacity:.42,offset:.32},
    {opacity:1,transform:'translate3d(0,0,0)'}
   ],{duration:rapid?470:640,easing:'cubic-bezier(.2,.67,.25,1)',fill:'backwards'});
   welcome()
  }
  root.classList.remove('chapter-pending')
 }
 if(document.hidden){
  waitingForVisibility=()=>{if(!document.hidden){document.removeEventListener('visibilitychange',waitingForVisibility);enter()}};
  document.addEventListener('visibilitychange',waitingForVisibility)
 }else enter()
}
// A new document enters at DOM readiness. Only a restored document re-enters on pageshow.
document.addEventListener('DOMContentLoaded',()=>reveal(false),{once:true});
addEventListener('pageshow',event=>{if(event.persisted)reveal(true)});
addEventListener('pagehide',event=>{
 if(waitingForVisibility)document.removeEventListener('visibilitychange',waitingForVisibility);
 if(event.persisted)document.documentElement.classList.add('chapter-pending');
 clearMotion()
});
// Keep the sky and header alive. Chapter markup is local, including on a history traversal.
let pageLife,oldLayer,lastChange=0;
const layouts=new Map();
function layout(target){
 if(!layouts.has(target)){const t=document.createElement('template');t.innerHTML=pages[target][2];layouts.set(target,t)}
 return layouts.get(target).content.cloneNode(true)
}
const pages=window.chapterPages;
const canonical=p=>p.replace(/index\.html$/,'').replace(/\/?$/,'/');
let path=canonical(location.pathname);
let position=history.state?.chapterPosition||0;
history.replaceState({...history.state,chapterPosition:position},'',location.href);
history.scrollRestoration='manual';
// The header and this single player persist between chapters.
const theme=new Audio('/universe-waltz.mp3');
theme.loop=true;
theme.preload='none';
const musicSwitch=document.createElement('button');
musicSwitch.type='button';
musicSwitch.className='theme-switch';
musicSwitch.textContent='♫';
$('.navlinks').prepend(musicSwitch);
let themeEnabled=read('themeMusic',true),unlocked=false;
function updateTheme(){
 const permitted=unlocked&&themeEnabled&&!document.hidden&&!$('#surprise-modal[open]');
 musicSwitch.setAttribute('aria-label',themeEnabled?'Turn background music off':'Turn background music on');
 musicSwitch.setAttribute('aria-pressed',String(themeEnabled));
 musicSwitch.title=musicSwitch.getAttribute('aria-label');
 if(!permitted){theme.pause();return}
 if(theme.paused)theme.play().catch(()=>{});
}
musicSwitch.onclick=()=>{
 unlocked=true;themeEnabled=!themeEnabled;
 try{localStorage.setItem('ourUniverse7:themeMusic',JSON.stringify(themeEnabled))}catch{}
 updateTheme();
};
document.addEventListener('click',e=>{
 if(e.target.closest('.theme-switch'))return;
 unlocked=true;updateTheme();
},true);
document.addEventListener('visibilitychange',updateTheme);
window.addEventListener('pagehide',()=>theme.pause());
window.addEventListener('pageshow',updateTheme);
updateTheme();
function mount(){
 pageLife=new AbortController();
 const {signal}=pageLife;
 const cleanup=fn=>signal.addEventListener('abort',fn,{once:true});
 const listen=(name,fn)=>{window.addEventListener(name,fn);cleanup(()=>window.removeEventListener(name,fn))};
 const every=(fn,ms)=>{const id=setInterval(fn,ms);cleanup(()=>clearInterval(id))};
 window.mountStory({listen,every,cleanup});
 window.mountSkyControls();
 if($('#stars'))window.mountReasons();
 bindPager(cleanup);
 mountEffects({listen,every,cleanup,signal});
}
function change(target,back,push,keyboard){
 const next=pages[target];
 if(!next||target===path)return;
 const now=performance.now();
 rapid=lastChange>0&&now-lastChange<1600;lastChange=now;
 if(push)history.pushState({chapterPosition:++position},'',target);
 path=target;
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());
 pageLife.abort();
 oldLayer?.remove();
 const old=chapter,rect=old.getBoundingClientRect(),current=getComputedStyle(old);
 const left=old.offsetLeft,top=old.offsetTop-window.scrollY;
 const start={opacity:current.opacity,transform:current.transform};
 clearMotion();
 const content=layout(target);
 old.remove();
 document.querySelectorAll('body>.pager,body>.footer,body>dialog,.love-thread').forEach(el=>el.remove());
 document.body.dataset.chapter=next[1];
 document.title=next[0];
 document.querySelectorAll('body>nav a').forEach(link=>{
  if(link.pathname===target)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current')
 });
 document.body.append(content);
 chapter=$('body>main');
 // Scroll immediately on Safari too, without inheriting smooth scrolling.
 const root=document.documentElement;
 root.style.scrollBehavior='auto';window.scrollTo(0,0);root.style.removeProperty('scroll-behavior');
 mount();
 window.dispatchEvent(new Event('chapterchange'));
 if(keyboard){chapter.tabIndex=-1;chapter.focus({preventScroll:true})}
 if(reduce.matches)return;
 old.inert=true;old.setAttribute('aria-hidden','true');old.removeAttribute('id');
 old.className='departing';
 old.style.cssText='position:fixed;pointer-events:none;left:'+left+'px;top:'+top+'px;width:'+rect.width+'px;height:'+rect.height+'px;margin:0;z-index:1';
 document.body.append(old);oldLayer=old;
 const sign=back?-1:1,duration=rapid?395:490;
 chapter.classList.add('arriving');
 const out=old.animate([start,{opacity:0,transform:'translate3d('+(-sign*13)+'vw,0,0)'}],
  {duration:duration*.73,easing:'cubic-bezier(.28,.12,.46,1)',fill:'forwards'});
 out.onfinish=()=>{old.remove();if(oldLayer===old)oldLayer=null};
 motion=chapter.animate([
  {opacity:0,transform:'translate3d('+(sign*14)+'vw,0,0)'},
  {opacity:.72,offset:.58},
  {opacity:1,transform:'translate3d(0,0,0)'}
 ],{duration,easing:'cubic-bezier(.22,.65,.25,1)',fill:'backwards'});
 const incoming=chapter;
 const settle=()=>incoming.classList.remove('arriving');
 motion.finished.then(settle,settle);
 welcome()
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href]');
 if(!link||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||
 link.target||link.hasAttribute('download')||link.origin!==location.origin||link.hash||link.search)return;
 const target=canonical(link.pathname);
 if(!pages[target])return;
 e.preventDefault();
 if(target===path){$('dialog[open]')?.close();return}
 change(target,link.rel==='prev'||(!link.rel&&target==='/'),true,!e.detail)
});
addEventListener('popstate',e=>{
 const next=e.state?.chapterPosition??0,back=next<position;position=next;
 change(canonical(location.pathname),back,false,false)
});
function bindPager(cleanup){
// Only the previous and next chapter links release these little rising hearts.
for(const link of document.querySelectorAll('.pager a')){
 let stream;
 function release(tap=false){
  if(reduce.matches||document.hidden)return;
  const r=link.getBoundingClientRect(),p=temporary(document.body,tap?'link-heart tap-pager':'link-heart',1500);
  p.textContent=Math.random()<.55?'♡':'♥';
  p.style.left=(r.left+r.width*(.1+.8*Math.random()))+'px';
  p.style.top=(r.top+r.height*.42)+'px';
  p.style.color=['#ffb7d4','#ffe2d3','#ff81ad','#ebc7ff'][Math.floor(Math.random()*4)];
  p.style.fontSize=(10+Math.random()*10)+'px';
  const shift=Math.random()*48-24,end=48+Math.random()*57;
  p.animate([{opacity:0,transform:'translate(-50%,0) scale(.3)'},{opacity:.95,offset:.22,transform:'translate(-50%,-17px) scale(1)'},{opacity:.7,offset:.55,transform:'translate('+(-shift*.5)+'px,'+(-end*.58)+'px) rotate(-10deg)'},{opacity:0,transform:'translate('+shift+'px,'+(-end)+'px) rotate(18deg) scale(.55)'}],{duration:1250,fill:'both',easing:'ease-out'})
 }
 function begin(){if(stream||reduce.matches||leaving)return;const emit=()=>{if(motion?.playState!=='running'&&!leaving)release()};emit();stream=setInterval(emit,165)}
 function end(){clearInterval(stream);stream=null}
 link.addEventListener('pointerdown',e=>{
  if(e.pointerType==='touch'&&e.isPrimary&&!reduce.matches)for(let i=0;i<5;i++)release(true)
 });
 link.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')begin()});
 link.addEventListener('pointerleave',end);link.addEventListener('focus',()=>{if(link.matches(':focus-visible'))begin()});
 link.addEventListener('blur',end);link.addEventListener('click',end);cleanup(end)
}

}
// Hand-lettered signature, with a looping y and an upturned finishing stroke.
const signature=new Path2D('M5 31 Q9 23 11 9 M3 15 C0 3 32 -1 29 16 C27 29 11 36 4 31 Q0 28 7 25 M40 20 C37 13 28 22 30 29 C32 35 41 30 41 21 Q40 17 38 19 Q39 25 46 21 M45 31 L48 19 L46 28 C56 10 59 18 56 26 Q53 37 63 26 M65 19 Q60 32 65 31 Q70 31 74 19 C71 30 69 45 62 44 C54 42 69 34 78 26 M90 21 C87 14 77 23 79 30 Q83 36 90 22 L91 19 Q85 39 102 25');
// Small connected pen strokes keep the phrases consistent with Donya’s signature.
const glyph={
 L:[23,'M1 27 C17 22 23 1 14 6 C7 10 13 26 2 32 Q9 28 15 32 Q20 34 24 27'],
 g:[16,'M13 21 C8 13 -1 24 3 30 Q8 34 14 19 C12 30 8 49 1 42 Q-2 38 17 27'],
 B:[24,'M2 13 Q9 4 19 6 C29 8 19 17 10 19 C32 14 22 35 4 31 Q-1 29 7 26 M12 8 L5 31'],
 M:[29,'M0 15 Q5 5 9 6 L4 31 Q15 3 18 6 L15 30 Q26 2 28 6 Q18 39 30 26'],
 b:[16,'M0 26 Q18 6 11 5 Q6 4 3 25 C1 39 17 28 13 20 Q10 16 6 24 Q10 30 17 24'],
 h:[17,'M0 26 Q18 6 11 5 Q6 4 2 31 Q17 9 13 26 Q12 36 19 26'],
 w:[23,'M1 19 Q-1 43 11 20 Q8 42 21 21 Q22 15 18 18 Q17 23 24 21'],
 i:[9,'M4 19 Q-2 39 11 26 M6 12 l.4 -.7'],
 f:[14,'M0 26 Q20 6 13 5 C6 4 -2 48 6 43 Q14 39 5 24 L16 23'],
 I:[21,'M2 11 Q10 5 20 7 M13 8 L7 31 M1 32 Q8 30 16 31'],
 Y:[23,'M3 6 Q1 27 18 16 M21 5 Q18 30 10 33 Q1 36 1 29 Q1 25 15 22'],
 l:[11,'M0 27 Q17 7 10 5 Q4 3 3 27 Q3 36 12 27'],
 o:[15,'M11 19 C6 14 -3 29 4 31 Q11 34 13 22 Q13 17 10 19 Q10 24 16 21'],
 v:[15,'M1 19 Q1 43 13 21 Q14 15 11 19 Q12 24 16 21'],
 e:[14,'M0 26 Q13 24 10 19 C6 14 -3 29 5 31 Q10 33 15 26'],
 y:[16,'M3 19 Q-2 37 8 29 L14 19 C10 28 10 44 1 44 C-8 43 6 34 17 26'],
 u:[16,'M3 19 C-3 38 8 32 13 19 Q8 38 18 26'],
 a:[16,'M12 21 C10 13 -2 23 2 30 Q6 35 14 19 Q9 38 18 26'],
 r:[13,'M0 27 Q6 19 4 17 Q0 16 3 21 L11 20 Q5 35 15 27'],
 c:[14,'M11 22 C13 13 0 20 2 28 Q4 36 15 26'],
 t:[12,'M9 10 Q-2 42 14 26 M1 18 L14 17'],
 ' ':[10,'']
};
function phrase(text,emoji){
 const path=new Path2D();let width=0;
 for(const ch of text){const [advance,stroke]=glyph[ch];if(stroke)path.addPath(new Path2D(stroke),new DOMMatrix().translate(width,0));width+=advance}
 return {text,emoji,path,width}
}
const messages=[{text:'Donya',emoji:'🐱',path:signature,width:102},{...phrase('wifeyy','💍'),special:true},phrase('Baby','🥰'),phrase('I love you','❤️'),phrase('You are cute','😘'),phrase('My Little girl','🐱')];
let turn=0;
try{turn=Number(sessionStorage.getItem('shooting-star-index'))||0}catch{}
const heartShape=new Path2D('M0 5 C-1 4 -7 0 -5 -3 C-4 -6 -1 -5 0 -3 C2 -6 6 -5 6 -2 Q6 1 0 5Z');
const shootingStar=new Path2D('M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10');
function comet(){
 if(document.hidden||reduce.matches||$('dialog[open]')||$('.name-comet'))return;
 if(motion?.playState==='running'){motion.finished.then(comet,()=>{});return}
 const w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio||1,1.5);
 const scale=w<550?.64:.79, duration=w<550?6100:7600;
 // Each pass uses opposite sides of the sky, including straight and rising/falling diagonals.
 const routes=[[.15,.15],[.42,.13],[.13,.41],[.32,.32],[.39,.12],[.14,.42]];
 let pass=0;
 try{pass=Number(sessionStorage.getItem('sky-pass'))||0}catch{}
 const [startY,endY]=routes[pass%routes.length];
 try{turn=Number(sessionStorage.getItem('shooting-star-index'))||0}catch{}
 const pair=[0,1].map(i=>({
  message:messages[(turn+i)%messages.length],
  direction:(pass+i)%2?-1:1,
  from:h*(i?1-startY:startY),to:h*(i?1-endY:endY)
 }));
 turn=(turn+2)%messages.length;
 try{
  sessionStorage.setItem('shooting-star-index',String(turn));
  sessionStorage.setItem('sky-pass',String((pass+1)%routes.length))
 }catch{}
 // Each trail gets a small transparent surface. Move it via compositor transforms.
 const travel=w+450*scale;
 for(const star of pair){
  const {message,direction,from,to}=star,half=message.width/2;
  const canvas=star.canvas=document.createElement('canvas');
  canvas.className='name-comet';canvas.setAttribute('aria-hidden','true');
  canvas.width=Math.ceil(464*d);canvas.height=Math.ceil(108*d);
  canvas.style.transformOrigin=(direction===1?300:164)+'px 54px';
  const c=star.ctx=canvas.getContext('2d');c.scale(d,d);
  star.angle=Math.atan((to-from)*direction/travel);
  star.anchor=direction===1?300:164;
  const stamp=star.stamp=document.createElement('canvas');
  stamp.width=Math.ceil(320*d);stamp.height=Math.ceil(90*d);
  const ink=stamp.getContext('2d');ink.scale(d,d);ink.translate(160,45);
  ink.shadowBlur=9;ink.shadowColor='#ff89bd';
  ink.save();ink.translate(-half,-21);ink.lineJoin='round';ink.lineCap='round';
  if(message.special){
   const gold=ink.createLinearGradient(0,0,message.width,0);
   gold.addColorStop(0,'#ffbbd8');gold.addColorStop(.5,'#fff6c2');gold.addColorStop(1,'#ffc4e5');
   ink.strokeStyle=gold;ink.shadowColor='#ff5097';ink.shadowBlur=13;ink.lineWidth=3.6
  }else{ink.strokeStyle='#ffe3ee';ink.lineWidth=3.1}
  ink.stroke(message.path);ink.restore();
  ink.font='23px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
  ink.textBaseline='middle';ink.fillText(message.emoji,direction===1?half+7:-half-32,2);
  ink.translate(direction*(half+48),0);ink.fillStyle='#ffe8b6';ink.shadowColor='#ffbe72';ink.shadowBlur=13;ink.fill(shootingStar);
  $('#sky').after(canvas)
 }
 const stamps=Array.from({length:12},(_,i)=>{
  const tile=document.createElement('canvas');tile.width=tile.height=48;
  const g=tile.getContext('2d');g.translate(24,24);g.scale(2,2);
  g.shadowBlur=6;g.shadowColor='#ff89bd';g.lineWidth=1.3;
  g.strokeStyle=g.fillStyle=['#ffa6c5','#ffcfdd','#f6b7ff','#ffdfbf'][i%4];
  if(i%3)g.stroke(heartShape);else g.fill(heartShape);return tile
 });
 let covers=[],dirty=true;
 function measure(){
  dirty=false;covers=[];
  const add=(r,pad=6)=>{if(r.width&&r.height&&r.bottom>-10&&r.top<h+10)covers.push([r.left-pad,r.top-pad,r.width+pad*2,r.height+pad*2])};
  document.querySelectorAll('body>nav a,body>nav button,footer,main button,main a,main input,main textarea,main svg,main canvas,main img,.pair,#wishsky,.constellation-panel').forEach(el=>add(el.getBoundingClientRect()));
  const walker=document.createTreeWalker($('main'),NodeFilter.SHOW_TEXT),range=document.createRange();
  while(walker.nextNode()){
   const node=walker.currentNode;
   if(!node.nodeValue.trim()||node.parentElement.closest('svg,button,a'))continue;
   range.selectNodeContents(node);for(const rect of range.getClientRects())add(rect,4)
  }
 }
 measure();
 // Fade the whole message smoothly as it approaches content. No pixel clipping.
 function brightness(x,y,radius){
  let gap=65;
  for(const [a,b,width,height] of covers){
   const dx=Math.max(a-x,x-a-width,0),dy=Math.max(b-y,y-b-height,0);
   gap=Math.min(gap,Math.hypot(Math.max(0,dx-radius),Math.max(0,dy-12)));
  }
  const f=gap/65;
  return .29+.71*f*f*(3-2*f)
 }
 // Keep the flight on the compositor while the chapter changes. The small
 // canvas only redraws the twirling hearts, never the flight position.
 const start=performance.now();
 let lastDraw=-Infinity;
 for(const star of pair){
  const {direction,from,to,canvas,angle,anchor}=star;
  const poses=[0,1].map(t=>{
   const offset=-145*scale+travel*t;
   const x=direction===1?offset:w-offset,y=from+(to-from)*t;
   return {transform:'translate3d('+(x-anchor)+'px,'+(y-54)+'px,0) rotate('+angle+'rad) scale('+scale+')'}
  });
  star.flight=canvas.animate(poses,{duration,fill:'both'})
 }
 function shade(){
  measure();
  for(const star of pair){
   const {direction,from,to,message,canvas}=star;
   const opacity=Array.from({length:65},(_,i)=>{
    const t=i/64,offset=-145*scale+travel*t;
    return .92*brightness(direction===1?offset:w-offset,from+(to-from)*t,(message.width/2+24)*scale)
   });
   star.dim?.cancel();
   star.dim=canvas.animate({opacity},{duration,fill:'both'});
   star.dim.currentTime=star.flight.currentTime||0
  }
 }
 shade();
 const invalidate=()=>dirty=true;
 const resize=new ResizeObserver(invalidate);resize.observe(chapter);
 const retarget=()=>{resize.disconnect();resize.observe(chapter);invalidate()};
 window.addEventListener('chapterchange',retarget);
 addEventListener('scroll',invalidate,{passive:true});
 function stop(){removeEventListener('chapterchange',retarget);resize.disconnect();removeEventListener('scroll',invalidate);pair.forEach(s=>s.canvas.remove())}
 function paint(now){
  const t=(now-start)/duration;
  if(t>=1||reduce.matches||document.hidden||$('dialog[open]')||innerWidth!==w||innerHeight!==h||!pair[0].canvas.isConnected){stop();return}
  if(lastDraw>=0&&(motion?.playState==='running'||now-lastDraw<32)){requestAnimationFrame(paint);return}
  lastDraw=now;
  if(dirty)shade();
  for(const {message,direction,ctx:c,anchor,stamp} of pair){
   const half=message.width/2,phase=t*18+direction;
   c.clearRect(0,0,464,108);c.save();c.translate(anchor,54);
   // Reflect only the tail and spark. Lettering remains readable in both directions.
   c.save();c.scale(direction,1);
  const tail=c.createLinearGradient(-260,0,-half,0);
  tail.addColorStop(0,'transparent');tail.addColorStop(1,'#ffeabe');
  c.strokeStyle=tail;c.lineWidth=1.4;
  c.beginPath();c.moveTo(-260,0);c.bezierCurveTo(-185,Math.sin(phase)*25,-124,-9,-half-4,0);c.stroke();
  if(message.special){
   const tip=half+48;
   const ribbon=c.createLinearGradient(-260,0,-half,0);
   ribbon.addColorStop(0,'transparent');ribbon.addColorStop(1,'#ff91c6');
   c.strokeStyle=ribbon;
   c.beginPath();c.moveTo(-260,0);c.bezierCurveTo(-185,-Math.sin(phase)*35,-124,15,-half-4,0);c.stroke();
   for(let j=0;j<14;j++){
    const a=j/14,p=phase*.7-j*1.4,k=.17+.31*(.5+.5*Math.sin(p));
    c.save();c.translate(-half-8-a*207,Math.cos(p)*19);
    c.globalAlpha=1-a;c.fillStyle=j%2?'#fff0b9':'#ffd5f2';c.scale(k,k);c.fill(shootingStar);c.restore()
   }
   const pulse=(t*4)%1;
   for(let j=0;j<8;j++){
    const a=j*Math.PI/4+phase*.17,r=9+30*pulse;
    c.save();c.translate(tip+Math.cos(a)*r,Math.sin(a)*r);
    c.globalAlpha=Math.sin(pulse*Math.PI);c.scale(.73,.73);
    c.drawImage(stamps[j],-12,-12,24,24);c.restore()
   }
  }
  for(let i=0;i<16;i++){
   const p=phase-i*.81,r=12+12*(1+Math.cos(i*.5)),a=i/16;
   c.save();c.translate(half+11-i*21+Math.cos(p)*9,Math.sin(p)*r);
   if(i<10&&Math.abs(Math.sin(p)*r)<16){c.restore();continue}
   c.rotate(Math.cos(p)*.48);const size=(.56+.52*(1-a))*(1+.24*Math.cos(p));
   c.scale(size,size);c.globalAlpha=(1-a*.82)*.92;
   c.drawImage(stamps[i%12],-12,-12,24,24);c.restore()
  }
  c.restore();c.drawImage(stamp,-160,-45,320,90);c.restore()
  }
  requestAnimationFrame(paint)
 }
 requestAnimationFrame(paint)
}
function startFlights(){setTimeout(comet,1800);setInterval(comet,12000)}
if($('#opening')){
 const introObserver=new MutationObserver(()=>{if(!$('#opening')){introObserver.disconnect();startFlights()}});
 introObserver.observe(document.body,{childList:true})
}else startFlights();
function butterflies(d){
 if(reduce.matches)return;
 for(let i=0;i<7;i++){
 const b=temporary(d,'butterfly',3300);
 b.innerHTML='<svg viewBox="0 0 48 40"><path d="M24 23Q-5 -16 3 13Q4 21 13 23C-2 38 18 43 24 25C30 43 50 38 35 23Q44 21 45 13Q53 -16 24 23"/><path d="M23 27L24 17L25 27" stroke="#fff3d6"/></svg>';
 b.style.cssText='--dx:'+(i-3)*13+'%;--dy:'+(34+Math.random()*22)+'%;animation-delay:'+i*.115+'s;color:'+(i%2?'#ffd7b2':'#ffb5e5')
 }}
document.addEventListener('click',e=>{if(e.target.closest('.mail button,.album button,[data-open="letter-modal"]'))butterflies($('dialog[open]'))});
function mountEffects({listen,every,cleanup,signal}){
// Play one memory at a time, then return its date to the timeline.
if($('#clock')){
 const path=$('.our-path'),items=[...path.children],scenes=[...document.querySelectorAll('.memory-scene')];
 const clock=$('#clock .together'),toggle=$('#memory-toggle');
 const trails=items.slice(1).map(item=>{
  const trail=document.createElement('div');trail.className='heart-trail';trail.setAttribute('aria-hidden','true');
  trail.innerHTML='<svg width="100%" height="100%"><path pathLength="1"/></svg><b>♥</b><b>♥</b><b>♥</b>';
  item.append(trail);return trail
 });
 function measure(){
  for(const trail of trails){
   const w=trail.clientWidth,h=trail.clientHeight;
   const d=matchMedia('(max-width:640px)').matches?'M 16 0 C 0 '+h*.33+' 32 '+h*.66+' 16 '+h:
    'M 0 20 C '+w*.32+' -14 '+w*.68+' 54 '+w+' 20';
   trail.querySelector('path').setAttribute('d',d);
   trail.querySelectorAll('b').forEach(b=>b.style.offsetPath='path("'+d+'")')
  }
 }
 measure();listen('resize',measure);
 const parts=i=>[...items[i].children].slice(0,3);
 let generation=0,playing=false;
 const running=new Set();
 function stop(){
  generation++;
  for(const a of running)a.cancel();
  running.clear()
 }
 cleanup(stop);
 function reset(done){
  stop();playing=!done;
  toggle.textContent=done?'↻ Replay our story':'Skip to the clock →';
  clock.style.opacity=done?'1':'0';
  path.style.opacity='1';
  scenes.forEach((scene,i)=>{
   scene.hidden=true;
   parts(i).forEach(el=>el.style.opacity=done?'1':'0');
   if(i)trails[i-1].style.opacity=done?'1':'0'
  })
 }
 async function play(){
  reset(false);
  const id=generation;
  const run=(el,frames,duration,delay=0,easing='ease-in-out')=>{
   const anim=el.animate(frames,{duration,delay,easing,fill:'both'});
   running.add(anim);const finished=anim.finished;finished.catch(()=>{});return finished
  };
  const fade=(el,from,to,duration,delay=0)=>run(el,[{opacity:from},{opacity:to}],duration,delay);
  try{
   for(const [i,scene] of scenes.entries()){
    if(id!==generation)return;
    const orb=scene.querySelector('.date-orb'),notes=scene.querySelector('.memory-notes');
    scene.hidden=false;
    const offset=()=>{
     const a=items[i].firstElementChild.getBoundingClientRect(),b=orb.getBoundingClientRect();
     return 'translate('+(a.left+a.width/2-b.left-b.width/2)+'px,'+(a.top+a.height/2-b.top-b.height/2)+'px) scale('+(43/b.width)+')'
    };
    if(i)fade(path,1,0,450);
    const still='translate(0px,0px) scale(1)';
    run(orb,[{transform:i?offset():'translate(0px,85px) scale(.08)',opacity:0},
     {opacity:1,offset:.25},{transform:'translate(0px,-5px) scale(1.065)',offset:.68},
     {transform:'translate(0px,2px) scale(.975)',offset:.86},{transform:still,opacity:1}],1050,i?0:350,'cubic-bezier(.23,.63,.34,1)');
    // Leave a clear beat between clouds, with just one message visible.
    const bubbles=[...notes.children];
    let delay=1160;
    const arrivals=bubbles.map((el,j)=>{
     const direction=j%2?1:-1;
     const duration=2900+Math.max(0,el.textContent.length-28)*32;
     const float=(x,y,size)=>'translate3d('+direction*x+'px,'+y+'px,0) scale('+size+')';
     const frames=reduce.matches?[{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.9},{opacity:0}]:[
      {opacity:0,transform:float(9,22,.88)},
      {opacity:1,transform:float(3,5,1),offset:.19},
      {opacity:1,transform:float(-3,-3,1.015),offset:.51},
      {opacity:1,transform:float(-1,-6,1),offset:.8},
      {opacity:0,transform:float(5,-24,.96)}
     ];
     const arrival=run(el,frames,duration,delay,'linear');
     delay+=duration+60;
     return arrival
    });
    await Promise.all(arrivals);
    if(id!==generation)return;
    if(i)fade(path,0,1,650);
    parts(i).forEach((el,j)=>fade(el,0,1,450,650+j*90));
    await run(orb,[{opacity:1,transform:still},{opacity:1,offset:.7},{opacity:0,transform:offset()}],1000,0,'cubic-bezier(.6,0,.23,1)');
    if(id!==generation)return;
    scene.hidden=true;
    const link=trails[i];
    if(!link)break;
    link.style.opacity='1';
    const line=link.querySelector('path');
    run(line,[{strokeDashoffset:1},{strokeDashoffset:0}],1550,450);
    await Promise.all([...link.querySelectorAll('b')].map((b,j)=>run(b,[
      {offsetDistance:'0%',opacity:0},{opacity:1,offset:.13},{opacity:1,offset:.8},
      {offsetDistance:'100%',opacity:0}],1550,450+j*105)))
   }
   if(id!==generation)return;
   await fade(clock,0,1,1050,320);
   if(id===generation)reset(true)
  }catch(error){if(id===generation){reset(true);console.warn(error)}}
 }
 toggle.onclick=()=>playing?reset(true):play();
 if(reduce.matches||!clock.animate)reset(true);else play();
 const quiet=()=>{if(reduce.matches)reset(true)};
 reduce.addEventListener?.('change',quiet);cleanup(()=>reduce.removeEventListener?.('change',quiet))
}
// Sample each curve independently so all letters can gather at once.
if($('#namesky')){
 const canvas=$('#nameStars'),ctx=canvas.getContext('2d');
 const W=1000,H=420,dpr=Math.min(2,Math.max(1,canvas.clientWidth*devicePixelRatio/W));
 canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);ctx.scale(dpr,dpr);
 const paper=document.createElement('canvas');paper.width=canvas.width;paper.height=canvas.height;
 const pen=paper.getContext('2d');pen.scale(dpr,dpr);pen.lineJoin=pen.lineCap='round';
 const ink=pen.createLinearGradient(160,115,840,280);
 [[0,'#ffeac8'],[.23,'#ffceda'],[.48,'#fff6de'],[.74,'#ffb9d6'],[1,'#ffe8cb']].forEach(([n,c])=>ink.addColorStop(n,c));
 const strokes=[
  'M112 231 C163 261 241 211 267 128 C289 59 245 92 238 135 C225 211 194 289 151 292 C109 295 146 246 198 250',
  'M164 167 C119 117 290 28 370 92 C444 152 343 276 235 269 C198 267 172 241 205 236 C249 229 320 303 392 211',
  'M431 187 C412 162 359 230 384 255 C408 280 458 210 432 188 C414 174 408 224 470 197',
  'M456 248 Q464 225 477 193 Q462 226 453 258 C478 214 551 140 528 209 C503 287 547 246 578 202',
  'M586 187 C574 209 550 275 590 250 Q613 237 645 183 C625 233 607 329 548 351 C507 366 502 326 560 297 Q629 264 690 198',
  'M748 198 C742 153 650 223 677 253 C698 276 741 208 751 184 C699 295 807 233 838 189',
  'M838 189 C794 156 806 122 830 130 Q844 133 846 149 C877 104 912 152 838 189',
  'M289 339 C418 255 610 314 713 299 C840 281 905 213 933 240 C950 261 906 272 886 249'
 ];
 let seed=271;const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 function glint(c,x,y,r,tone='#fff4da'){
  const halo=c.createRadialGradient(x,y,0,x,y,r*2);
  halo.addColorStop(0,'#fff4e5');halo.addColorStop(.15,'#ffbfd699');halo.addColorStop(1,'#ff699800');
  c.fillStyle=halo;c.fillRect(x-r*2,y-r*2,4*r,4*r);
  c.save();c.translate(x,y);c.scale(r*.75,r);c.fillStyle=tone;c.fill(shootingStarSmall);c.restore()
 }
 const shootingStarSmall=new Path2D('M0 -1 Q.08 -.08 .93 0 Q.08 .08 0 1 Q-.08 .08 -.93 0 Q-.08 -.08 0 -1');
 const points=[];
 for(const [i,stroke] of strokes.entries()){
  const guide=document.createElementNS('http://www.w3.org/2000/svg','path');guide.setAttribute('d',stroke);
  const length=guide.getTotalLength(),n=Math.ceil(length/(i===7?11:7));
  for(let k=0;k<=n;k++){
   const {x,y}=guide.getPointAtLength(k/n*length);
   const major=k%8===3;
   points.push({x,y,move:k===0,major,size:major?5+random()*5:1.3+random()*2.1,
    sx:12+random()*(W-24),sy:9+random()*(H-18),bend:(random()-.5)*105,
    delay:random()*.24,duration:.55+random()*.21,phase:random()*6.28});
  }
 }
 // The sky ornaments fly in with the same easing as the letters.
 const ornaments=[];
 function gather(x,y,size,alpha=1){
  ornaments.push({x,y,size,alpha,move:true,sx:12+random()*(W-24),sy:9+random()*(H-18),
   bend:(random()-.5)*105,delay:random()*.19,duration:.52+random()*.18,phase:random()*6.28})
 }
 function backdrop(){
  pen.clearRect(0,0,W,H);
  for(let i=0;i<390;i++){
   const x=random()*W,y=random()*H;
   const a=Math.max(0,1-Math.hypot((x-500)/540,(y-210)/230));
   pen.fillStyle='rgba(255,222,230,'+a*(.1+random()*.72)+')';
   const radius=random()*1.45+.25;
   if(a>.12)gather(x,y,radius*1.55,a*.74);
   pen.beginPath();pen.arc(x,y,radius,0,7);pen.fill()
  }
  for(let i=0;i<88;i++){
   const a=i*Math.PI/44,dx=451*Math.cos(a),dy=135*Math.sin(a);
   gather(501+dx*Math.cos(.16)+dy*Math.sin(.16),211-dx*Math.sin(.16)+dy*Math.cos(.16),1.5,.48)
  }
  pen.lineWidth=.85;pen.strokeStyle='#f1cdde44';pen.setLineDash([1,6]);
  pen.beginPath();pen.ellipse(501,211,451,135,-.16,0,Math.PI*2);pen.stroke();pen.setLineDash([]);
  function join(nodes){
   pen.beginPath();for(const [x,y] of nodes)pen.lineTo(x,y);
   pen.lineWidth=1.1;pen.strokeStyle='#ffcfdf70';pen.stroke();
   nodes.forEach(([x,y],i)=>{const r=i%3===0?6:3.3;gather(x,y,r);glint(pen,x,y,r)})
  }
  join([[37,190],[67,159],[99,162],[117,116],[166,94]]);
  join([[764,101],[799,71],[842,78],[881,28]]);
  join([[70,300],[98,320],[131,317],[160,351],[211,348]]);
  join([[775,356],[828,330],[869,345],[934,299]]);
  // A daisy among the stars.
  pen.save();pen.translate(116,114);
  for(let i=0;i<11;i++){
   const angle=(i+1)*Math.PI*2/11;
   for(const d of [12,21,30])gather(116+d*Math.sin(angle),114-d*Math.cos(angle),d===30?3:1.8);
   pen.rotate(Math.PI*2/11);pen.fillStyle='#fff1de26';pen.strokeStyle='#ffe5cecb';pen.lineWidth=1.2;
   pen.beginPath();pen.ellipse(0,-18,4.6,12,0,0,Math.PI*2);pen.fill();pen.stroke()
  }
  pen.restore();gather(116,114,10);glint(pen,116,114,12,'#ffcf79');
  // Two pointed ears and a curled tail form the little cat.
  pen.save();pen.translate(32,-26);
  const catPath='M850 86 L849 54 L868 68 Q879 63 891 68 L910 54 L906 88 Q903 101 893 105 C915 121 917 147 899 157 L861 157 C845 147 849 120 865 105 Q852 101 850 86 M898 157 C935 161 948 131 933 119 C922 111 913 128 927 130 M862 87 Q867 92 872 87 M886 87 Q891 92 896 87 M874 96 Q879 100 884 96';
  const cat=new Path2D(catPath),outline=document.createElementNS('http://www.w3.org/2000/svg','path');
  outline.setAttribute('d',catPath);
  const length=outline.getTotalLength();
  for(let d=0;d<length;d+=7){
   const {x,y}=outline.getPointAtLength(d);gather(x+32,y-26,2.25)
  }
  pen.strokeStyle='#ffd2dfde';pen.lineWidth=1.9;pen.stroke(cat);
  [[849,54],[910,54],[861,157],[898,157],[933,119],[879,95]].forEach(([x,y])=>{gather(x+32,y-26,5);glint(pen,x,y,5)});
  pen.restore();
  for(const [x,y,r] of [[88,246,12],[353,346,8],[512,88,12],[709,60,6],[943,211,8],[275,393,5],[692,355,10],[462,134,6]]){gather(x,y,r);glint(pen,x,y,r)}
 }
 seed=107;backdrop();
 points.push(...ornaments);
 const skyBox=canvas.parentElement;
 // Cache the glows so only positions and opacity change during the flight.
 const spark=document.createElement('canvas');spark.width=spark.height=80;
 glint(spark.getContext('2d'),40,40,20);
 const clamp=v=>Math.max(0,Math.min(1,v));
 const smooth=v=>v*v*(3-2*v);
 let frame=0;
 function playSky(){
  cancelAnimationFrame(frame);
  const begin=performance.now();
  function draw(now){
   if(signal.aborted)return;
   const t=reduce.matches?1:clamp((now-begin)/3500);
   ctx.clearRect(0,0,W,H);
   const reveal=smooth(clamp((t-.69)/.29));
   if(reveal){ctx.globalAlpha=reveal;ctx.drawImage(paper,0,0,W,H);ctx.globalAlpha=1}
   if(t===0)skyBox.classList.remove('assembled');
   if(t===1)skyBox.classList.add('assembled');
   ctx.beginPath();
   let prev;
   for(const v of points){
    const p=smooth(clamp((t-v.delay)/v.duration)),q=1-p;
    const arc=4*p*q*v.bend;
    v.p=p;v.cx=v.x+(v.sx-v.x)*q+arc*.45;v.cy=v.y+(v.sy-v.y)*q+arc;
    if(!v.move&&Math.min(prev.p,p)>.975){
     ctx.moveTo(prev.cx,prev.cy);ctx.lineTo(v.cx,v.cy)
    }
    prev=v
   }
   ctx.globalAlpha=smooth(clamp((t-.52)/.38));
   ctx.lineJoin=ctx.lineCap='round';
   ctx.strokeStyle='#ff77aa33';ctx.lineWidth=4;ctx.stroke();
   ctx.strokeStyle=ink;ctx.lineWidth=1.25;ctx.stroke();
   for(const v of points){
    if(v.alpha!==undefined&&reveal===1)break;
    const r=v.size*(.68+.32*v.p);
    ctx.globalAlpha=.55+.45*v.p+.25*(1-v.p)*Math.sin(t*15+v.phase);
    if(v.alpha!==undefined)ctx.globalAlpha*=v.alpha*(1-reveal);
    ctx.drawImage(spark,v.cx-r*2,v.cy-r*2,r*4,r*4)
   }
   ctx.globalAlpha=1;
   if(t<1)frame=requestAnimationFrame(draw)
  }
  draw(begin)
 }
 const start=()=>{if(!signal.aborted)playSky()};
 const ready=requestAnimationFrame(()=>{if(signal.aborted)return;if(motion?.playState==='running')motion.finished.then(start,()=>{});else start()});
 cleanup(()=>{cancelAnimationFrame(ready);cancelAnimationFrame(frame)});
 $('#replaySky').onclick=playSky
}
// Equirectangular map, two SVG units per degree.
if($('#distance')){
const atlas=$('#atlas');
const homePins=[[360+2*78.4867,180-2*17.385,'Hyderabad, India'],[360+2*9.9937,180-2*53.5511,'Hamburg, Germany']];

function map(points){
 const [[x,y],[u,v]]=points||[[175,198],[536,142]];
 const path=$('#route');path.setAttribute('d','M'+x+' '+y+' Q'+(x+u)/2+' '+Math.max(5,Math.min(v,y)-Math.hypot(x-u,y-v)*.35)+' '+u+' '+v);
 $('#pins').innerHTML=[ [x,y],[u,v] ].map(([a,b],i)=>'<g transform="translate('+a+' '+b+')"><circle r="13" fill="#ff416c" opacity=".26"/><circle r="5" fill="#ffd5dd" stroke="#ff4263" stroke-width="2"/><text x="'+((a>630||i&&a>110)?-12:12)+'" y="'+(b<28?24:-12)+'" text-anchor="'+((a>630||i&&a>110)?'end':'start')+'">'+(i?'Donya':'Jithin')+'</text></g>').join('');
 const rad=Math.PI/360;
 const h=Math.sin((v-y)*rad/2)**2+Math.cos((180-y)*rad)*Math.cos((180-v)*rad)*Math.sin((x-u)*rad/2)**2;
 const km=Math.round(12742*Math.asin(Math.sqrt(Math.min(1,h))));
 const caption=$('#threadText');
 caption.textContent=(points[0][2]||'Jithin')+'  ♡  '+(points[1][2]||'Donya');
 const distance=document.createElement('strong');
 distance.className='love-km';
 distance.textContent='About '+km.toLocaleString('en-US')+' km apart · one red thread';
 caption.append(distance);
 if(!reduce.matches){
   const route=path.getAttribute('d'),mid=path.getPointAtLength(path.getTotalLength()/2);
   const heart='M0 9C-22-6-6-14 0-6C6-14 22-6 0 9Z';
   function traveler(color,points,opacity){
     return `<g class="traveler"><path fill="${color}" stroke="#ffe2ee" stroke-width="1.3" d="${heart}"/>
     <animateMotion dur="12s" repeatCount="indefinite" calcMode="linear" keyTimes="0;.32;.64;.68;.86;1" keyPoints="${points}" path="${route}"/>
     <animate attributeName="opacity" dur="12s" repeatCount="indefinite" keyTimes="0;.32;.64;.68;.86;.88;.98;1" values="${opacity}"/></g>`
   }
   $('#pins').insertAdjacentHTML('beforeend',
     traveler('#ff477d','0;1;0;0;.5;.5','1;1;1;1;1;0;0;0')+
     traveler('#ffc3e0','1;1;1;1;.5;.5','0;0;0;1;1;0;0;0')+
     `<g transform="translate(${mid.x} ${mid.y})"><g class="joined-heart">
       <circle fill="none" stroke="#ffc2cc" stroke-width="1" r="19"/>
       <path fill="#ff4278" stroke="#fff0ce" d="${heart}"/>
       <animateTransform attributeName="transform" type="scale" values="0;0;1.7;1.2;1.45;0" keyTimes="0;.855;.89;.92;.96;1" dur="12s" repeatCount="indefinite"/>
     </g></g>`);
 }
}
map(homePins);
const routeView=new IntersectionObserver(entries=>{
 if(entries[0].isIntersecting){atlas.classList.add('arrived');routeView.disconnect()}
},{threshold:.25});routeView.observe(atlas);cleanup(()=>routeView.disconnect());

}
if($('#handhold')){
const hand=$('#handhold'),hold=$('#hold'),palms=[...hand.querySelectorAll('.promise-palm')];
const words=$('#handWords'),initial=words.textContent;
let progress=0,target=0,frame=0,last=0,auto=0;
const ease=t=>t*t*t*(10+t*(-15+6*t));
const section=(a,b)=>ease(Math.max(0,Math.min(1,(progress-a)/(b-a))));
const maskHand=hand.querySelector('.occlusion'),warm=hand.querySelector('.warmth');
function pose(){
 const reach=section(0,.85),rest=section(.78,1);
 const left='translate('+(-101*(1-reach))+' '+(20*(1-reach)+rest*4)+') rotate('+(-9*(1-reach))+' 132 125)';
 const right='translate('+(105*(1-reach))+' '+(-37*(1-reach)+rest*4)+') rotate('+(9*(1-reach))+' 310 116)';
 palms[0].setAttribute('transform',left);
 palms[1].setAttribute('transform',right);maskHand.setAttribute('transform',right);
 warm.setAttribute('opacity',section(.5,1));
 const copy=progress>.89?'Holding your hand forever till death part us ❤️':initial;
 if(words.textContent!==copy)words.textContent=copy;hand.classList.toggle('at-ease',progress>.89)
}
function tick(now){
 const step=Math.max(0,now-last)/(target?1650:1250);last=now;
 progress=target?Math.min(1,progress+step):Math.max(0,progress-step);
 pose();frame=progress===target?0:requestAnimationFrame(tick)
}
function moveTo(next){
 clearTimeout(auto);target=next;hand.classList.toggle('holding',!!next);
 if(reduce.matches){progress=target;pose();return}
 if(!frame){last=performance.now();frame=requestAnimationFrame(tick)}
}
pose();
const release=()=>moveTo(0);
hold.onpointerdown=e=>{if(e.button!==0||!e.isPrimary)return;try{hold.setPointerCapture(e.pointerId)}catch{}moveTo(1)};
hold.onlostpointercapture=hold.onpointercancel=hold.onpointerup=release;
hold.onkeydown=e=>{if([' ','Enter'].includes(e.key)&&!e.repeat){e.preventDefault();moveTo(1)}};
hold.onkeyup=hold.onblur=release;
listen('blur',release);listen('pagehide',release);
hold.onclick=e=>{if(!e.detail){moveTo(1);auto=setTimeout(release,4000)}};
cleanup(()=>{cancelAnimationFrame(frame);clearTimeout(auto)});

}
// Branches lengthen as the saved relationship clock advances.
if($('#tree')){
 const tree=$('#tree'),art=$('#tree svg'),age=$('#age');
 const stages=['Seed','Little plant','Sapling','First branches','New leaves','First buds','First blossoms','Flowering canopy','Starlit boughs','Celestial tree','World Tree'];
 const types=['Cherry blossom','Willow','Golden oak'];
 const today=()=>Math.min(100,Math.max(1,1+Math.floor((Date.now()-window.togetherSince)/86400000)));
 let actual=today(),day=actual,kind=types.indexOf(read('treeShape',types[0])),timer,preview=false,playing=false;
 if(kind<0)kind=0;
 const lines=['Our love is eternal like this tree of universe','There is no end to our love'];
 art.setAttribute('viewBox','0 0 600 430');
 art.insertAdjacentHTML('beforebegin','<div class="tree-picks">'+types.map(t=>'<button data-heart-frame>'+t+'</button>').join('')+'</div>');
 art.insertAdjacentHTML('afterend','<div id="tree-vow" hidden>'+lines.join('<br>')+'</div>');
 age.insertAdjacentHTML('afterend','<div class="tree-track"><input aria-label="Preview tree growth by day" type="range" min="1" max="100"><div><span>Day 1</span><span>Day 50</span><span>Day 100</span></div></div><div class="tree-actions"><button id="tree-play">Watch all stages</button><button id="tree-now">Today</button></div>');
 const range=$('#tree input'),play=$('#tree-play'),now=$('#tree-now'),vow=$('#tree-vow'),picks=tree.querySelectorAll('.tree-picks button');
 function picture(d){
  const step=Math.floor(d/10),world=d===100;
  const [dark,light,bright]=[['#b64985','#ff97bd','#ffe1cc'],['#317c82','#79d7be','#d8ffda'],['#bd6037','#ffaf47','#fff1ab']][kind];
  let seed=171,rand=()=>((seed=seed*16807%2147483647)/2147483647);
  let svg='<defs><radialGradient id="tree-halo"><stop stop-color="'+light+'" stop-opacity=".36"/><stop offset="1" stop-color="'+dark+'" stop-opacity="0"/></radialGradient><linearGradient id="tree-bark"><stop stop-color="#703966"/><stop offset=".53" stop-color="#ffbf93"/><stop offset="1" stop-color="#83415a"/></linearGradient></defs>';
  svg+='<ellipse cx="300" cy="343" rx="196" ry="42" fill="url(#tree-halo)"/><path d="M100 344Q300 332 500 344Q300 338 100 344" fill="#ffdbb6"/>';
  if(d===1)return svg+'<g transform="translate(300 320) rotate(32)"><circle r="97" fill="url(#tree-halo)"/><path d="M0 -27C-49 17 -1 39 15 15Q27 1 0 -27" fill="#eba575" stroke="#ffe5bb" stroke-width="3"/><path d="M0 -19Q-15 1 -4 16" fill="none" stroke="#fff1be" stroke-width="3"/></g>';
  if(d<30){
   const h=24+d*5;
   svg+='<path d="M300 340q-14 -'+h*.5+' 0 -'+h+'" fill="none" stroke="#b8cea1" stroke-width="6"/>';
   for(let i=0;i<Math.ceil(d/5);i++)svg+='<path transform="translate(296 '+(343-h+i*h*.14)+') scale('+(i%2?-1:1)+' 1)" d="M0 0Q3 -35 51 -34Q42 4 0 0" fill="'+(i%2?'#70bda0':'#c3e598')+'"/>';
   return svg
  }
  const scale=.46+.54*(d-30)/70;
  svg+='<g transform="translate(300 340) scale('+scale+')"><ellipse cy="-178" rx="279" ry="170" fill="url(#tree-halo)"/>';
  if(d>=80){
   svg+='<g fill="none" stroke="#ffdb9d" opacity=".58"><circle cy="-149" r="166"/><circle cy="-149" r="161" stroke-dasharray="1 7"/><ellipse cy="-139" rx="267" ry="79" transform="rotate(-13 0 -139)"/></g>';
   if(world)for(let i=0;i<23;i++){
    const x=(i-11)*17,y=78-Math.abs(x)*.33;
    svg+='<path d="M0 -28 Q0 4 '+x*.41+' 13 T'+x+' '+y+'" fill="none" stroke="#ffc291" stroke-width="2"/><circle cx="'+x+'" cy="'+y+'" r="3" fill="#fff4cd"/>'
   }
  }
  let wood='',leaves='';
  function limb(x,y,a,l,n,w){
   const X=x+l*Math.sin(a),Y=y-l*Math.cos(a);
   wood+='<path d="M'+x+' '+y+' Q'+((x+X)/2+8)+' '+((y+Y)/2)+' '+X+' '+Y+'" stroke="'+(n>2?'#cb8278':'#e5a787')+'" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>';
   if(n){
    for(const side of [-1,1])limb(X,Y,a*.78+side*([.5,.59,.68][kind]+rand()*.23-.12),l*(.69+rand()*.1),n-1,w*.68);
   }else if(step>=4){
    if(kind===1){
     const drop=35+rand()*66;
     leaves+='<path d="M'+X+' '+Y+'q-14 32 0 '+drop+'" fill="none" stroke="'+light+'"/>';
     for(let k=0;k<drop;k+=9)leaves+='<ellipse cx="'+(X-6*Math.sin(k/drop*Math.PI))+'" cy="'+(Y+k)+'" rx="3" ry="7" fill="'+(k%2?light:bright)+'"/>'
    }
    for(let i=0;i<(step<6?3:8);i++){
     const u=X+rand()*38-19,v=Y+rand()*30-15;
     leaves+='<ellipse transform="translate('+u+' '+v+') rotate('+rand()*180+')" rx="'+(4+rand()*5)+'" ry="'+(kind===2?11:6)+'" fill="'+(step===4?'#85c899':i<3?dark:i<6?light:bright)+'" opacity=".89"/>'
    }
   }
  }
  for(let i=-2;i<=2;i++)limb(0,-82, i*[.53,.59,.61][kind],kind===2?78:72,Math.min(5,step-2),15);
  svg+=wood+'<path stroke="#d79785" stroke-width="1.5" fill="url(#tree-bark) #ba786c" d="M-89 1Q-2 -8 -18 -64Q-25 -94 -67 -115Q-15 -97 0 -77L4 -147Q10 -77 16 -87L67 -112Q-10 -58 30 -21Q42 -7 91 1Q5 -6 0 4Z"/>'+leaves;
  if(world){
   svg+='<path fill="#fff1cd" d="M0 -60C-40 -87 -10 -106 0 -88C10 -106 40 -87 0 -60"/>';
   for(let i=0;i<44;i++)svg+='<path class="tree-star" style="animation-delay:-'+rand()*3+'s" fill="#fff8d0" transform="translate('+(rand()*498-249)+' '+(-rand()*276-29)+')" d="M0 -8L2 -2L6 0L2 2L0 8L-2 2L-6 0L-2 -2Z"/>'
  }
  return svg+'</g>'
 }
 let frame=0,lastStage='',lastDay=0;
 const track=range.parentElement;
 function position(value){
  const progress=(value-1)/99;
  track.style.setProperty('--travel',progress*100+'%');
  track.style.setProperty('--adjust',(1-2*progress)*12+'px');
  range.value=Math.floor(value);
 }
 function labelDay(d){
  day=d;
  const label='Day '+d+' · '+stages[Math.floor(d/10)];
  age.textContent=label;art.setAttribute('aria-label',types[kind]+' · '+label);
  range.setAttribute('aria-valuetext',label);
  now.textContent='Today · '+actual;play.textContent=playing?'Stop preview':'Watch all stages';
  picks.forEach((b,i)=>b.setAttribute('aria-pressed',i===kind));
 }
 function draw(d){
  position(d);labelDay(d);lastStage='';
  art.innerHTML=picture(d);vow.hidden=d!==100||playing;
 }
 function stop(){
  cancelAnimationFrame(frame);clearTimeout(timer);
  if(playing){
   playing=false;tree.removeAttribute('data-previewing');draw(day);
   document.dispatchEvent(new Event('dreamfinished'))
  }
 }
 function finale(){
  stop();
  const dialog=document.createElement('dialog');dialog.id='tree-finale';
  dialog.innerHTML='<div aria-live="polite"></div><button aria-label="Back to tree">×</button>';
  tree.append(dialog);dialog.showModal();
  let t;
  const close=()=>{clearTimeout(t);dialog.remove();document.dispatchEvent(new Event('dreamfinished'))};
  dialog.onclose=()=>{
   close();
   if(signal.aborted)return;
   actual=today();
   if(preview && actual<100 && !reduce.matches)watch(true);
   else {preview=false;draw(actual)}
  };
  dialog.querySelector('button').onclick=()=>dialog.close();cleanup(close);
  function show(i){
   if(i===2){
    dialog.firstElementChild.innerHTML='<svg viewBox="0 0 600 430" role="img" aria-label="World Tree">'+picture(100).replaceAll('tree-halo','final-halo').replaceAll('tree-bark','final-bark')+'</svg><strong>World Tree</strong>'+lines.join('<br>');
    t=setTimeout(()=>dialog.close(),15000);
   }else{
    dialog.firstElementChild.innerHTML='<em>'+lines[i]+'</em>';t=setTimeout(()=>show(i+1),4500)
   }
  }
  show(0)
 }
 function watch(reverse=false){
  playing=true;tree.setAttribute('data-previewing','');vow.hidden=true;
  lastStage='';lastDay=0;
  let elapsed=0,previous;
  function tick(time){
   if(!playing)return;
   if(previous!==undefined)elapsed+=Math.min(250,Math.max(0,time-previous));
   previous=time;
   const fraction=Math.min(1,elapsed/(reverse?6000:30000));
   const eased=fraction*fraction*(3-2*fraction);
   const value=reverse?100-(100-actual)*eased:1+99*fraction;
   const d=Math.floor(value);
   position(value);
   if(lastDay!==d){labelDay(d);lastDay=d}
   const start=d<2?1:d<10?2:Math.floor(d/10)*10,end=start===1?2:start===2?10:Math.min(100,start+10);
   const key=kind+'-'+start;
   if(key!==lastStage){
    lastStage=key;
    const layer=k=>'<g>'+picture(k).replaceAll('tree-halo','halo-'+k).replaceAll('tree-bark','bark-'+k)+'</g>';
    art.innerHTML=layer(start)+(start===100?'':layer(end))
   }
   if(start<100){
    const p=(value-start)/(end-start),mix=reduce.matches?0:p*p*(3-2*p);
    const [a,b]=art.children;
    a.style.opacity=1-mix;b.style.opacity=mix;
    if(!reduce.matches){
     const growth=start>=30?(.54/70*(end-start))/(.46+.54*(start-30)/70):.12;
     const size=1+p*growth;
     a.setAttribute('transform','translate(300 340) scale('+size+') translate(-300 -340)');
     b.setAttribute('transform','translate(300 340) scale('+size/(1+growth)+') translate(-300 -340)')
    }
   }
   if(fraction===1){
    if(reverse){stop();preview=false;draw(actual)}
    else timer=setTimeout(finale,1100);
    return
   }
   frame=requestAnimationFrame(tick)
  }
  tick(performance.now())
 }
 play.onclick=()=>{if(playing){stop();return}preview=true;watch()};
 now.onclick=()=>{stop();preview=false;draw(actual);if(actual===100)finale()};
 picks.forEach((b,i)=>b.onclick=()=>{kind=i;try{localStorage.setItem('ourUniverse7:treeShape',JSON.stringify(types[i]))}catch{}if(playing&&day<100){lastStage='';lastDay=0}else draw(day)});
 range.oninput=()=>{stop();preview=true;draw(+range.value)};
 range.onchange=()=>{if(day===100)finale()};
 function refresh(){const next=today();if(actual===next)return;actual=next;now.textContent='Today · '+actual;if(!preview){draw(actual);if(actual===100)finale()}}
 draw(actual);if(actual===100)finale();
 listen('pageshow',refresh);every(refresh,60000);cleanup(stop)
}
if($('#planet')){
const keeps=[
['A spot for your cat. I’m pretty sure we’re going to have to ask permission to sit here.',`<path d="M279 87q48 5 37-29q-5-10-11-2q-3 4 2 10q2 13-26 9" fill="#392039"/><path d="M236 90Q226 76 241 57L236 28L252 39Q262 36 271 39L286 27L281 56Q293 77 282 90Z" fill="#271a36" stroke="#f6b6cc"/><path d="M245 52q5 6 10 0m11 0q5 6 10 0M257 58l4 3 4-3M248 88v-9m22 9v-9" fill="none" stroke="#ffd0d9" stroke-width="2"/>`],
['A hillside of daisies and lilies. You get the first bouquet.',[[-26,55],[0,34],[27,62]].map(([x,y],i)=>'<path stroke="#85b295" stroke-width="3" d="M260 92L'+(260+x)+' '+y+'"/><g transform="translate('+(260+x)+' '+y+')" fill="'+(i===1?'#ffadd3':'#fff3dd')+'">'+Array.from({length:10},(_,k)=>'<ellipse cy="-10" rx="4" ry="10" transform="rotate('+36*k+')"/>').join('')+'<circle r="6" fill="#ffba51"/></g>').join('')],
['A cake for the girl who gave me my favorite birthday. Your turn to make a wish.',`<rect x="219" y="53" width="82" height="38" rx="7" fill="#df7d9c"/><path fill="#fff0da" d="M219 65q-3-18 13-17h55q16 0 14 17q-8 15-17 0q-10 15-23 0q-12 15-23 0q-9 15-19 0"/><path stroke="#ffdcce" stroke-width="5" d="M260 49v-19"/><path fill="#ffc660" d="M260 30q-12-4 1-21q11 18-1 21"/>`]];
keeps.push(
 ['Two cups of chai on our windowsill. Yours is the one I warmed between my hands.',
  `<g stroke-linecap="round"><path d="M195 92h130" stroke="#c59791" stroke-width="5"/>
  <g fill="none" stroke="#ffe2c9" stroke-width="3"><path d="M224 57q-8-8 0-17t0-14M279 55q-8-8 0-16t0-12"/></g>
  <path d="M235 65h10q12 1 6 11q-3 5-13 4M295 65h10q12 1 6 11q-3 5-13 4" fill="none" stroke="#ffd0cb" stroke-width="4"/>
  <path d="M204 60h37l-4 23q-12 13-26 0Z" fill="#f7afba"/><path d="M263 60h37l-4 23q-12 13-26 0Z" fill="#c6bcf0"/></g>`],
 ['A bench just for us. Come sit a little closer, My Love.',
  `<g stroke="#ffc59e" stroke-linecap="round"><path d="M204 53h109m-109 11h109m-115 12h122" stroke-width="7"/><path d="M212 91V51m94 40V51" stroke-width="4"/></g><path d="M260 43q-23-13-12-21q6-4 12 4q6-8 12-4q11 8-12 21" fill="#ff98b8"/>`],
 ['A telescope with room for two. Pick a star, Donya, and we’ll give it a name.',
  `<g stroke="#ffd6bc" stroke-width="4" stroke-linecap="round"><path d="M260 60l-22 32m22-32 21 32m-21-32v31"/><path d="M233 54l49-23 6 12-48 23Z" fill="#aa91c8"/><path d="M281 29l9 16" stroke-width="7"/></g><path d="m309 15 2 7 7 2-7 2-2 7-2-7-7-2 7-2Z" fill="#ffdfa7"/>`]
);
const world=$('#world'),ring=world.querySelector('svg'),note=$('#planetNote');
const stars=[[260,178],[194,166],[192,235],[260,295],[328,235],[326,166]];
const arcs=['M260 178 Q227 140 194 166','M194 166 Q162 193 192 235','M192 235 Q216 265 260 295','M260 295 Q304 265 328 235','M328 235 Q358 193 326 166','M326 166 Q293 140 260 178'];
ring.querySelector('defs').insertAdjacentHTML('beforeend',`
 <radialGradient id="littleMoon" cx=".3" cy=".28" r=".75"><stop stop-color="#fffce2"/><stop offset=".6" stop-color="#f8caac"/><stop offset="1" stop-color="#a86590"/></radialGradient>
 <radialGradient id="dusk" cx=".55" cy=".44" r=".56"><stop stop-color="#442044" stop-opacity=".54"/><stop offset="1" stop-color="#371c50" stop-opacity="0"/></radialGradient>`);
ring.querySelector('#keepsake').previousElementSibling.insertAdjacentHTML('beforebegin',`
 <circle cx="260" cy="231" r="142" fill="url(#dusk)"/>
 <g class="planet-map">
 ${arcs.map(d=>'<path d="'+d+'" pathLength="1"/>').join('')}
 ${stars.map(([x,y])=>'<g transform="translate('+x+' '+y+')"><path d="M0 -11 Q1 -1 10 0 Q1 1 0 11 Q-1 1 -10 0 Q-1 -1 0 -11Z"/></g>').join('')}
 <text x="260" y="226" text-anchor="middle">J ♡ D</text></g>`);
ring.insertAdjacentHTML('beforeend',`<g transform="rotate(-15 260 231)"><g class="little-moon">
 <circle r="15" fill="url(#littleMoon)"/><path d="M-6 -4 Q-3 -9 0 -4 Q3 -9 6 -4 Q8 0 0 6 Q-8 0 -6 -4" fill="#a45874"/>
 </g></g>`);
const map=ring.querySelector('.planet-map'),moon=ring.querySelector('.little-moon');
const caption=document.createElement('div');
caption.className='planet-count';note.before(caption);
let turn=0,angle=0;
function planet(direction=0){
 const [message,art]=keeps[turn];
 const token=$('#keepsake');
 token.innerHTML=art;note.textContent=message;
 caption.textContent=turn===5?'Our constellation, Donya ♡':(turn+1)+' of 6 stars lit';
 map.querySelectorAll('g').forEach((g,i)=>g.classList.toggle('lit',i<=turn));
 map.querySelectorAll(':scope > path').forEach((path,i)=>path.classList.toggle('lit',i<turn||turn===5));
 map.classList.toggle('complete',turn===5);
 animate(token,[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],600);
 animate(note,[{opacity:0},{opacity:1}],550);
 const start=angle;angle+=direction*Math.PI/3;
 const poses=Array.from({length:31},(_,i)=>{
  const a=start+(angle-start)*i/30;
  return {transform:'translate('+(260+239*Math.cos(a))+'px,'+(231+53*Math.sin(a))+'px)'};
 });
 moon.style.transform=poses[30].transform;
 if(direction){
  animate(moon,poses,1050);
  animate($('#bands'),[{transform:'rotate(-15deg)'},{transform:'rotate('+(-15+direction*360)+'deg)'}],1000);
 }
}
function move(direction){turn=(turn+direction+keeps.length)%keeps.length;planet(direction)}
planet();
$('#turn').onclick=()=>move(1);
let origin=null,swiped=false;
world.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 swiped=false;origin=[e.clientX,e.clientY];
 try{world.setPointerCapture(e.pointerId)}catch{}
};
world.onpointercancel=()=>{origin=null};
world.onpointerup=e=>{
 if(!origin||!e.isPrimary)return;
 const dx=e.clientX-origin[0],dy=e.clientY-origin[1];origin=null;
 if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)){swiped=true;move(dx<0?1:-1)}
};
world.onclick=e=>{if(!swiped||!e.detail)move(1);swiped=false};
world.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}};
}
// A small original music-box phrase. No audio starts until she presses play.
if($('#forever')){
const film=$('#surprise-modal'),scene=$('#scene'),audioBtn=$('#sound'),pause=$('#pauseFilm');
const musicObserver=new MutationObserver(updateTheme);
musicObserver.observe(film,{attributes:true,attributeFilter:['open']});
cleanup(()=>{musicObserver.disconnect();queueMicrotask(updateTheme)});
const scenes=[['August 10','You were so goofy. I wanted to keep talking to you.'],['You felt it too','I tried to play it cool. Inside, I was jumping.'],['My birthday','A cake. A video call. Me, crying after blowing out candles through a screen.'],['Before our first kiss','You hugged me first. I remember that part so clearly.'],['Your hand in mine','If I could stay in one moment a little longer, I’d choose that one.']];
let audio,beat,clock,index,paused,mute=false,left,started;
function silence(){clearInterval(beat);if(audio&&audio.state!=='closed')audio.close().catch(()=>{});audio=null}
function music(){
 silence();if(mute||paused)return;
 try{const Context=window.AudioContext||window.webkitAudioContext;audio=new Context();audio.resume().catch(()=>{});let n=0;
 const melody=[72,76,79,83,81,79,76,74,69,72,76,79,77,76,72,67];
 function note(){if(!audio)return;const t=audio.currentTime;
 for(const midi of [melody[n%16],...(n%4===0?[[48,53,45,43][n/4%4]]:[])]){
 const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=440*2**((midi-69)/12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.065,t+.035);g.gain.exponentialRampToValueAtTime(.0001,t+2.1);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+2.2)
 }n++}note();beat=setInterval(note,540)
 }catch{audioBtn.hidden=true}
}
function schedule(){started=performance.now();clock=setTimeout(()=>{if(!film.open||signal.aborted)return;index++;showScene()},Math.max(0,left))}
const recording='/our-story/jithin.mp3';
const voice=new Audio();
let recordingUrl,previewTime=null,loadingRecording=false,failed=false;
// Local bytes make the entire recording seekable even on hosts without byte-range responses.
async function loadRecording(){
 if(loadingRecording||voice.src)return;
 loadingRecording=true;failed=false;syncPlayer();
 try{
  const response=await fetch(recording,{signal});
  if(!response.ok)throw new Error('Audio unavailable');
  const bytes=await response.blob();
  if(signal.aborted)return;
  recordingUrl=URL.createObjectURL(new Blob([bytes],{type:'audio/mpeg'}));
  voice.src=recordingUrl;
 }catch{
  if(!signal.aborted)voice.src=recording;
 }finally{loadingRecording=false;syncPlayer()}
}
const player=document.createElement('div');
player.className='love-player';
player.setAttribute('aria-live','off');
player.innerHTML=`
 <button type="button" class="voice-toggle" aria-label="Play voice note">▶</button>
 <div class="voice-timeline">
  <div class="voice-rail" aria-hidden="true"><i></i><b>♥</b></div>
  <input class="voice-seek" type="range" min="0" max="1" step="0.1" value="0" aria-label="Seek through voice note">
  <div class="voice-times"><span>0:00</span><span></span></div>
 </div>
 <button type="button" class="voice-sound" aria-label="Mute voice note">♪</button>`;
const voiceStatus=document.createElement('p');voiceStatus.className='voice-status';voiceStatus.setAttribute('role','status');voiceStatus.hidden=true;
const playButton=player.querySelector('.voice-toggle'),soundButton=player.querySelector('.voice-sound');
const seek=player.querySelector('.voice-seek'),times=player.querySelector('.voice-times').children;
function timestamp(seconds){
 const whole=Math.floor(seconds);
 return Math.floor(whole/60)+':'+String(whole%60).padStart(2,'0');
}
function syncPlayer(){
 const duration=Number.isFinite(voice.duration)?voice.duration:0;
 const position=previewTime??voice.currentTime;
 playButton.disabled=!duration&&!failed;seek.disabled=!duration;
 if(Number(seek.max)!==(duration||1))seek.max=duration||1;
 if(previewTime===null)seek.value=position;
 voiceStatus.hidden=!!duration&&!failed;
 voiceStatus.textContent=failed?'Couldn’t load the voice note. Tap play to try again.':'Getting your voice note ready ♡';
 const elapsed=timestamp(position);
 times[0].textContent=elapsed;times[1].textContent=duration?timestamp(duration):'';
 seek.setAttribute('aria-valuetext',elapsed+' of '+(times[1].textContent||'unknown duration'));
 player.style.setProperty('--heard',(duration?100*position/duration:0)+'%');
 player.classList.toggle('is-playing',!voice.paused&&!voice.ended);
 playButton.textContent=voice.paused?'▶':'Ⅱ';
 playButton.setAttribute('aria-label',failed?'Retry voice note':voice.paused?'Play voice note':'Pause voice note');
 soundButton.setAttribute('aria-label',voice.muted?'Unmute voice note':'Mute voice note');
 soundButton.textContent=voice.muted?'♩':'♫';
 soundButton.classList.toggle('muted',voice.muted);
}
playButton.onclick=()=>{
 if(failed){failed=false;voice.src=recording;voice.load();syncPlayer();return}
 if(!voice.paused){voice.pause();return}
 voice.play().catch(()=>{if(montage){voiceStatus.hidden=false;voiceStatus.textContent='Tap play again to listen ♡'}});
};
seek.oninput=()=>{previewTime=seek.valueAsNumber;syncPlayer()};
seek.onchange=()=>{
 const target=seek.valueAsNumber;
 previewTime=null;
 if(!Number.isFinite(voice.duration))return;
 try{voice.currentTime=Math.max(0,Math.min(target,voice.duration))}catch{}
 syncPlayer();renderVoice();
};
seek.onpointercancel=()=>{previewTime=null;syncPlayer()};
soundButton.onclick=()=>{voice.muted=!voice.muted;syncPlayer()};
for(const event of ['play','pause','timeupdate','durationchange','volumechange','seeked'])voice.addEventListener(event,syncPlayer);
voice.addEventListener('loadedmetadata',()=>{failed=false;syncPlayer()});
voice.addEventListener('error',()=>{if(signal.aborted)return;failed=true;syncPlayer()});
voice.preload='metadata';
voice.setAttribute('aria-label','Play Jithin’s voice note');
const toolbar=pause.parentElement,skip=$('#skipFilm');
let montage,slides,shown=-1;
function resetFilm(){
 clearTimeout(clock);silence();voice.pause();voice.remove();
 film.classList.remove('playing','voice-playing');toolbar.hidden=false;
 montage=null;shown=-1;previewTime=null;
}
function finishVoice(){
 if(!montage)return;
 resetFilm();$('#more-hearts').focus({preventScroll:true});
}
function renderVoice(){
 if(!montage)return;
 const collageStart=(Number.isFinite(voice.duration)?voice.duration:128)-20;
 const starts=[0,25,50,75,(75+collageStart)/2,collageStart];
 const next=starts.filter(start=>voice.currentTime>=start).length-1;
 montage.classList.toggle('voice-running',!voice.paused&&!voice.ended);
 if(next===shown)return;
 shown=next;
 montage.classList.toggle('together',next===slides.length);
 montage.replaceChildren();
 for(const [src,label] of next===slides.length?slides:[slides[next]]){
  const figure=document.createElement('figure'),photo=new Image(),caption=document.createElement('figcaption');
  photo.src=src;photo.alt=label;caption.textContent=label;
  if(next<3){
   const frame=document.createElement('div');
   frame.className='voice-photo-hearts';
   for(let i=0;i<8;i++){
    const heart=document.createElement('i');
    heart.setAttribute('aria-hidden','true');heart.textContent=i%3?'♡':'♥';
    heart.style.setProperty('--side',i%2?1:-1);
    heart.style.setProperty('--level',(18+(i*17)%64)+'%');
    heart.style.animationDelay=(-i*.71)+'s';
    frame.append(heart);
   }
   frame.append(photo);figure.append(frame,caption);
  }else figure.append(photo,caption);
  montage.append(figure);
 }
}
function startVoice(){
 clearTimeout(clock);silence();scene.getAnimations().forEach(a=>a.cancel());
 slides=window.storyPhotos.map((src,i)=>[src,['Us as kids','Us if it weren’t for distance','I love your cheeks hahaha'][i]]);
 slides.push(['/our-story/virtual-hugs.svg','Virtual hugs'],['/our-story/reasons.svg','100 reasons I love you']);
 film.classList.add('voice-playing');toolbar.hidden=true;
 const title=document.createElement('h2');title.textContent='A voice note for you, Donya ♡';
 montage=document.createElement('div');montage.className='voice-montage';
 voice.controls=false;voice.hidden=true;scene.replaceChildren(title,montage,player,voiceStatus,voice);
 if(Number.isFinite(voice.duration))voice.currentTime=0;
 loadRecording();shown=-1;renderVoice();syncPlayer();playButton.focus({preventScroll:true});
}
voice.addEventListener('timeupdate',renderVoice);
voice.addEventListener('seeked',renderVoice);
voice.addEventListener('play',renderVoice);
voice.addEventListener('pause',renderVoice);
voice.addEventListener('ended',finishVoice);
function showScene(){
 if(index>=scenes.length)return startVoice();
 scene.replaceChildren();const img=new Image();img.src=window.storyPhotos[[0,1,1,2,2][index]];img.alt='';
 const h=document.createElement('h2'),p=document.createElement('p');[h.textContent,p.textContent]=scenes[index];scene.append(img,h,p);animate(scene,[{opacity:0},{opacity:1,offset:.25},{opacity:1,offset:.87},{opacity:0}],5300);left=5300;schedule()
}
$('[data-open="surprise-modal"]').addEventListener('click',()=>{
 resetFilm();loadRecording();index=0;paused=false;pause.textContent='Pause';skip.textContent='Skip to voice note';film.classList.add('playing');$('#surprise-message').textContent='';music();showScene()
});
function toggleFilmPause(){paused=!paused;pause.textContent=paused?'Resume':'Pause';scene.getAnimations().forEach(a=>paused?a.pause():a.play());if(paused){clearTimeout(clock);left=Math.max(0,left-(performance.now()-started));silence()}else{schedule();music()}}
pause.onclick=toggleFilmPause;
audioBtn.onclick=()=>{mute=!mute;audioBtn.textContent=mute?'Music off':'Music on';music()};
const suspendFilm=()=>{if(!film.open)return;if(montage){voice.pause();return}if(!paused&&film.classList.contains('playing'))toggleFilmPause()};
const onVisibility=()=>{if(document.hidden)suspendFilm()};
document.addEventListener('visibilitychange',onVisibility);
listen('pagehide',suspendFilm);
cleanup(()=>{
 document.removeEventListener('visibilitychange',onVisibility);
 resetFilm();voice.removeAttribute('src');voice.load();
 if(recordingUrl)URL.revokeObjectURL(recordingUrl);
});skip.onclick=startVoice;film.addEventListener('close',resetFilm)
}
}
mount();
})();
