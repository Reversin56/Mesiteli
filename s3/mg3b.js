/* ══════════ СЕРИЯ 3: мини-игры акта 2 (кибер-мир) ══════════ */
(function(){
const {loop,flash,rnd,onKey,pick,MGL,PORT}=MG.h;
const A=k=>A3(k);
const OK='#9fe060', BAD='#e0644c';
Object.assign(PORT,{'Доктор Стрёмная':'../../art3/boy/a3_stryomnaya','Артём':'../../art3/boy/a3_artyom'});
const rel=(el,e)=>{ const r=el.getBoundingClientRect(); return {x:e.clientX-r.left,y:e.clientY-r.top,w:r.width,h:r.height}; };
const img=k=>{ const i=new Image(); i.src=A(k); return i; };
const fitCv=(F,cls)=>{ F.area.innerHTML='<canvas class="'+cls+'"></canvas>'; const cv=F.area.querySelector('canvas'), cx=cv.getContext('2d'); const o={cv,cx,W:0,H:0};
  const r=Math.min(devicePixelRatio||1,2); o.W=F.area.clientWidth; o.H=F.area.clientHeight; cv.width=o.W*r; cv.height=o.H*r; cx.setTransform(r,0,0,r,0,0); return o; };
const cover=(cx,im,W,H)=>{ if(!im.naturalWidth) return; const s=Math.max(W/im.naturalWidth,H/im.naturalHeight), w=im.naturalWidth*s, h=im.naturalHeight*s; cx.drawImage(im,(W-w)/2,(H-h)/2,w,h); };

/* ── Найди глюк: сверху мечта, снизу та же мечта с глюками ── */
MGL['Найди глюк']={start:[['Доктор Стрёмная','Сверху мечта как задумано. Снизу — как её криво отрисовал ВВ. Тыкай в глюки.']],
  hit:[['Паша','Глюк. Это я как дизайнер вижу.'],['Андрей','О, нашёл. Я бы не заметил, я тут бухой с утра.']],
  miss:[['Паша','Это не глюк. Это просто Дубай такой.'],['Андрей','Мимо. Там всё нормально, кроме твоих глаз.']],
  win:[['Даня','Небо… мигает. Почему небо мигает?']],lose:[['Доктор Стрёмная','Мечта держится. Глюков не нашли. Это не норма.']]};
const GL=[[.29,.17,.08,'Пальма вверх ногами'],[.58,.08,.07,'Яхта в небе'],[.72,.11,.06,'Квадратный шар'],[.33,.74,.07,'Утка вместо фламинго'],[.80,.82,.12,'Квадратные колёса'],[.93,.42,.07,'Лишние ноги у верблюда']];
MG.reg('glyuk',(my,F,fin)=>{
  F.area.innerHTML='<div class="gl"><div class="glp"><img src="'+A('mg-glyuk-dubai-a')+'" alt="" draggable="false"><span>Как задумано</span></div><div class="glp b"><img src="'+A('mg-glyuk-dubai-b')+'" alt="" draggable="false"><span>Как есть</span></div><div class="gll"></div></div>';
  const pb=F.area.querySelector('.glp.b'), lst=F.area.querySelector('.gll'); let found=new Set(), t=0, DUR=50, miss=0;
  const draw=()=>{ lst.innerHTML=GL.map((g,i)=>'<i class="'+(found.has(i)?'on':'')+'">'+(found.has(i)?g[3]:'?')+'</i>').join(''); F.sc.textContent=found.size+'/'+GL.length; }; draw();
  F.tip('Тапай по глюкам на нижней картинке');
  pb.onpointerdown=e=>{ e.preventDefault(); if(my.done) return; const p=rel(pb.querySelector('img'),e), x=p.x/p.w, y=p.y/p.h; const ar=p.w/p.h;
    const i=GL.findIndex((g,i)=>!found.has(i)&&Math.hypot((x-g[0])*ar,(y-g[1]))<g[2]*1.6);
    const m=document.createElement('b'); m.className='glm'+(i>=0?' ok':''); m.style.left=(x*100)+'%'; m.style.top=(y*100)+'%'; pb.appendChild(m);
    if(i>=0){ found.add(i); flash(F,'ГЛЮК!',OK); draw(); if(found.size>=GL.length){ fin(true); } }
    else { miss++; t+=3; flash(F,'МИМО −3 с',BAD); setTimeout(()=>m.remove(),700); } };
  loop(my,dt=>{ if(my.done) return false; t+=dt; F.bar.style.width=Math.max(0,(1-t/DUR)*100)+'%'; if(t>=DUR){ fin(found.size>=GL.length-1); return false; } });
});

/* ── Подъём за 45 секунд: одеть роту, пока горит спичка ── */
MGL['Подъём']={start:[['Серёга','Рота, подъём! Сорок пять секунд, пока горит спичка! Тапай по бойцу — одевай!']],
  hit:[['Серёга','Одет! Следующий!'],['Серёга','Красавец! Почти по уставу!']],
  miss:[['Серёга','Он опять уснул! Будить сапогом!'],['Андрей','Боец храпит. Я бы на него не ставил.']],
  win:[['Серёга','Рота одета! Спичка ещё горит! Я плачу, сука, от гордости!']],lose:[['Серёга','Спичка сгорела. Все в наряд. Навсегда.']]};
MG.reg('podyom',(my,F,fin)=>{
  F.area.innerHTML='<div class="pd" style="background-image:url(\''+A('mg-podyom')+'\')"><div class="pdm"><i></i></div><div class="pdg"></div></div>';
  const g=F.area.querySelector('.pdg'), fire=F.area.querySelector('.pdm i'); const N=8, NEED=3, DUR=32; let t=0, done=0;
  const P=['🪖','🥾','🧥'];
  const S=[...Array(N)].map((_,i)=>({k:0,sleep:0,el:null}));
  S.forEach((s,i)=>{ const b=document.createElement('button'); b.className='pds'; b.innerHTML='<img src="'+ARC3.bp('a1_serzhant')+'" alt="" draggable="false"><span></span><em>Zzz</em>'; g.appendChild(b); s.el=b;
    b.onpointerdown=e=>{ e.preventDefault(); if(my.done||s.k>=NEED) return; if(s.sleep>0){ s.sleep=Math.max(0,s.sleep-.6); b.classList.add('nudge'); setTimeout(()=>b.classList.remove('nudge'),150); return; }
      s.k++; b.querySelector('span').textContent=P.slice(0,s.k).join(''); if(s.k>=NEED){ b.classList.add('ok'); done++; flash(F,'ОДЕТ!',OK); F.sc.textContent=done+'/'+N; if(done>=N) fin(true); } }; });
  F.sc.textContent='0/'+N; F.tip('Тапай по бойцу три раза: каска, сапоги, бушлат. Уснувшего сначала растолкай.');
  loop(my,dt=>{ if(my.done) return false; t+=dt; const k=1-t/DUR; F.bar.style.width=Math.max(0,k*100)+'%'; fire.style.height=Math.max(0,k*100)+'%';
    if(Math.random()<dt*.55){ const c=S.filter(s=>s.k>0&&s.k<NEED&&!s.sleep); if(c.length){ const s=pick(c); s.sleep=1.6; s.k=Math.max(0,s.k-1); s.el.querySelector('span').textContent=P.slice(0,s.k).join(''); flash(F,'УСНУЛ!',BAD); } }
    S.forEach(s=>{ s.el.classList.toggle('zz',s.sleep>0); });
    if(t>=DUR){ fin(done>=N-1); return false; } });
});

/* ── Коллекторы: должники бегут из империи, тапай — монгол догоняет ── */
MGL['Коллекторы']={start:[['Миша','Должники бегут! Тапай по ним — монголы догонят! Лудоман — за троих!']],
  hit:[['Миша','Взыскано! С процентами!'],['Миша','Пиздуй в долговую яму!']],
  miss:[['Миша','Ушёл! Без расписки!'],['Андрей','Мужик ушёл в закат с моими деньгами. Ну, с чьими-то.']],
  win:[['Миша','Все долги собраны! Я счастлив! Почему мне так хуёво?']],lose:[['Миша','Должники разбежались. Империя банкрот. Это тоже кредит.']]};
MG.reg('kollektory',(my,F,fin)=>{
  const C=fitCv(F,'klcv'), {cx}=C; const bg=img('mg-kollektory'), DB=['a1_kurer','a1_trener','a1_himiya'].map(k=>{ const i=new Image(); i.src=ARC3.bp(k); return i; }), mo=new Image(); mo.src=ARC3.bp('a1_mongol'); const ld=new Image(); ld.src=ARC3.bp('a1_ludoman');
  let t=0, got=0, gone=0, D=[], R=[], sp=0; const NEED=14, DUR=38, MAXG=6;
  F.sc.textContent='0/'+NEED; F.tip('Тапай по должнику, пока он не добежал до края');
  F.area.onpointerdown=e=>{ e.preventDefault(); if(my.done) return; const p=rel(F.area,e); let best=null,bd=1e9; D.forEach(d=>{ if(d.c) return; const dd=Math.hypot(d.x*C.W-p.x,(d.y*C.H-C.H*.04)-p.y); if(dd<bd){ bd=dd; best=d; } });
    if(best&&bd<C.W*.12){ best.c=1; R.push({x:best.x>.5?1.05:-.05,y:best.y,d:best}); } };
  loop(my,dt=>{ if(my.done) return false; t+=dt; sp-=dt;
    if(sp<=0){ sp=Math.max(.5,1.25-t*.02); const lud=Math.random()<.15; D.push({im:pick(DB),x:rnd(.3,.7),y:.12,vx:(Math.random()<.5?-1:1)*rnd(.06,.12),vy:rnd(.1,.16),lud,c:0}); }
    D.forEach(d=>{ if(d.got) return; d.x+=d.vx*dt*(d.lud?1.4:1); d.y+=d.vy*dt; if(d.x<.06||d.x>.94) d.vx*=-1;
      if(d.y>.97){ d.got=1; if(!d.c){ gone++; flash(F,'УШЁЛ БЕЗ РАСПИСКИ',BAD); if(gone>=MAXG){ fin(false); } } } });
    R.forEach(r=>{ const d=r.d; const dx=d.x-r.x, dy=d.y-r.y, l=Math.hypot(dx,dy)||1; const v=.9*dt; if(l<.04){ r.done=1; d.got=1; got+=d.lud?3:1; flash(F,d.lud?'ЛУДОМАН ВЗЫСКАН ×3':'ВЗЫСКАНО',OK); F.sc.textContent=Math.min(got,NEED)+'/'+NEED; if(got>=NEED) fin(true); } else { r.x+=dx/l*v; r.y+=dy/l*v; } });
    D=D.filter(d=>!d.got); R=R.filter(r=>!r.done);
    F.bar.style.width=Math.max(0,(1-t/DUR)*100)+'%'; if(t>=DUR){ fin(got>=NEED*.8); return false; }
    cx.clearRect(0,0,C.W,C.H); cover(cx,bg,C.W,C.H);
    const H=C.H*.08;
    D.forEach(d=>{ const im=d.lud?ld:d.im; if(!im.naturalWidth) return; const h=d.lud?H*1.15:H, w=h*im.naturalWidth/im.naturalHeight; cx.drawImage(im,d.x*C.W-w/2,d.y*C.H-h,w,h);
      if(d.lud){ cx.fillStyle='#ffe066'; cx.font='900 12px Arial'; cx.textAlign='center'; cx.fillText('×3',d.x*C.W,d.y*C.H-h-4); } });
    R.forEach(r=>{ if(!mo.naturalWidth) return; const h=H*1.2, w=h*mo.naturalWidth/mo.naturalHeight; cx.drawImage(mo,r.x*C.W-w/2,r.y*C.H-h,w,h); });
    cx.fillStyle='rgba(224,100,76,.9)'; cx.font='900 13px Arial'; cx.textAlign='right'; cx.fillText('Ушли: '+gone+'/'+MAXG,C.W-10,C.H-10);
  });
});

/* ── Лунка: ждёшь поклёвку, подсекаешь, тянешь, но не рвёшь леску ── */
MGL['Лунка']={start:[['Сеня','Поплавок дёрнулся — подсекай! Потом держи и тяни. Красное — отпускай, а то щука порвёт.']],
  hit:[['Сеня','Есть! Размером с меня! Тёма, смотри!'],['Артём','Брат, ты легенда.']],
  miss:[['Сеня','Порвал. Сука. Щука.'],['Сеня','Рано подсёк! Ты её спугнул!']],
  win:[['Сеня','Пять штук! Я лучший рыбак в мире! Тут! На сервере!']],lose:[['Сеня','Нихуя не поймал. Как всегда. Даже тут.']]};
MG.reg('lunka',(my,F,fin)=>{
  F.area.innerHTML='<div class="lk" style="background-image:url(\''+A('mg-lunka')+'\')"><div class="lkf"></div><div class="lkt"><i></i><b></b></div><div class="lkm"></div></div>';
  const fl=F.area.querySelector('.lkf'), bar=F.area.querySelector('.lkt'), fill=bar.querySelector('i'), zone=bar.querySelector('b'), msg=F.area.querySelector('.lkm');
  let st='wait', tw=rnd(1.5,3.5), bite=0, ten=.3, prog=0, hold=false, got=0, bad=0, t=0, pike=false; const NEED=5, MAXB=3, DUR=60;
  const say=s=>{ msg.textContent=s; };
  say('Ждём поклёвку…'); F.sc.textContent='0/'+NEED; F.tip('Подсекай тапом, потом держи палец, чтобы тянуть');
  const down=e=>{ e.preventDefault(); if(my.done) return; hold=true;
    if(st==='wait'){ bad++; flash(F,'РАНО!',BAD); say('Спугнул. Ждём заново.'); tw=rnd(1.5,3); if(bad>=MAXB) fin(false); }
    else if(st==='bite'){ st='pull'; ten=.35; prog=0; pike=Math.random()<.35; say(pike?'ЩУКА! Тяни аккуратно!':'Тяни!'); } };
  F.area.onpointerdown=down; F.area.onpointerup=F.area.onpointercancel=()=>{ hold=false; };
  onKey(my,e=>{ if(e.code!=='Space') return; if(e.type==='keydown'&&!hold) down(e); if(e.type==='keyup') hold=false; });
  loop(my,dt=>{ if(my.done) return false; t+=dt;
    if(st==='wait'){ tw-=dt; fl.className='lkf'; if(tw<=0){ st='bite'; bite=.75; fl.className='lkf bite'; say('КЛЮЁТ!'); } }
    else if(st==='bite'){ bite-=dt; if(bite<=0){ st='wait'; tw=rnd(1.5,3); say('Ушла. Ждём.'); fl.className='lkf'; } }
    else if(st==='pull'){ const jerk=pike?Math.sin(t*7)*.45+.2:Math.sin(t*4)*.2; ten+=(hold?.55:-.6)*dt+jerk*dt; ten=Math.max(0,ten); if(hold&&ten<.85) prog+=dt*(pike?.28:.38);
      fill.style.width=Math.min(100,ten*100)+'%'; zone.style.width=(prog*100)+'%'; bar.classList.toggle('red',ten>.85);
      if(ten>=1){ st='wait'; bad++; tw=rnd(1.5,3); flash(F,pike?'ЩУКА ПОРВАЛА':'ЛЕСКА ПОРВАЛАСЬ',BAD); say('Порвал. Ждём заново.'); if(bad>=MAXB){ fin(false); return false; } }
      else if(ten<=0&&!hold){ ten=0; }
      if(prog>=1){ st='wait'; got++; tw=rnd(1.2,2.6); F.sc.textContent=got+'/'+NEED; flash(F,pike?'ЩУКА! ×1':'РЫБА!',OK); say('Есть! Ждём следующую.'); if(got>=NEED){ fin(true); return false; } } }
    bar.style.visibility=st==='pull'?'visible':'hidden';
    F.bar.style.width=Math.max(0,(1-t/DUR)*100)+'%'; if(t>=DUR){ fin(got>=NEED-1); return false; } });
});

/* ── Удержать дверь: одна попытка. Трещины — тапай, подпорки — тащи к двери ── */
MGL['Удержать дверь']={start:[['Доктор Стрёмная','Трещины заклеивай тапом! Мебель тащи на дверь! До ста процентов!']],
  hit:[['Паша','Заклеил. Слоем. Держит.'],['Андрей','Подпёр! Диваном! Ставлю, что выдержит!']],
  miss:[['Андрей','Трещит! Она трещит, сука!'],['Доктор Стрёмная','Он ломится! Быстрее!']],
  win:[['Доктор Стрёмная','Сто процентов! Замок защёлкнулся!']],lose:[['Доктор Стрёмная','Не держит… Кто-то должен остаться.']]};
MG.reg('dver',(my,F,fin)=>{
  const o=my.o, props=Math.max(0,o.props||0);
  F.area.innerHTML='<div class="dv" style="background-image:url(\''+A('mg-dver')+'\')"><div class="dvp"><i></i><b>99%</b></div><div class="dvc"></div><div class="dvi"></div><div class="dvz"></div></div>';
  const cr=F.area.querySelector('.dvc'), it=F.area.querySelector('.dvi'), zone=F.area.querySelector('.dvz'), pres=F.area.querySelector('.dvp i'), pct=F.area.querySelector('.dvp b');
  let t=0, P=.15, sp=0, brace=0; const DUR=24, ITEMS=['a1_o-shkaf','a1_o-stol','a1_o-lavka','a1_o-sunduk','a1_o-parta','a1_o-banki'];
  const n=3+Math.min(4,props);
  for(let i=0;i<n;i++){ const k=ITEMS[i%ITEMS.length], d=document.createElement('img'); d.src=ARC3.bp(k); d.className='dvo'; d.draggable=false; d.style.left=(8+((i*37)%80))+'%'; d.style.top=(70+(i%3)*8)+'%'; it.appendChild(d);
    let dr=null; d.onpointerdown=e=>{ e.preventDefault(); e.stopPropagation(); if(my.done||d.used) return; dr={id:e.pointerId}; try{ d.setPointerCapture(e.pointerId); }catch(_){} d.classList.add('drag'); };
    d.onpointermove=e=>{ if(!dr||e.pointerId!==dr.id) return; const p=rel(F.area,e); d.style.left=(p.x/p.w*100)+'%'; d.style.top=(p.y/p.h*100)+'%'; };
    d.onpointerup=d.onpointercancel=e=>{ if(!dr) return; dr=null; d.classList.remove('drag'); const p=rel(F.area,e); const x=p.x/p.w, y=p.y/p.h;
      if(x>.55&&x<.95&&y>.15&&y<.62){ d.used=1; d.classList.add('used'); brace++; P=Math.max(0,P-.18); flash(F,'ПОДПЁР!',OK); } }; }
  F.tip('Тапай по трещинам. Тащи мебель к двери.');
  loop(my,dt=>{ if(my.done) return false; t+=dt; sp-=dt;
    if(sp<=0){ sp=Math.max(.45,1-t*.025); const c=document.createElement('b'); c.className='dvk'; c.style.left=rnd(60,90)+'%'; c.style.top=rnd(18,58)+'%'; c.dataset.t='0'; cr.appendChild(c);
      c.onpointerdown=e=>{ e.preventDefault(); e.stopPropagation(); c.remove(); P=Math.max(0,P-.04); }; }
    const cs=[...cr.children]; cs.forEach(c=>{ const k=+c.dataset.t+dt; c.dataset.t=k; c.style.transform='translate(-50%,-50%) scale('+(1+k*.35)+')'; });
    P+=dt*(cs.length*.018+.012)/(1+brace*.25);
    pres.style.height=Math.min(100,P*100)+'%'; F.area.querySelector('.dv').classList.toggle('shake',P>.7);
    pct.textContent=(99+Math.min(1,t/DUR)).toFixed(1)+'%';
    F.bar.style.width=Math.max(0,(1-t/DUR)*100)+'%';
    if(P>=1){ fin(false); return false; }
    if(t>=DUR){ fin(true); return false; } });
});
})();
