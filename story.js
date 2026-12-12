window.togetherSince=Date.parse('2026-11-06T00:00:00+05:30');
window.mountStory=({listen,every,cleanup})=>{
const vault=["eh/3pBTLGMCBcFRZkVds4w==","EUh8yBx/7EbBeRb3","KgEA3/RqmD99Z0qILLtEMFiiNqq9rRPFXbYD5XfaRcsA/FpprvtgJ+l3twh5+23fZ/CSJYxdIy5fwIh6Ni3kSmVf7sW3PN2XcUIUjioD4tPVmz8ncXuKj3Xo3Unwta5RtV1SOI6iz9JlcPURlNj4JT0cmUdTraJ7pIm5I+zFWdDbyut3dBL/BUiq6kP3imL7Z01c2br4QCy5Uz1rBNhE/Ym/+d0fu/8OTZgfl8WRkq1w7X/RGrG4QMKehMr99mNC9sVK7wgvm5jpIRUUVO0LckyzvPxPvHxqfIs6988EdnOuE51F2ILwUsExzzMlBBreJWalA4Ce648s7IzcnYNqXcpyQYzMjy7E14r5A4HUuRf2DBSsjT49Onz9dE6OepG5e2k3Nc+ydMHGQQl1Fp08uVr1XGk="];
const $=q=>document.querySelector(q),dialog=$('#story'),inside=$('#inside'),storage='ourUniverse7:';
function read(k,d){try{return JSON.parse(localStorage.getItem(storage+k))??d}catch{return d}}
function save(k,v){try{localStorage.setItem(storage+k,JSON.stringify(v));return true}catch{alert('This browser could not save the change. Check your storage space or private browsing settings.');return false}}
function show(html){inside.innerHTML=html;if(!dialog.open)dialog.showModal();dialog.scrollTop=0}
const local='<small>Changes stay in this browser on this device.</small>';
const items=[["/", "Home", "top"], ["/donya-in-stars/", "Donya in stars", "namesky"], ["/love-clock/", "Love clock", "clock"], ["/letters/", "Love letters", "letter"], ["/memories/", "Our memories", "memories"], ["/hugs/", "Virtual hugs", "hugbox"], ["/red-thread/", "Red thread", "distance"], ["/hold-my-hand/", "Hold my hand", "handhold"], ["/reasons/", "100 reasons", "stars"], ["/garden/", "Our garden", "garden"], ["/love-tree/", "Love tree", "tree"], ["/planet/", "Our planet", "planet"], ["/wish/", "Make a wish", "wish"], ["/secret-room/", "Secret room", "secret"], ["/future/", "Our future", "future"], ["/our-story/", "Our story", "forever"], ["/always-us/", "Always us", "always-us"]];
function chapters(){
 show('<h2>Our little universe</h2><div class="chapterlinks">'+items.map(([url,title,id],i)=>
 '<a href="'+url+'" '+(id===document.body.dataset.chapter?'aria-current="page"':'')+'><small>'+String(i).padStart(2,'0')+'</small>'+title+'</a>').join('')+'</div><button class="linklike" id="settings">Personalize this device</button>');
 $('#settings').onclick=customize;
}
$('#explore').onclick=chapters;
$('.chapters').onclick=chapters;
listen('pagehide',()=>{if(dialog.open)dialog.close()});
// Refresh shared details in place so history navigation can keep the chapter alive.
listen('pageshow',e=>{
 if(!e.persisted)return;
 tick();
 const notes=read('words',[]);
 defaults.forEach((v,i)=>words[i]=notes[i]||v);
 const portrait=$('#portrait'),moon=portrait&&read('moon','');
 if(portrait){if(moon)portrait.setAttribute('href',moon);else portrait.removeAttribute('href')}
 pictures.forEach((p,i)=>pictures[i]=read('dreamPhoto'+i,p));
 if($('#forever'))window.storyPhotos=pictures.map(p=>p.src);
 if($('#memories'))renderAlbum()
});
const digits=document.querySelectorAll('#clock .clockface strong');
function tick(){
 if(!digits.length)return;
 const n=Math.max(0,Math.floor((Date.now()-window.togetherSince)/1000));
 const values=[Math.floor(n/86400),Math.floor(n/3600)%24,Math.floor(n/60)%60,n%60];
 digits.forEach((digit,i)=>{
  const value=String(values[i]).padStart(2,'0');
  if(digit.textContent!==value)digit.textContent=value
 })
}
if(digits.length){tick();every(tick,1000)}
const letters=['You miss me','You’ve had a hard day','You can’t sleep','You feel sad','You’re angry','You feel lonely'];
const defaults=[
'Donya, remember the hug before our first kiss? Stay there with me for a minute. If I could reach through this screen, I’d find your hand first. I miss you too.',
'I know how much you want to prove what you can do. You can put that down for tonight. Tell me the part that hurt, even if it comes out all mixed up. You always listen when that happens to me. It’s my turn.',
'Imagine a sleepy cat trying to fit on the pillow between us. I move it. It comes right back. There you are, laughing, and now neither of us can sleep. I’d still take that night with you.',
'My sweet girl, you don’t have to smile for me today. I’d bring you daisies, sit down beside you and wait until you felt like talking. Or we could just sit.',
'If it’s me you’re angry with, I want to hear what I missed. Take the time you need. When you’re ready, I’ll listen all the way to the end.',
'On my birthday, you made a whole room feel less empty with a video call and a cake. I wish I could do that for you right now. Here’s my little way of sitting beside you until we can talk.'
];
const savedWords=read('words',[]),words=defaults.map((v,i)=>savedWords[i]||v);
const nicknames=['My Babe','My love','For Wife','For my heart','Mera janu','My Little girl'];
if($('.mail'))letters.forEach((title,i)=>{
 const b=document.createElement('button');
 b.innerHTML='<span class="envelope" aria-hidden="true"><span class="orbit-note">'+nicknames[i]+' ♡</span><span class="orbit-lining"></span><span class="orbit-flap"></span></span>'+title;
 let held=null, cancelled=false;
 const closeFlap=()=>b.classList.remove('peeking');
 b.onpointerenter=e=>{if(e.pointerType==='mouse'&&!dialog.open)b.classList.add('peeking')};
 b.onpointerleave=closeFlap;
 b.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return;
   cancelled=false;held=e.pointerId;b.classList.add('peeking');
   if(e.pointerType!=='mouse')b.setPointerCapture(held);
 };
 b.onpointermove=e=>{
   if(held!==e.pointerId)return;
   const r=b.getBoundingClientRect();
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){cancelled=true;closeFlap()}
 };
 b.onpointercancel=()=>{held=null;cancelled=true;closeFlap()};
 b.onpointerup=b.onlostpointercapture=()=>{held=null;closeFlap()};
 b.oncontextmenu=e=>e.preventDefault();
 b.onclick=e=>{
   closeFlap();
   if(cancelled&&e.detail){e.stopPropagation();return}
   show('<span class="tiny">Open when…</span><h2>'+title+'</h2><p></p><div class="signature">Always yours ♡</div>');
   inside.querySelector('p').textContent=words[i];
   dialog.addEventListener('close',closeFlap,{once:true});
 };
 $('.mail').append(b);
});
function customize(){show('<h2>Make it ours</h2>'+local+'<button class="linklike" id="photosedit">Edit photos</button><form>'+letters.map((t,i)=>'<label for="note'+i+'">'+t+'</label><textarea required maxlength="1800" rows="4" id="note'+i+'"></textarea>').join('')+'<button class="primary">Save letters</button></form>');words.forEach((v,i)=>$('#note'+i).value=v);$('#photosedit').onclick=()=>{if($('#memories')){show('<h2>Edit photos</h2>');pictures.forEach((p,i)=>{const btn=document.createElement('button');btn.className='linklike';btn.textContent=p.caption;btn.onclick=()=>editDreamPhoto(i);inside.append(btn,document.createElement('br'))})}else{dialog.close();document.querySelector('nav a[href="/memories/"]').click()}};inside.querySelector('form').onsubmit=e=>{e.preventDefault();const next=letters.map((_,i)=>$('#note'+i).value.trim());if(next.every(Boolean)&&save('words',next)){words.splice(0,words.length,...next);dialog.close()}}}
$('#customize').onclick=customize;
function illustration(i){
 const palette=[['#201b55','#ed869d','#271f43'],['#080f37','#6964ba','#121437'],['#321a4a','#fcaf8e','#381e42']][i];
 const moon=[114,230,320][i],y=[137,95,145][i];
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 430"><defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="${palette[0]}"/><stop offset=".69" stop-color="${palette[1]}"/><stop offset="1" stop-color="${palette[0]}"/></linearGradient></defs><rect width="480" height="430" fill="url(#a)"/>${Array.from({length:84},(_,j)=>'<circle cx="'+((j*1597)%479)+'" cy="'+((j*j*43)%235)+'" r="'+(j%4*.36+.5)+'" fill="#fff" opacity=".7"/>').join('')}<circle cx="${moon}" cy="${y}" r="${i===1?47:66}" fill="#fff0ce"/><path fill="${palette[2]}" opacity=".5" d="M0 215L96 165 174 218 253 182 329 229 420 178 480 210V300H0Z"/><path fill="${palette[2]}" d="M0 192Q100 276 193 250T480 221V290H0Z"/><path d="M0 290H480" stroke="#fff3e2" opacity=".6"/>${Array.from({length:24},(_,j)=>'<path d="M'+(moon-8-j*1.2+Math.sin(j*12)*15)+' '+(293+j*5)+'h'+(16+j*2.3)+'" stroke="#fff1d8" stroke-width="2" opacity=".45"/>').join('')}<path fill="#100d23" d="M0 340Q90 408 200 389T480 361V430H0Z"/><g fill="#100d23"><circle cx="217" cy="325" r="14"/><circle cx="244" cy="331" r="13"/><path d="M193 389Q193 330 216 335Q232 338 231 358Q245 320 260 361L271 391Z"/></g></svg>`)
}
const memories=[
 {src:'/memories/kids.webp',caption:'If we’d met as kids, we would’ve been the best kids in town.'},
 {src:'/memories/kiss.webp',caption:'Us if it weren’t for distance'},
 {src:'/memories/cheeks.webp',caption:'I love your cheeks hahaha'}
];
const pictures=($('#memories')||$('#forever'))?memories.map((p,i)=>read('dreamPhoto'+i,p)):[];
let editDreamPhoto;
const seen=new Set();
const previews=[];
function warmPhoto(i){
 const p=pictures[i];
 if(previews[i]?.getAttribute('src')===p.src)return previews[i];
 const img=new Image();
 img.decoding='async';
 img.src=p.src;
 img.decode().catch(()=>{});
 previews[i]=img;
 return img;
}
if($('#stars'))$('#stars').addEventListener('allfound',()=>promiseScene([
 'My baby, I don’t need a reason to love you.',
 'I love you for just who you are.',
 'Everything you do is so lovely.',
 '💕 I Love You So Much 💕'
]));
function promiseScene(customLines, ending='flowers'){
 const lines=customLines||['Hey, I know we’re very far away… 🥺','And I know these pictures are made using AI. 💭','But one day, we’ll make these all real. 🤞🏻','’Cause I love you so much. 💗'];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 dialog.classList.add('dream-promise');
 dialog.setAttribute('closedby','none');
 const lock=e=>{if(e.type==='keydown'&&e.key!=='Escape')return;e.preventDefault();e.stopImmediatePropagation()};
 for(const type of ['keydown','click','cancel'])dialog.addEventListener(type,lock,true);
 show('<div class="dream-stage"><div aria-live="polite"></div></div>');
 const stage=inside.firstChild,label=stage.firstChild;
 let timer,done=false;
 dialog.addEventListener('close',()=>{
   dialog.removeAttribute('closedby');for(const type of ['keydown','click','cancel'])dialog.removeEventListener(type,lock,true);done=true;clearTimeout(timer);dialog.classList.remove('dream-promise');
   stage.remove();document.dispatchEvent(new Event('dreamfinished'));
 },{once:true});
 const later=(fn,ms)=>{timer=setTimeout(()=>{if(!done&&dialog.open&&stage.isConnected)fn()},ms)};
 function heartWaveFinale(){
   label.className='flower-words heart-wave-words';
   if(!reduced){
     const ink=document.createElement('strong');
     const words=label.textContent.split(' ');
     const trailStart=(words.length-1)*540+700;
     words.forEach((word,index)=>{
       if(index)ink.append(' ');
       const part=document.createElement('em');
       part.textContent=word;
       ink.append(part);
       part.animate([{opacity:0},{opacity:1}],{duration:700,delay:index*540,fill:'both'});
     });
     label.replaceChildren(ink);
     const bounds=ink.getBoundingClientRect();
     const width=bounds.width,height=bounds.height;
     const ns='http://www.w3.org/2000/svg';
     function layer(depth){
       const svg=document.createElementNS(ns,'svg');
       svg.setAttribute('viewBox',`0 0 ${width} ${height}`);
       svg.setAttribute('aria-hidden','true');
       svg.classList.add('comet-weave');svg.style.zIndex=depth;
       ink.append(svg);
       const path=document.createElementNS(ns,'path');
       svg.append(path);
       return {svg,path}
     }
     const back=layer(0),front=layer(2);
     const head=document.createElementNS(ns,'svg');
     head.setAttribute('width','24');head.setAttribute('height','24');head.setAttribute('viewBox','-12 -12 24 24');
     head.setAttribute('overflow','visible');
     head.innerHTML='<g class="comet-sweetheart"><path class="comet-pink-heart" d="M0 9C-3 7-11 1-10-5C-9-11-3-11 0-6C4-12 11-10 11-4C11 1 4 7 0 9Z"/><path class="comet-glint" d="M-7-4Q-7-7-4-7"/></g>';
     const symbols=['♥','✧','♡','♥','✦','♡'];
     const sparks=symbols.map((symbol,index)=>{
       const spark=document.createElementNS(ns,'text');spark.textContent=symbol;
       spark.setAttribute('text-anchor','middle');spark.setAttribute('dominant-baseline','central');
       spark.style.fontSize=(14-index)+'px';spark.style.fill=['#ffb7d8','#ffdb91','#ffd2ed'][index%3];
       spark.style.opacity=1-index*.1;return spark
     });
     function point(time){
       if(time>4600){
         const overline=-height*.22;
         if(time<5400){
           const u=(time-4600)/800;
           return {x:width+height*.22*Math.sin(Math.PI*u),y:height*.5+(overline-height*.5)*u*u*(3-2*u),above:true}
         }
         const lower=height*1.12;
         if(time<7100){
           const t=(time-5400)/1700;
           return {x:width*(1-t),y:overline,above:true}
         }
         if(time<7700){
           const angle=Math.PI*(time-7100)/600;
           return {x:-height*.28*Math.sin(angle),y:overline+(lower-overline)*(1-Math.cos(angle))/2,above:true}
         }
         const t=Math.min(1,(time-7700)/1700);
         return {x:width*t,y:lower,above:true}
       }
       const t=Math.min(1,Math.max(0,time/4600));
       const angle=t*4*Math.PI;
       return {x:t*width,y:height*(.5-.74*Math.sin(angle)),above:Math.cos(angle)<0}
     }
     function weave(start){
       function frame(now){
         if(!stage.isConnected||!dialog.open)return;
         const elapsed=now-start;
         const routes=['',''];let previous;
         for(let i=0;i<=32;i++){
           const p=point(elapsed-540+540*i/32);
           const side=Number(p.above);
           if(!previous||previous.above!==p.above)routes[side]+='M'+(previous?.x??p.x)+' '+(previous?.y??p.y);
           routes[side]+='L'+p.x+' '+p.y;previous=p
         }
         back.path.setAttribute('d',routes[0]);front.path.setAttribute('d',routes[1]);
         const p=point(elapsed),parent=p.above?front.svg:back.svg;
         if(head.parentNode!==parent)parent.append(head);
         head.setAttribute('x',p.x-12);head.setAttribute('y',p.y-12);
         sparks.forEach((spark,index)=>{
           const pos=point(elapsed-(index+1)*85),plane=pos.above?front.svg:back.svg;
           if(spark.parentNode!==plane)plane.append(spark);
           spark.setAttribute('x',pos.x);spark.setAttribute('y',pos.y)
         });
         const opacity=Math.min(1,Math.max(0,(10000-elapsed)/600));
         front.svg.style.opacity=opacity;
         if(elapsed<10000)requestAnimationFrame(frame);
         else {front.svg.remove();back.svg.remove()}

       }
       requestAnimationFrame(frame)
     }
     later(()=>weave(performance.now()),trailStart);
   }
   later(()=>{label.animate([{opacity:1},{opacity:0}],{duration:950,fill:'forwards'});later(()=>dialog.close(),960)},reduced?6400:13200)
 }
 function flowerFinale(){
   label.className='flower-words';
   if(!reduced){
     label.animate([{opacity:0,transform:'translateX(-80vw)'},{opacity:1,transform:'translateX(0)'}],
       {duration:1100,easing:'cubic-bezier(.17,.75,.22,1)'});
     const symbols=['🌸','💗','🌷','💕','🌼','💖'];
     for(let j=0;j<48;j++){
       const petal=document.createElement('i');
       petal.setAttribute('aria-hidden','true');
       petal.textContent=symbols[j%symbols.length];
       petal.style.fontSize=(15+Math.random()*16)+'px';
       stage.append(petal);
       const side=j%2?1:-1,drift=side*(14+Math.random()*22);
       const frames=Array.from({length:13},(_,k)=>{
         const t=k/12;
         const y=Math.sin(Math.PI*t)*drift+Math.sin(t*9+j)*3+side*t*7;
         return {transform:'translate3d(calc('+100*t+'vw + '+(t*96-48)+'px),'+y+'vh,0) rotate('+(t*130-55)+'deg)',opacity:Math.min(.9,t*9,(1-t)*10)};
       });
       petal.animate(frames,{duration:3000+Math.random()*700,delay:j*62,easing:'linear',fill:'both'});
     }
   }
   later(()=>{label.animate([{opacity:1},{opacity:0}],{duration:350,fill:'forwards'});later(()=>dialog.close(),360)},6400);
 }
 function line(i){
   label.textContent=lines[i];
   if(customLines&&i===3){if(ending==='heart-wave')heartWaveFinale();else flowerFinale();return}
   label.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],reduced?0:400);
   later(()=>{
     if(i===3){heart();return}
     label.animate([{opacity:1},{opacity:0}],{duration:250,fill:'forwards'}).onfinish=e=>{
       e.target.cancel();if(!done)line(i+1)
     }
   },4400)
 }
 function heart(){
   const chars=Array.from(lines.join('')).filter(c=>/[a-zA-Z]/.test(c));
   const size=Math.min(innerWidth*.022,innerHeight*.023,15);

   const range=document.createRange();
   const origins=Array.from(label.textContent.matchAll(/[A-Za-z]/g),m=>{
     range.setStart(label.firstChild,m.index);range.setEnd(label.firstChild,m.index+1);
     const r=range.getBoundingClientRect();return [r.x+r.width/2-innerWidth/2,r.y+r.height/2-innerHeight/2]
   });
   label.textContent='';
   chars.forEach((c,i)=>{
     const t=i*2*Math.PI/chars.length,x=16*Math.sin(t)**3*size,y=(-13*Math.cos(t)+5*Math.cos(2*t)+2*Math.cos(3*t)+Math.cos(4*t)-2)*size;
     const el=document.createElement('span');el.textContent=c;el.setAttribute('aria-hidden','true');stage.append(el);
     const [a,b]=origins[i%origins.length],k=2.4+Math.random()*3;
     const pos=(x,y,s=1)=>'translate(-50%,-50%) translate('+x+'px,'+y+'px) scale('+s+')';
     if(reduced){el.style.transform=pos(x,y);return}
     el.animate([{transform:pos(a,b,1.3),opacity:i<origins.length?1:0},{offset:.34,transform:pos(x,y),opacity:1},{offset:.57,transform:pos(x*1.07,y*1.07),opacity:1},{offset:.66,transform:pos(x,y),opacity:1},{transform:pos(x*k,y*k,.25),opacity:0}],{duration:3500,easing:'ease-in-out',fill:'forwards'})
   });
   later(()=>dialog.close(),3600)
 }
 line(0)
}
function viewMemory(i){
 const p=pictures[i];
 const img=warmPhoto(i);
 img.alt=p.caption;
 const figure=document.createElement('figure'),caption=document.createElement('figcaption');
 figure.className='dream-view';
 caption.textContent=p.caption;
 figure.append(img,caption);
 inside.replaceChildren(figure);
 dialog.classList.add('photo-active');
 dialog.showModal();
 dialog.scrollTop=0;
 dialog.addEventListener('close',()=>{
   dialog.classList.remove('photo-active');
   dialog.querySelectorAll('.butterfly').forEach(el=>el.remove());
   if(!figure.isConnected||!document.querySelector('#memories')||document.hidden)return;
   if(img.complete&&img.naturalWidth)seen.add(i);
   if(seen.size!==3)return;
   seen.clear();
   promiseScene();
 },{once:true});
}
if($('#forever'))window.storyPhotos=pictures.map(p=>p.src);
if($('#portrait')&&read('moon',''))$('#portrait').setAttribute('href',read('moon',''));
function renderAlbum(){const box=$('.album');box.replaceChildren();pictures.forEach((p,i)=>{warmPhoto(i);const b=document.createElement('button');b.style.setProperty('--tilt',[-4,2,-2][i]+'deg');const cover=document.createElement('span');cover.className='dream-cover';cover.innerHTML='<span aria-hidden="true">✧ ♡ ✧</span>Click me to view';b.append(cover,document.createTextNode(p.caption));b.onclick=()=>viewMemory(i);box.append(b)});}
if($('#memories')){
editDreamPhoto=photo;
function photo(i){
 const moon=i===-1,p=moon?{src:read('moon','')}:pictures[i];let src=p.src;
 show('<h2>'+(moon?'Inside our moon':'A moment to keep')+'</h2><img alt="Preview"><label for="upload">Choose a photo</label><input id="upload" type="file" accept="image/*">'+(moon?'':'<label for="cap">Caption</label><input maxlength="80" id="cap">')+local+'<button class="primary" id="storepic">Save photo</button> <button class="linklike" id="resetpic">Restore original</button>');
 const img=inside.querySelector('img'),btn=$('#storepic');if(src)img.src=src;else img.hidden=true;if(!moon)$('#cap').value=p.caption;
 $('#upload').onchange=async e=>{const file=e.target.files[0];if(!file)return;btn.disabled=true;const url=URL.createObjectURL(file);try{const pic=new Image();pic.src=url;await pic.decode();const c=document.createElement('canvas'),ratio=Math.min(1,950/Math.max(pic.width,pic.height));c.width=pic.width*ratio;c.height=pic.height*ratio;c.getContext('2d').drawImage(pic,0,0,c.width,c.height);src=c.toDataURL('image/jpeg',.82);img.src=src;img.hidden=false}catch{alert('Please choose a readable JPG or PNG photo.')}finally{URL.revokeObjectURL(url);btn.disabled=false}};
 btn.onclick=()=>{if(!src){$('#upload').click();return}const v=moon?src:{src,caption:$('#cap').value.trim()||'Our memory'};if(save(moon?'moon':'dreamPhoto'+i,v)){if(!moon)pictures[i]=v;renderAlbum();dialog.close()}};
 $('#resetpic').onclick=()=>{const v=moon?'':memories[i];if(save(moon?'moon':'dreamPhoto'+i,v)){if(!moon)pictures[i]=v;renderAlbum();dialog.close()}}
}
renderAlbum();
}
if($('#hug')){
 const pair=$('#hugbox .pair'),counter=$('#hug-count');
 const cat=(flip)=>`<g transform="${flip?'translate(400 0) scale(-1 1)':''}">
 <g class="snuggle" fill="url(#${flip?'cream':'lilac'})" stroke="#513047" stroke-linecap="round" stroke-width="3.5">
 <path d="M107 212C28 249 21 174 43 173S36 217 101 188Z"/>
 <ellipse cx="127" cy="185" rx="54" ry="51"/>
 <ellipse cx="105" cy="226" rx="24" ry="12"/><ellipse cx="157" cy="226" rx="23" ry="12"/>
 <g class="nuzzle">
 <path d="M65 104Q58 25 83 48L115 72Q138 65 159 72L188 49Q206 35 203 106C237 207 22 207 65 104Z"/>
 <path fill="#fa9fb3" stroke="none" d="M78 91L77 60L102 79ZM170 79L192 60L192 90Z"/>
 ${flip?'<path fill="#f58dad" d="M85 70Q42 43 58 89Q60 103 86 82Q117 97 112 64Q108 48 85 70Z"/><circle cx="85" cy="76" r="9" fill="#ffd8af"/>':'<path d="M110 77l5 8m9-10 4 9m10-10 3 8" stroke="#9678af"/>'}
 <g fill="#422b43" stroke="none"><ellipse cx="112" cy="137" rx="14" ry="6" fill="#ff96ad"/><ellipse cx="186" cy="137" rx="14" ry="6" fill="#ff96ad"/>
 <g class="cat-eyes"><ellipse cx="122" cy="119" rx="8" ry="11"/><ellipse cx="174" cy="119" rx="8" ry="11"/><circle cx="124" cy="115" r="3" fill="white"/><circle cx="176" cy="115" r="3" fill="white"/></g></g>
 <path class="cat-smile" d="M113 122q9-12 18 0m34 0q9-12 18 0" fill="none"/>
 <path d="M138 133q5 8 10 0q5 8 10 0" fill="none"/>
 <path d="M88 132l-31-4m31 12-27 6" stroke-width="2"/>
 </g></g></g>`;
 pair.innerHTML=`<svg viewBox="0 0 400 265" width="100%" style="overflow:visible"><defs>
 <linearGradient id="lilac" x2=".2" y2="1"><stop stop-color="#f9f1ff"/><stop offset="1" stop-color="#b499de"/></linearGradient>
 <linearGradient id="cream" x2=".2" y2="1"><stop stop-color="#fffced"/><stop offset="1" stop-color="#edb5a7"/></linearGradient></defs>
 <ellipse cx="200" cy="233" rx="162" ry="16" fill="#eb91ca" opacity=".13"/>
 <g fill="#ffdba4" font-size="20"><text x="28" y="110">✦</text><text x="338" y="45">✧</text><text x="370" y="134">✦</text><text x="116" y="26">✧</text></g>
 ${cat(false)}${cat(true)}
 <g stroke="#513047" stroke-width="3.5" stroke-linecap="round">
 <path class="paw-left" fill="url(#lilac)" d="M105 177C116 206 187 225 188 195Q187 181 168 183L141 177"/>
 <path class="paw-right" fill="url(#cream)" d="M295 177C284 206 213 225 212 195Q213 181 232 183L259 177"/></g>
 <path class="cuddle-heart" fill="#ff82ae" stroke="#ffcedb" stroke-width="2" d="M200 56C144 19 190 0 200 23C210 0 256 19 200 56Z"/>
 </svg>`;
 const gifts=[
 ['🦋','Five hugs and I’ve got butterflies again.'],
 ['😘','A kiss on your forehead, My Little girl.'],
 ['🐾','The cats want in on the cuddle. Scoot over!'],
 ['🌙','Keep this one for a night when you can’t sleep.'],
 ['💌','My favourite place is inside your arms.'],
 ['🍓','One strawberry kiss for each cheek!'],
 ['🫶','Hold on, I’m hugging you back.'],
 ['✨','I wish I could pull you through this screen.'],
 ['😳','Why am I blushing? You’re five hugs away…'],
 ['💋','A kiss on the lips','Come here, my love. Mwaaaah!'],
 ['🌷','A flower for the girl who keeps coming back.'],
 ['🤭','You’re going to wrinkle my shirt, wifeyyy.'],
 ['🧸','Tonight, your pillow gets to be me.'],
 ['💞','Can we stay like this a little longer?'],
 ['🥹','Remember that hug before our first kiss?'],
 ['🐈','Even the cats have stopped counting.'],
 ['🍯','You give the sweetest hugs, mera janu.'],
 ['💍','I’d choose these arms in every universe.'],
 ['🙈','Five more hugs. Close your eyes, babyyy…'],
 ['💋','A French kiss for you','One hundred hugs, Donya. Now let me kiss you a little longer. ❤️']
 ];
 let total=0;
 const status=document.createElement('div');status.className='hug-gift';status.setAttribute('aria-live','polite');counter.after(status);
 function count(){counter.textContent=total+(total===1?' little hug received ♡':' little hugs received ♡')}
 count();
 listen('pageshow',e=>{if(e.persisted){total=0;count();status.textContent=''}});
 $('#hug').addEventListener('click',()=>{
   total++;count();

   pair.classList.remove('squeeze');void pair.offsetWidth;pair.classList.add('squeeze');
   if(total%5)return;
   const [icon,title,body]=gifts[(total/5-1)%20];
   status.textContent=icon+' '+title;
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)status.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],450);
   if(body){
     show('<div class="kiss-gift"><span class="tiny">'+total+' hugs ♡</span>'+(total%100===0?'<svg class="kiss-lines" viewBox="0 0 320 145" role="img" aria-label="Two pairs of lips kissing"><defs><g id="lipContour"><path d="M40 73Q62 75 85 56C111 35 122 52 132 45C147 36 158 51 147 65Q143 71 150 76C164 88 150 105 129 99C89 110 77 81 40 73Z"/><path d="M40 73Q73 83 105 70C122 64 132 78 146 70"/></g></defs><g class="lip-motion"><use href="#lipContour"/></g><g transform="translate(320 145) rotate(180)" stroke="#ffd7bb"><g class="lip-motion"><use href="#lipContour"/></g></g></svg>':'<div class="kiss-print">'+icon+'</div>')+'<h2>'+title+'</h2><p>'+body+'</p><button class="primary">Hug me again ♡</button></div>');
     inside.querySelector('button').onclick=()=>dialog.close();
   }
 });
}

