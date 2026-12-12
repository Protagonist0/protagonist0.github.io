(() => {
const canvas=document.querySelector('#sky'),ctx=canvas.getContext('2d');let stars=[];
function sky(){const w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio||1,2,Math.sqrt(4200000/Math.max(1,w*h)));canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);stars=Array.from({length:Math.min(320,Math.floor(w*h/3500))},(_,i)=>({x:((Math.sin(i*127.1+27)*43758.5453)%1+1)%1*w,y:((Math.sin(i*311.7+15)*43758.5453)%1+1)%1*h,r:.45+(i%8===0?1.15:(i%4)*.15),a:.15+(i%9)*.065}));ctx.clearRect(0,0,w,h);stars.forEach(s=>{ctx.beginPath();ctx.fillStyle='rgba(255,223,241,'+s.a+')';ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill()})}sky();let resizeFrame;addEventListener('resize',()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(sky)},{passive:true});
window.mountSkyControls=()=>{
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>document.getElementById(b.dataset.open).showModal()));document.querySelectorAll('dialog:not(#opening)').forEach(d=>{d.querySelector('.close')?.addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d&&!d.classList.contains('dream-promise'))d.close()})});
function burst(el){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=el.getBoundingClientRect();for(let i=0;i<16;i++){const h=document.createElement('span');h.className='burst';h.setAttribute('aria-hidden','true');h.textContent=i%3===0?'✦':'♡';h.style.color=['#ffd7e8','#ffa7cb','#eac3ff'][i%3];h.style.left=r.left+r.width/2+'px';h.style.top=r.top+r.height/2+'px';h.style.setProperty('--dx',(Math.random()-.5)*260+'px');h.style.setProperty('--dy',-40-Math.random()*220+'px');h.style.setProperty('--rot',(Math.random()-.5)*100+'deg');document.body.append(h);setTimeout(()=>h.remove(),1600)}}
document.querySelector('#hug')?.addEventListener('click',e=>burst(e.currentTarget));document.querySelector('#more-hearts')?.addEventListener('click',()=>{
 const line=document.querySelector('#surprise-message');
 const words='All of my heart is yours. ♡'.split(' ');
 const fragment=document.createDocumentFragment();
 words.forEach((word,index)=>{
  const part=document.createElement('span');
  part.className='heart-word';part.style.setProperty('--wait',(index*.48)+'s');
  const spark=document.createElement('i');spark.setAttribute('aria-hidden','true');spark.textContent='♡';
  part.append(word,spark);fragment.append(part);
  if(index<words.length-1)fragment.append(' ');
 });
 line.replaceChildren(fragment);
});
};
})();

