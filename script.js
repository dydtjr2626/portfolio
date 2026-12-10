
const chips='000000000000000000000000000000000000222200000000000000000000000000000000000000000000000000000000000000000022211121112111122220000000000000000000000000000000000000000000000000000002211111111111112111122222200000000000000000000000000000000000000000000000002222111111111111111111112111122000000000000000000000000000000000000000000022111111111111111111111111111111111100000000000000000000000000000000000000022111111211111111111111111111111111211120000000000000000000000000000000000002111211111111111111111111111111111111112212000000000000000000000000000000002111111111111111111111111111111111111111121112200000000000000000000000000000211111111111121111111111111111111111111121211111200000000000000000000000000211111111111111111111111111111111111111111122111111100000000000000000000000021111111111111111111111111111111111111111111211111121200000000000000000000001111111111111111111111111111111112111111111112111111111220000000000000000000211111111111111111111111111111111111111111121211111111111120000000000000000021211111111111111111111111111111111111111111112211111111111100000000000000002111111111111111111111111111111111111111111111121111111111111100000000000000021111111111111111111111111111111211111111111112111111211111211100000000000001111111111111121111111111111111111111111111111121111111111111111100000000000112111111121111111111111111111111111111111111111211111111121111111100000000001111111111111111111211111111111111111111111112112111111111111211111000000000111111111111111111111111111111111111111111111111211111111111111111112000000021111111111111111111111111111111111111111111111112111111111111111111110000000211111112111111111111111111111111111111111111111121111111111111111111110000021111111111111111111111111111111111111111111111111211111111111111111111100000211111111111111111111111111111111111111111111111112111111111111111111111100001111111111111111111111111111111111111111111111111121111111111111111111111000211111111111111111112111111111211111111111111111111211111111111111111111120002111111111111111111111111111111211111111111111111112111111111111111111111120021111111111111111111111111111111111111111111111111211112111111111111111111100111111111111111111111111111111111111111111111111112111111111211111111111111021111121111111111111111111111111111112111111111111121111111111111111111111120211111111211111111111111111111111211111111111111111211111111111111111111111102111111111111111111111111111111111111111111111111112121111112111111111111111021111111111111111111111111111111111111111111111111121111111111111111111111112112111111111111111111111111111111111112111111111111111111111111111211111111122111111111111111111111111111111111111112111111111111211111111111111111111111211111111111111111111111111111111111111111111111111112111111111111111111111110111111111111111111111111111111111111111111211121111121111111111111111211111102111111111111111111111111111111111111111111111111111211111111111111111111112001221111111111111111111111111111111111111111111111112111211111111111111111110011111111111111111111111111111111111111111111111111121111111111111112111111200211112111111111111111111111111111111111111111111111211121111111111111112112002111111121111111111111111111111111111111111111111111211111111111111111111100002111111111111111111111111111111111111111111111111112111111111111111111111000021111111111111111111111111111111111111111111111111121111111111121111111110000211111111111211111111111111111111111111111111111111211111111111111111112000000111111111111111111111111111111111111111211111111111211111111111111111120000002111111111111111111111111111112111111111111111112112111211111111111111000000001211111111111111111111111111211112111111111111111121111111111111111210000000021211111111211111111111111121111111111112111111111221211111111111111000000000011111111111111111111111111111111111111111111111111211111111111111120000000000021111111111111111111111111111111111111111111111112111111111111111000000000000211111111111111111111111111111111111111111111111112111111111111100000000000000211111111111111111111111111111111111111111111111121112111111110000000000000000211111111111111111121111111111211111111111111111121111121121100000000000000000111111111111111111111111121111111111111111111111211111111110000000000000000000111111112111111111111111111111111111111111111112211211111000000000000000000000111111111211111111111111111111111111111111111112211121100000000000000000000000111111111111111111111111111111111111111111111122121100000000000000000000000000011211111111111111112111111111111111111111111121110000000000000000000000000000011111111111111111111111111111111111112111111121000000000000000000000000000000021111111111111111111111211111111211111111111000000000000000000000000000000000001111112111111112111111111111111112111111000000000000000000000000000000000000000212111111121111111111111111112111111100000000000000000000000000000000000000000011211111111111111111111111111121000000000000000000000000000000000000000000000000211121111111211111112111112000000000000000000000000000000000000000000000000000000111211111121211122100000000000000000000000000000';
const canvas=document.getElementById('wafer');
const ctx=canvas.getContext('2d');
function drawMap(defectsOnly){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  for(let i=0;i<chips.length;i++){
    if(chips[i]==='0')continue;
    const x=i%77*8,y=Math.floor(i/77)*8;
    if(chips[i]==='1'){
      if(defectsOnly)continue;
      ctx.fillStyle='#47847b';
      ctx.fillRect(x+1,y+1,6,6);
    }else{
      ctx.strokeStyle='#993e18';ctx.lineWidth=2;
      ctx.strokeRect(x+1.5,y+1.5,5,5);
    }
  }
}
if(ctx){
  drawMap(false);
  const filter=document.getElementById('defect-filter');
  filter.hidden=false;
  filter.addEventListener('click',()=>{
    const on=filter.getAttribute('aria-pressed')!=='true';
    filter.setAttribute('aria-pressed',String(on));
    drawMap(on);
    const panel=filter.closest('figure');
    panel.classList.remove('map-sweep');
    void panel.offsetWidth;
    panel.classList.add('map-sweep');
  });
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const desktop=matchMedia('(min-width:891px)');
const chapters=Array.from(document.querySelectorAll('.chapter'));
const photos=Array.from(document.querySelectorAll('.stack img'));
const links=Array.from(document.querySelectorAll('.index a'));
const progress=document.querySelector('.progress');
let active=-1,scheduled=false;
function update(){
  scheduled=false;
  const travel=document.documentElement.scrollHeight-innerHeight;
  progress.style.transform='scaleX('+Math.max(0,Math.min(1,travel>0?scrollY/travel:0))+')';
  if(!desktop.matches || !photos.length)return;
  const line=innerHeight*.53;
  const found=chapters.findIndex(chapter=>chapter.getBoundingClientRect().bottom>=line);
  const index=found<0?chapters.length-1:found;
  if(active===index)return;
  active=index;
  photos.forEach((photo,i)=>{
    photo.classList.toggle('active',i===index);
    photo.setAttribute('aria-hidden',String(i!==index));
    if(i===index)links[i].setAttribute('aria-current','true');
    else links[i].removeAttribute('aria-current');
  });
}
function schedule(){
  if(scheduled)return;
  scheduled=true;
  requestAnimationFrame(update);
}
if (photos.length && chapters.length === photos.length) document.body.classList.add('enhanced');
if (!reduced.matches) document.body.classList.add('motion');
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',schedule);
update();

if('IntersectionObserver' in window){
  const entrance=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      entry.target.classList.add('entered');
      entrance.unobserve(entry.target);
    }
  },{threshold:.12});
  document.querySelectorAll('.flow,.scene,.case,.small,.figures').forEach(el=>entrance.observe(el));
}