if($('#garden')){
const bed=$('#garden-bed'),flowers=[],history=[];
let choice=-1;
const names=['Daisy','Lily','Rose'];
for(const button of document.querySelectorAll('#seeds button')) button.setAttribute('data-heart-frame','');
document.querySelectorAll('#seeds button').forEach((b,i)=>b.onclick=()=>{
 $('#seeds [aria-pressed=true]').setAttribute('aria-pressed','false');
 b.setAttribute('aria-pressed','true');choice=i-1;
 bed.setAttribute('aria-label','Plant a '+(names[choice]||'random flower'));
});
function flowerHead(t,v){
 const color=[['#fffaf0','#ffd56b','#ffcadf'],['#ffc8db','#fff4df','#d1bbff'],['#fa5477','#ff96b2','#ffae88']][t][v];
 const ring=(n,shape)=>Array.from({length:n},(_,k)=>'<g transform="rotate('+360*k/n+')">'+shape+'</g>').join('');
 let head;
 if(t===0)head=ring(15,'<ellipse cy="-19" rx="5" ry="15" stroke="#a94d7422"/>')+'<circle r="10" fill="#f6ac36"/>'+ring(10,'<circle cy="-7" r="1.5" fill="#ffe299"/>');
 if(t===1)head=ring(6,'<path d="M0 3Q-19 -11 -4 -29L3 -40Q18 -10 0 3" stroke="#fff4"/><path d="M0 0L-2 -26" stroke="#ba578c"/>')+ring(6,'<path d="M0 0L6 -13" stroke="#fff5ad" stroke-width="2"/><ellipse cx="6" cy="-13" rx="2" ry="3" fill="#ffa93e"/>');
 if(t===2)head='<circle r="27" fill="#922447"/>'+[1,.73,.48,.27].map((s,j)=>'<g transform="rotate('+j*43+') scale('+s+')" stroke="#aa3057" stroke-width="1.6">'+ring(5,'<path d="M-18 -15C-22 -38 22 -40 22 -15Q5 -24 -10 0Z"/><path d="M-17 -20Q-11 -35 12 -29" fill="none" stroke="#fff7"/>')+'</g>').join('');
 return '<g fill="'+color+'">'+head+'</g>'
}
function celebrate(){
 if($('#garden-gift'))return;
 const gift=document.createElement('dialog');
 gift.id='garden-gift';gift.setAttribute('aria-label','A bouquet for Donya');
 const blooms=[[83,76,1],[144,49,0],[202,74,2],[45,112,0],[117,99,2],[169,104,1],[241,115,0],[81,142,2],[146,147,0],[202,144,2]];
 const petals=blooms.map(([x,y,t],i)=>`<g transform="translate(${x} ${y}) rotate(${i*41}) scale(1.06)">${flowerHead(t,i%3)}</g>`).join('');
 gift.innerHTML=`<div class="petal-sky" aria-hidden="true"></div>
 <div class="gift-note"><svg aria-hidden="true" viewBox="0 0 290 328">
 <defs><linearGradient id="wrap"><stop stop-color="#bd769a"/><stop offset=".46" stop-color="#ffdfcf"/><stop offset="1" stop-color="#ed9fba"/></linearGradient></defs>
 <path fill="#7db59a" d="M145 193Q22 158 12 54Q85 66 145 193M145 193Q246 36 278 54Q264 145 145 193M145 193Q165 33 191 16Q211 98 145 193M145 193Q70 120 78 21Q138 74 145 193"/>
 <path fill="#ffd9ca" d="M10 132L67 60L139 111L221 65L280 140L145 272Z"/>
 ${petals}
 <g fill="url(#wrap)" stroke="#ffe6ca" stroke-width="2"><path d="M12 128Q126 170 188 308L116 319Z"/><path d="M278 128Q181 156 97 300L166 320Z"/></g>
 <path fill="#be305c" d="M145 242L119 303L113 284L96 287L138 239L177 291L181 273L201 277Z"/>
 <path fill="#ee6089" stroke="#ffaec1" stroke-width="3" d="M145 240C67 165 68 287 145 240C223 165 222 287 145 240Z"/>
 <circle cx="145" cy="240" r="11" fill="#ff96ac"/></svg>
 <div class="gift-words">I can’t give you real flowers for now.<br>But I’ll give you so many flowers when we meet,<br>and so many flowers every day for you.<strong>My Love ❤️</strong></div>
 <button type="button" aria-label="Back to our garden">×</button></div>`;
 const sky=gift.querySelector('.petal-sky');
 for(let i=0;i<48;i++){
  sky.insertAdjacentHTML('beforeend',`<svg viewBox="-42 -42 84 84" style="left:${(i*37)%100}%;width:${22+Math.random()*32}px;animation-duration:${4+Math.random()*3}s;animation-delay:${i*.11}s;--drift:${Math.random()*130-65}px">${flowerHead(i%3,Math.floor(i/3)%3)}</svg>`);
 }
 $('#garden').append(gift);
 let timer;
 const dispose=()=>{clearTimeout(timer);gift.remove()};
 gift.onclose=dispose;
 gift.querySelector('button').onclick=()=>gift.close();
 gift.showModal();
 timer=setTimeout(()=>{
   if(!gift.open||!gift.isConnected)return;
   if(matchMedia('(prefers-reduced-motion: reduce)').matches){gift.close();return}
   gift.classList.add('fading');
   timer=setTimeout(()=>{if(gift.open)gift.close()},1000);
 },15000);
 cleanup(dispose);
}
function blossom([x,h,i,t=i%2,v=i%3]){
 const f=document.createElement('span');f.className='plant';f.style.cssText='left:'+x+'%;height:'+h+'px;width:82px;margin-left:-41px';
 const bend=i%2?16:-16;
 f.title=names[t];
 f.innerHTML='<svg aria-hidden="true" viewBox="0 0 82 '+h+'"><path d="M41 40Q'+(41+bend)+' 90 41 '+h+'" fill="none" stroke="#76af86" stroke-width="3"/><g transform="translate('+(41+bend/2)+' '+(h*.54+20)+')" fill="#48977e" stroke="#91c58e" stroke-width=".7"><path d="M0 0Q-28 1 -32 -27Q-7 -24 0 0M0 17Q7 -10 33 -11Q27 13 0 17"/></g><g transform="translate(41 40) rotate('+(i*37%34-17)+') scale('+(.72+v*.1)+' )">'+flowerHead(t,v)+'</g></svg>';bed.append(f)
}
function count(){
 $('#blooms').textContent=flowers.length+(flowers.length===1?' flower':' flowers');
 $('#undo').disabled=!flowers.length&&!history.length;$('#clear-bed').disabled=!flowers.length;
}
function render(){bed.replaceChildren();flowers.forEach(blossom);count()}
function remember(){history.push(flowers.slice());if(history.length>90)history.shift()}
render();
listen('pageshow',e=>{if(e.persisted){history.length=0;flowers.length=0;render()}});
bed.onclick=e=>{
 if(flowers.length>=45){celebrate();return}
 const r=bed.getBoundingClientRect(),x=e.detail?(e.clientX-r.left)/r.width*100:10+Math.random()*80,h=e.detail?r.bottom-e.clientY+40:130+Math.random()*130,m=3400/r.width;
 const v=[Math.max(m,Math.min(100-m,x)),Math.round(Math.min(r.height-6,Math.max(123,h))),flowers.length,choice<0?flowers.length%3:choice,Math.floor(Math.random()*3)];
 remember();flowers.push(v);blossom(v);count();if(flowers.length===45)celebrate()
};
$('#undo').onclick=()=>{
 const previous=history.pop();
 if(previous&&previous.length>flowers.length){flowers.push(...previous);render()}
 else if(flowers.length){flowers.pop();bed.lastElementChild.remove();count()}

};
$('#clear-bed').onclick=()=>{if(flowers.length){remember();flowers.length=0;render()}};
}
if($('#wish')){
const output=$('#wishsky output'),wishInput=$('#wish input');
function wishTone(wish){
 const text=wish.normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/(.)\1{2,}/g,'$1$1');
 const clauses=text.split(/[.,;!?]|\b(?:and|but|instead|then)\b/);
 const danger=/\b(?:kill(?:s|ed|ing)?|murder\w*|suicid\w*|kms|kys|die[sd]?|dying|dead|death|hurt\w*|harm\w*|suffer\w*|abuse\w*|bully\w*|revenge|tortur\w*|poison\w*|rape\w*|attack\w*|stab\w*|shoot|beat up|steal|rob|kidnap\w*|blackmail\w*|ruin|destroy|cut myself|end (?:my|your|his|her|their) life|end it all|never wake up|disappear forever|(?:don't|do not) want to (?:live|exist)|was never born|stop living|hit (?:me|him|her|you|someone)|jump off|burn (?:his|her|their|your) house|break (?:his|her|their|your) (?:heart|neck|arm)|cheat on|fail (?:her|his|their) exam)\b/;
 const kind=/\b(?:love|meet|hug|kiss|happy|happiness|peace|healthy|health|heal|together|safe|better|pass|marry|married|travel|smile|success|succeed|see you|hold hands|hold you|pain to end)\b/;
 const relationshipHarm=/\b(?:break(?:ing)? up|breakup|split(?:ting)? up|grow(?:ing)? apart|fall out of love|end (?:things between us|our relationship)|cheat(?:s|ing)? on|betray(?:ing)? (?:me|you|him|her|my partner)|break (?:my|your|his|her) heart|lie to (?:me|you|him|her)|lose (?:our|your|my) trust|make (?:you|him|her|me) jealous|stop loving (?:you|me)|leave (?:me|you) for someone else)\b/g;
 let positive=false,unknown=false;
 for(const clause of clauses.filter(part=>part.trim())){
  const cleaned=clause.replace(/\b(?:kill time|never (?:gets? |be )?(?:hurt|harmed)|(?:stop|prevent) (?:the )?(?:bullying|abuse|harm)|(?:no one|nobody) (?:gets? |is )?(?:hurt|harmed|bullied)|(?:don't|do not|never) (?:want to )?(?:die|(?:hurt|harm|kill) (?:me|myself|him|her|you|anyone|them)))\b/g,' safe ');
  const checked=cleaned.replace(relationshipHarm,(phrase,index)=>{
   const prefix=cleaned.slice(0,index);
   const protective=/\b(?:never|(?:do not|don't|dont|not)(?: want(?: us| you| him| her)? to)?|won't|wont|avoid|prevent)(?: ever)?\s*$/.test(prefix);
   return protective?' safe ':' relationshipharm '
  });
  if(checked.includes(' relationshipharm ')||danger.test(checked))return 'alert';
  if(kind.test(checked))positive=true;
  else unknown=true;
 }
 return positive&&!unknown?'kind':'neutral'
}
function resetWish(){
 output.textContent='What would you wish for us?';
 wishInput.value='';
 try{localStorage.removeItem(storage+'wish')}catch{}
}
resetWish();
listen('pageshow',resetWish);
function showWish(tone){
 const unkind=tone==='alert';
 const popup=document.createElement('dialog');
 popup.className='wish-reply';
 popup.setAttribute('aria-label','A message from the wish genie');
 popup.innerHTML='<div class="wish-meteors" aria-hidden="true"></div><div class="wish-copy" aria-live="polite"></div><button type="button" class="wish-close" aria-label="Close wish">×</button>';
 const sky=popup.firstElementChild,copy=sky.nextElementSibling;
 const catPoints=[[21,53],[16,18],[40,32],[62,32],[86,17],[81,54],[75,69],[52,79],[29,69]];
 const catOutline=catPoints.map(point=>point.join(',')).join(' ');
 const catStars=catPoints.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.9"/>`).join('');
 copy.insertAdjacentHTML('afterend',`<svg class="wish-star-cat" aria-hidden="true" viewBox="0 0 104 90"><g fill="none" stroke="#dfcbff" stroke-width="1.5"><polygon points="${catOutline}"/><path d="M34 51q4-5 8 0M50 58l4 0-2 3zM52 61q-4 6-8 0m8 0q4 6 8 0M32 58l-22-5m22 10L9 67m62-9 23-6m-23 11 23 4"/></g><g fill="#fff1d4">${catStars}<path class="wish-wink" d="M63 44l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></g></svg>`);
 for(let i=0;i<85;i++){
  const star=document.createElement('i');
  star.style.cssText='left:'+(-45+Math.random()*145)+'%;top:'+(-35+Math.random()*115)+'%;animation-delay:'+(-Math.random()*6)+'s;animation-duration:'+(2+Math.random()*4)+'s';
  sky.append(star)
 }
 function message(icon,title,body){
  copy.replaceChildren();
  for(const [tag,text] of [['span',icon],['small',title],['p',body]]){
   const el=document.createElement(tag);el.textContent=text;copy.append(el)
  }
 }
 popup.classList.toggle('wish-alert',unkind);
 popup.classList.toggle('wish-double-star',!unkind);
 if(unkind)message('😾','','Make a good wish. I’m a good wish genie!');
 else if(tone==='kind')message('✦','The wish genie whispers','Your wish will definitely come trueeee! 💫');
 else message('✦','The wish genie whispers','I hear you, My Love. ♡');
 $('#wish').append(popup);popup.showModal();
 const softenTime=matchMedia('(prefers-reduced-motion: reduce)').matches?0:1600;
 let timer=setTimeout(()=>{
  if(!popup.open||!popup.isConnected)return;
  popup.classList.add('wish-softening');
  timer=setTimeout(startPersonalWish,softenTime)
 },4000);
 function startPersonalWish(){
  if(!popup.open||!popup.isConnected)return;
  popup.classList.remove('wish-alert','wish-softening');
  popup.classList.add('wish-personal');
  const points=Array.from({length:48},(_,i)=>{
   const t=i*Math.PI/24;
   return [(100+4.9*16*Math.sin(t)**3).toFixed(1),(93-4.7*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))).toFixed(1)]
  });
  const stars=points.map(([x,y],i)=>`<g transform="translate(${x} ${y})"><g class="wish-gather" style="--x:${Math.cos(i)*80}px;--y:${Math.sin(i)*65}px;--wait:${i*.027}s"><path class="wish-spin" fill="${i%3?'#ffe7bc':'#ffacd9'}" d="M0 -3.8L1 -1 3.8 0 1 1 0 3.8 -1 1 -3.8 0 -1 -1Z"/></g></g>`).join('');
  copy.insertAdjacentHTML('beforebegin',`<svg aria-hidden="true" class="wish-star-heart" viewBox="0 0 200 180"><g class="wish-heart-motion"><polygon points="${points.join(' ')}" pathLength="1" fill="none" stroke="#ffcad7" stroke-width=".85"/>${stars}</g></svg>`);
  const lines=['My wish is to hold you in my arms','and let you hear my heartbeat','say your name. ❤️'];
  function flashFinalStar(){
   if(!popup.open||!popup.isConnected)return;
   if(!softenTime){popup.close();return}
   const bounds=popup.getBoundingClientRect();
   const heart=popup.querySelector('.wish-star-heart').getBoundingClientRect();
   const centerX=heart.left+heart.width/2-bounds.left;
   const centerY=heart.top+heart.height/2-bounds.top;
   const reach=Math.hypot(bounds.width,bounds.height);
   const layer=document.createElement('div');
   layer.className='wish-flight';layer.setAttribute('aria-hidden','true');
   const star=document.createElement('b');
   star.style.cssText=`left:${centerX}px;top:${centerY}px;--zoom:${Math.ceil(reach/2)}`;
   layer.append(star);
   popup.append(layer);popup.classList.add('wish-flying');
   timer=setTimeout(()=>{
    popup.classList.add('wish-white');
    timer=setTimeout(()=>{
     popup.classList.add('wish-returning');
     timer=setTimeout(()=>popup.close(),2200)
    },250)
   },1800)
  }
  function showCompleteWish(){
   if(!popup.open||!popup.isConnected)return;
   message('♡','A wish from me',lines.join('\n'));
   copy.classList.add('wish-complete');
   timer=setTimeout(flashFinalStar,4000)
  }
  function reveal(index){
   if(!popup.open||!popup.isConnected)return;
   message('♡','A wish from me',lines[index]);
   if(index+1<lines.length)timer=setTimeout(()=>reveal(index+1),3800);
   else timer=setTimeout(showCompleteWish,3800)
  }
  reveal(0)
 }
 popup.querySelector('button').onclick=()=>popup.close();
 popup.onclose=()=>{clearTimeout(timer);popup.remove();document.dispatchEvent(new Event('dreamfinished'))}
}
$('#wish form').onsubmit=e=>{
 e.preventDefault();
 const wish=wishInput.value.trim();
 if(!wish||$('#wish .wish-reply'))return;
 const tone=wishTone(wish);
 if(tone!=='alert'){output.textContent=wish;wishInput.value=''}
 showWish(tone)
};
$('#forget').onclick=resetWish;
}
if($('#secret')){
const hints=[
 ['Hehehe its good you forgot abt the game','Its the day i got wrong in the number game i played 😭'],
 ['OMG how can you forget itt!!!!','Its the day which is my favourite day after i know you 😉'],
 ['This was the easiest hintt love 😂','Its a day when my baby took her first breath in 😘']
];
const greetings=['Ohh myy , My girl doesnt forget anything~~~','Hehehe your birthday is my fav day'];
$('#unlock').onclick=()=>{
 let misses=0;
 show('<h2>The secret room</h2><form><label for="pass">Our secret password</label><input type="text" inputmode="numeric" id="pass" required autocomplete="off" autocapitalize="none" placeholder="DD/MM/YYYY"><button class="primary">Unlock</button><div id="feedback" aria-live="polite"></div></form>');
 const form=inside.querySelector('form'),input=form.querySelector('input'),feedback=form.querySelector('#feedback');
 input.oninput=()=>{
  const position=input.selectionStart??input.value.length;
  const digitCount=input.value.slice(0,position).replace(/\D/g,'').length;
  const digits=input.value.replace(/\D/g,'').slice(0,8);
  const formatted=[digits.slice(0,2),digits.slice(2,4),digits.slice(4)].filter(Boolean).join('/');
  if(input.value===formatted)return;
  input.value=formatted;
  const caret=Math.min(formatted.length,digitCount+Number(digitCount>2)+Number(digitCount>4));
  input.setSelectionRange(caret,caret)
 };
 input.focus();
 form.onsubmit=e=>{
  e.preventDefault();
  if(!input.value.trim())return;
  if(input.value.trim()===atob('MDIvMDQvMjAwNg==')){
   show('<section class="birthday-party"><div class="birthday-card"><h2 tabindex="-1" aria-label="YEY ITS YOUR BIRTHDAY BEBE , YOU ARE SMART heheh"><span>YEY ITS YOUR</span><span>BIRTHDAY BEBE ,</span><span>YOU ARE SMART</span><span>heheh</span></h2><p></p></div></section>');
   const greeting=inside.querySelector('.birthday-card p');
   if(greetings[misses])greeting.textContent=greetings[misses];else greeting.remove();
   const party=inside.querySelector('.birthday-party');
   const sky=document.createElement('div');
   sky.className='birthday-sky';sky.setAttribute('aria-hidden','true');
   for(let index=0;index<24;index++){
    const star=document.createElement('i');
    star.style.cssText=`left:${(index+Math.random())/24*100}%;--fall:${3+Math.random()*2}s;--phase:-${Math.random()*5}s;--drift:${Math.random()*58-29}px;--size:${9+Math.random()*14}px;--glow:${['#ffe2ae','#ffb3dc','#d0bcff'][index%3]}`;
    sky.append(star)
   }
   party.prepend(sky);
   let closeTimer;
   let revealTime=0;
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    for(const line of party.querySelectorAll('h2 span, p')){
     const words=line.textContent;
     line.replaceChildren();
     line.setAttribute('aria-label',words);
     for(const character of words){
      const letter=document.createElement('i');
      letter.textContent=character;
      letter.setAttribute('aria-hidden','true');
      letter.style.setProperty('--letter-delay',revealTime+'ms');
      line.append(letter);
      revealTime+=108;
     }
     revealTime+=540;
    }
   }
   const fadeTimer=setTimeout(()=>{
    if(!dialog.open||!party.isConnected)return;
    party.classList.add('birthday-leaving');
    closeTimer=setTimeout(()=>{
     if(!dialog.open||!party.isConnected)return;
     show(`<article class="secret-letter"><h2 tabindex="-1">Babe, this is our secret room. 🤫❤️</h2>
      <p>Only for the both of us to know. You remember the day we were on call, and you said you wanted to see that side of me being naughty? Hehehehe. Look where we are rn, doing so many naughty things. And I love your m..mo..moans. Ahh, I said it. Hehehe 🙈💕</p>
      <p>But these aside, I still remember our first kiss. We were both so shy, but we both kept on kissing even though we were feeling embarrassed. I think that’s my favourite part, babe. Even when we were too shy to say how much it meant, we were really feeling it in our hearts. 🥹</p>
      <p>When I think about it, it’s as if I can feel your lips on me, kissing me passionately. I love your lips. Even as I keep kissing them, it makes me want them even more. Hehehe 💋</p>
      <p>I adore you. I want you. You are mine, I am yours. You belong to me, I belong to you. ❤️</p>
      <p><strong>I LOVE YOU</strong> 💗</p>
      <p>Yea our secret room was abt Hot things about us 🔥❤️‍🔥💕</p></article>`);
     const letter=inside.querySelector('.secret-letter');
     if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      const words=['Babe','call','kiss','lips','adore','LOVE','Hot'];
      for(const [index,paragraph] of Array.from(letter.children).entries()){
       const node=paragraph.firstElementChild?.firstChild||paragraph.firstChild;
       const word=words[index],at=node?.textContent.indexOf(word);
       if(node?.nodeType!==3||at<0)continue;
       const selected=node.splitText(at);
       selected.splitText(word.length);
       const anchor=document.createElement('span');anchor.className='heart-word';
       selected.replaceWith(anchor);anchor.append(selected);
       const heart=document.createElement('i');heart.textContent='♥';heart.setAttribute('aria-hidden','true');anchor.append(heart);
       const drop=letter.getBoundingClientRect().top-heart.getBoundingClientRect().top;
       heart.animate([{transform:'translate(-12px,'+drop+'px) rotate(-16deg)',opacity:0},{opacity:.85,offset:.2},{transform:'translate(0,0) rotate(12deg)',opacity:.8}],{duration:2200+index*230,delay:index*280,fill:'both',easing:'ease-in-out'});
      }
      const rain=document.createElement('div');rain.className='letter-heart-rain';rain.setAttribute('aria-hidden','true');
      for(let i=0;i<10;i++){
       const heart=document.createElement('i');heart.textContent='♡';
       heart.style.cssText='left:'+((i*37)%100)+'%;animation-delay:-'+(i*.83)+'s';
       rain.append(heart)
      }
      letter.prepend(rain);
     }
     inside.querySelector('.secret-letter h2').focus();
     dialog.addEventListener('close',()=>{
      if(!dialog.isConnected||document.hidden||!document.querySelector('#secret'))return;
      promiseScene([
       'Sorry love this wasnt any secret room',
       'without any surprises',
       'but i will definitely plan a surprise',
       'My Cute Little Baby ❤️'
      ],'heart-wave');
     },{once:true});

    },1200)
   },revealTime+4000);
   dialog.addEventListener('close',()=>{clearTimeout(fadeTimer);clearTimeout(closeTimer)},{once:true});
   inside.querySelector('.birthday-card h2').focus();
   return
  }
  const [reaction,hint]=hints[Math.min(misses++,2)];
  const reply=document.createElement('p'),clue=document.createElement('p');
  reply.textContent=reaction;clue.textContent=hint;
  feedback.replaceChildren(reply,clue);input.select();input.focus()
 }
};
}
if($('#future')){
const windowNotes={
 cans:'Two cold White Red Bulls, your favourite. We clink our cans and watch the clouds slip between the mountains. 🤍',
 phone:'Come closer, babe. Let’s scroll back to our first messages. We used to type “I miss you,” and now I can say it into your shoulder. Look how far we’ve come. ♡',
 jacket:'I’m still wearing the jacket you bought me. After all those hugs, the collar finally smells like you. I keep pulling it up just to breathe you in. ♡'
};
const arrivalNotes={
 walk:'Your fingers find mine before we even leave the platform. We miss the turn and keep walking anyway.',
 food:'We split something warm by the station. You steal the last bite. I was saving it for you anyway.',
 hug:'Okay, the food can wait. I’m not done hugging you. ♡'
};
const curtains=$('.curtain-switch'),objects=$('.window-objects'),ticket=$('.hamburg-ticket'),arrival=$('.arrival');
const glass=document.createElement('div');
glass.className='future-glass';glass.setAttribute('aria-hidden','true');
for(let index=0;index<26;index++){
 const bead=document.createElement('i');
 const duration=4+Math.random()*5;
 bead.style.cssText=`left:${2+Math.random()*95}%;top:${Math.random()*72}%;--size:${3+Math.random()*4}px;--slide:${40+Math.random()*90}px;--drift:${Math.random()*8-4}px;--period:${duration}s;--phase:-${Math.random()*duration}s`;
 glass.append(bead)
}
const outdoorRain=document.createElement('div');
outdoorRain.className='future-outdoor-rain';outdoorRain.setAttribute('aria-hidden','true');
for(let i=0;i<36;i++){
 const streak=document.createElement('i');
 streak.style.cssText=`left:${3+Math.random()*101}%;--speed:${.65+Math.random()*.5}s;--delay:-${Math.random()*2}s;--length:${8+Math.random()*11}px`;
 outdoorRain.append(streak)
}
objects.before(outdoorRain,glass);
const futureChapter=$('#future');
const respond=(element)=>{
 if(!element||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 element.getAnimations().forEach(animation=>animation.cancel());
 element.animate([{opacity:.45,translate:'0 4px'},{opacity:1,translate:'0 0'}],{duration:380,easing:'ease-out'})
};
const choiceScenes={
 sunrise:['☀️','🏔️','rise'],sleep:['🌙','💤','float'],drinks:['🥤','🥤','cheers'],
 walk:['👣','🍃','float'],food:['🥨','♡','float'],hug:['🫂','💕','float'],
 dance:['🎵','💕','float'],meteor:['🌠','✦','shoot'],breakfast:['🥞','☕','float'],
 park:['🎡','🎟️','wheel'],cans:['🥤','🥤','cheers'],phone:['📱','💕','float'],jacket:['🧥','♡','float']
};
let choicePopup;
function showChoiceScene(button,key){
 const art=choiceScenes[key];
 if(!art)return;
 choicePopup?.remove();
 const bubble=document.createElement('span');
 bubble.className='choice-vignette '+art[2];bubble.setAttribute('aria-hidden','true');
 for(const glyph of art.slice(0,2)){
  const item=document.createElement('i');item.textContent=glyph;bubble.append(item);
 }
 futureChapter.append(bubble);choicePopup=bubble;
 const target=button.getBoundingClientRect(),section=futureChapter.getBoundingClientRect();
 const x=Math.min(section.width-54,Math.max(54,target.left-section.left+target.width/2));
 bubble.style.left=x+'px';bubble.style.top=(target.top-section.top+(target.top<65?target.height+12:-58))+'px';
 setTimeout(()=>bubble.remove(),2100);
}
futureChapter.addEventListener('click',event=>{
 const button=event.target.closest('button');
 if(!button)return;
 respond(button);
 const d=button.dataset;
 showChoiceScene(button,d.morning||d.date||d.plan||d.object||(d.dream?.startsWith('watch')?'sunrise':d.dream?'dance':''));
 if(button.dataset.object)respond($('#window-note'));
 if(button.dataset.date)respond($('#arrival-note'));
 if(button.dataset.dream)respond(dreamOutput);
 if(button===ticket&&!arrival.hidden)respond(arrival);
 if(button===curtains&&!objects.hidden)respond(objects)
});
const pane=curtains.parentElement,fog=pane.querySelector('.morning-fog'),ink=fog.getContext('2d');
const morning=$('.morning-story'),choices=$('#morning-choices'),reply=$('#morning-reply');
const camera=pane.querySelector('.sill-camera'),count=pane.querySelector('.shot-count'),print=futureChapter.querySelector('.mountain-print');
let morningChoice='',pointer=null,previous=null,heartFrame=0,shotTimer=0;
const scenery=new Image();scenery.src='/future/alpine-dawn.webp';
const mist=ink.createLinearGradient(0,0,0,400);
mist.addColorStop(0,'rgba(229,219,238,.48)');mist.addColorStop(1,'rgba(203,192,215,.24)');
ink.fillStyle=mist;ink.fillRect(0,0,900,400);
function wipe(from,to){
 ink.save();ink.globalCompositeOperation='destination-out';ink.lineWidth=19;ink.lineCap='round';
 ink.beginPath();ink.moveTo(...from);ink.lineTo(...to);ink.stroke();ink.restore();
}
function point(e){
 const r=fog.getBoundingClientRect();return [(e.clientX-r.left)*900/r.width,(e.clientY-r.top)*400/r.height];
}
function heartAt(x,y,r,t){
 return [x+r*Math.sin(t)**3,y-r*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/16];
}
function clearDrawing(){
 cancelAnimationFrame(heartFrame);
 if(pointer!==null&&fog.hasPointerCapture(pointer)){try{fog.releasePointerCapture(pointer)}catch{}}
 pointer=null;previous=null;
 ink.clearRect(0,0,fog.width,fog.height);ink.fillStyle=mist;ink.fillRect(0,0,fog.width,fog.height);
}
function traceHeart(x,y,r,duration,done){
 cancelAnimationFrame(heartFrame);
 const start=performance.now(),reduceMotion=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let step=0;
 function draw(now){
  if(fog.hidden||!fog.isConnected)return;
  const stop=reduceMotion?96:Math.min(96,Math.floor(96*(now-start)/duration));
  for(;step<stop;step++)wipe(heartAt(x,y,r,step*Math.PI/48),heartAt(x,y,r,(step+1)*Math.PI/48));
  if(step<96)heartFrame=requestAnimationFrame(draw);
  else if(done)done();
 }
 draw(start);
}
function answerHeart(x,y){
 choices.hidden=false;
 const cx=Math.min(843,Math.max(57,x+(x>650?-76:76))),cy=Math.min(335,Math.max(68,y));
 traceHeart(cx,cy,42,850);
}
listen('pagehide',clearDrawing);cleanup(()=>{clearDrawing();stopShot()});
fog.onpointerdown=e=>{
 if(pointer!==null||e.button!==0)return;
 pointer=e.pointerId;try{fog.setPointerCapture(pointer)}catch{}previous=point(e);wipe(previous,[previous[0]+.1,previous[1]]);
};
fog.onpointermove=e=>{if(pointer===e.pointerId){const next=point(e);wipe(previous,next);previous=next}};
fog.onpointerup=e=>{if(pointer===e.pointerId){pointer=null;if(choices.hidden)answerHeart(...previous)}};
fog.onlostpointercapture=fog.onpointercancel=()=>{pointer=null};
$('#draw-for-us').onclick=()=>{
 if(fog.hidden)curtains.click();
 clearDrawing();
 traceHeart(390,210,60,1500,()=>answerHeart(390,210));
};
const messages={
 sunrise:'Come lean on my shoulder, babe. The sun is just reaching the peaks. ♡',
 sleep:'Excellent decision, my love. The mountain has been there for years. It can wait. 😴',
 drinks:'Cheers, My Love. Two white Red Bulls and one windowsill with our names on it. ♡'
};
function stopShot(){clearTimeout(shotTimer);count.textContent='';camera.disabled=false}
for(const option of choices.querySelectorAll('button'))option.onclick=()=>{
 stopShot();morningChoice=option.dataset.morning;pane.dataset.morning=morningChoice;
 objects.hidden=morningChoice==='sleep';curtains.setAttribute('aria-expanded',String(!objects.hidden));
 curtains.textContent=objects.hidden?'Open the curtains ♡':'Close curtains';
 fog.hidden=objects.hidden;
 if(fog.hidden)clearDrawing();
 for(const b of choices.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b===option));
 reply.textContent=messages[morningChoice]+' Tap the camera on the sill.';
};
function takePhoto(){
 const canvas=print.querySelector('canvas'),c=canvas.getContext('2d');
 const h=400,w=900,imgScale=Math.max(w/scenery.naturalWidth,h/scenery.naturalHeight);
 c.drawImage(scenery,(w-scenery.naturalWidth*imgScale)/2,(h-scenery.naturalHeight*imgScale)/2,scenery.naturalWidth*imgScale,scenery.naturalHeight*imgScale);
 c.drawImage(fog,0,0);
 if(morningChoice==='sunrise'){const sun=c.createRadialGradient(640,90,2,640,90,350);sun.addColorStop(0,'#fff2bcbf');sun.addColorStop(1,'#ffad8700');c.fillStyle=sun;c.fillRect(0,0,w,h)}
 if(objects.hidden){
  c.fillStyle='#4e263f';c.fillRect(0,0,435,h);c.fillRect(465,0,435,h);
  c.fillStyle='#77465b';for(let x=10;x<900;x+=45)c.fillRect(x,0,10,h);
 }
 if(morningChoice==='drinks'){
  for(const sign of [-1,1]){
   c.save();c.translate(450+sign*30,383);c.rotate(sign*-.22);
   c.fillStyle='#eee8e6';c.fillRect(-18,-83,36,82);c.fillStyle='#9fa2aa';c.fillRect(-18,-83,36,5);
   c.fillStyle='#ac364b';c.font='bold 12px sans-serif';c.textAlign='center';c.fillText('Red',0,-47);c.fillText('Bull',0,-32);c.restore();
  }
 }
 c.fillStyle='#28192e';c.fillRect(0,400,900,100);c.fillStyle='#ffe0db';c.textAlign='center';c.font='italic 28px Georgia';c.fillText('Our first mountain trip.',450,441);c.font='20px Georgia';c.fillText('Date: we’ll fill this in together.',450,475);
 print.querySelector('a').href=canvas.toDataURL('image/png');print.hidden=false;stopShot();
 print.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'nearest'});
}
camera.onclick=()=>{
 if(!scenery.naturalWidth){$('#window-note').textContent='The mountain photo is loading. Tap the camera again in a moment.';return}
 camera.disabled=true;let seconds=3;
 function tick(){if(!pane.isConnected)return;if(!seconds){takePhoto();return}count.textContent=String(seconds--);shotTimer=setTimeout(tick,1000)}
 tick();
};