;(()=>{
 const screen=document.createElement('dialog');
 screen.style.cssText='position:fixed;inset:0;margin:0;width:100%;height:100%;max-width:none;max-height:none;padding:0;border:0;background:transparent;overflow:hidden';
 screen.setAttribute('aria-label','Tap to return to Our Little Universe');
 const root=document.createElement('div');
 screen.append(root);
 const ui=root.attachShadow({mode:'open'});
 ui.innerHTML=`<style>
 button{-webkit-tap-highlight-color:transparent;position:absolute;inset:0;width:100%;height:100%;border:none;cursor:pointer;color:#fff2ed;background:radial-gradient(ellipse at 50% 90%,#643459 0%,#2d204a 40%,#100f2b 75%,#08091b);display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;touch-action:manipulation}
 svg{width:min(88vw,53vh,450px);overflow:visible;z-index:1}
 b{font:italic clamp(21px,min(6vw,4vh),36px) Georgia,serif;z-index:1;margin:2vh 0;text-shadow:0 0 20px #ffa3ce}
 small{font:12px system-ui;letter-spacing:3px;color:#efbad0;z-index:1}
 i{position:absolute;font-style:normal;color:#ffdaef;animation:shine 3s infinite alternate}
 i.float{animation:float 7s infinite linear;color:#ff97bf}
 .pulse,.cat,.eye{transform-box:fill-box;transform-origin:center;animation:beat 1.6s infinite}
 .pulse{filter:drop-shadow(0 0 10px #ff327f)}
 .cat{animation:bob 4s ease-in-out infinite}
 .eye{animation:blink 5s infinite}
 @keyframes blink{0%,92%,98%,100%{transform:scaleY(1)}95%{transform:scaleY(.08)}}
 @keyframes bob{50%{transform:translateY(-5px)}}
 @keyframes beat{15%,42%{transform:scale(1.09)}30%,60%{transform:scale(1)}}
 @keyframes shine{from{opacity:.16}to{opacity:1}}
 @keyframes float{from{transform:translateY(60vh);opacity:0}40%{opacity:.8}to{transform:translateY(-60vh);opacity:0}}
 @media(prefers-reduced-motion:reduce){*{animation:none!important}}
 </style><button type="button"><svg viewBox="0 0 360 350" aria-hidden="true">
 <defs><radialGradient id="moon"><stop stop-color="#fffcdf"/><stop offset="1" stop-color="#ffd4ba"/></radialGradient>
 <linearGradient id="fur" x2="0" y2="1"><stop stop-color="#fff9ef"/><stop offset="1" stop-color="#f2c7c1"/></linearGradient>
 <linearGradient id="love" x2=".3" y2="1"><stop stop-color="#ff809e"/><stop offset="1" stop-color="#db145a"/></linearGradient></defs>
 <circle cx="180" cy="157" r="145" fill="url(#moon)" style="filter:drop-shadow(0 0 30px #ffc89366)"/>
 <g fill="#efbba9" opacity=".35"><circle cx="101" cy="75" r="19"/><circle cx="129" cy="53" r="8"/><circle cx="290" cy="184" r="15"/></g>
 <ellipse cx="180" cy="324" rx="127" ry="14" fill="#180f2c" opacity=".45"/>
 <g class="cat" stroke="#633949" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="url(#fur)">
 <path d="M221 293Q289 315 288 261C284 228 327 230 318 274Q308 335 217 317Z"/>
 <ellipse cx="180" cy="258" rx="78" ry="70"/>
 <path d="M91 147Q85 64 103 78L149 111Q180 104 211 111L257 78Q275 64 269 147C337 269 23 269 91 147Z"/>
 <path fill="#f7aab0" stroke="none" d="M104 137L103 94L134 118ZM256 137L257 94L226 118Z"/>
 ${[139,221].map(x=>`<g class="eye" stroke="none"><ellipse cx="${x}" cy="169" rx="13" ry="16" fill="#412b3a"/><circle cx="${x-4}" cy="163" r="5" fill="white"/><circle cx="${x+5}" cy="174" r="2" fill="white"/></g><ellipse cx="${x<180?115:245}" cy="190" rx="15" ry="7" stroke="none" fill="#ffa3ab"/>`).join('')}
 <path d="M175 180H185L180 185Z" fill="#c16a79"/><path d="M180 186q-6 12-13 3m13-3q6 12 13 3M99 182l-35-7m36 19-32 6m193-18 35-7m-36 19 32 6" fill="none" stroke-width="3"/>
 <g class="pulse"><path fill="url(#love)" stroke="#bd325d" d="M180 316C159 300 82 250 122 220Q151 199 180 230Q209 199 238 220C278 250 201 300 180 316Z"/><path d="M128 237q4-11 16-11" fill="none" stroke="#ffd1de" stroke-width="7"/></g>
 <ellipse cx="117" cy="257" rx="25" ry="18" transform="rotate(30 117 257)"/><ellipse cx="243" cy="257" rx="25" ry="18" transform="rotate(-30 243 257)"/>
 <ellipse cx="130" cy="308" rx="26" ry="19"/><ellipse cx="230" cy="308" rx="26" ry="19"/></g></svg>
 <b></b><small>TAP TO RETURN ♡</small></button>`;
 const btn=ui.querySelector('button'),label=ui.querySelector('b'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
 for(let n=0;n<115;n++){
 const star=document.createElement('i');star.textContent=n<13?'♡':n%8?'·':'✦';
 if(n<13)star.className='float';
 star.style.cssText='left:'+Math.random()*100+'%;top:'+(n<13?50:Math.random()*100)+'%;font-size:'+(n<13?22:8+Math.random()*14)+'px;animation-delay:-'+Math.random()*7+'s';btn.append(star)}
 const words=['Where are you, babyyy? 🥺','I miss you, My Little girl.','Come back, wifeyyy! 💗','Touch me pleaseee.'];
 let timer,cycle,leaving=false;
 function arm(){
 if(screen.open)return;
 clearTimeout(timer);
 if(!document.hidden)timer=setTimeout(()=>{
 if(document.hidden)return;
 if(document.querySelector('dialog[open], [data-previewing]')||
    document.getAnimations().some(a=>{
     const target=a.effect?.target;
     return a.playState==='running' && Number.isFinite(a.effect.getComputedTiming().endTime) &&
       target?.closest?.('main, [aria-live]') && target.textContent?.trim();
    })){arm();return}
 document.body.append(screen);screen.showModal();
 let n=0;label.textContent=words[0];
 btn.animate([{opacity:0},{opacity:1}],reduce.matches?0:800);
 cycle=setInterval(()=>{label.textContent=words[++n%4];label.animate([{opacity:0},{opacity:1}],reduce.matches?0:500)},4000)
 },20000)}
 function wake(e){
 e.preventDefault();e.stopPropagation();if(leaving)return;leaving=true;clearInterval(cycle);
 const box=ui.querySelector('.pulse').getBoundingClientRect();
 if(!reduce.matches)for(let k=0;k<28;k++){
 const p=document.createElement('span'),a=k*2.4,r=70+Math.random()*180;
 p.textContent='♥';p.style.cssText='position:absolute;z-index:3;color:'+(k%2?'#ff86b6':'#fff0ce')+';font-size:24px;left:'+box.x+'px;top:'+box.y+'px';
 btn.append(p);p.animate([{transform:'translate('+box.width/2+'px,'+box.height/2+'px)'},{transform:'translate('+(box.width/2+r*Math.cos(a))+'px,'+(box.height/2+r*Math.sin(a))+'px) scale(.3)',opacity:0}],{duration:750,easing:'ease-out'}).onfinish=()=>p.remove()}
 btn.animate([{opacity:1,offset:.35},{opacity:0}],{duration:reduce.matches?0:800,fill:'forwards'}).onfinish=ev=>{screen.close();screen.remove();ev.target.cancel();leaving=false;arm()}
 }
 btn.onclick=wake;screen.oncancel=wake;
 for(const type of ['pointerdown','pointermove','keydown','wheel','touchmove','scroll','visibilitychange','dreamfinished','close'])document.addEventListener(type,arm,{passive:true,capture:true});
 arm();
})();
