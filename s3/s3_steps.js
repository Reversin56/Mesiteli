/* ══════════ СЕРИЯ 3: шаги. Пролог и акт 1 ══════════
   Шаги дописываются в общий STEPS после второй серии. Метки s3-* для сейва и прыжков (#s3=метка). */
(function(){
const s3=()=>S3();
const babka=(o)=>Object.assign({img:'a3_e-kiber-babka',hp:3,spd:.09,h:.17},o||{});
const T={shock:'hue-rotate(170deg) saturate(1.4)',trans:'hue-rotate(290deg) saturate(1.3)',nurse:'saturate(.2) brightness(1.25)',fan:'hue-rotate(40deg) saturate(1.6)',gold:'sepia(.8) saturate(2.2) brightness(1.05)'};
const toMap=()=>goLabel('s3-karta');

/* ══ «Ранее в Месителях» и заставка ══ */
L('s3-start');
S2(()=>{ pills3(false); a1mood(true); dopros3(next); });

/* ══ Пролог ══ */
L('s3-prolog');
S2(()=>{ a1mood(false); chain3([
  ['s3-son-horosho',T3.son_horosho,{trans:'Сон'}],
  ['s3-son-koshmar',T3.son_koshmar],
  ['s3-t-dacha',T3.son_pusto,{btn:'Проснуться'}]
],()=>{ a1mood(true); chain3([
  ['s3-t-pyl',T3.p_fizkab,{trans:'Физкабинет. Сколько-то лет спустя'}],
  ['s3-fizkab-prosnulsya',T3.p_phone,{overlay:ovPhone()}],
  ['s3-fizkab-prosnulsya',T3.p_doska],
  ['s3-okno-belyaevo',T3.p_okno]
],next); }); });
S2(()=>titry3(next));
S2(()=>sc3('s3-fizkab-prosnulsya',T3.p_tv,{overlay:ovTV('s3-zhit-herovo-studiya')}));

/* ══ Акт 1. Андрей ══ */
L('s3-akt1');
S2(()=>{ const alive=IMP3().andreyAlive;
  chain3([
    alive?['s3-fizkab-prosnulsya',T3.a_spared]:['s3-andrey-v-prostyne',T3.a_killed],
    ['s3-sdelka',T3.a_sdelka]
  ],next); });

/* рейд: выбраться из школы */
L('s3-reid');
S2(()=>sc3('s3-fizkab-prosnulsya',T3.a_reid,{btn:'Бежим'}));
S2(()=>mg3({type:'raid',bg:'mg-reid',title:'Рейд по дневникам',tip:'Тапай, когда луч смотрит в сторону.'},r=>{ if(!r.win) memo('Двойка в дневник. Бабки это запомнят.'); next(); }));

/* школьный двор: Бабка-завуч */
L('s3-dvor');
S2(()=>sc3('s3-t-tablo',[T3.a_reid_win[0]].concat(T3.a_svidetel),{btn:'Уходим'}));
S2(()=>sc3('sk-zavuch',T3.a_dvor,{trans:'Школьный двор',btn:'Драться'}));
S2(()=>fight3({title:'Школьный двор',arena:'a3_arv-shkolnyi-dvor',team:['pasha'],boss:'zavuch',bossName:'Бабка-завуч',bossImg:'a3_boss-zavuch',bossHpU:80,hp:7,
  adds:['babka','babkaS'],add:{babka:babka({spd:.09}),babkaS:babka({hp:4,spd:.07,shoot:2.6,tint:T.shock,n:'Бабка с шокером'})},addBul:BUL.tapok,
  waves:[{n:4,t:'ДЕВОЧКИ ЗАВУЧА',say:['Бабка-завуч','Девочки, двоечник без сменки! Оформляем!']},
         {n:6,t:'ЕЩЁ ДЕВОЧКИ',say:['Бабка','Фигма, ДНЕВНИК!'],on:G=>ARC3.addMate(G,'andrey','Я на тебя поставил. Не позорь ставку.')}],bossAdds:2,
  bul:BUL.dvoyka,rainBul:BUL.zakatka,
  pats:[['aim','dash'],['aim','rain','summon'],['dash','rain','ring','summon']],
  intro:[['Бабка-завуч','Фигма! Двадцать лет тебя ждала. Дневник на стол!'],['Паша','Мне похуй. Но ладно.']],
  onAttack(G,b){ if(b.ph>=2&&Math.random()<.3){ b.inv=1.4; ARC3.flash(G,'СВИСТОК','#ffe066'); ARC3.say(G,'Бабка-завуч','Свисток! Строиться! Девочки, ко мне!'); } },
  onPhase(G,b,ph){ if(ph===2){ ARC3.flash(G,'ТЕЛЕЖКА С СОЛЕНЬЯМИ','#ff8a70'); ARC3.say(G,'Бабка-завуч','Огурцы! Закатки! Ловите, ироды!'); }
    else { ARC3.flash(G,'ЗАВУЧ В ЯРОСТИ','#ff8a70'); ARC3.say(G,'Бабка-завуч','Двойка — это только начало!'); } },
  taunts:['Фигма, где сменка?','Двойка — это только начало!','Андрей, ты вообще не наш. Тебе кол.','Шокер заряжен, дневник открыт.'],
  ouch:['ШОКЕРОМ!','ДВА!','К ДИРЕКТОРУ!'],
  loseLine:'Завуч поставила тебе двойку. Шокером. В жопу.'},next));
S2(()=>sc3('sk-zavuch',T3.a_dvor_win));

/* квартира: Лариса Должина */
L('s3-dolzhina');
S2(()=>sc3('s3-dolzhina-dver',T3.a_dolzhina,{trans:'Подъезд Паши',np:()=>sc3('s3-dolzhina-dver',T3.a_dolzhina_np),btn:'Я вернусь',go:()=>sc3('s3-dolzhina-dver',T3.a_dolzhina_ok)}));

/* лавка Гены */
L('s3-gena');
S2(()=>{ const sh=IMP3().shoes==='on'?'on':'hujon'; const L2=T3.a_gena.map(l=>l==='@shoes'?T3.a_gena_shoes[sh]:l);
  sc3('s3-stena-propali',T3.a_stena,{trans:'Остановка у метро',go:()=>sc3('s3-gena-lavka',L2,{trans:'Обувной у метро'})}); });

/* ══ карта района ══ */
L('s3-karta');
S2(()=>{ const s=s3(), p=s.parts;
  /* три двойки — бабки приходят сами */
  if(s.grade<=2&&!s.raidDone){ s.raidDone=1; saveST(); goLabel('s3-reid2'); return; }
  const all=p.kod&&p.braslet&&p.vertolet;
  const items=[
    {img:'s3-zhit-herovo-studiya',t:'Больница-казино',s:'Код от главного слота',done:p.kod,doneT:'Код 2240',go:()=>goLabel('s3-h')},
    {img:'sk-stas',t:'ДК «Пенсия»',s:'VIP-браслет у Стаса Михалыча',done:p.braslet,doneT:'Браслет снят',go:()=>goLabel('s3-dk')},
    {img:'sk-drobigan',t:'Рынок бабок',s:'Транспорт до крыши казино',done:p.vertolet,doneT:'Вертолёт наш',go:()=>goLabel('s3-rynok')},
    {img:'s3-gena-lavka',t:'Обувной Гены',s:'Апгрейды за кэш',shop:1,go:()=>shop3(()=>goLabel('s3-karta'))}
  ];
  if(all) items.unshift({img:'s3-noch-pered-shturmom',t:'Ночь перед казино',s:'Всё собрано. Идём на джекпот.',big:1,go:()=>goLabel('s3-noch')});
  map3({bg:'s3-karta-belyaevo',title:all?'Всё собрано':T3.a_karta,sub:all?'Код, браслет, вертолёт. Осталось не сдохнуть.':'Код, браслет и транспорт. Порядок любой.',items});
});

/* рейд за двойки: дневник упал до двух */
L('s3-reid2');
S2(()=>sc3('sk-zavuch',['Дверь подсобки выносят с ноги. Дневник у Паши — два. Бабки пришли сами.',['Бабка','Фигма! Пересдача! Прямо здесь!'],['Андрей','Я же говорил, учись. Ну, не говорил. Но думал.']],{btn:'Драться'}));
S2(()=>fight3({title:'Пересдача',arena:'a3_arv-shkolnyi-dvor',adds:['babka','babkaS'],add:{babka:babka(),babkaS:babka({hp:4,shoot:2.4,tint:T.shock,n:'Бабка с шокером'})},addBul:BUL.tapok,
  waves:[{n:5,t:'ПЕРЕСДАЧА'},{n:7,t:'КОМИССИЯ',say:['Бабка','Комиссия! Пересдача! Шокеры наголо!']}],ouch:['ДВА!','ПЕРЕСДАЧА!'],loseLine:'Пересдача провалена. Пересдача пересдачи — тоже.'},
  ()=>{ const s=s3(); s.grade=3; saveST(); memo('Дневник: 3. Отстали. Пока.'); toMap(); }));

/* ══ больница-казино ══ */
L('s3-h');
S2(()=>sc3('s3-zhit-herovo-studiya',T3.h_vhod,{trans:'Больница Н.О. Она же казино',btn:'Решать капчу'}));
S2(()=>mg3({type:'kapcha',bg:'s3-zhit-herovo-studiya',bgv:'mg-ochered',title:'Капча',tip:'Выбери все клетки с бабками.'},()=>next()));
S2(()=>sc3('s3-zhit-herovo-studiya',T3.h_efir,{btn:'Закрыть камеру',go:()=>{ const s=s3(); s.heart=1; saveST(); sc3('s3-zhit-herovo-studiya',T3.h_efir_ok); },
  np:()=>sc3('s3-zhit-herovo-studiya',T3.h_efir_np)}));
S2(()=>sc3('s3-zhit-herovo-studiya',T3.h_okno,{btn:'В очередь'}));
S2(()=>mg3({type:'queue',bg:'mg-ochered',title:'Очередь 2.0',tip:'Свайп или тап — отпихни бабку. Синие бьют шокером.'},()=>next()));
S2(()=>fight3({title:'Процедурная',arena:'mg-ochered',adds:['nurse','nurseS','ludo'],
  add:{nurse:babka({tint:T.nurse,n:'Медбабка',spd:.1}),nurseS:babka({hp:4,tint:T.shock,shoot:2.2,n:'Медбабка с шокером'}),ludo:{hp:2,spd:.14,kind:'zig',h:.16,n:'Лудоман из палаты'}},addBul:BUL.chelyust,
  waves:[{n:4,t:'ПЕРСОНАЛ',say:['Бабка','Процедуры! Клизма или шокер, выбирай!']},{n:6,t:'ПАЛАТА ЛУДОМАНОВ',say:['Андрей','О, мои люди. Мужики, вы за кого?']},{n:8,t:'ВЕСЬ ПЕРСОНАЛ',say:['Доктор Стрёмная','Драка в процедурной — это норма!']}],
  intro:[['Бабка','Персонал — это мы. Знакомьтесь.']],
  ouch:['КЛИЗМОЙ!','ПРОЦЕДУРА!','УКОЛ!'],loseLine:'Тебя вылечили. Насмерть. Это норма.'},next));
S2(()=>sc3('s3-zhit-herovo-studiya',T3.h_kod,{go:()=>{ const s=s3(); s.parts.kod=1; saveST(); toMap(); }}));

/* ══ ДК: Стас Михалыч ══ */
L('s3-dk');
S2(()=>sc3('sk-stas',T3.dk_zal,{trans:'ДК «Пенсия». Концерт',btn:'На сцену'}));
S2(()=>{ const VERSE=['Для тебя, моя единственная пенсия…','Я ради тебя продал гараж и маму…','Ты моя звезда, ты мой корвалол…','Бабуля, бабуля, мы с тобой одна семья…','Рейд по дневникам — это любовь…'];
  fight3({title:'ДК «Пенсия»',arena:'a3_arv-dk-scena',boss:'stas',bossName:'Стас Михалыч',bossImg:'a3_boss-stas',bossHpU:95,hp:7,
  adds:['fan','fanS'],add:{fan:babka({tint:T.trans,n:'Бабка в трансе',spd:.08}),fanS:babka({hp:4,tint:T.fan,shoot:2.4,n:'Бабка с зажигалкой'})},addBul:BUL.tapok,
  waves:[{n:5,t:'ФАН-КЛУБ',say:['Стас Михалыч','Девочки, это для вас! Встали! Пошли!']}],bossAdds:2,
  bul:{img:'pr-shampur',r:15},rainBul:{img:'otz-lifchik',r:15},
  pats:[['aim','ring'],['aim','rain','summon'],['ring','rain','burst','summon']],
  bossNoHit:'ПОЁТ',
  bossHitOk:G=>!!G.green,
  onBoss(G,b){ G.green=0; G.vt=0; G.vi=0; },
  onTick(G,dt){ const b=G.boss; if(!b||b.hp<=0) return; G.vt=(G.vt||0)-dt;
    if(G.vt<=0){ if(G.green){ G.green=0; G.vt=b.ph>=3?3.2:4; G.vi++; ARC3.say(G,'Стас Михалыч',VERSE[G.vi%VERSE.length]); ARC3.flash(G,'КУПЛЕТ: НЕ ПРОБИТЬ','#ff7a9c'); }
      else { G.green=1; G.vt=b.ph>=3?2:2.6; ARC3.flash(G,'ПРОИГРЫШ! БЕЙ!','#9fe060'); } } },
  onDraw(G,cx){ const b=G.boss; if(!b||b.hp<=0||b.away) return; cx.save(); cx.strokeStyle=G.green?'rgba(159,224,96,.9)':'rgba(255,122,156,.7)'; cx.lineWidth=4; cx.setLineDash(G.green?[]:[8,6]);
    cx.beginPath(); cx.ellipse(b.x,b.y-b.h*.45,b.h*.42,b.h*.62,0,0,7); cx.stroke(); cx.restore(); },
  onPhase(G,b,ph){ if(ph===2){ ARC3.flash(G,'МЕДЛЯК','#ff7a9c'); ARC3.say(G,'Стас Михалыч','Медляк для двоечников! Бабули, обнимите их! Крепко!'); }
    else { ARC3.flash(G,'НА БИС','#ff7a9c'); ARC3.say(G,'Стас Михалыч','На бис! На бис, блять! Я не уйду со сцены!'); } },
  intro:[['Стас Михалыч','Для тебя, моя единственная… пенсионерка…'],['Андрей','Бей, когда он не поёт. Когда поёт, он бессмертный, как его хиты.']],
  taunts:['Девочки, хлопаем!','Это не фанера, это душа!','Ты моя звезда, ты мой корвалол!','Следующая песня — про тебя, Фигма. Медленная.'],
  ouch:['ЛИФЧИКОМ!','ЗА СТАСА!','НА БИС!'],
  loseLine:'Ты лёг под медляк. Бабки плакали. От счастья.'},next); });
S2(()=>sc3('sk-stas',T3.dk_win,{btn:'Пожалеть бабку',go:()=>{ const s=s3(); s.heart=1; saveST(); sc3('sk-stas',T3.dk_win_ok,{go:()=>{ s3().parts.braslet=1; saveST(); toMap(); }}); },
  np:()=>sc3('sk-stas',T3.dk_win_np.concat(T3.dk_win_np2),{go:()=>{ s3().parts.braslet=1; saveST(); toMap(); }})}));

/* ══ Рынок: Дробиган ══ */
L('s3-rynok');
S2(()=>sc3('sk-drobigan',T3.r_vhod,{trans:'Рынок бабок. Парковка',btn:'Драться'}));
S2(()=>fight3({title:'Парковка',arena:'a3_arv-parkovka',boss:'drobigan',bossName:'Дробиган',bossImg:'a3_boss-drobigan',bossHpU:100,hp:7,
  adds:['podp','podpS'],add:{podp:babka({tint:T.gold,n:'Бабка-подписчица',spd:.1}),podpS:babka({hp:4,shoot:2.2,n:'Бабка со стримом',tint:T.fan})},addBul:BUL.tapok,
  waves:[{n:5,t:'ПОДПИСЧИЦЫ',say:['Дробиган','Бабули, лайк, подписка и в ебало им!']}],bossAdds:2,
  bul:{img:'pr-naruchniki',r:14},rainBul:{img:'pr-fishka',r:13},
  pats:[['aim','burst'],['aim','dash','burst','summon'],['burst','rain','dash','ring']],
  onPhase(G,b,ph){ if(ph===2){ ARC3.flash(G,'ГЕЛИК НА ТАРАН','#e8c25a'); ARC3.say(G,'Дробиган','Садись в гелик, бро! А, нет, гелик сам к тебе едет!'); }
    else { ARC3.flash(G,'СТРИМ ВКЛЮЧЁН','#e8c25a'); ARC3.say(G,'Дробиган','Чат, донатьте! Я его щас разъебу в прямом эфире!'); } },
  onTick(G){ const b=G.boss; if(b&&b.hp>0&&b.hp<b.max*.1){ b.hp=0; G.cfg.winFlash='СЪЕБАЛСЯ'; ARC3.say(G,'Дробиган','Я ещё вернусь, блять!'); } },
  intro:[['Дробиган','Кто без лайков — тот без зубов!'],['Андрей','Он стреляет фишками. Моими. Это личное.']],
  taunts:['Это мой район, братва!','Сколько у тебя подписчиков? Ноль? Так и умрёшь.','Я на гелике, ты на подушке.','Бро, ты не в кадре. Ты вообще не в кадре.'],
  ouch:['ДРОБЬЮ!','ДИЗЛАЙК!','В КАДРЕ!'],
  loseLine:'Тебя сняли в сторис. Лежащим. Миллион просмотров.'},next));
S2(()=>sc3('sk-drobigan',T3.r_sbezhal,{choices:[
  {t:'Открыть багажник',go:()=>{ const s=s3(); s.allies.hasbek=1; saveST(); memo('Хасбек это запомнит.'); sc3('sk-hasbek',T3.r_hasbek,{go:next}); }},
  {t:'Валить',alt:1,go:()=>{ const s=s3(); s.allies.hasbek=0; saveST(); memo('Багажник это запомнит.'); sc3('sk-drobigan',T3.r_valim,{go:next}); }}]}));
S2(()=>sc3('sk-drobigan',T3.r_vertolet,{btn:'Взлетаем'}));
S2(()=>mg3({type:'heli',bg:'mg-vertolet-fon',title:'Угон вертолёта',tip:'Веди пальцем. Дроны, провода и реклама микрозаймов.'},()=>next()));
S2(()=>sc3('s3-noch-pered-shturmom',T3.r_vertolet_win,{go:()=>{ s3().parts.vertolet=1; saveST(); toMap(); }}));

/* ══ Ночь перед казино ══ */
L('s3-noch');
S2(()=>{ const hb=s3().allies.hasbek; const L2=T3.n_noch.flatMap(l=>l==='@hasbek'?(hb?T3.n_noch_hasbek:[]):[l]);
  sc3('s3-noch-pered-shturmom',L2,{trans:'Ночь перед казино',choices:[
    {t:'Отдать фишку',go:()=>{ s3().fishka='andrey'; saveST(); memo('Андрей это запомнит.'); sc3('s3-noch-pered-shturmom',T3.n_otdal,{go:next}); }},
    {t:'Оставить себе',alt:1,go:()=>{ s3().fishka='pasha'; saveST(); memo('Андрей это запомнит.'); sc3('s3-noch-pered-shturmom',T3.n_ostavil,{go:next}); }}]}); });

/* ══ Джекпот ══ */
L('s3-dzhekpot');
S2(()=>{ const k=s3().fishka==='pasha'?'pasha':'andrey'; const L2=T3.j_krysha.map(l=>l==='@kto'?T3.j_kto[k]:l);
  sc3('s3-dzhekpot',L2.concat(T3.j_baraban),{trans:'Казино Н.О. Крыша',btn:'Держать слот'}); });
S2(()=>fight3({title:'Джекпот',arena:'a1_arv-kazino',survive:55,survMax:9,survRate:1.5,
  adds:['babka','babkaS','podp'],add:{babka:babka({spd:.1}),babkaS:babka({hp:4,shoot:2.3,tint:T.shock,n:'Бабка с шокером'}),podp:babka({tint:T.gold,n:'Бабка-охрана',hp:5,spd:.07})},addBul:BUL.tapok,
  survLabel:(k,G)=>'Барабаны: '+Math.round(k*100)+'%',winFlash:'ДЖЕКПОТ',
  onTick(G,dt){ G.snT=(G.snT==null?6:G.snT)-dt; if(G.snT<=0){ G.snT=5.5; const a=ARC3.field(); const x=a.x+a.w*(.15+Math.random()*.7), y=a.y+a.h*(.35+Math.random()*.6);
      G.marks.push({x,y,t:1.2,r:ARC3.U()*.06,o:{img:'pr-fishka',r:14}}); if(Math.random()<.4) ARC3.say(G,'Дробиган','Я же говорил, вернусь! С крыши, сука!'); } },
  intro:[['Андрей','Держим слот, пока крутятся барабаны! Красные круги — Дробиган с крыши. Не стой там.']],
  ouch:['ТАПКОМ!','ОХРАНА!','ДРОБЬЮ!'],loseLine:'Бабки вынесли вас из казино. Без выигрыша. Как и всех.'},next));
S2(()=>sc3('s3-dzhekpot',T3.j_vhod,{btn:'Дальше'}));

})();