curtains.onclick=()=>{
 stopShot();
 objects.hidden=!objects.hidden;
 curtains.setAttribute('aria-expanded',String(!objects.hidden));
 curtains.textContent=objects.hidden?'Open the curtains ♡':'Close curtains';
 fog.hidden=objects.hidden;
 if(fog.hidden)clearDrawing();
 morning.hidden=objects.hidden;
 if(objects.hidden)$('#window-note').textContent='';
};
for(const button of objects.querySelectorAll('button'))button.onclick=()=>{$('#window-note').textContent=windowNotes[button.dataset.object]};
ticket.onclick=()=>{arrival.hidden=!arrival.hidden;ticket.setAttribute('aria-expanded',String(!arrival.hidden))};
for(const button of arrival.querySelectorAll('button'))button.onclick=()=>{$('#arrival-note').textContent=arrivalNotes[button.dataset.date]};
const dreamInput=$('#dream-ending'),dreamOutput=$('#our-dream');
function displayDream(ending){dreamOutput.textContent=ending?'“One day, when we finally live close enough, I want us to '+ending+'”':''}
function keepDream(ending){if(ending&&save('futureDream',ending)){displayDream(ending);dreamInput.value=''}}
displayDream(read('futureDream',''));
for(const button of $('#future').querySelectorAll('[data-dream]'))button.onclick=()=>keepDream(button.dataset.dream);
$('.future-dream').onsubmit=event=>{event.preventDefault();keepDream(dreamInput.value.trim());respond(dreamOutput)};
const chosen=new Set();
listen('pageshow',e=>{if(e.persisted){chosen.clear();tally()}});
const dateFilm=futureChapter.querySelector('.date-film'),movie=dateFilm.querySelector('video'),replay=$('#replay-dates');
const dateLines=[
 [0,'A blanket for two. Make a wish, my love.'],
 [5,'Sunday pancakes. I’ll do the dishes if you pick the song.'],
 [10,'Remember when we said our first date would be at an amusement park? There you are at the gate, saving me a ticket.'],
 [15,'We buy one pink cotton candy to share. You give me the stick so your other hand can find mine as we walk.'],
 [21,'You squeeze my hand at the top of the roller coaster. Then we’re both screaming too loudly to say a word.'],
 [27,'One last ride, babe? The Ferris wheel carries us above all the lights.'],
 [32,'You tell me to look at the view. Then our eyes meet, and we both forget to turn around. ♡'],
 [36.65,'At the top of the world, we share a little kiss. Just us. ♡']
];
const subtitle=dateFilm.querySelector('p');
function syncDateLine(){
 const line=(dateLines.filter(([start])=>start<=movie.currentTime).pop()||dateLines[0])[1];
 if(subtitle.textContent!==line)subtitle.textContent=line;
}
function playDates(){
 if(dateFilm.open)return;
 dateFilm.showModal();if(!movie.hasAttribute('src'))movie.src='/future/three-dates.mp4';
 if(movie.readyState>0)movie.currentTime=0;syncDateLine();
 movie.controls=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!movie.controls)movie.play().catch(()=>{movie.controls=true});
}
movie.ontimeupdate=syncDateLine;
let endingTimer;
movie.onended=()=>{
 dateFilm.classList.add('date-film-ending');
 endingTimer=setTimeout(()=>{if(dateFilm.open)dateFilm.close()},1800);
};
dateFilm.querySelector('button').onclick=()=>dateFilm.close();
dateFilm.onclose=()=>{clearTimeout(endingTimer);dateFilm.classList.remove('date-film-ending');movie.pause()};
const pauseDate=()=>{if(document.hidden&&dateFilm.open){movie.pause();movie.controls=true}};
document.addEventListener('visibilitychange',pauseDate);
cleanup(()=>{document.removeEventListener('visibilitychange',pauseDate);clearTimeout(endingTimer);movie.pause();movie.removeAttribute('src');movie.load()});
replay.onclick=playDates;
function tally(){replay.hidden=chosen.size!==3;$('#picked').textContent=chosen.size?chosen.size+(chosen.size===1?' dream saved':' dreams saved')+'.':'Tap a dream to save it here.'}
;[['☾','Watch a meteor shower','A blanket, a quiet hill and a whole sky to ourselves.'],['☕','Make a Sunday breakfast','You choose the music. I’ll do the dishes.'],['🎡','Go to an amusement park','Our first date, just like we planned. Walk hand in hand, share a snack, and brave the roller coaster together.']].forEach(([symbol,t,n],index)=>{const i=[0,1,3][index];const b=document.createElement('button');b.dataset.plan=['meteor','breakfast','park'][index];b.innerHTML='<span>'+symbol+'</span>'+t+'<small>'+n+'</small>';function update(){b.setAttribute('aria-pressed',String(chosen.has(i)));b.querySelector('span').textContent=chosen.has(i)?'♥':symbol}update();listen('pageshow',update);b.onclick=()=>{if(chosen.has(i))chosen.delete(i);else chosen.add(i);update();tally();if(chosen.size===3)playDates()};$('.plans').append(b)});tally();
for(const option of futureChapter.querySelectorAll('.curtain-switch, .future-choices button, .future-dream button')){
 option.setAttribute('data-heart-frame','');
}
}
};