const selection = document.querySelector('.workflow-candidates');
if (selection && !reduced.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    if (!reduced.matches) selection.classList.add('arrived');
    observer.disconnect();
  }, {threshold:.75});
  observer.observe(selection);
}

const copy = document.getElementById('copy');
if (copy) copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copy.dataset.email);
    copy.textContent = '복사했습니다';
  } catch {
    copy.textContent = '복사하지 못했습니다';
  }
});

(function(){
  const base=document.getElementById('wafer');
  if(!base||!base.getContext('2d')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const top=document.createElement('canvas'), x=top.getContext('2d');
  top.width=616; top.height=528; top.setAttribute('aria-hidden','true');
  for(let i=0;i<chips.length;i++){
    if(chips[i]!=='2')continue;
    const px=i%77*8, py=Math.floor(i/77)*8;
    x.fillStyle='#c2491c'; x.fillRect(px+1,py+1,6,6);
  }
  base.parentElement.style.position='relative';
  top.style.cssText='position:absolute;pointer-events:none;margin:0;max-width:none;animation:none;background:none;opacity:0';
  base.after(top);
  const clamp=v=>Math.min(1,Math.max(0,v)); let wait=false;
  // 데스크톱에서 첫 화면이 한 화면에 들어오면, 효과가 끝날 때까지 첫 화면을 붙잡아 둔다
  const hero=document.querySelector('.hero'), cover=hero.querySelector('.research-cover');
  let hold=0, bar=66;
  function pin(){
    hero.style.height=''; cover.style.position=''; cover.style.top=''; hold=0;
    bar=document.querySelector('header').offsetHeight;
    if(innerWidth>890&&cover.offsetHeight+bar<=innerHeight){
      hold=Math.round(innerHeight*.3);
      hero.style.height=(hero.offsetHeight+hold)+'px'; cover.style.position='sticky'; cover.style.top=bar+'px';
    }
  }
  function frame(){
    wait=false;
    // 웨이퍼가 처음 보이는 위치에서 위로 올라간 만큼 눕힌다
    const mid=base.offsetParent.getBoundingClientRect().top+base.offsetTop+base.offsetHeight/2;
    const from=Math.min(mid+scrollY, innerHeight*.55);
    const p=hold?clamp((bar-hero.getBoundingClientRect().top)/hold):clamp((from-mid)/160);
    top.style.left=base.offsetLeft+'px'; top.style.top=base.offsetTop+'px';
    top.style.width=base.offsetWidth+'px'; top.style.height=base.offsetHeight+'px';
    const tilt='perspective(900px) rotateX('+(52*p)+'deg) rotateZ('+(-14*p)+'deg)';
    base.style.transform=p?tilt:''; top.style.transform=tilt+' translateZ('+(54*p)+'px)';
    top.style.opacity=clamp(p*4);
  }
  const ask=()=>{if(!wait){wait=true;requestAnimationFrame(frame)}};
  addEventListener('scroll',ask,{passive:true}); addEventListener('resize',()=>{pin();ask()}); pin(); frame();
})();

(function(){
  const root=document.documentElement, box=document.querySelector('.reveal-intro');
  if(!root.classList.contains('intro-on'))return;
  window.introStarted=true;
  const cv=box.querySelector('canvas'), x=cv.getContext('2d'), skip=box.querySelector('button');
  const W=innerWidth, H=innerHeight, dpr=Math.min(devicePixelRatio||1,2);
  cv.width=W*dpr; cv.height=H*dpr; x.scale(dpr,dpr);
  const S=Math.min(W*.8,H*.58,520), CY=H*.43, k=S/616;
  const clamp=v=>Math.min(1,Math.max(0,v)), ease=t=>1-Math.pow(1-t,3);
  const dots=[];
  for(let i=0;i<chips.length;i++){
    if(chips[i]==='0')continue;
    const cx=i%77*8, cy=Math.floor(i/77)*8, px=(cx-308)*k, py=(cy-264)*k;
    dots.push({px,py,bad:chips[i]==='2',d:Math.hypot(px,py)/(S/2),line:cy/528});
  }
  const photo=new Image(); let ready=false;
  photo.onload=()=>{ready=true}; photo.src='wafer-photo.webp';
  let start=null, born=null, done=false, raf=0;
  function draw(t){
    x.clearRect(0,0,W,H);
    x.save(); x.translate(W/2,CY);
    const up=ease(clamp(t/700));
    if(ready){ // 사진이 일어서며 나타났다가 칩 지도로 바뀐다
      x.save(); x.scale(.86+.14*up,(.86+.14*up)*(.3+.7*up));
      x.globalAlpha=clamp(t/300)*(1-clamp((t-850)/550));
      x.drawImage(photo,-S/2,-S*528/616/2,S,S*528/616);
      x.restore();
    }
    for(const d of dots){
      const p=clamp((t-800-d.d*380)/220); if(!p)continue;
      x.globalAlpha=p;
      if(d.bad&&t>1300+d.line*450){x.strokeStyle='#993e18';x.lineWidth=2*k;x.strokeRect(d.px+1.5*k,d.py+1.5*k,5*k,5*k)}
      else{x.fillStyle='#47847b';x.fillRect(d.px+k,d.py+k,6*k,6*k)}
    }
    x.restore();
  }
  function leave(fast){
    if(done)return; done=true; cancelAnimationFrame(raf);
    try{sessionStorage.setItem('intro-seen','1')}catch(e){}
    removeEventListener('keydown',key); removeEventListener('wheel',now); removeEventListener('touchmove',now); removeEventListener('scroll',now);
    draw(1e5);
    const r=document.getElementById('wafer').getBoundingClientRect(), seen=r.top<H*.9&&r.width>0;
    cv.style.transformOrigin='50% '+(CY/H*100)+'%';
    if(!fast&&seen&&scrollY<10)cv.style.transform=`translate(${r.left+r.width/2-W/2}px,${r.top+r.height/2-CY}px) scale(${r.width/S})`;
    else if(!seen)fast=true;
    box.classList.add('leaving'); if(fast)box.classList.add('fast');
    document.getElementById('top').focus({preventScroll:true});
    setTimeout(()=>root.classList.remove('intro-on'),fast?250:750);
  }
  const now=()=>leave(true);
  // Tab 은 건너뛰기에 머물고, Esc 와 버튼(Enter·Space)만 닫는다. 방향키 등은 스크롤이 일어나면 닫힌다
  const key=e=>{if(e.key==='Tab'){e.preventDefault();skip.focus()}else if(e.key==='Escape'){e.preventDefault();leave(true)}};
  function tick(ts){
    if(born===null)born=ts;
    if(start===null&&(ready||ts-born>700))start=ts;
    if(start!==null){const t=ts-start; draw(t); if(t>500)box.classList.add('named'); if(t>2200){leave(false);return}}
    raf=requestAnimationFrame(tick);
  }
  addEventListener('keydown',key); addEventListener('wheel',now,{passive:true}); addEventListener('touchmove',now,{passive:true}); addEventListener('scroll',now,{passive:true});
  box.addEventListener('click',now);
  skip.focus({preventScroll:true});
  raf=requestAnimationFrame(tick);
})();
