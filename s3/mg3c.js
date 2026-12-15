/* ══════════ СЕРИЯ 3: мини-игры акта 3 (фронты, лифт, пощёчины, окно, перчатка) ══════════
   o.hard: 1 — обычно, >1 — не тот герой на фронте, <1 — помогают (футболки, Абендштерн) */
(function(){
const {loop,flash,rnd,pick,MGL,PORT}=MG.h;
const A=k=>A3(k);
const OK='#9fe060', BAD='#e0644c';
Object.assign(PORT,{'Хасбек':'../../art3/boy/a3_hasbek','Гена Пукин':'../../art3/boy/a3_gena','Даня':'../../art3/boy/a3_danya','Серёга':'../../art3/boy/a3_seryoga',
  'Миша':'../../art3/boy/a3_misha','Сеня':'../../art3/boy/a3_senya','Андрей':'../../art3/boy/a3_andrey','Паша':'../../art3/boy/a3_pasha'});
const rel=(el,e)=>{ const r=el.getBoundingClientRect(); return {x:e.clientX-r.left,y:e.clientY-r.top,w:r.width,h:r.height}; };
const H=my=>Math.max(.5,my.o.hard||1);
const bg=(F,k,cls,inner)=>{ F.area.innerHTML='<div class="f3 '+(cls||'')+'" style="background-image:url(\''+A(k)+'\')">'+(inner||'')+'</div>'; return F.area.querySelector('.f3'); };
const who=my=>my.o.who||'Паша';

/* ── Держать вход: тапай быстрее, чем бабки давят ── */
MGL['Держать вход']={start:[['Андрей','Тапай! Они давят! Не дай двери прогнуться!']],idle:[['Кибер-бабка','Открывай, внучок! Нам только спросить!']],
  win:[['Андрей','Держится! Двери стоят!']],lose:[['Кибер-бабка','Открыто! Девочки, заходим!']]};
MG.reg('vhod',(my,F,fin)=>{
  const w=bg(F,'mg-front-vhod','fv','<div class="fbar"><i></i></div><div class="fbig">ТАПАЙ</div>');
  const bar=w.querySelector('.fbar i'); let P=.35, t=0, rt=4; const DUR=22, k=H(my);
  F.tip('Тапай по экрану как можно быстрее');
  w.onpointerdown=e=>{ e.preventDefault(); if(my.done) return; P=Math.max(0,P-.032); w.classList.remove('hit'); void w.offsetWidth; w.classList.add('hit'); };
  loop(my,dt=>{ if(my.done) return false; t+=dt; rt-=dt; P+=dt*(.075+t*.003)*k;
    if(rt<=0){ rt=rnd(3,5)/k; P+=.12*k; flash(F,'ТАРАН!',BAD); }
    bar.style.width=Math.min(100,P*100)+'%'; w.classList.toggle('shake',P>.75); F.bar.style.width=Math.max(0,(1-t/DUR)*100)+'%';
    if(P>=1){ fin(false); return false; } if(t>=DUR){ fin(true); return false; } });
});

/* ── Взломать двери: запомни код и повтори ── */
MGL['Взломать двери']={start:[['Андрей','Смотри на лампочки. Потом жми так же.']],win:[['Андрей','Замок открыт. Хакер, блять.']],lose:[['Андрей','Замок заблокирован. Сирена. Ну охуеть.']]};
MG.reg('kod',(my,F,fin)=>{
  const w=bg(F,'mg-front-dveri','fk','<div class="fkd"><b class="fks">● ● ●</b><div class="fkp"></div></div>');
  const pad=w.querySelector('.fkp'), st=w.querySelector('.fks'), k=H(my); const B=[];
  for(let i=1;i<=9;i++){ const b=document.createElement('button'); b.textContent=i; b.className='fkb'; pad.appendChild(b); B.push(b); }
  const lens=k>1.2?[5,6,7]:k<.9?[3,4,5]:[4,5,6]; let r=0, seq=[], inp=[], lock=true, lives=k>1.2?1:2, t=0; const DUR=50;
  const show=()=>{ lock=true; inp=[]; seq=[]; for(let i=0;i<lens[r];i++) seq.push(Math.floor(Math.random()*9)); st.textContent='Смотри: замок '+(r+1)+'/3';
    let i=0; const sp=Math.max(320,620/k); (function nx(){ if(my.done) return; B.forEach(b=>b.classList.remove('on')); if(i>=seq.length){ lock=false; st.textContent='Жми: '+lens[r]+' цифр'; return; }
      setTimeout(()=>{ if(my.done) return; B[seq[i]].classList.add('on'); i++; setTimeout(nx,sp); },120); })(); };
  B.forEach((b,i)=>b.onpointerdown=e=>{ e.preventDefault(); if(lock||my.done) return; b.classList.add('tap'); setTimeout(()=>b.classList.remove('tap'),150);
    if(seq[inp.length]===i){ inp.push(i); if(inp.length===seq.length){ flash(F,'ОТКРЫТО',OK); r++; if(r>=3){ fin(true); return; } setTimeout(show,700); } }
    else { lives--; flash(F,'НЕВЕРНЫЙ КОД',BAD); if(lives<0){ fin(false); return; } setTimeout(show,800); } });
  F.tip('Запомни, какие кнопки мигнули, и повтори');
  setTimeout(show,500);
  loop(my,dt=>{ if(my.done) return false; t+=dt; F.sc.textContent='Жизни: '+Math.max(0,lives+1); F.bar.style.width=Math.max(0,(1-t/DUR)*100)+'%'; if(t>=DUR){ fin(false); return false; } });
});

/* ── Увести бабок: веди толпу пальцем мимо лучей охраны ── */
MGL['Увести бабок']={start:[['Миша','Веди их пальцем к выходу. Мимо прожекторов.']],win:[['Андрей','Площадь пустая. Бабки ушли. Кто бы мог подумать.']],lose:[['Кибер-бабка','Охрана! Тут толпа без пропуска!']]};
MG.reg('tolpa',(my,F,fin)=>{
  bg(F,'mg-front-babki','ft'); const w=F.area.querySelector('.f3'); w.innerHTML='<canvas></canvas>';
  const cv=w.querySelector('canvas'), cx=cv.getContext('2d'); const r=Math.min(devicePixelRatio||1,2); const W=w.clientWidth, Hh=w.clientHeight; cv.width=W*r; cv.height=Hh*r; cx.setTransform(r,0,0,r,0,0);
  const k=H(my); const L={x:W*.15,y:Hh*.88}, EX={x:W*.82,y:Hh*.12}; const trail=[]; for(let i=0;i<14;i++) trail.push({x:L.x,y:L.y});
  const G=[{x:W*.3,y:Hh*.45,a:0,s:.9},{x:W*.75,y:Hh*.55,a:2,s:1.1},{x:W*.45,y:Hh*.2,a:4,s:1}].slice(0,k<.9?2:3); let caught=0, inv=0, t=0; const DUR=32;
  const bab=new Image(); bab.src=A('a3_e-kiber-babka'); let drag=false;
  w.onpointerdown=e=>{ e.preventDefault(); drag=true; }; w.onpointerup=w.onpointercancel=()=>drag=false;
  w.onpointermove=e=>{ if(!drag||my.done) return; const p=rel(w,e); const dx=p.x-L.x, dy=p.y-L.y, d=Math.hypot(dx,dy), m=Math.min(d,W*.012); if(d>1){ L.x+=dx/d*m; L.y+=dy/d*m; } };
  F.tip('Тяни пальцем. Не попадай в лучи.');
  loop(my,dt=>{ if(my.done) return false; t+=dt; inv-=dt; trail.unshift({x:L.x,y:L.y}); trail.length=Math.min(trail.length,60);
    cx.clearRect(0,0,W,Hh); cx.fillStyle='rgba(159,224,96,.35)'; cx.beginPath(); cx.arc(EX.x,EX.y,W*.07,0,7); cx.fill(); cx.fillStyle='#fff6d8'; cx.font='900 12px system-ui'; cx.textAlign='center'; cx.fillText('ВЫХОД',EX.x,EX.y+4);
    G.forEach(g=>{ g.a+=dt*g.s*(k>1.2?1.35:k<.9?.7:1); const len=W*.42, sp=.32; cx.save(); cx.translate(g.x,g.y); cx.rotate(g.a); cx.fillStyle='rgba(255,60,60,.28)'; cx.beginPath(); cx.moveTo(0,0); cx.arc(0,0,len,-sp,sp); cx.closePath(); cx.fill(); cx.restore();
      cx.fillStyle='#e0644c'; cx.beginPath(); cx.arc(g.x,g.y,7,0,7); cx.fill();
      const dx=L.x-g.x, dy=L.y-g.y, d=Math.hypot(dx,dy); let da=Math.atan2(dy,dx)-g.a; da=Math.atan2(Math.sin(da),Math.cos(da));
      if(d<len&&Math.abs(da)<sp&&inv<=0){ caught++; inv=1.4; flash(F,'ЗАСЕКЛИ! '+caught+'/3',BAD); } });
    for(let i=trail.length-1;i>=0;i-=5){ const p=trail[i], s=W*.07; if(bab.complete) cx.drawImage(bab,p.x-s/2,p.y-s,s,s*1.2); }
    cx.strokeStyle='#f0c860'; cx.lineWidth=3; cx.beginPath(); cx.arc(L.x,L.y,W*.04,0,7); cx.stroke();
    F.bar.style.width=Math.max(0,(1-t/DUR)*100)+'%';
    if(caught>=3){ fin(false); return false; } if(Math.hypot(L.x-EX.x,L.y-EX.y)<W*.07){ fin(true); return false; } if(t>=DUR){ fin(false); return false; } });
});

/* ── Прикрыть от снайпера: прячься при прицеле, стреляй в окно при перезарядке ── */
MGL['Прикрыть от снайпера']={start:[['Андрей','Красная точка — держи палец, ты в укрытии. Перезарядка — бей по окну.']],
  win:[['Андрей','Окно молчит. Снайпер всё.']],lose:[['Дробиган','Хедшот, бро! В сторис!']]};
MG.reg('snayper',(my,F,fin)=>{
  const w=bg(F,'mg-front-snayper','fs','<b class="fsw"></b><div class="fsc">ДЕРЖИ — УКРЫТИЕ</div><i class="fsd"></i>');
  const win=w.querySelector('.fsw'), cov=w.querySelector('.fsc'), dot=w.querySelector('.fsd'); const k=H(my);
  let hide=false, ph='aim', pt=2, hits=0, got=0, t=0, dx=50, dy=60; const NEED=4, DUR=40;
  cov.onpointerdown=e=>{ e.preventDefault(); hide=true; cov.classList.add('on'); try{ cov.setPointerCapture(e.pointerId); }catch(_){} };
  cov.onpointerup=cov.onpointercancel=()=>{ hide=false; cov.classList.remove('on'); };
  win.onpointerdown=e=>{ e.preventDefault(); if(my.done) return; if(ph==='rel'&&!win.dataset.hit){ win.dataset.hit=1; got++; flash(F,'ПОПАЛ '+got+'/'+NEED,OK); if(got>=NEED){ fin(true); } } else if(ph!=='rel') flash(F,'РАНО',BAD); };
  F.tip('Держи палец на укрытии при прицеле. В перезарядку — бей по окну.');
  loop(my,dt=>{ if(my.done) return false; t+=dt; pt-=dt; dx+=(50-dx)*dt*2+rnd(-30,30)*dt; dy+=(62-dy)*dt*2+rnd(-30,30)*dt;
    dot.style.left=dx+'%'; dot.style.top=dy+'%'; dot.className='fsd '+ph; w.classList.toggle('hid',hide);
    if(ph==='aim'&&pt<=0){ ph='fire'; pt=.25; if(!hide){ hits++; flash(F,'ПОПАДАНИЕ '+hits+'/3',BAD); w.classList.remove('hurt'); void w.offsetWidth; w.classList.add('hurt'); } else flash(F,'МИМО',OK); }
    else if(ph==='fire'&&pt<=0){ ph='rel'; pt=Math.max(.8,1.5/k); win.classList.add('on'); delete win.dataset.hit; flash(F,'ПЕРЕЗАРЯДКА — БЕЙ',OK); }
    else if(ph==='rel'&&pt<=0){ ph='aim'; pt=rnd(1.3,2.2)/k; win.classList.remove('on'); }
    F.sc.textContent=got+'/'+NEED; F.bar.style.width=Math.max(0,(1-t/DUR)*100)+'%';
    if(hits>=3){ fin(false); return false; } if(t>=DUR){ fin(got>=NEED); return false; } });
});

/* ── Лезть по фасаду: чередуй руки, не лезь туда, где швабра ── */
MGL['Лезть по фасаду']={start:[['Андрей','Левая, правая. По очереди. Где швабра — туда не хватайся.']],win:[['Андрей','Наверху! Экраны гаснут!']],lose:[['Кибер-бабка','Слезай, ирод! Шваброй его!']]};
MG.reg('fasad',(my,F,fin)=>{
  const w=bg(F,'mg-front-fasad','ff','<div class="ffh"><i></i></div><button class="ffb l">ЛЕВАЯ</button><button class="ffb r">ПРАВАЯ</button><b class="ffm"></b>');
  const hb=w.querySelector('.ffh i'), mop=w.querySelector('.ffm'), L=w.querySelector('.l'), R=w.querySelector('.r'); const k=H(my);
  let h=0, last='', t=0, mt=2.2, mside='', mT=0; const DUR=k>1.2?24:28;
  const grab=s=>{ if(my.done) return; if(mT>0&&mside===s){ h=Math.max(0,h-.07); flash(F,'ШВАБРОЙ!',BAD); last=''; return; }
    if(s===last){ h=Math.max(0,h-.02); flash(F,'СОРВАЛСЯ',BAD); last=''; return; } last=s; h+=.022/Math.sqrt(k); w.style.backgroundPositionY=(100-h*100)+'%'; };
  L.onpointerdown=e=>{ e.preventDefault(); grab('l'); }; R.onpointerdown=e=>{ e.preventDefault(); grab('r'); };
  F.tip('Тапай ЛЕВАЯ-ПРАВАЯ по очереди');
  loop(my,dt=>{ if(my.done) return false; t+=dt; mt-=dt; mT-=dt;
    if(mt<=0){ mt=rnd(1.6,2.8)/k; mside=Math.random()<.5?'l':'r'; mT=1.3; mop.className='ffm on '+mside; }
    if(mT<=0) mop.className='ffm'; hb.style.height=Math.min(100,h*100)+'%'; F.bar.style.width=Math.max(0,(1-t/DUR)*100)+'%';
    if(h>=1){ fin(true); return false; } if(t>=DUR){ fin(false); return false; } });
});

/* ── Пощёчины: за Хасбека ── */
MGL['Пощёчины']={start:[['Хасбек','Моя очередь — лови силу. Его очередь — держи палец, стой как скала.']],
  hit:[['Хасбек','Чувствуешь? Это я.'],['Андрей','Один к трём! Один к двум!']],
  win:[['Хасбек','Я сказал — разобью. Я разбил.']],lose:[['Хасбек','Реванш. Я требую реванш.']]};
MG.reg('poshch',(my,F,fin)=>{
  const w=bg(F,'mg-poshchechiny','fp','<div class="fpm"><i class="z"></i><i class="c"></i></div><div class="fpt"></div><div class="fph"><span>Хасбек <b class="a">♥♥♥</b></span><span>Дробиган <b class="b">♥♥♥</b></span></div>');
  const m=w.querySelector('.fpm'), cur=w.querySelector('.c'), tt=w.querySelector('.fpt'), ha=w.querySelector('.a'), hbb=w.querySelector('.b');
  let me=3, dro=3, turn='me', ph=0, t=0, hold=false, dt2=0, imp=0;
  const hearts=n=>'♥'.repeat(Math.max(0,n))+'♡'.repeat(Math.max(0,3-n));
  const upd=()=>{ ha.textContent=hearts(me); hbb.textContent=hearts(dro); };
  const next=()=>{ if(me<=0){ fin(false); return; } if(dro<=0){ fin(true); return; } turn=turn==='me'?'dro':'me'; dt2=0; imp=rnd(1.4,2.6);
    m.style.display=turn==='me'?'block':'none'; tt.textContent=turn==='me'?'ТВОЙ УДАР — ТАП В ЗЕЛЁНОМ':'ДЕРЖИ ПАЛЕЦ!'; };
  w.onpointerdown=e=>{ e.preventDefault(); if(my.done) return; hold=true;
    if(turn==='me'){ const zn=Math.abs(ph-.5)<.11; if(zn){ dro--; flash(F,'ШЛЕП!',OK); F.ev('hit'); } else flash(F,'СЛАБО',BAD); upd(); turn='wait'; setTimeout(next,700); } };
  w.onpointerup=w.onpointercancel=()=>{ hold=false; };
  F.tip('Тап в зелёной зоне. Когда бьёт Дробиган — держи палец.');
  upd(); turn='dro'; next();
  loop(my,dt=>{ if(my.done) return false; t+=dt;
    if(turn==='me'){ ph=(Math.sin(t*3.4)+1)/2; cur.style.left=(ph*100)+'%'; }
    if(turn==='dro'){ dt2+=dt; if(dt2>=imp){ if(hold) flash(F,'УСТОЯЛ',OK); else { me--; flash(F,'ПОШАТНУЛСЯ',BAD); w.classList.remove('hurt'); void w.offsetWidth; w.classList.add('hurt'); } upd(); turn='wait'; setTimeout(next,700); } }
    F.sc.textContent=dro<=0?'':''; });
});

/* ── Лифт: лови нужную кнопку ── */
MGL['Лифт']={start:[['Андрей','Кнопки бегают. Жми нужный этаж, пока бабки не набились.']],win:[['Андрей','Приехали. Бабки, на выход.']],lose:[['Кибер-бабка','Лифт переполнен! Мне только до пенсии!']]};
MG.reg('lift',(my,F,fin)=>{
  const w=bg(F,'mg-lift','fl','<div class="flt"></div><div class="flp"></div><div class="flb"></div>');
  const tg=w.querySelector('.flt'), pn=w.querySelector('.flp'), bb=w.querySelector('.flb'); const k=H(my);
  const target=my.o.floor||50; let babs=0, t=0, ok=0; const NEED=3, DUR=30; const Bs=[];
  const floors=()=>{ pn.innerHTML=''; Bs.length=0; const set=new Set([target]); while(set.size<8) set.add(Math.floor(rnd(1,100))); [...set].forEach(f=>{ const b=document.createElement('button'); b.className='flk'; b.textContent=f; b.dataset.f=f;
      b.style.left=rnd(8,80)+'%'; b.style.top=rnd(10,80)+'%'; b.vx=rnd(-30,30); b.vy=rnd(-30,30); pn.appendChild(b); Bs.push(b);
      b.onpointerdown=e=>{ e.preventDefault(); if(my.done) return; if(+b.dataset.f===target){ ok++; flash(F,'ЕДЕМ '+ok+'/'+NEED,OK); floors(); if(ok>=NEED) fin(true); } else { babs++; flash(F,'НЕ ТОТ. +БАБКА',BAD); } }; }); };
  tg.textContent='Этаж '+target; floors(); F.tip('Тапай кнопку «'+target+'»');
  loop(my,dt=>{ if(my.done) return false; t+=dt; if(Math.random()<dt*.35*k) babs+=0.5;
    Bs.forEach(b=>{ let x=parseFloat(b.style.left), y=parseFloat(b.style.top); x+=b.vx*dt*k; y+=b.vy*dt*k; if(x<4||x>84) b.vx*=-1; if(y<6||y>84) b.vy*=-1; b.style.left=x+'%'; b.style.top=y+'%'; });
    bb.textContent='Бабок в лифте: '+Math.floor(babs)+'/6'; F.bar.style.width=Math.max(0,(1-t/DUR)*100)+'%';
    if(babs>=6){ fin(false); return false; } if(t>=DUR){ fin(ok>=NEED); return false; } });
});

/* ── Окно в Дубай: захлопни ── */
MGL['Окно в Дубай']={start:[['Паша','Дань, нет. Закрываю.']],win:[['Паша','Всё. Нет там ничего.']],lose:[['М.А.К.С.','Почти, Даниил. Почти.']]};
MG.reg('okno',(my,F,fin)=>{
  const w=bg(F,'s3-okno-v-dubai','fo','<div class="fbar"><i></i></div><div class="fbig">ЗАКРЫВАЙ</div>');
  const bar=w.querySelector('.fbar i'); let P=.2, t=0; const DUR=7;
  w.onpointerdown=e=>{ e.preventDefault(); if(my.done) return; P+=.055; };
  F.tip('Тапай изо всех сил');
  loop(my,dt=>{ if(my.done) return false; t+=dt; P=Math.max(0,P-dt*.22); bar.style.width=Math.min(100,P*100)+'%'; F.bar.style.width=Math.max(0,(1-t/DUR)*100)+'%';
    if(P>=1){ fin(true); return false; } if(t>=DUR){ fin(false); return false; } });
});

/* ── Перчатка: сорвать (тапы, цепочка помогает) и бросок (тап в момент) ── */
MGL['Сорвать перчатку']={start:[['Паша','Тяни! Все тяните!']],win:[['Андрей','Сорвали! Бросай его!']],lose:[['ВВ','Садись. Два.']]};
MG.reg('perchatka',(my,F,fin)=>{
  const n=Math.max(1,my.o.chain||1);
  const w=bg(F,'s3-obshchiy-sbor-2','fg','<div class="fgc">Цепочка: '+n+'</div><div class="fbar"><i></i></div><div class="fbig">ТЯНИ</div><div class="fgr"><i></i><b></b></div>');
  const bar=w.querySelector('.fbar i'), big=w.querySelector('.fbig'), ring=w.querySelector('.fgr'); let P=0, t=0, st=1, err=0, a=0;
  w.onpointerdown=e=>{ e.preventDefault(); if(my.done) return;
    if(st===1){ P+=.03+.006*Math.min(10,n); }
    else if(st===2){ const ok=Math.abs(((a%1)+1)%1-.5)<.09; st=3; if(ok){ flash(F,'ПРОГИБ!',OK); } else { err++; flash(F,'СОРВАЛОСЬ',BAD); } setTimeout(()=>fin(err===0,err),700); } };
  F.tip('Тапай! Чем больше вас, тем легче');
  loop(my,dt=>{ if(my.done) return false; t+=dt;
    if(st===1){ P=Math.max(0,P-dt*.25); bar.style.width=Math.min(100,P*100)+'%'; F.bar.style.width=Math.max(0,(1-t/8)*100)+'%';
      if(P>=1||t>=8){ if(P<1){ err++; flash(F,'ВЫРВАЛСЯ',BAD); } else flash(F,'СОРВАЛ!',OK); st=2; t=0; w.classList.add('st2'); big.textContent='БРОСОК: ТАП, КОГДА МЕТКА СВЕРХУ'; } }
    else if(st===2){ a+=dt*.75; ring.querySelector('i').style.transform='rotate('+(a*360)+'deg)'; F.bar.style.width=Math.max(0,(1-t/5)*100)+'%'; if(t>=5){ st=3; err++; flash(F,'НЕ УСПЕЛ',BAD); setTimeout(()=>fin(false,err),700); } }
    if(st===3) return false; });
});
})();