(() => {
  const control='[data-heart-frame]:not(:disabled)';
  let current=null,thread=null,tracking=0,trackUntil=0,touched=null,releaseTimer;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function tapHearts(el){
    if(reduced.matches||!el.animate)return;
    // A newly opened dialog sits above the entire page, including the button.
    const modal=document.querySelector('dialog[open]:not(#opening)');
    const source=modal&&!modal.contains(el)?modal:el;
    const box=source.getBoundingClientRect(),host=modal||document.body;
    const cx=box.left+box.width/2,cy=source===modal?box.top+Math.min(108,box.height*.38):box.top+box.height/2;
    const radius=Math.min(115,box.width*.54,innerWidth*.32);
    for(let i=0;i<10;i++){
      const h=document.createElement('span'),a=i*Math.PI/5;
      h.className='tap-love';h.setAttribute('aria-hidden','true');h.textContent=i%3?'♡':'♥';
      h.style.left=cx+'px';h.style.top=cy+'px';
      h.style.fontSize=Math.max(12,Math.min(23,radius*.17+i%5))+'px';
      h.style.color=['#ffaccf','#fff0e2','#ff719e'][i%3];
      host.append(h);
      const move=f=>'translate(-50%,-50%) translate('+Math.cos(a)*radius*f+'px,'+(Math.sin(a)*radius*.65*f-f*f*29)+'px) rotate('+Math.sin(a)*23*f+'deg)';
      const flight=h.animate([{opacity:0,transform:move(.16)},{opacity:1,transform:move(.65),offset:.26},{opacity:0,transform:move(1.22)}],{duration:860+i%4*70,easing:'ease-out'});
      flight.onfinish=flight.oncancel=()=>h.remove()
    }
  }
  function position(){
    if(!current||!thread)return;
    if(!current.isConnected){hide();return}
    const r=current.getBoundingClientRect();
    thread.style.left=r.left+'px';thread.style.top=r.top+'px';
    if(performance.now()<trackUntil)tracking=requestAnimationFrame(position);
  }
  function hide(){
    clearTimeout(releaseTimer);touched=null;cancelAnimationFrame(tracking);
    if(!thread)return;
    const old=thread;old.style.opacity='0';
    setTimeout(()=>old.remove(),200);
    thread=null;current=null;
  }
  function show(el){
    if(!el||el===current||el.closest('#opening')||el.closest('dialog:not([open])'))return;
    hide();current=el;
    const ns='http://www.w3.org/2000/svg';
    const r=el.getBoundingClientRect(),h=r.height,mid=h/2;
    let w=r.width;
    // Allow room for the glow and the brief overshoot on both sides.
    let room=Math.min(r.left,document.documentElement.clientWidth-r.right);
    let above=Infinity,below=Infinity;
    for(const sibling of el.parentElement.children){
      if(sibling===el)continue;
      for(const box of sibling.getClientRects()){
        if(!box.width||!box.height)continue;
        if(box.bottom<=r.top)above=Math.min(above,r.top-box.bottom);
        else if(box.top>=r.bottom)below=Math.min(below,box.top-r.bottom);
        else if(box.right<=r.left)room=Math.min(room,r.left-box.right);
        else if(box.left>=r.right)room=Math.min(room,box.left-r.right);
      }
    }
    // Fit the side hearts inside tightly spaced choice pills.
    const compact=el.matches('#garden #seeds button, #tree .tree-picks button');
    const reach=compact ? Math.min(15,h*.32,w*.15) : Math.min(44,h*.68,w*.18,(room-4)/1.15);
    const inset=compact ? Math.max(0,reach*1.15+2-room) : 0;
    if(reach<6){current=null;return}
    const scale=Math.min(1.2,reach/32,h/52);
    const lift=Math.max(1,Math.min(7*scale,above*.42,below*.32));
    thread=document.createElementNS(ns,'svg');
    thread.classList.add('love-thread');
    thread.style.setProperty('--weight',Math.max(.57,scale));thread.setAttribute('aria-hidden','true');
    if(inset){w-=2*inset;thread.style.marginLeft=inset+'px'}
    thread.style.width=w+'px';thread.style.height=h+'px';
    thread.setAttribute('viewBox','0 0 '+w+' '+h);
    // Draw one side in local coordinates, then reflect it around the control.
    const R=reach,span=Math.min(h,R*2.1),y=mid-span/2;
    const pad=Math.min(R*.27,w*.06),joint=y+span*.56;
    const top=-lift, floor=h+lift, cx=w/2;
    const gem=Math.min(5.4*scale,w*.065,Math.max(2,below*.36));
    const upper=`M ${pad} ${joint}
      C ${-R*.12} ${mid} ${R*.15} ${top+span*.18} ${-R*.42} ${top+.5}
      C ${-R*.94} ${top-span*.13} ${-R*1.36} ${mid-span*.09} ${-R*.48} ${mid-span*.055}
      C ${-R*.12} ${mid-span*.015} ${-R*.16} ${mid-span*.22} ${-R*.34} ${mid-span*.16}
      C ${-R*.52} ${mid-span*.10} ${-R*.25} ${mid+.5} ${-R*.07} ${mid-span*.10}
      Q ${R*.1} ${mid+span*.04} ${pad} ${joint}`;
    const ribbonTop=`M 0 ${mid-span*.24}
      C 0 ${top} ${w*.06} ${top} ${w*.18} ${top}
      Q ${w*.34} ${top-1} ${cx} ${top}`;
    const lower=`M ${-R*.48} ${mid-span*.055}
      C ${-R*.78} ${mid-span*.055} ${-R*.8} ${mid+span*.24} 0 ${mid+span*.39}
      C ${w*.22} ${floor+span*.15} ${w*.32} ${floor-span*.07} ${cx-gem} ${floor-gem*.57}
      Q ${cx-gem*.46} ${floor-gem*.5} ${cx} ${floor}`;
    const pendant=`M ${cx} ${floor-gem*.58}
      C ${cx-gem*.45} ${floor-gem*1.4} ${cx-gem*1.5} ${floor-gem*.49} ${cx-gem*.73} ${floor+gem*.31}
      L ${cx} ${floor+gem*1.08}`;
    for(const mirror of [false,true]){
      const side=document.createElementNS(ns,'g');
      if(mirror)side.setAttribute('transform','translate('+w+' 0) scale(-1 1)');
      thread.append(side);
      for(const [line,delay,duration,pop] of [[upper,0,490,true],[ribbonTop,310,490,false],[lower,390,590,false],[pendant,880,270,false]]){
        const piece=document.createElementNS(ns,'g');
        piece.style.setProperty('--start',delay+'ms');
        piece.style.setProperty('--speed',duration+'ms');
        if(pop){
          piece.style.transformOrigin=pad+'px '+joint+'px';
          piece.classList.add('bloom-side');
        }
        for(const name of ['ruby','shine']){
          const p=document.createElementNS(ns,'path');
          p.setAttribute('class',name);p.setAttribute('pathLength','1');p.setAttribute('d',line);
          piece.append(p);
        }
        side.append(piece);
      }
    }
    (el.closest('dialog')||document.body).append(thread);trackUntil=performance.now()+700;position();
  }
  document.addEventListener('pointerdown',e=>{
    if(e.pointerType!=='touch'||!e.isPrimary)return;
    const el=e.target.closest(control);
    hide();if(!el)return;
    show(el);touched=el;
    releaseTimer=setTimeout(hide,1900)
  },true);
  document.addEventListener('pointercancel',()=>{if(touched)hide()},true);
  document.addEventListener('pointerover',e=>{
    if(e.pointerType!=='mouse'&&e.pointerType!=='pen')return;
    const el=e.target.closest(control);if(el)show(el);
  });
  document.addEventListener('pointerout',e=>{
    if(e.pointerType!=='touch'&&current&&current.contains(e.target)&&!current.contains(e.relatedTarget))hide();
  });
  document.addEventListener('focusin',e=>{
    if(e.target.matches(control)&&e.target.matches(':focus-visible'))show(e.target);
  });
  document.addEventListener('focusout',e=>{if(e.target===current)hide()});
  document.addEventListener('click',e=>{
    const el=e.target.closest(control);
    if(!el||!(el===touched||e.pointerType==='touch'||(e.detail&&matchMedia('(hover:none)').matches))){hide();return}
    if(current!==el)show(el);
    clearTimeout(releaseTimer);releaseTimer=setTimeout(hide,1500);
    // Let the native click activate its control before placing the burst.
    requestAnimationFrame(()=>{
      if(!el.isConnected)return;
      if(el.matches('#hug,#more-hearts')&&!el.closest('dialog'))return;
      tapHearts(el)
    })
  },true);
  document.addEventListener('close',hide,true);
  document.addEventListener('scroll',hide,true);
  window.addEventListener('resize',()=>{
    if(!current||!thread)return;
    const el=current;hide();
    if(el.matches(':hover,:focus-visible'))show(el);
  });
  window.addEventListener('blur',hide);
})();
