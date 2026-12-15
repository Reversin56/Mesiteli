/* ══════════ СЕРИЯ 3: мини-игры ══════════
   регистрируются в общем MG (каркас, HUD с портретом, штампы — как во 2 серии) */
(function(){
const {loop,flash,rnd,onKey,now,pick,MGL,PORT}=MG.h;
const A=k=>A3(k);
const IM=(k,cls)=>'<img class="'+(cls||'')+'" src="'+A(k)+'" alt="" draggable="false">';
const OK='#9fe060', BAD='#e0644c';
Object.assign(PORT,{'Андрей':'../../art3/boy/a3_andrey','Паша':'../../art3/boy/a3_pasha','Гена Пукин':'../../art3/boy/a3_gena','Доктор Стрёмная':'../../art3/boy/a3_stryomnaya',
  'Хасбек':'../../art3/boy/a3_hasbek','Даня':'../../art3/boy/a3_danya','Серёга':'../../art3/boy/a3_seryoga','Миша':'../../art3/boy/a3_misha','Сеня':'../../art3/boy/a3_senya',
  'Артём':'../../art3/boy/a3_artyom','Гигачад':'../../art3/boy/a3_gigachad','Бабка':'../../art3/boy/a3_e-kiber-babka'});
['mg-reid','mg-kapcha','mg-ochered','mg-vertolet','mg-vertolet-fon','mg-lunka','mg-kollektory','mg-podyom','mg-lift','mg-dver','mg-poshchechiny','mg-glyuk-dubai-a','mg-glyuk-dubai-b',
 'mg-front-vhod','mg-front-dveri','mg-front-babki','mg-front-snayper','mg-front-fasad'].forEach(k=>{ ART[k]=A(k); });
const rel=(el,e)=>{ const r=el.getBoundingClientRect(); return {x:e.clientX-r.left,y:e.clientY-r.top,w:r.width,h:r.height}; };

/* ── Рейд: стелс по коридору, пока луч сканера смотрит в сторону ── */
MGL['Рейд']={start:[['Андрей','Луч смотрит в сторону — бежим. Смотрит на нас — стоим, как мебель.']],
  hit:[['Андрей','Проскочили. Казино в шоке.'],['Паша','Я двадцать лет так от физрука бегал.']],
  miss:[['Андрей','Двойка! Ты бежишь, как будто тебе не похуй!'],['Бабка','Фигма, ДВА! Дневник на стол!'],['Андрей','Пиздец, нас записали. Опять.']],
  idle:[['Андрей','Чё встал? Беги, пока она в телефон смотрит.']],
  win:[['Андрей','Вышли. Без двоек почти. Я бы на нас поставил.']],lose:[['Бабка','Три двойки, Фигма. Пересдача. С самого начала.']]};
MG.reg('raid',(my,F,fin)=>{
  const o=my.o; F.area.innerHTML='<canvas class="rdcv"></canvas><div class="rdtwo"></div>'; const cv=F.area.querySelector('canvas'), cx=cv.getContext('2d'); const tw=F.area.querySelector('.rdtwo');
  let W=0,H=0; const fit=()=>{ const r=Math.min(devicePixelRatio||1,2); W=F.area.clientWidth; H=F.area.clientHeight; cv.width=W*r; cv.height=H*r; cx.setTransform(r,0,0,r,0,0); }; fit();
  const hero=new Image(); hero.src=A('a3_pasha'); const and=new Image(); and.src=A('a3_andrey'); const bab=new Image(); bab.src=A('a3_e-kiber-babka');
  /* укрытия снизу вверх, зигзагом */
  const C=[[.5,.93],[.22,.8],[.72,.67],[.28,.53],[.7,.4],[.3,.27],[.55,.12]];
  const B=[{x:.95,y:.74,a:Math.PI,sw:1.1,sp:1.1},{x:.05,y:.6,a:0,sw:1.0,sp:1.3},{x:.95,y:.47,a:Math.PI,sw:1.2,sp:1.5},{x:.05,y:.33,a:0,sw:1.1,sp:1.7},{x:.95,y:.2,a:Math.PI,sw:1.3,sp:1.9}];
  B.forEach(b=>{ b.t=rnd(0,6); b.base=b.a; });
  let at=0, run=null, twos=0, t=0, flip=null;
  const pos=()=>{ if(!run) return {x:C[at][0]*W,y:C[at][1]*H}; const k=Math.min(1,run.k), a=C[run.from], b=C[run.to]; return {x:(a[0]+(b[0]-a[0])*k)*W,y:(a[1]+(b[1]-a[1])*k)*H}; };
  const go=()=>{ if(run||at>=C.length-1||my.done) return; run={from:at,to:at+1,k:0}; };
  F.area.onpointerdown=e=>{ e.preventDefault(); go(); }; onKey(my,e=>{ if(e.type==='keydown'&&(e.code==='Space'||e.code==='ArrowUp'||e.code==='Enter')) go(); });
  F.tip('Тапай — перебежка к следующему укрытию');
  const inBeam=(p,b)=>{ const bx=b.x*W, by=b.y*H, d=Math.hypot(p.x-bx,p.y-by); if(d>W*1.05) return false; let ang=Math.atan2(p.y-by,p.x-bx)-b.a; ang=Math.atan2(Math.sin(ang),Math.cos(ang)); return Math.abs(ang)<.26; };
  loop(my,dt=>{ if(my.done) return false; t+=dt;
    B.forEach((b,i)=>{ b.t+=dt*b.sp; b.a=b.base+Math.sin(b.t)*b.sw*.9; });
    if(!flip&&t>6&&Math.random()<dt*.12){ flip={b:pick(B),t:1.3}; flash(F,'БАБКА РАЗВЕРНУЛАСЬ!','#ffcf6a'); }
    if(flip){ flip.t-=dt; flip.b.a+=Math.PI; if(flip.t<=0) flip=null; }
    if(run){ run.k+=dt*1.6; const p=pos();
      if(B.some(b=>inBeam(p,b))){ twos++; tw.innerHTML='<b>2</b>'.repeat(twos); flash(F,'ДВОЙКА!',BAD); at=run.from; run=null; if(twos>=3){ fin(false); return false; } }
      else if(run.k>=1){ at=run.to; run=null; flash(F,'ЧИСТО',OK); if(at>=C.length-1){ fin(true); return false; } } }
    else if(B.some(b=>inBeam(pos(),b))&&C[at]){ /* в укрытии луч не видит */ }
    /* рисуем */
    cx.clearRect(0,0,W,H);
    B.forEach(b=>{ const bx=b.x*W, by=b.y*H, L=W*1.05; const g=cx.createRadialGradient(bx,by,4,bx,by,L); g.addColorStop(0,'rgba(255,60,60,.55)'); g.addColorStop(1,'rgba(255,60,60,0)');
      cx.fillStyle=g; cx.beginPath(); cx.moveTo(bx,by); cx.arc(bx,by,L,b.a-.26,b.a+.26); cx.closePath(); cx.fill();
      if(bab.naturalWidth){ const h=H*.09, w=h*bab.naturalWidth/bab.naturalHeight; cx.drawImage(bab,bx-w/2,by-h*.8,w,h); } });
    C.forEach((c,i)=>{ if(i===0||i===C.length-1) return; cx.fillStyle=i<=at?'rgba(159,224,96,.25)':'rgba(255,246,216,.18)'; cx.strokeStyle='rgba(255,246,216,.5)'; cx.lineWidth=2; cx.beginPath(); cx.roundRect(c[0]*W-W*.07,c[1]*H-H*.012,W*.14,H*.035,6); cx.fill(); cx.stroke(); });
    cx.fillStyle='rgba(159,224,96,.8)'; cx.font='900 13px Arial'; cx.textAlign='center'; cx.fillText('ВЫХОД',C[C.length-1][0]*W,C[C.length-1][1]*H-H*.05);
    const p=pos(); [[and,-.035],[hero,.035]].forEach(([im,dx])=>{ if(!im.naturalWidth) return; const h=H*.085, w=h*im.naturalWidth/im.naturalHeight; cx.drawImage(im,p.x+dx*W-w/2,p.y-h,w,h); });
  });
});

/* ── Капча: «выберите все клетки с бабками» ── */
MGL['Капча']={start:[['Андрей','Выбирай бабок. Только бабок. Фикус не трогай, он может быть бабкой.']],
  hit:[['Андрей','Прошли. Мы не роботы. Ну, ты точно нет.']],miss:[['Андрей','Ты робот, Фигма. Признайся.'],['Паша','Это был кот. Он смотрел как бабка.']],
  win:[['Андрей','Пустили. Охранник даже извинился. Шокером.']],lose:[['Бабка','Вы робот. Роботов не лечим. Хотя вы и не болеете.']]};
MG.reg('kapcha',(my,F,fin)=>{
  const BAB=[0,1,2,4,6]; let round=0, ok=0, sel=new Set(), cells=[], tl=0, t0=0;
  F.area.innerHTML='<div class="kp"><div class="kph">Выберите все клетки, где есть <b>бабки</b><small>Если их нет, нажмите «Пропустить»</small></div><div class="kpg"></div><button class="nx kpb">Подтвердить</button></div>';
  const g=F.area.querySelector('.kpg'), b=F.area.querySelector('.kpb');
  function deal(){ sel.clear(); g.innerHTML=''; let n; do{ cells=[...Array(9)].map(()=>Math.floor(Math.random()*9)); n=cells.filter(c=>BAB.includes(c)).length; }while(n<2||n>6);
    cells.forEach((c,i)=>{ const d=document.createElement('div'); d.className='kpc'; d.style.backgroundImage="url('"+A('mg-kapcha')+"')"; d.style.backgroundPosition=(c%3*50)+'% '+(Math.floor(c/3)*50)+'%';
      d.onpointerdown=e=>{ e.preventDefault(); if(my.done) return; if(sel.has(i)){ sel.delete(i); d.classList.remove('on'); } else { sel.add(i); d.classList.add('on'); } }; g.appendChild(d); });
    t0=now(); tl=Math.max(7,12-round*2); }
  function check(){ const want=new Set(cells.map((c,i)=>BAB.includes(c)?i:-1).filter(i=>i>=0)); const good=want.size===sel.size&&[...want].every(i=>sel.has(i));
    if(good){ ok++; flash(F,'ВЫ НЕ РОБОТ',OK); } else flash(F,'ВЫ РОБОТ',BAD); round++; F.sc.textContent='Раунд '+Math.min(3,round+1)+' из 3';
    if(round>=3){ fin(ok>=2); return; } deal(); }
  b.onclick=()=>{ if(!my.done) check(); };
  F.sc.textContent='Раунд 1 из 3'; deal();
  loop(my,()=>{ if(my.done) return false; const k=1-(now()-t0)/1000/tl; F.bar.style.width=Math.max(0,k*100)+'%'; if(k<=0){ flash(F,'ВРЕМЯ!',BAD); round++; if(round>=3){ fin(ok>=2); return false; } deal(); } });
});

/* ── Очередь 2.0: отпихивай бабок, которые «только спросить» ── */
MGL['Очередь']={start:[['Андрей','До окошка сорок секунд. Бабки полезут без очереди. Отпихивай.']],
  hit:[['Андрей','Отлетела! Как пенсия в слоты.'],['Паша','Мне похуй, что вам только спросить.']],miss:[['Бабка','Мне только спросить!'],['Андрей','Она влезла! Она просто влезла, Фигма!'],['Бабка','Я с семи утра занимала, хамло!']],
  idle:[['Андрей','Смотри по сторонам. Они как налоговая: появляются сбоку.']],
  win:[['Андрей','Окошко! Мы первые! Впервые в истории Беляево.']],lose:[['Бабка','Окошко закрыто. Обед. До пятницы.']]};
MG.reg('queue',(my,F,fin)=>{
  F.area.innerHTML='<div class="qu"><div class="qup"><i></i></div><div class="quw">ОКОШКО</div><div class="qume">'+IM('a3_pasha')+IM('a3_andrey')+'</div></div>'; const A2=F.area.querySelector('.qu'), me=A2.querySelector('.qume'), pr=A2.querySelector('.qup i');
  let prog=0, t=0, L=[], sp=0; const DUR=40;
  F.tip('Свайп или тап по бабке — отпихнуть');
  function spawn(){ const side=Math.random()<.5?-1:1, shock=t>14&&Math.random()<.25; const d=document.createElement('div'); d.className='qub'+(shock?' shock':''); d.innerHTML=IM('a3_e-kiber-babka')+'<span>'+pick(['Мне только спросить!','Я занимала!','Я ветеран!','У меня давление!','Я на минуточку!'])+'</span>';
    A2.appendChild(d); const b={el:d,side,x:side<0?-.1:1.1,hp:shock?2:1,shock}; d.onpointerdown=e=>{ e.preventDefault(); e.stopPropagation(); shove(b); }; L.push(b); }
  function shove(b){ if(my.done||b.gone) return; b.hp--; if(b.hp>0){ b.el.classList.add('hit'); flash(F,'ЕЩЁ РАЗ!','#ffcf6a'); return; } b.gone=1; b.el.classList.add('out'); b.el.style.transform='translateX('+(b.side*120)+'%) rotate('+(b.side*40)+'deg)'; setTimeout(()=>b.el.remove(),400); flash(F,'ОТЛЕТЕЛА',OK); }
  let sx=null; A2.onpointerdown=e=>{ sx=e.clientX; }; A2.onpointerup=e=>{ if(sx==null) return; const dx=e.clientX-sx; sx=null; if(Math.abs(dx)<30) return; const side=dx<0?-1:1; const b=L.filter(b=>!b.gone&&b.side===-side||!b.gone&&b.side===side).sort((p,q)=>Math.abs(p.x-.5)-Math.abs(q.x-.5))[0]; if(b) shove(b); };
  onKey(my,e=>{ if(e.type!=='keydown') return; if(e.code==='ArrowLeft'){ const b=L.find(b=>!b.gone&&b.side<0); if(b) shove(b); } if(e.code==='ArrowRight'){ const b=L.find(b=>!b.gone&&b.side>0); if(b) shove(b); } });
  loop(my,dt=>{ if(my.done) return false; t+=dt; sp-=dt; prog=Math.min(1,prog+dt/(DUR*.78)); if(sp<=0){ sp=Math.max(.9,2.1-t*.03)*rnd(.7,1.2); spawn(); }
    L.forEach(b=>{ if(b.gone) return; b.x+=(-b.side)*dt*(b.shock?.17:.13); b.el.style.left=(b.x*100)+'%'; if(Math.abs(b.x-.5)<.08){ b.gone=1; b.el.classList.add('in'); setTimeout(()=>b.el.remove(),500); prog=Math.max(0,prog-.12); flash(F,b.shock?'ШОКЕР!':'ВЛЕЗЛА!',BAD); if(b.shock) A2.classList.add('zap'),setTimeout(()=>A2.classList.remove('zap'),300); } });
    L=L.filter(b=>!b.gone||b.el.isConnected);
    pr.style.height=(prog*100)+'%'; me.style.bottom=(8+prog*62)+'%'; F.bar.style.width=Math.max(0,(1-t/DUR)*100)+'%';
    if(prog>=1){ fin(true); return false; } if(t>=DUR){ fin(false); return false; } });
});

/* ── Угон вертолёта: веди пальцем между высотками ── */
MGL['Угон']={start:[['Андрей','Держись! Я рулю пальцем! Твоим!']],
  hit:[['Андрей','Пролетели! Дрон в шоке.']],miss:[['Андрей','Блять! Прялка глохнет!'],['Паша','Это был провод. Мне не похуй на провода.'],['Андрей','Мы в рекламе! Мы прямо в рекламе микрозаймов!']],
  idle:[['Андрей','Левее. Правее. Нет, вот так. Ну и похуй, как получится.']],
  win:[['Андрей','Долетели! Вертолёт бабок теперь наш. Пахнет корвалолом, но наш.']],lose:[['Андрей','Падаем! Ставлю на то, что выживем! Один к ста!']]};
MG.reg('heli',(my,F,fin)=>{
  F.area.innerHTML='<canvas class="hlcv"></canvas>'; const cv=F.area.querySelector('canvas'), cx=cv.getContext('2d'); let W=0,H=0;
  const fit=()=>{ const r=Math.min(devicePixelRatio||1,2); W=F.area.clientWidth; H=F.area.clientHeight; cv.width=W*r; cv.height=H*r; cx.setTransform(r,0,0,r,0,0); }; fit();
  const bg=new Image(); bg.src=A('mg-vertolet-fon'); const he=new Image(); he.src=A('mg-vertolet');
  let x=.5, tx=.5, t=0, hits=0, inv=0, off=0, O=[], sp=0, stall=0; const DUR=32;
  F.tip('Веди пальцем — уклоняйся от дронов и проводов');
  const mv=e=>{ const p=rel(F.area,e); tx=Math.max(.08,Math.min(.92,p.x/p.w)); }; F.area.onpointerdown=mv; F.area.onpointermove=e=>{ if(e.buttons||e.pointerType==='touch') mv(e); };
  onKey(my,e=>{ if(e.type!=='keydown') return; if(e.code==='ArrowLeft') tx=Math.max(.08,tx-.15); if(e.code==='ArrowRight') tx=Math.min(.92,tx+.15); });
  function spawn(){ const r=Math.random(); if(r<.45) O.push({k:'dron',x:rnd(.1,.9),y:-.05,vx:rnd(-.12,.12)}); else if(r<.75){ const g=rnd(.2,.8); O.push({k:'wire',y:-.05,g,w:.26}); } else O.push({k:'holo',x:Math.random()<.5?.18:.82,y:-.1}); }
  loop(my,dt=>{ if(my.done) return false; t+=dt; inv-=dt; sp-=dt; const v=.32+t*.006; off=(off+dt*v*H)%(H*2);
    if(stall>0) stall-=dt; else if(t>8&&Math.random()<dt*.05){ stall=1.2; flash(F,'ПРЯЛКА ГЛОХНЕТ','#ffcf6a'); }
    const kx=stall>0?.6:5; x+=(tx-x)*Math.min(1,dt*kx); if(stall>0) x+=Math.sin(t*9)*dt*.08;
    if(sp<=0){ sp=Math.max(.55,1.25-t*.02); spawn(); }
    O.forEach(o=>{ o.y+=dt*v; if(o.vx){ o.x+=o.vx*dt; if(o.x<.08||o.x>.92) o.vx*=-1; } });
    const hy=.78, hit=o=>{ if(o.k==='dron') return Math.abs(o.x-x)<.09&&Math.abs(o.y-hy)<.05; if(o.k==='wire') return Math.abs(o.y-hy)<.02&&Math.abs(x-o.g)>o.w/2; if(o.k==='holo') return Math.abs(o.x-x)<.14&&Math.abs(o.y-hy)<.07; };
    if(inv<=0){ const h=O.find(o=>!o.done&&hit(o)); if(h){ h.done=1; hits++; inv=1.2; flash(F,h.k==='wire'?'ПРОВОД!':h.k==='holo'?'РЕКЛАМА!':'ДРОН!',BAD); F.sc.textContent='♥'.repeat(Math.max(0,3-hits)); if(hits>=3){ fin(false); return false; } } }
    O=O.filter(o=>o.y<1.15);
    F.bar.style.width=Math.max(0,(1-t/DUR)*100)+'%'; if(t>=DUR){ fin(true); return false; }
    cx.clearRect(0,0,W,H);
    if(bg.naturalWidth){ const s=W/bg.naturalWidth, h=bg.naturalHeight*s; for(let y=-h+off%h;y<H;y+=h) cx.drawImage(bg,0,y,W,h); }
    O.forEach(o=>{ const y=o.y*H; if(o.k==='dron'){ const X=o.x*W; cx.fillStyle='#22252a'; cx.strokeStyle='#ff4a3a'; cx.lineWidth=2; cx.beginPath(); cx.roundRect(X-16,y-7,32,14,4); cx.fill(); cx.stroke(); cx.strokeStyle='#cfd8e0'; [-1,1].forEach(s=>{ cx.beginPath(); cx.ellipse(X+s*20,y-8,11,3,0,0,7); cx.stroke(); }); cx.fillStyle='#ff4a3a'; cx.beginPath(); cx.arc(X,y,3,0,7); cx.fill(); }
      if(o.k==='wire'){ cx.strokeStyle='#111'; cx.lineWidth=4; cx.beginPath(); cx.moveTo(0,y); cx.lineTo((o.g-o.w/2)*W,y+6); cx.moveTo((o.g+o.w/2)*W,y+6); cx.lineTo(W,y); cx.stroke(); cx.fillStyle='#ffcf6a'; cx.fillRect((o.g-o.w/2)*W-3,y,6,10); cx.fillRect((o.g+o.w/2)*W-3,y,6,10); }
      if(o.k==='holo'){ const X=o.x*W; cx.globalAlpha=.75; cx.fillStyle='rgba(255,80,200,.35)'; cx.strokeStyle='#ff7ad6'; cx.lineWidth=2; cx.fillRect(X-W*.14,y-H*.06,W*.28,H*.12); cx.strokeRect(X-W*.14,y-H*.06,W*.28,H*.12); cx.fillStyle='#fff'; cx.font='900 12px Arial'; cx.textAlign='center'; cx.fillText('ЗАЙМ ЗА 5 МИНУТ',X,y-4); cx.fillText('БЕЗ ПЕНСИИ',X,y+12); cx.globalAlpha=1; } });
    if(he.naturalWidth){ const w=W*.22, h=w*he.naturalHeight/he.naturalWidth; cx.save(); cx.translate(x*W,hy*H); cx.rotate((tx-x)*.8); if(inv>0&&Math.floor(t*14)%2) cx.globalAlpha=.4; cx.drawImage(he,-w/2,-h/2,w,h); cx.restore(); }
  });
});
})();
