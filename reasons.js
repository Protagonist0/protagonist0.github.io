window.mountReasons=()=>{
const reasons=`You were goofy from our very first conversation.
I still smile when I think about August 10.
Talking to you was fun before I even knew what to call the feeling.
One conversation with you made me want another.
I can almost hear your voice when I read your messages.
You made the next night feel like the beginning of something.
You surprised me by feeling the same way.
I was jumping up and down inside when you told me.
You gave the words “me too” a whole new meaning.
You made an ordinary date on the calendar ours.
The second I hear you giggle, my heart slows down and starts to feel warm.
I love that little moment when your giggle turns into a full laugh.
One look from you and it’s like you’ve shot a whole bunch of arrows straight into my heart.
I want to lay my head in your lap and look up at those eyes.
If I could spend the rest of my life like that, I’d be happy.
When I’m sad, my mind starts playing the sound of your laugh all on its own.
Even from so far away, you can calm me down without knowing you’ve done it.
Sometimes I catch myself laughing along with you just from the memory.
And sometimes I actually cry thinking, “How did I get such a cute girlfriend?”
I love that the same laugh can make me tear up and smile at once.
I love the sound of your voice.
I love that I could pick your voice out of a crowd.
I love hearing you tell me the ordinary details of your day.
The way you talk is part of what makes you so unmistakably you.
You make me want to stay on the call a little longer.
You can change my whole mood with a few words.
I love hearing you say you love me.
I love how a conversation with you can wander anywhere.
Even when I have nothing clever to say, I want to talk to you.
Your voice is the sound I’d choose to wake up to.
You listen when my words come out in the wrong order.
You make me feel like what I say matters.
You let me be childish sometimes.
I can be completely goofy with you.
You make it easy to talk about how I feel.
You make me feel seen.
You make room for me in your day.
You make me feel like I belong beside you.
I can tell you something small and still feel heard.
You make me feel loved in a hundred ordinary conversations.
You hugged me before you kissed me.
I love that I remember the order of those two things.
You gave me a first kiss I’ll always keep.
Holding your hand is one of my happiest memories.
You made something as simple as holding hands feel enormous.
I love how close I felt to you in that hug.
I can close my eyes and go back to that moment.
Your hand is the one I’d reach for in a crowd.
You make me wish time would slow down sometimes.
I still get excited at the thought of our next hug.
You’re kind.
There’s a gentleness in the way you love me.
You care enough to show up.
You have such a good heart.
You want to prove to yourself what you can do.
You inspire me to try a little harder too.
I love seeing you care about your own dreams.
I’m excited to watch you grow into the person you want to be.
You make me want to be someone you can lean on.
Your kindness makes me think about how I treat other people.
Your smile makes me feel like everything is okay for a minute.
I love how cute you are when you’re being silly.
I think you’re cute even when you’re just talking.
You make me smile before I realize I’m doing it.
You give me a reason to look forward to tomorrow.
Thinking about you makes my heart feel full.
You make it very hard to say “you’re cute” only once.
You make me laugh at the most unexpected times.
You’re the first person I want to tell when something funny happens.
You can make me happy just by being yourself.
You love cats, and now I want to send you every cat I see.
You’ve made daisies feel like a message I can give you.
I can’t see lilies without thinking about you.
I love knowing which flowers I’d bring you.
You make me want to learn to cook your favorite kind of rice.
I love that I know to save you some potatoes.
Even beans have a little place in the list of things I remember about you.
You make me want to grow a garden from scratch.
I love imagining which cat you’d choose to take home.
I love that the list of little things I know about you keeps growing.
I want to hear your side of every story.
You make a quiet evening together sound like a perfect plan.
You make me want to write letters.
You make me want to keep little pieces of our days.
You gave me a reason to build a whole sky for one person.
I love how your name looks written in stars.
I keep thinking about how it’ll feel to hear you laugh right beside me.
You make me want to be patient when we misunderstand each other.
You’re someone I want to keep getting to know.
You make the future feel close enough to picture.
I can imagine us laughing in the kitchen over a very serious potato.
I want to be there when you accomplish something you worked for.
I love imagining a sleepy cat curled up between us.
I want to hear that voice of yours when we’re old.
You make ordinary days together worth wishing for.
I love that I get to love you back.
You remind me that the smallest gesture can stay with someone forever.
You’re still the goofy girl I met on August 10.
You’re the person I’d choose to hold hands with through all of it.
Because even after a hundred reasons, Donya, I’m still thinking of more.`.split('\n');
const $=s=>document.querySelector(s),hearts=[...document.querySelectorAll('.star-node')],seen=new Set();
let current=-1;
const next=$('#nextReason'),prev=$('#prevReason'),chapter=$('#stars');
let waiting=false;
function reset(){
 if(waiting)return;
 seen.clear();current=-1;
 hearts.forEach(b=>{b.disabled=false;b.classList.remove('active');b.setAttribute('aria-pressed','false')});
 $('#bar').style.width='0%';$('#progress-text').textContent='0 / 100 discovered';
 $('#star-label').textContent='A little secret';$('#star-title').textContent='Pick a heart.';
 $('#star-text').textContent='Each one holds a little love note.';
 prev.hidden=false;next.textContent='Next reason';
}
function reveal(i){
 if(seen.size===100)return;
 current=(i+100)%100;seen.add(current);
 hearts.forEach((b,j)=>{b.classList.toggle('active',current%6===j);b.setAttribute('aria-pressed',String(current%6===j))});
 $('#star-label').textContent='Reason '+(current+1)+' of 100';
 $('#star-title').textContent=['That first night','That giggle of yours','Your voice','Being myself','Your hand in mine','Your heart','Your smile','Little things','What you inspire','Someday'][Math.floor(current/10)];
 $('#star-text').textContent=reasons[current];$('#bar').style.width=seen.size+'%';
 $('#progress-text').textContent=seen.size===100?'All 100 found ♡':seen.size+' / 100 discovered';
 if(seen.size===100){
   hearts.forEach(b=>b.disabled=true);prev.hidden=true;
   next.textContent='Reset';next.disabled=true;waiting=true;
   if(chapter.isConnected){
     const dialog=$('#story');
     dialog.addEventListener('close',()=>{waiting=false;next.disabled=false;next.focus({preventScroll:true})},{once:true});
     chapter.dispatchEvent(new Event('allfound'));
   }
 }
}
hearts.forEach((b,j)=>b.onclick=()=>{let i=j;while(i<100&&seen.has(i))i+=6;reveal(i<100?i:j)});
next.onclick=()=>{
 if(seen.size===100)return reset();
 let i=(current+1)%100;while(seen.has(i))i=(i+1)%100;
 reveal(i);
};$('#prevReason').onclick=()=>reveal(current<0?99:current-1);
};
