/* ══════════ СЕРИЯ 3: шаги акта 2 «Электронный дневник» ══════════ */
(function(){
const s3=()=>S3();
const T={glitch:'hue-rotate(160deg) saturate(1.6) contrast(1.2)',gold:'sepia(.8) saturate(2.2) brightness(1.05)',army:'hue-rotate(60deg) saturate(.8)',grey:'grayscale(1) contrast(1.2)',ice:'hue-rotate(180deg) saturate(.6) brightness(1.2)',red:'hue-rotate(-30deg) saturate(2)'};
const foe=(img,o)=>Object.assign({img,hp:3,spd:.09},o||{});
const babka=o=>foe('a3_e-kiber-babka',o);
const toHub=()=>goLabel('s3-hab');
const has=k=>s3().team.includes(k);
const join=(k,line)=>{ const s=s3(); if(!s.team.includes(k)) s.team.push(k); saveST(); if(line) toast2(line,'в команде',2200); };
const ally=(k,who)=>{ const s=s3(); s.allies[k]=1; saveST(); memo((who||'Союзник')+' это запомнит.'); };
const field=()=>ARC3.field();

/* ── скрытые слои: серый предмет с перечёркнутым глазом, подсказок нет ── */
window.HID3=['dubai','armiya','imperiya','baikal','hab'];
const hidN=()=>HID3.filter(k=>s3().hidden[k]).length;
function hid(k,x,y){ if(s3().hidden[k]) return null; return {cls:'hidov',html:'<b class="s3hid" data-hid="'+k+'" style="left:'+x+'%;top:'+y+'%;pointer-events:auto"></b>'}; }
document.addEventListener('pointerdown',e=>{ const b=e.target.closest&&e.target.closest('.s3hid'); if(!b) return; e.preventDefault(); e.stopPropagation();
  const s=s3(); const k=b.dataset.hid; if(s.hidden[k]) return; s.hidden[k]=1; saveST(); b.classList.add('got'); sfxPick();
  toast2('Скрытые слои '+hidN()+'/5','',1800);
  if(hidN()>=5&&!s.lebDoor){ s.lebDoor=1; saveST(); if(k==='hab') setTimeout(()=>sc3('s3-zhit-herovo-studiya',T3.l_dver,{btn:'Войти',go:()=>goLabel('s3-lebedko')}),500); } },true);

/* ── вода/потоп: стоять можно только у предметов-«слоёв» ── */
function flood(G,dt,o){ G.flT=(G.flT==null?o.first||5:G.flT)-dt;
  if(G.flT<=0&&!G.flW){ G.flW=o.warn||1.8; ARC3.flash(G,o.label||'ПОТОП','#5aa8ff'); if(o.say) ARC3.say(G,o.say[0],o.say[1]); }
  if(G.flW>0){ G.flW-=dt; if(G.flW<=0){ G.flW=0; G.flT=o.every||7; const me=G.me; const safe=G.obs.some(t=>t.drag&&Math.hypot(me.x-t.x,(me.y-t.y)*1.4)<t.w*.75);
      G.flash2=.5; if(!safe){ ARC3.hurt(G,1); ARC3.pop(G,me.x,me.y-me.h*1.1,'ЗАЛИЛО','#5aa8ff'); } else ARC3.pop(G,me.x,me.y-me.h*1.1,'НА БРЕВНЕ','#9fe060'); } } }
function floodDraw(G,cx){ const a=field(); if(G.flW>0){ cx.save(); cx.fillStyle='rgba(60,140,230,'+(0.18+0.25*(1-G.flW/1.8))+')'; cx.fillRect(a.x,a.y,a.w,a.h); cx.restore();
    G.obs.forEach(t=>{ if(!t.drag) return; cx.save(); cx.strokeStyle='#9fe060'; cx.lineWidth=3; cx.setLineDash([6,5]); cx.beginPath(); cx.ellipse(t.x,t.y,t.w*.75,t.w*.75/1.4,0,0,7); cx.stroke(); cx.restore(); }); }
  if(G.flash2>0){ G.flash2-=1/60; cx.fillStyle='rgba(90,168,255,'+G.flash2*.6+')'; cx.fillRect(a.x,a.y,a.w,a.h); } }
const layers=(G,k,n)=>{ const a=field(); for(let i=0;i<n;i++) ARC3.addLayer(G,{img:k,x:a.x+a.w*(.2+.6*i/Math.max(1,n-1)),y:a.y+a.h*(.55+.2*(i%2))}); };

/* ══ 2.1 Вход: Гигачад и «Слои» ══ */
L('s3-akt2');
S2(()=>{ pills3(true); sc3('s3-dzhekpot',T3.k_vhod,{trans:'Акт 2. Электронный дневник'}); });
S2(()=>sc3('s3-dnevnik-vhod',T3.k_sloi.concat(T3.k_sloi_boy),{btn:'Таскать'}));
S2(()=>fight3({title:'Слои',arena:'a3_arv-klass-vv',team:['pasha','andrey'],layers:1,noObs:1,hp:7,cash:150,
  adds:['dv'],add:{dv:foe('a1_himiya',{tint:T.grey,n:'Стёртый двоечник',spd:.08})},addBul:{col:'#9a9a9a'},
  waves:[{n:4,t:'СТЁРТЫЕ ДВОЕЧНИКИ',say:['Паша','Хватаю парту — и в рожу. Как слой.']},{n:6,t:'ЕЩЁ МУСОР',say:['Андрей','Двигай мебель, дизайнер!']}],
  onStart:G=>layers(G,'a1_o-parta',3),
  intro:[['Паша','Тащу пальцем парту — она летит в них. Фигма, только с пиздюлями.']],
  ouch:['СТЁРТ!','ДВА!'],loseLine:'Тебя стёрли. Как черновик.'},next));
S2(()=>sc3('s3-dnevnik-vhod',T3.k_sloi_win));

/* ══ 2.2 Студия ══ */
S2(()=>sc3('s3-zhit-herovo-studiya',T3.k_studiya,{trans:'Студия «Жить херово»',go:()=>{ const s=s3(); s.a2=s.a2||{w:{},order:[]}; saveST(); toHub(); }}));

/* хаб: муляж органов */
L('s3-hab');
S2(()=>{ const s=s3(); s.a2=s.a2||{w:{},order:[]}; const w=s.a2.w, n=Object.keys(w).length;
  if(n===1&&!s.a2.maks){ s.a2.maks=1; saveST(); sc3('sk-maks',T3.k_maks,{go:toHub}); return; }
  if(n>=4&&!s.a2.ped){ goLabel('s3-pedsovet'); return; }
  const leave=()=>{ if(s.lebDoor&&!s.lebDone){ s.lebGone=1; saveST(); } };
  const items=[
    {img:'s3-dubai-danya',t:'Желудок',s:'Дубай. Там Даня.',done:w.dubai,doneT:'Даня с нами',go:()=>{ leave(); goLabel('s3-dubai'); }},
    {img:'s3-armiya-seryoga',t:'Печень',s:'Армия. Там Серёга.',done:w.armiya,doneT:'Серёга с нами',go:()=>{ leave(); goLabel('s3-armiya'); }},
    {img:'s3-imperiya-misha',t:'Жёлчный',s:'Империя. Там Миша.',done:w.imperiya,doneT:'Миша с нами',go:()=>{ leave(); goLabel('s3-imperiya'); }},
    {img:'s3-baikal-senya',t:'Почки',s:'Байкал. Там Сеня.',done:w.baikal,doneT:'Сеня с нами',go:()=>{ leave(); goLabel('s3-baikal'); }}];
  if(!s.allies.zhenya) items.push({img:'s3-zhenya-stranica',t:'Пустая страница',s:'Твоя. Там кто-то сидит.',go:()=>{ leave(); sc3('s3-zhenya-stranica',T3.h_zhenya,{go:()=>{ ally('zhenya','Женя'); toHub(); }}); }});
  if(n>=1&&!s.allies.lm) items.push({img:'s3-lm-pyaterka',t:'Пустой класс',s:'Кто-то ведёт урок.',go:()=>{ leave(); sc3('s3-lm-pyaterka',T3.h_lm,{go:()=>{ ally('lm','ЛМ'); gradeSet(+1); toHub(); }}); }});
  if(n>=2&&!s.allies.abend) items.push({img:'s3-abendshtern-kuhnya',t:'Окраина',s:'Легенда дневника.',go:()=>{ leave(); sc3('s3-zhit-herovo-studiya',T3.h_abend_q,{btn:'Искать',go:()=>sc3('s3-abendshtern-kuhnya',T3.h_abend,{go:()=>{ ally('abend','Абендштерн'); toHub(); }})}); }});
  if(s.lebDoor&&!s.lebDone&&!s.lebGone) items.unshift({img:'s3-lebedko-loft',t:'Белая дверь',s:'«Студия. Без записи не входить»',big:1,go:()=>goLabel('s3-lebedko')});
  if(n>=4&&s.a2.ped) items.unshift({img:'s3-eksport-90',t:'Экспорт',s:'Все в студию. Выделить и выгрузить.',big:1,go:()=>{ leave(); goLabel('s3-eksport'); }});
  items.push({img:'s3-zhit-herovo-studiya',t:'Телемагазин Гены',s:'Апгрейды за кэш',shop:1,go:()=>shop3(toHub)});
  map3({bg:'s3-studiya-organy',title:n>=4?'Все четверо с нами':T3.k_karta,sub:n>=4?'Осталось выгрузиться. Не сдохнув.':T3.k_karta_sub,items});
  if(!s.hidden.hab){ const el=$('#s3map'); const h=document.createElement('b'); h.className='s3hid'; h.dataset.hid='hab'; h.style.cssText='position:fixed;right:14px;bottom:18px;transform:none;pointer-events:auto'; el.appendChild(h); }
});
/* пятый слой в мире: дверь Лебедько видна на муляже, пока не уйдёшь в другое место */
const hidCheck=()=>{};
const worldDone=k=>{ const s=s3(); s.a2=s.a2||{w:{},order:[]}; s.a2.w[k]=1; if(!s.a2.order.includes(k)) s.a2.order.push(k); saveST(); hidCheck(); toHub(); };

/* ══ 2.3 Дубай ══ */
L('s3-dubai');
S2(()=>sc3('s3-dubai-danya',T3.d_vhod,{trans:'Желудок. Дубай',overlay:hid('dubai',83,62),btn:'Искать глюки'}));
S2(()=>mg3({type:'glyuk',title:'Найди глюк',tip:'Тапай по глюкам на нижней картинке'},()=>next()));
S2(()=>sc3('s3-dubai-danya',T3.d_sled,{btn:'Драться'}));
S2(()=>fight3({title:'Золотой пляж',arena:'a3_arv-dubai',boss:'sheyh',bossName:'Шейх-алгоритм',bossImg:'a3_boss-sheyh',bossHpU:90,hp:7,teamAll:1,giga:1,layers:1,noObs:1,
  adds:['chayka','kurer'],add:{chayka:foe('a1_golub',{tint:T.gold,n:'Золотая чайка',spd:.13,kind:'zig',h:.09}),kurer:foe('a1_kurer',{tint:T.gold,n:'Курьер шейха',hp:4,shoot:2.6})},addBul:{col:'#f0c860'},
  waves:[{n:5,t:'ЗОЛОТЫЕ ЧАЙКИ',say:['Шейх-алгоритм','Рекомендации для вас: смерть.']}],bossAdds:2,
  bul:{col:'#f0c860',r:9},rainBul:{col:'#ffe066'},
  pats:[['aim','ring'],['aim','rain','summon'],['ring','rain','burst','dash']],
  onStart:G=>layers(G,'a1_o-stolik',2),
  onPhase(G,b,ph){ if(ph===2){ ARC3.flash(G,'ПОДПИСКА ПРОДЛЕНА','#f0c860'); ARC3.say(G,'Шейх-алгоритм','Вы смотрели Дубай. Вам понравится ещё больше Дубая.'); }
    else { ARC3.flash(G,'МИРАЖ','#f0c860'); ARC3.say(G,'Шейх-алгоритм','Отписка невозможна. Отписка невозможна. Отписка…'); } },
  intro:[['Шейх-алгоритм','Удержание пользователя — сто процентов.'],['Андрей','Мебель тут тоже слои. Кидай в него столики!']],
  taunts:['Пользователь доволен. Вы — нет.','Ещё одна серия Дубая начнётся через пять секунд.','Вы смотрите это, потому что вам это понравилось.','Ваш Даня в нашей подписке. Навсегда.'],
  ouch:['ЗОЛОТОМ!','РЕКЛАМА!','ОТПИСКА!'],loseLine:'Тебя добавили в рекомендации. Посмертно.'},next));
S2(()=>sc3('s3-dubai-danya',T3.d_win.concat(T3.d_vybor),{choices:[
  {t:'Вытащить силой',go:()=>{ const s=s3(); s.danya='sila'; saveST(); memo('Даня это запомнит.'); sc3('s3-dubai-danya',T3.d_sila,{go:next}); }},
  {t:'Уговорить',alt:1,go:()=>{ const s=s3(); s.danya='ugovor'; saveST(); memo('Даня это запомнит.'); sc3('s3-dubai-podushka',T3.d_ugovor,{go:next}); }}]}));
S2(()=>{ const s=s3(); s.noPillow=1; saveST(); join('danya','Даня'); sc3(s.danya==='ugovor'?'s3-dubai-podushka':'s3-dubai-danya',T3.d_podushka); });
S2(()=>sc3('s3-dubai-danya',T3.d_nastya_q,{choices:[
  {t:'Зайти',go:()=>sc3('s3-nastya-kafe',T3.d_nastya,{go:()=>{ ally('nastya','Настя'); next(); }})},
  {t:'Мимо',alt:1,go:next}]}));
S2(()=>sc3('s3-dubai-danya',T3.d_mehanik_q,{choices:[
  {t:'Заглянуть',go:()=>sc3('s3-mehanik-mclaren',T3.d_mehanik,{go:()=>{ ally('mehanik','Механик-Базуки'); worldDone('dubai'); }})},
  {t:'Мимо',alt:1,go:()=>worldDone('dubai')}]}));

/* ══ 2.4 Армия ══ */
L('s3-armiya');
S2(()=>sc3('s3-armiya-seryoga',T3.s_vhod,{trans:'Печень. Вечная армия',overlay:hid('armiya',9,30),btn:'Подъём!'}));
S2(()=>mg3({type:'podyom',title:'Подъём за 45 секунд',tip:'Тапай по бойцу: каска, сапоги, бушлат'},()=>next()));
S2(()=>sc3('s3-armiya-seryoga',T3.s_sled,{btn:'Драться'}));
S2(()=>fight3({title:'Плац',arena:'a3_arv-armiya',boss:'prapor',bossName:'Прапор-бот',bossImg:'a3_boss-prapor',bossHpU:92,hp:7,teamAll:1,giga:1,layers:1,
  adds:['serzh','golem'],add:{serzh:foe('a1_serzhant',{tint:T.army,n:'Сержант по уставу',shoot:2.4,hp:3}),golem:foe('a1_golem',{tint:T.army,n:'Голем из уставов',hp:6,spd:.06,h:.2})},addBul:{col:'#9cc06a'},
  waves:[{n:5,t:'РОТА, В АТАКУ',say:['Прапор-бот','Рота! Фигму в наряд! Живым или контрактным!']}],bossAdds:2,
  bul:{col:'#d8d0a0',r:8},rainBul:{col:'#9cc06a'},
  pats:[['aim','dash'],['aim','rain','summon','dash'],['burst','rain','dash','ring']],
  onStart:G=>layers(G,'a1_o-sunduk',2),
  onAttack(G,b,p){ if(p==='dash'&&Math.random()<.5) ARC3.say(G,'Прапор-бот',pick3(['Упор лёжа принять!','Бегом марш! Ко мне!','Подписывай, сынок!'])); },
  onPhase(G,b,ph){ if(ph===2){ ARC3.flash(G,'КОНТРАКТ ПРОДЛЁН','#9cc06a'); ARC3.say(G,'Прапор-бот','Плюс двадцать лет! Без выходных!'); }
    else { ARC3.flash(G,'ТРЕВОГА','#e0644c'); ARC3.say(G,'Прапор-бот','Тревога! Все в противогазы! Фигма без противогаза!'); } },
  intro:[['Прапор-бот','Рядовой Фигма! Сорок пять секунд на смерть!'],['Серёга','Прапор! Ты не по уставу! Маршал приказывает: отпиздить!']],
  taunts:['Подпись уже стоит, сынок.','Двадцать лет плюс двадцать лет.','Отжиматься! Сто раз! На кулаках!','Ты мне снился? Нет, это ты мне снился.'],
  ouch:['ПО УСТАВУ!','НАРЯД!','КРУГОМ!'],loseLine:'Тебя забрили. Навсегда. С песней.'},next));
S2(()=>{ join('seryoga','Серёга'); sc3('s3-pasha-rvet-kontrakt',T3.s_win,{go:()=>{ s3().heart=1; saveST(); next(); },np:next}); });
S2(()=>sc3('s3-armiya-seryoga',T3.s_milf_q,{choices:[
  {t:'Открыть',go:()=>sc3('s3-milf-gauptvahta',T3.s_milf,{go:()=>{ ally('milf','Милф Хантер'); worldDone('armiya'); }})},
  {t:'Мимо',alt:1,go:()=>worldDone('armiya')}]}));

/* ══ 2.5 Империя ══ */
L('s3-imperiya');
S2(()=>sc3('s3-imperiya-misha',T3.m_vhod,{trans:'Жёлчный. Империя Залупеев',overlay:hid('imperiya',62,35),btn:'Собрать долги'}));
S2(()=>mg3({type:'kollektory',title:'Коллекторы',tip:'Тапай по должнику'},()=>next()));
S2(()=>sc3('s3-imperiya-misha',T3.m_sled,{btn:'Драться'}));
S2(()=>fight3({title:'Плотина',arena:'a3_arv-dvorec-mishi',boss:'bobr',bossName:'Бобр Курва',bossImg:'a3_boss-bobr',bossHpU:96,hp:7,teamAll:1,giga:1,layers:1,noObs:1,
  adds:['mongol'],add:{mongol:foe('a1_mongol',{n:'Монгол-должник',spd:.12,hp:3})},addBul:{col:'#b0864a'},
  waves:[{n:5,t:'ДОЛЖНИКИ ВОССТАЛИ',say:['Бобр','КУРВА!']}],bossAdds:2,
  bul:{col:'#8a5a2a',r:10},rainBul:{img:'a1_o-lavka',r:20},
  pats:[['rain','aim'],['rain','aim','summon'],['ring','burst']],
  bossHitOk:G=>!(G.boss&&G.boss.ph>=3)||G.air>0, bossNoHit:'КУРВА!',
  onStart:G=>layers(G,'a1_o-lavka',3),
  onTick(G,dt){ const b=G.boss; if(!b||b.hp<=0) return;
    if(b.ph===2) flood(G,dt,{every:6,label:'ПОТОП! НА БРЕВНО!',say:['Бобр','КУРВА!!!']});
    if(b.ph>=3){ G.kt=(G.kt==null?3:G.kt)-dt; if(G.air>0) G.air-=dt;
      if(G.kt<=0){ G.kt=5.5; G.air=2.6; ARC3.flash(G,'КРИК «КУРВА!»','#e0644c'); ARC3.say(G,'Бобр','КУУУУРВААА!'); ARC3.stunAll(G,0); const me=G.me; const a=field(); me.y=Math.min(a.y+a.h,me.y+me.h*.8); if(Math.hypot(me.x-b.x,me.y-b.y)<b.h*1.4) ARC3.hurt(G,1);
        setTimeout(()=>{ if(G.boss&&G.boss.hp>0) ARC3.flash(G,'НАБИРАЕТ ВОЗДУХ — БЕЙ','#9fe060'); },500); } } },
  onDraw(G,cx){ floodDraw(G,cx); },
  onPhase(G,b,ph){ if(ph===2){ ARC3.flash(G,'ПЛОТИНА','#5aa8ff'); ARC3.say(G,'Миша','Он строит плотину! Двигай брёвна, Паша, стой на них!'); }
    else { G.air=0; ARC3.flash(G,'КРИК','#e0644c'); ARC3.say(G,'Миша','Монголы! На помощь хану!'); setTimeout(()=>{ if(G.boss) ARC3.say(G,'Миша','…Монголы утонули. Бей, когда он набирает воздух!'); },1800); } },
  intro:[['Бобр','КУРВА!'],['Андрей','Брёвна с неба. Смотри на тени.']],
  taunts:['КУРВА!','Курва.','КУРВА?!','…курва.'],
  ouch:['КУРВА!','БРЕВНОМ!','ПЛОТИНА!'],loseLine:'Тебя загрызли. Бобр сказал «курва» и ушёл.'},next));
S2(()=>{ join('misha','Миша'); sc3('s3-imperiya-misha',T3.m_win,{go:()=>{ s3().disc=1; saveST(); toast2('Скидка у Гены −20%','Миша замолвил словечко',2000); next(); },np:next}); });
S2(()=>sc3('s3-imperiya-misha',T3.m_pol_q,{choices:[
  {t:'Помочь',go:()=>sc3('s3-pol-stena',T3.m_pol,{go:()=>{ ally('pol','Пол МС'); worldDone('imperiya'); }})},
  {t:'Мимо',alt:1,go:()=>worldDone('imperiya')}]}));

/* ══ 2.6 Байкал ══ */
L('s3-baikal');
S2(()=>sc3('s3-baikal-senya',T3.b_vhod,{trans:'Почки. Байкал',overlay:hid('baikal',30,88),btn:'Рыбачить'}));
S2(()=>mg3({type:'lunka',title:'Лунка',tip:'Подсекай тапом, держи — тяни'},()=>next()));
S2(()=>sc3('s3-baikal-senya',T3.b_sled,{btn:'Драться'}));
S2(()=>fight3({title:'Байкал',arena:'a3_arv-baikal',boss:'lizaman',bossName:'Лизаман',bossImg:'a3_boss-lizaman',bossHpU:96,hp:7,teamAll:1,giga:1,layers:1,noObs:1,
  adds:['fan','nerpa'],add:{fan:babka({tint:T.ice,n:'Фанатка Лизамана',spd:.1}),nerpa:foe('a1_lebed',{tint:T.ice,n:'Нерпа-гопник',spd:.12,kind:'zig',h:.12})},addBul:{col:'#cfe8ff'},
  waves:[{n:5,t:'ФАН-КЛУБ',say:['Лизаман','Девочки, встаньте! Лёд вкусный!']}],bossAdds:2,
  bul:{col:'#d8e0e8',r:9},rainBul:{col:'#a0d2ff'},
  pats:[['aim','fire'],['ring','rain','fire'],['aim','burst','ring']],
  onStart:G=>layers(G,'a1_o-lavka',3),
  onTick(G,dt){ const b=G.boss; if(!b||b.hp<=0) return;
    if(b.ph===2) flood(G,dt,{every:6.5,label:'СОЛО! ЛЁД КОЛЕТСЯ',say:['Лизаман','Гитарное соло! Языком!']});
    if(b.ph>=3){ G.lt=(G.lt==null?4:G.lt)-dt; if(G.lt<=0){ G.lt=7; b.stun=2.6; b.vuln=2; ARC3.flash(G,'ПРИЛИП ЯЗЫКОМ — БЕЙ','#9fe060'); ARC3.say(G,'Лизаман','Ыыыы! Ыыыыы!'); setTimeout(()=>{ if(G.boss){ G.boss.vuln=1; ARC3.say(G,'Лизаман','Отлип! Теперь я злой!'); } },2600); } } },
  onDraw(G,cx){ floodDraw(G,cx); },
  onPhase(G,b,ph){ if(ph===2){ ARC3.flash(G,'ВХОДИТ В ОБРАЗ','#a0d2ff'); ARC3.say(G,'Сеня','Лёд колется! Паша, двигай льдины, стой на них!'); }
    else { ARC3.flash(G,'ЛИЖЕТ ПРОРУБЬ','#a0d2ff'); ARC3.say(G,'Артём','Брат, он сейчас прилипнет! Это же Байкал, минус сорок!'); } },
  intro:[['Лизаман','Встаньте. Я лизну — и всё.'],['Андрей','Лужи скользкие. Не стой в них.']],
  taunts:['Встаньте!','Байкал — это я.','Я лизнул вашу рыбалку.','Мой язык из серебра. Ваш — из говна.'],
  ouch:['ЛИЗНУЛ!','ВСТАНЬТЕ!','СОЛО!'],loseLine:'Тебя лизнули. Ты прилип. Навсегда.'},next));
S2(()=>{ join('senya','Сеня'); join('artyom'); sc3('s3-baikal-senya',T3.b_win,{go:()=>{ s3().heart=1; saveST(); worldDone('baikal'); },np:()=>worldDone('baikal')}); });

/* ══ 2.7.2 Педсовет ══ */
L('s3-pedsovet');
S2(()=>{ const g=IMP3().rendiGrill; const L2=T3.p_vhod.map(l=>l==='@rendi'?(g?T3.p_rendi.grill:T3.p_rendi.none):l); sc3('s3-pedsovet-roboty',L2,{trans:'Дорога в студию',btn:'Драться'}); });
S2(()=>{ const st=(boss,name,img,hp,o)=>Object.assign({boss,bossName:name,bossImg:img,bossHpU:hp},o);
  const ST=[
    st('ea','Е.А.-бот','a3_bot-ea',42,{stageT:'Е.А.-БОТ',bul:{col:'#5aa8ff',r:10},rainBul:{col:'#5aa8ff'},pats:[['aim','rain'],['rain','ring'],['rain','burst']],taunts:['Столица Зимбабве? Ну?','Садись, два.','Андрей, ты нас бросил в казино.']}),
    st('yuriy','Юрий-бот','a3_bot-yuriy',44,{stageT:'ЮРИЙ-БОТ',say:['Юрий-бот','Где фейк? Где фейк-Кукоцкий?'],bul:{col:'#c8c8c8',r:12},pats:[['dash','aim'],['dash','dash','ring'],['dash','burst']],taunts:['Фейк!','Настоящий Кукоцкий тут один.','Штанга! Таран!']}),
    st('polkovnik','Полковник-бот','a3_bot-polkovnik',44,{stageT:'ПОЛКОВНИК-БОТ',say:['Полковник-бот','Пятнадцать суток! Всем!'],bul:{col:'#5a7aff',r:9},pats:[['dash','aim'],['dash','rain'],['dash','burst','rain']],taunts:['Гражданин, предъявите.','Пятнадцать суток!','ВВ платит лучше.']}),
    st('rendi','Ренди-бот','a3_bot-rendi',44,{stageT:'РЕНДИ-БОТ',say:['Ренди-бот','Жопа горит? Сейчас загорится!'],bul:{img:'pr-shampur',r:14},pats:[['fire','aim'],['fire','ring'],['fire','burst','ring']],taunts:['Мангал заряжен.','Андрей, где мой гриль?','Шампуры — лазерные!']}),
    st('kashtan','Каштан-бот','a3_bot-kashtan',44,{stageT:'КАШТАН-БОТ',say:['Каштан-бот','Бум. Бум. Бум.'],bul:{col:'#e0644c',r:10},rainBul:{col:'#e0644c'},pats:[['rain','rain'],['rain','ring'],['rain','burst','ring']],taunts:['Бум.','Бум. Шучу. Пока.','Шеф теперь один.']}),
    st('meha','МЕХА-СОВЕТ','a3_boss-meha',110,{stageT:'МЕХА-СОВЕТ',say:['МЕХА-СОВЕТ','ПЕДСОВЕТ ОБЪЯВЛЯЕТСЯ ОТКРЫТЫМ.'],bul:{col:'#ff8a70',r:11},rainBul:{col:'#e0644c'},pats:[['aim','rain','dash'],['fire','rain','ring','dash'],['burst','rain','ring','dash','fire']],taunts:['ВЫ ОТЧИСЛЕНЫ.','ПЯТНАДЦАТЬ СУТОК. ФЕЙК. БУМ.','СТОЛИЦА ЗИМБАБВЕ — ХАРАРЕ. А ВЫ — ТРУПЫ.']})];
  fight3(Object.assign({title:'Педсовет',arena:'a3_arv-pedsovet',hp:8,teamAll:1,layers:1,cash:500,stages:ST,
    adds:['giena','bab'],add:{giena:foe('a1_giena',{tint:T.glitch,n:'Гиена-отличница',spd:.12}),bab:babka({tint:T.glitch,n:'Кибер-бабка совета'})},addBul:{col:'#ff8a70'},
    waves:[{n:4,t:'ПЕДСОВЕТ',say:['Е.А.-бот','Андрей. К доске.']}],bossAdds:1,
    onStart:G=>layers(G,'a1_o-parta',2),
    onAttack(G,b,p){ if(b.key==='polkovnik'&&p==='dash'&&Math.random()<.5){ G.me.slow=1.6; ARC3.pop(G,G.me.x,G.me.y-G.me.h*1.1,'15 СУТОК','#5a7aff'); }
      if(b.key==='rendi'&&p==='fire'){ G.me.burn=3; ARC3.pop(G,G.me.x,G.me.y-G.me.h*1.1,'ЖОПА ГОРИТ','#ff7a2a'); }
      if(b.key==='yuriy'&&has('danya')&&Math.random()<.3) ARC3.say(G,pick3(['Юрий-бот','Даня']),'Фейк!'); },
    onTick(G){ G.cfg.bossSpeed=G.me&&G.me.id==='andrey'?1.35:1; },
    intro:[['Андрей','Они бьют по мне в первую очередь. Держите меня сзади, я ценный.']],
    ouch:['ДВА!','ФЕЙК!','БУМ!','15 СУТОК!'],loseLine:'Педсовет постановил: отчислить. Посмертно.'},ST[0]),next); });
S2(()=>{ const s=s3(); s.a2=s.a2||{w:{},order:[]}; s.a2.ped=1; saveST(); sc3('s3-pedsovet-roboty',T3.p_win); });
S2(()=>sc3('s3-most-gigachad',T3.most,{trans:'Мост'}));
S2(()=>sc3('s3-most-tishina',T3.most_tishina,{go:()=>{ const s=s3(); s.dead.gigachad=1; saveST(); toHub(); }}));

/* ══ 2.7.4 Лебедько (секрет) ══ */
L('s3-lebedko');
S2(()=>sc3('s3-lebedko-loft',T3.l_vhod,{trans:'Студия. Без записи не входить',btn:'Защищайся'}));
S2(()=>fight3({title:'Тайная студия',arena:'a3_arv-studiya-lebedko',boss:'lebedko',bossName:'Артемий Лебедько',bossImg:'a3_boss-lebedko',bossHpU:105,hp:7,teamAll:1,layers:1,noObs:1,cash:600,
  adds:['stazh'],add:{stazh:foe('a1_kurer',{tint:T.glitch,n:'Стажёр в Comic Sans',hp:3,shoot:2.6})},addBul:{img:'a1_o-font',r:12},
  waves:[{n:4,t:'СТАЖЁРЫ',say:['Артемий Лебедько','Стажёры! Покажите ему, как не надо!']}],bossAdds:2,
  bul:{img:'a1_o-font',r:13},rainBul:{col:'#e0644c'},
  pats:[['aim','ring'],['aim','rain','summon'],['burst','rain','ring','dash']],
  onStart:G=>layers(G,'a1_o-stolik',3),
  onPhase(G,b,ph){ if(ph===2){ ARC3.flash(G,'КЕГЛЬ ГОВНО','#e0644c'); ARC3.say(G,'Артемий Лебедько','Кегль говно! Интерлиньяж — говно! Ты — почти говно!'); }
    else { ARC3.flash(G,'COMIC SANS','#e0644c'); ARC3.say(G,'Артемий Лебедько','Всё. Я включаю Comic Sans. Ты сам этого хотел.'); } },
  intro:[['Артемий Лебедько','Защищай макет. Слоями. Если умеешь.']],
  taunts:['Это что, Comic Sans?','Отступы как у школьника.','Кегль говно.','Шрифт как у ларька в девяносто седьмом.','Десять лет — и всё в Comic Sans.'],
  ouch:['КЕГЛЬ!','ГОВНО!','ОТСТУП!'],loseLine:'Тебя перечеркнули красным маркером.'},next));
S2(()=>sc3('s3-lebedko-loft',T3.l_win,{go:()=>{ const s=s3(); s.lebDone=1; s.cert=1; saveST(); toast2('Ульта «Выделить всё»','сертификат: не говно (почти)',2600); toHub(); }}));

/* ══ 2.8–2.10 Экспорт, М.А.К.С., дверь ══ */
L('s3-eksport');
S2(()=>sc3('s3-eksport-90',T3.e_eksport));
S2(()=>sc3('s3-maks-vpolzaet',T3.e_maks,{btn:'Держаться'}));
S2(()=>fight3({title:'М.А.К.С.',arena:'a3_arv-maks',teamAll:1,hp:8,survive:50,survMax:9,survRate:1.6,noObs:1,cash:400,
  adds:['gb','gd'],add:{gb:babka({tint:T.glitch,n:'Глитч-бабка',spd:.1}),gd:foe('a1_himiya',{tint:T.glitch,n:'Стёртый',hp:4,shoot:2.4})},addBul:{col:'#ff2a2a'},
  survLabel:k=>'Выгрузка: '+(90+k*9).toFixed(0)+'%',winFlash:'99%',
  onTick(G,dt){ const a=field(), k=Math.min(1,(G.surv||0)/50); G.shr=.04+k*.24; const me=G.me, x0=a.x+a.w*G.shr*.5, x1=a.x+a.w*(1-G.shr*.5), y0=a.y+a.h*G.shr*.6, y1=a.y+a.h*(1-G.shr*.25);
    if(me.x<x0||me.x>x1||me.y<y0||me.y>y1){ G.outT=(G.outT||0)+dt; if(G.outT>.6){ G.outT=0; ARC3.hurt(G,1); ARC3.pop(G,me.x,me.y-me.h,'СТЁРТО','#ff2a2a'); } } else G.outT=0;
    G.mt=(G.mt==null?5:G.mt)-dt; if(G.mt<=0){ G.mt=4; for(let i=0;i<6;i++){ const x=x0+Math.random()*(x1-x0), y=y0+Math.random()*(y1-y0); G.marks.push({x,y,t:1.1,r:ARC3.U()*.05,o:{col:'#ff2a2a'}}); } if(Math.random()<.5) ARC3.say(G,'М.А.К.С.',pick3(['Звонка не было.','Сотри себя сам, Фигма.','Красная ручка уже у меня.'])); } },
  onDraw(G,cx){ const a=field(), s=G.shr||0; const x0=a.w*s*.5, y0=a.h*s*.6, y1=a.h*s*.25; cx.save(); cx.fillStyle='rgba(8,8,10,.92)';
    cx.fillRect(a.x,a.y,x0,a.h); cx.fillRect(a.x+a.w-x0,a.y,x0,a.h); cx.fillRect(a.x,a.y,a.w,y0); cx.fillRect(a.x,a.y+a.h-y1,a.w,y1);
    cx.strokeStyle='rgba(255,40,40,.8)'; cx.lineWidth=2; cx.setLineDash([10,6]); cx.strokeRect(a.x+x0,a.y+y0,a.w-2*x0,a.h-y0-y1); cx.restore(); },
  intro:[['Доктор Стрёмная','Края стираются! Держись в центре! Победить его нельзя, только дождаться выгрузки!']],
  ouch:['СТЁРТО!','ДВА!','ГЛИТЧ!'],loseLine:'Тебя стёрли. Остался пустой квадратик.'},next));
S2(()=>sc3('s3-maks-vpolzaet',T3.e_maks_win,{btn:'Держать дверь'}));
S2(()=>{ const s=s3(); const props=['nastya','mehanik','milf','pol','zhenya','lm','abend'].filter(k=>s.allies[k]).length;
  mg3({type:'dver',title:'Удержать дверь',props,noGrade:1,tip:'Тапай по трещинам, тащи мебель к двери'},r=>{ s.a2=s.a2||{w:{},order:[]}; s.a2.door=r.win?'ok':'fail'; saveST(); next(); }); });
S2(()=>{ const s=s3();
  if(s.a2.door==='ok'){ sc3('s3-eksport-90',T3.e_dver_ok,{go:()=>goLabel('s3-akt3')}); return; }
  const C=['seryoga','misha','senya'].filter(k=>has(k)).concat(['mehanik','milf','pol','abend'].filter(k=>s.allies[k])).concat(has('artyom')?['artyom']:[]);
  if(!C.length){ sc3('s3-eksport-90',T3.e_dver_ok,{go:()=>goLabel('s3-akt3')}); return; }
  const NM={seryoga:'Серёга',misha:'Миша',senya:'Сеня',mehanik:'Механик-Базуки',milf:'Милф Хантер',pol:'Пол МС',abend:'Абендштерн',artyom:'Артём'};
  const pickD=k=>{ s.dead[k]=1; s.doorFriend=k; s.team=s.team.filter(x=>x!==k); if(s.allies[k]) s.allies[k]=0; saveST(); memo(NM[k]+' остался у двери.');
    const fr={seryoga:'s3-dver-seryoga',misha:'s3-dver-misha',senya:'s3-dver-senya'}[k]||'s3-maks-vpolzaet';
    sc3(fr,[T3.e_dver_last[k]].concat(T3.e_dver_zakryl),{go:()=>goLabel('s3-akt3')}); };
  sc3('s3-maks-vpolzaet',T3.e_dver_fail.concat([T3.e_dver_kto]),{choices:C.slice(0,4).map((k,i)=>({t:NM[k],alt:i%2,go:()=>pickD(k)})),timer:10}); });

})();
