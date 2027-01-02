"use strict";
(() => {
const C=window.LJ2_CONTENT, PILOT=!!C.pilot, K=PILOT?"learning-journey:pilot:v2:attempts":"learning-journey:prototype:v2:synthetic", SC=PILOT?"lj2-pilot-backup/v1":"lj2-demo-backup/v1", HK="learning-journey:pilot:v2:history", app=document.querySelector("#app"), q=s=>document.querySelector(s);
const el=(tag,txt,cls)=>{let n=document.createElement(tag);if(txt!=null)n.textContent=txt;if(cls)n.className=cls;return n};
const add=(parent,...nodes)=>{parent.append(...nodes);return parent};
const btn=(txt,fn,cls)=>{let b=el("button",txt,cls);b.type="button";b.onclick=fn;return b};
const link=(txt,href,cls)=>{let a=el("a",txt,cls);a.href="#"+href;return a};
const now=()=>new Date().toISOString(), clone=x=>JSON.parse(JSON.stringify(x));
const fresh=()=>({schema:SC,synthetic:!PILOT,lessons:{},favorites:[],liked:[]});
let state=fresh(), storageOK=true, language="ru", timer;
function notice(t){q("#notice").textContent=t;clearTimeout(timer);timer=setTimeout(()=>q("#notice").textContent="",4500)}
try{let raw=localStorage.getItem(K);if(raw){const parsed=JSON.parse(raw);if(PILOT){if(parsed.schema!==SC||parsed.synthetic!==false||!parsed.lessons||!Array.isArray(parsed.favorites)||!Array.isArray(parsed.liked))throw Error("Invalid saved state")}else if(!valid(parsed))throw Error("Invalid saved state");state=parsed}}catch(e){storageOK=false;notice("Хранилище недоступно или повреждено. Исходные данные не перезаписываются.")}
function save(){if(!storageOK)return;try{localStorage.setItem(K,JSON.stringify(state))}catch(e){storageOK=false;notice("Не удалось сохранить. Скачай резервную копию.")}}
function valid(x){if(!x||x.schema!==SC||x.synthetic!==!PILOT||!x.lessons||!Array.isArray(x.favorites)||!Array.isArray(x.liked))return false;
return Object.entries(x.lessons).every(([id,o])=>{let l=C.lessons.find(z=>z.id===id);return l&&o&&Array.isArray(o.attempts)&&o.attempts.every(a=>a&&typeof a.submissionId==="string"&&(a.contentVersion===l.version||Object.hasOwn(l.previousVersions||{},a.contentVersion))&&Number.isInteger(a.pos)&&a.pos>=0&&a.pos<=(l.previousVersions?.[a.contentVersion]?.steps||l.steps).length&&typeof a.startedAt==="string"&&a.tasks&&typeof a.tasks==="object"&&Object.keys(a.tasks).every(t=>(l.previousVersions?.[a.contentVersion]?.steps||l.steps).some(s=>s.id===t))&&Object.values(a.tasks).every(t=>t&&Array.isArray(t.attempts)&&typeof t.hintCount==="number")&&(!a.finishedAt||(a.report&&a.report.synthetic===!PILOT&&a.report.submissionId===a.submissionId&&a.report.lessonId===id)))})}
const dict={"Пройдено":"Пройдзена","Меню":"Меню","Уроки":"Урокі","Работа над ошибками":"Праца над памылкамі","Справочник":"Даведнік","Интересное":"Цікавае","Назад":"Назад","Далее":"Далей","Начать":"Пачаць","Продолжить":"Працягнуць","Завершить":"Завяршыць","Скачать отчёт":"Спампаваць справаздачу","Новая попытка":"Новая спроба","Пропустить":"Прапусціць","Подсказка":"Падказка","Дополнительное объяснение":"Дадатковае тлумачэнне","Запиши в тетради":"Запішы ў сшытак","Выполнено в тетради":"Выканана ў сшытку","Насколько уверен в ответе?":"Наколькі ўпэўнена ў адказе?","Уверена":"Упэўнена","Не совсем":"Не зусім","Не уверена":"Не ўпэўнена","Как выполнялось задание?":"Як выконвалася заданне?","Самостоятельно":"Самастойна","С подсказкой":"З падказкай","С помощью":"З дапамогай","Насколько понятна тема?":"Наколькі зразумелая тэма?","Понятна":"Зразумелая","Есть вопросы":"Ёсць пытанні","Пока сложно":"Пакуль складана","Урок завершён":"Урок завершаны","Ответы сохранены.":"Адказы захаваны.","На проверку":"На праверку","Завершено":"Завершана","Поиск":"Пошук","В избранное":"У абранае","Из избранного":"З абранага","Понравилось":"Спадабалася","Развернуть":"Разгарнуць","Выбери":"Выберы","Запиши ответ":"Запішы адказ","Подтвердить завершение":"Пацвердзіць завяршэнне"};
const tr=t=>language==="be"?(dict[t]||t):t;
const subject=id=>C.subjects.find(s=>s.id===id), lesson=id=>C.lessons.find(l=>l.id===id);
// Presentation-only numbering; the stable lesson ID remains the report/storage key.
const lessonTitle=l=>{const n=l.type==="Урок"&&l.id.match(/^(?:CHM|PHY|RUS|BEL|ALG|GEO)-L(\d+)$/);return n?"Урок "+Number(n[1])+". "+l.title:l.title};
let history={schema:"learning-journey-private-migration/v1",records:[],reviews:[],schedule:[],archiveCompletions:[]};
const initialLessons=C.lessons.slice(), initialRefs=C.reference.slice();
function installReviews(){
 C.lessons=initialLessons.slice();C.reference=initialRefs.slice();
 const reviews=new Map((C.publishedReviews||[]).map(r=>[r.subject+":"+r.lessonId,r]));
 for(const r of history.reviews)reviews.set(r.subject+":"+r.lessonId,r);
 for(const r of reviews.values()){
 const parentId=r.subject+"-"+r.lessonId,parent=initialLessons.find(l=>l.id===parentId&&l.subject===r.subject&&!l.archived);
 if(!parent)continue;
 const legacy=initialLessons.find(l=>l.type==="Работа над ошибками"&&l.id===parentId+" revision");
 const id=parentId+"-REV-V2";
 if(legacy){if(r.reference)C.reference.push({id:parentId+"-LEGACY-REF",subject:r.subject,lessonId:parentId,title:r.reference.title,text:Array.isArray(r.reference.notes)?r.reference.notes.join("\n"):String(r.reference.notes??"")});continue;}

 const steps=[];for(const item of r.items){const ok=item.status==="правильно";steps.push({id:"REVIEW-"+item.id,kind:"review",phase:"Разбор",title:ok?"Верно":item.status==="не оценено"?"Разберём способ решения":"Разберём ответ",text:item.question,original:String(item.answer??""),correct:String(item.correct??""),explanation:ok?"":String(item.solution??"")+" "+String(item.explanation??"")})}
 if(r.reference){const note=Array.isArray(r.reference.notes)?r.reference.notes.join("\n"):String(r.reference.notes??"");steps.push({id:"TEACHER-REF",kind:"theory",phase:"Правило",title:r.reference.title,text:note+"\n"+String(r.reference.example??""),notebook:String(r.reference.notebook??"")});C.reference.push({id:id+"-REF",subject:r.subject,lessonId:r.subject+"-"+r.lessonId,title:r.reference.title,text:note+"\n"+String(r.reference.example??"")})}
 for(const t of r.practice){steps.push({id:t.id,kind:t.id==="CHM-L002-REV03"?"notebook":"text",phase:"Закрепление",prompt:t.question,hints:t.hints??[],complex:true})}
 const base={id,parentLessonId:r.subject+"-"+r.lessonId,subject:r.subject,version:"review/v2",title:parent.title+(r.subject==="BEL"?" · замацаванне":" · закрепление"),type:"Работа над ошибками",topic:"Закрепление",steps};
 const patch=window.LJ2_PED_REV?.[id];
 const compatible=patch&&Object.entries(patch.steps).every(([key,v])=>steps.some(s=>s.id===key&&s.prompt===v.oldPrompt));
 if(compatible){const old=clone(base);const updated=steps.map(s=>{const p=patch.steps[s.id];if(!p)return s;const {oldPrompt,...next}=p;return {...s,...next}});C.lessons.push({...base,version:patch.version,steps:updated,previousVersions:{"review/v2":old}})}else C.lessons.push(base);
 }
}
function validHistory(h){if(!h||h.schema!=="learning-journey-private-migration/v1"||!Array.isArray(h.records)||!Array.isArray(h.reviews)||!Array.isArray(h.schedule)||!Array.isArray(h.archiveCompletions))return false;
if(h.records.length>2000||h.reviews.length>100||h.schedule.length>500||new Set(h.records.map(x=>x?.submissionId)).size!==h.records.length||new Set(h.reviews.map(x=>x?.reviewId)).size!==h.reviews.length)return false;
return h.records.every(r=>{if(!r||typeof r.submissionId!=="string"||typeof r.sourceRaw!=="string"||!initialLessons.some(l=>l.id===r.lessonId&&l.subject===r.subject)||r.completion!=="submitted")return false;try{return JSON.parse(r.sourceRaw).submissionId===r.submissionId}catch{return false}})&&h.reviews.every(r=>r&&r.schema==="learning-journey-review/v2"&&initialLessons.some(l=>l.subject===r.subject&&l.id===r.subject+"-"+r.lessonId&&!l.archived)&&typeof r.reviewId==="string"&&Array.isArray(r.items)&&Array.isArray(r.practice)&&r.items.every(i=>i&&typeof i.id==="string"&&typeof i.question==="string")&&r.practice.every(i=>i&&typeof i.id==="string"&&typeof i.question==="string")&&h.records.some(x=>x.submissionId===r.submissionId))&&h.schedule.every(x=>x&&/^\d{4}-\d{2}-\d{2}$/.test(x.date)&&initialLessons.some(l=>l.id===x.lessonId))&&h.archiveCompletions.every(x=>x&&typeof x.id==="string");
}
if(PILOT){try{let raw=localStorage.getItem(HK);if(raw){const h=JSON.parse(raw);if(!validHistory(h))throw Error();history=h}installReviews();if(!valid(state)){storageOK=false;notice("Хранилище попыток требует восстановления.");}}catch{notice("Не удалось прочитать локальную учебную историю.")}}
const versionedLesson=(l,a)=>{const prev=a&&l.previousVersions?.[a.contentVersion];return prev?(prev.id===l.id?{...prev,version:a.contentVersion}:{...l,...prev,version:a.contentVersion}):l};
const attempts=l=>state.lessons[l.id]?.attempts||[], last=l=>attempts(l).at(-1), historical=l=>history.records.filter(r=>r.lessonId===l.id), confirmed=l=>PILOT&&(C.confirmedCompleted||[]).includes(l.id), done=l=>attempts(l).some(a=>a.finishedAt)||(PILOT&&historical(l).length>0)||confirmed(l);
function lessonStatus(l){const completed=done(l);return el("span",completed?"✓ "+tr("Пройдено"):last(l)?tr("Продолжить"):tr("Начать"),"status"+(completed?" status-done":""))}
function importHistory(incoming){if(!validHistory(incoming))throw Error("Некорректный файл учебной истории.");let next=clone(history);
for(const [field,key] of [["records","submissionId"],["reviews","reviewId"],["archiveCompletions","id"]])for(const x of incoming[field]){let existing=next[field].find(v=>v[key]===x[key]);if(existing){if(JSON.stringify(existing)!==JSON.stringify(x))throw Error("Конфликт идентификаторов. История не изменена.")}else next[field].push(x)}
for(const x of incoming.schedule)if(!next.schedule.some(v=>v.date===x.date&&v.lessonId===x.lessonId))next.schedule.push(x);
if(!validHistory(next))throw Error("История не прошла проверку.");
// Test review version compatibility before committing imported history. Existing attempts must retain exactly their instructional snapshot.
const before=history, snapshots=Object.entries(state.lessons).flatMap(([id,o])=>(o.attempts||[]).map(a=>({id,a,steps:JSON.stringify(versionedLesson(lesson(id),a).steps)})));
try{history=next;installReviews();if(!valid(state)||snapshots.some(({id,a,steps})=>!lesson(id)||JSON.stringify(versionedLesson(lesson(id),a).steps)!==steps))throw Error("Импорт меняет версию уже начатой работы. История не изменена; обратись к преподавателю.");localStorage.setItem(HK,JSON.stringify(next));}
catch(e){history=before;installReviews();throw e;}
render();notice("История загружена на это устройство.");
}
function newAttempt(l){const a={submissionId:(PILOT?"":"DEMO-")+(crypto.randomUUID?.()||Date.now()+"-"+Math.random().toString(36).slice(2)),contentVersion:l.version,startedAt:now(),finishedAt:null,pos:0,tasks:{},feedback:null,report:null};(state.lessons[l.id]??={attempts:[]}).attempts.push(a);save();return a}
function task(a,s){return a.tasks[s.id]??={answer:null,status:"unanswered",attempts:[],hintCount:0,confidence:null,independence:null}}
function record(t,v,status="answered"){if(JSON.stringify(t.answer)!==JSON.stringify(v)||t.status!==status){t.answer=clone(v);t.status=status;t.attempts.push({answer:clone(v),status,at:now()});save()}}
function theme(s){language=s?.lang||"ru";document.documentElement.lang=language;for(let [k,v] of Object.entries({"--bg":s?.bg||"#fcf0f5","--accent":s?.accent||"#80536a","--soft":s?.color||"#f4dce7"}))document.documentElement.style.setProperty(k,v);q("#brand").textContent=s?.name||"Learning Journey";q("#back").textContent="← "+tr("Меню");q("#back").href="#home"}
const headline=t=>app.append(el("h1",t));
function home(){headline("Learning Journey");let actions=el("div",null,"home-actions");add(actions,link("Расписание","schedule","button primary"),link("Мой прогресс","progress","button"));app.append(actions);let grid=el("div",null,"subjects");for(let s of C.subjects){let a=link(null,"subject/"+s.id,"subject");a.style.setProperty("--s",s.color);add(a,el("span",s.icon,"symbol"),el("span",s.name));grid.append(a)}app.append(grid)}
function monday(d=new Date()){let x=new Date(d);x.setHours(12,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x}
const dateKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
function schedule(){headline("Расписание");const m=monday(), today=dateKey(new Date()), fmt=new Intl.DateTimeFormat("ru",{weekday:"long",day:"numeric",month:"long"});let plan=[["DEMO-CHM-01","DEMO-RUS-01"],["DEMO-PHY-01"],["DEMO-BEL-01","DEMO-ALG-01"],["DEMO-GEO-01"],["DEMO-CHM-R01"],[],[]];for(let i=0;i<7;i++){let d=new Date(m);d.setDate(m.getDate()+i);let cur=dateKey(d)===today, box=el("section",null,"day"+(cur?" today":"")), h=el("h2",fmt.format(d));if(cur)h.append(el("span","Сегодня","step-tag"));box.append(h);let assigned=PILOT?history.schedule.filter(x=>x.date===dateKey(d)&&x.lessonId!=="ALG-D01").map(x=>x.lessonId):plan[i];if(!assigned.length)box.append(el("p",PILOT?"Занятия не назначены":"Свободный день","muted"));for(let id of assigned){let l=lesson(id),s=subject(l.subject),a=link(null,"lesson/"+id,"assignment");a.style.setProperty("--s",s.color);if(done(l))a.classList.add("assignment-done");let label=el("div");add(label,el("span",s.name+" · "+l.type),el("strong",lessonTitle(l)));add(a,label,lessonStatus(l));box.append(a)}app.append(box)}}
function progress(){headline("Мой прогресс");let ls=C.lessons.filter(l=>l.type==="Урок"&&done(l)), n=ls.length, stats=el("div",null,"stats");let current=ls.filter(l=>attempts(l).some(a=>a.finishedAt&&new Date(a.finishedAt)>=monday())||historical(l).some(a=>a.finishedAt&&new Date(a.finishedAt)>=monday()));for(let [v,t] of (PILOT&&C.confirmedCompleted?.length?[[n,"Завершено уроков"]]:[[n,"Завершено уроков"],[current.length,"На этой неделе"]])){let box=el("div",null,"stat");add(box,el("strong",v),el("span",t));stats.append(box)}app.append(stats);if(PILOT){const d=C.lessons.filter(l=>l.archived&&done(l));if(d.length){let archive=el("details",null,"panel");archive.append(el("summary","Завершённые диагностики · "+d.length));for(const l of d)archive.append(el("p",subject(l.subject).name+" · ✓ Пройдено"));app.append(archive)}}for(let s of C.subjects){let box=el("section",null,"panel"), total=C.lessons.filter(l=>l.subject===s.id&&!l.archived&&l.type==="Урок"), count=total.filter(done).length, b=el("div",null,"bar"), f=el("span");if(!total.length)continue;f.style.width=(100*count/Math.max(1,total.length))+"%";b.append(f);add(box,el("h2",s.name),el("p",count+" из "+total.length+" уроков","muted"),b);app.append(box)}}
function subMenu(s){headline(s.name);let normal=C.lessons.filter(l=>l.subject===s.id&&!l.archived&&l.type!=="Работа над ошибками"), rev=C.lessons.filter(l=>l.subject===s.id&&l.type==="Работа над ошибками"&&!l.archived);for(let [label,r,ok] of [["Уроки","list",normal.length],["Работа над ошибками","revision",rev.length],["Справочник","reference",C.reference.some(x=>x.subject===s.id&&(!PILOT||!x.lessonId||done(lesson(x.lessonId))))],["Интересное","extras",C.extras.some(x=>x.subject===s.id)]])if(ok)app.append(link(tr(label)+"  ›",r+"/"+s.id,"nav-card"));if(!normal.length&&!rev.length&&!C.reference.some(x=>x.subject===s.id&&(!PILOT||!x.lessonId||done(lesson(x.lessonId)))))app.append(el("p",language==="be"?"Новых заняткаў пакуль няма.":"Новых занятий пока нет.","muted"))}
function list(s,rev){headline(tr(rev?"Работа над ошибками":"Уроки"));const rows=C.lessons.filter(l=>l.subject===s.id&&!l.archived&&(rev?l.type==="Работа над ошибками":l.type!=="Работа над ошибками"));for(const completed of [false,true]){const group=rows.filter(l=>done(l)===completed);if(!group.length)continue;if(completed&&!rev)app.append(el("h2",tr("Пройденные уроки")));for(const l of group){let box=el("article",null,"lesson-card"+(completed?" lesson-card-done":"")),a=link(null,(completed?"archive/":"lesson/")+l.id);add(a,el("strong",lessonTitle(l)),lessonStatus(l));add(box,a,el("span",l.topic,"topic"));if(completed&&last(l)&&!last(l).finishedAt)box.append(link(tr("Продолжить"),"lesson/"+l.id,"button"));app.append(box)}}}

function visual(kind){let box=el("div",null,"figure");if(kind==="molecule"){let r=el("div",null,"atoms");add(r,el("span","H","atom"),el("span",null,"bond"),el("span","O","atom o"),el("span",null,"bond"),el("span","H","atom"));add(box,r,el("strong","H₂O"),el("p","2 H + 1 O"))}else if(kind==="speed"){
box.classList.add("speed-model");
const title=el("h3","Попробуй изменить время"), description=el("p","Велосипедист всегда проезжает 20 м. Разделим путь на равные отрезки — по одному на каждую секунду."), track=el("div",null,"speed-track"), labels=el("div",null,"speed-track-labels"), time=el("output",null,"speed-time"), calc=el("strong",null,"speed-calc"), result=el("p",null,"speed-result"), range=el("input");
add(labels,el("span","0 м"),el("span","20 м"));range.type="range";range.min=2;range.max=10;range.step=1;range.value=4;range.setAttribute("aria-label","Время движения в секундах");range.id="speed-time";
const label=el("label","Время движения");label.htmlFor=range.id;const controls=el("div",null,"speed-controls");add(controls,label,time);result.setAttribute("aria-live","polite");calc.setAttribute("aria-live","polite");
function update(){const seconds=Number(range.value),v=20/seconds,display=new Intl.NumberFormat("ru",{maximumFractionDigits:2}).format(v), exact=Number.isInteger(20/seconds*100),eq=exact?" = ":" ≈ ";time.textContent=seconds+" с";track.replaceChildren();track.style.gridTemplateColumns="repeat("+seconds+", minmax(0,1fr))";for(let i=0;i<seconds;i++){let segment=el("span",null,"speed-segment");segment.setAttribute("aria-hidden","true");track.append(segment)}track.setAttribute("role","img");track.setAttribute("aria-label","Путь 20 м. Число равных отрезков: "+seconds+". За секунду: "+display+" м");calc.textContent="20 м ÷ "+seconds+" с"+eq+display+" м/с";result.textContent="За одну секунду: "+(exact?"":"примерно ")+display+" м. "+(seconds<4?"Быстрее, чем в примере.":seconds>4?"Медленнее, чем в примере.":"Та же скорость, что в примере.")}range.oninput=update;update();
add(box,title,description,track,labels,controls,range,calc,result)
}else if(kind==="ohm-lab"){const title=el("h3","Виртуальная лаборатория"),u=el("input"),r=el("input"),k=el("input"),value=el("strong"),lamp=el("div",null,"ohm-lamp");for(const [control,name,v] of [[u,"Напряжение U",6],[r,"Сопротивление R",4]]){control.type="range";control.min=1;control.max=12;control.value=v;control.setAttribute("aria-label",name)}k.type="checkbox";k.checked=true;let ul=el("label"),rl=el("label"),kl=el("label",null,"choice");add(kl,k,el("span","Ключ замкнут"));function update(){ul.textContent="Напряжение U: "+u.value+" В";rl.textContent="Сопротивление R: "+r.value+" Ом";let i=k.checked?Number(u.value)/Number(r.value):0;value.textContent="Сила тока I = "+new Intl.NumberFormat("ru",{maximumFractionDigits:2}).format(i)+" А";lamp.style.background=k.checked?"rgba(255,195,58,"+Math.min(1,.15+i/5)+")":"#d4d4d4";lamp.textContent=k.checked?"Лампа горит":"Лампа не горит"}u.oninput=r.oninput=k.onchange=update;update();add(box,title,ul,u,rl,r,kl,lamp,value,el("p","Условная модель: при замкнутой цепи I = U/R, при разомкнутой I = 0."))}
else if(kind==="chemical-models"){let title=el("h3","Модель состава вещества"),select=el("select"),count=el("input"),row=el("div",null,"atoms"),result=el("p");const models={"O":[["O",1]],"O₂":[["O",2]],"O₃":[["O",3]],"H₂O":[["H",2],["O",1]],"NH₃":[["N",1],["H",3]],"CH₄":[["C",1],["H",4]]};for(let k of Object.keys(models))select.append(el("option",k));select.setAttribute("aria-label","Формула");count.type="range";count.min=1;count.max=5;count.value=1;count.setAttribute("aria-label","Коэффициент");function upd(){row.replaceChildren();let n=Number(count.value),m=models[select.value],total=0;for(let i=0;i<n;i++){let g=el("div",null,"molecule-group");for(let [sym,num] of m){total+=num;for(let j=0;j<num;j++)g.append(el("span",sym,"atom "+(sym==="O"?"o":"")))}row.append(g)}result.textContent="Частиц: "+n+" · атомов всего: "+total}select.onchange=count.oninput=upd;upd();add(box,title,select,el("p","Измени коэффициент"),count,row,result)}
else if(kind==="sentence"){let r=el("div",null,"row");r.style.justifyContent="center";add(r,el("strong","Ветер","block"),el("strong","шумит","block"));add(box,r,el("p","кто? что?  •  что делает?"))}else if(kind==="triangle"){let c=el("canvas"),x=c.getContext("2d");c.width=280;c.height=150;c.style.maxWidth="100%";let range=el("input"), caption=el("p");range.type="range";range.min=25;range.max=100;range.value=60;range.setAttribute("aria-label","Первый угол");function draw(){let A=Number(range.value),B=50,C=180-A-B,rad=Math.PI/180,base=190,side=base*Math.sin(B*rad)/Math.sin(C*rad),xx=45+side*Math.cos(A*rad),yy=128-side*Math.sin(A*rad);let scale=Math.min(1,110/Math.max(1,128-yy));let ax=45,bx=ax+base*scale,cx=ax+(xx-45)*scale,cy=128+(yy-128)*scale;x.clearRect(0,0,280,150);x.fillStyle="#cce9e0";x.strokeStyle="#386c67";x.lineWidth=2;x.beginPath();x.moveTo(ax,128);x.lineTo(bx,128);x.lineTo(cx,cy);x.closePath();x.fill();x.stroke();caption.textContent=A+"° + 50° + "+C+"° = 180°"}range.oninput=draw;draw();add(box,c,caption,range)}return box}
function richBlock(parent,markup){if(!markup)return;let r=el("div",null,"legacy-rich"), template=document.createElement("template");template.innerHTML=markup;r.append(template.content);parent.append(r)}
function withVisual(parent,kind){if(kind)parent.append(visual(kind))}
function formulaBlock(parent,f){if(!f)return;const card=el("section",null,"formula-card"),eq=el("div",null,"formula-equation"),frac=el("span",null,"formula-fraction");eq.setAttribute("aria-label",f.meaning);add(frac,el("span",f.numerator),el("span",f.denominator));add(eq,el("span",f.result+" ="),frac);add(card,eq,el("p",f.meaning,"formula-meaning"));let list=el("dl",null,"formula-symbols");for(let x of f.symbols){let row=el("div",null,"formula-symbol");add(row,el("dt",x.symbol),el("dd",x.name),el("dd",x.unit,"formula-unit"));list.append(row)}card.append(list);parent.append(card);if(f.example){let ex=el("section",null,"worked-example"),steps=el("ol");for(let step of f.example.steps)steps.append(el("li",step));add(ex,el("h3",f.example.title),steps,el("p",f.example.answer,"worked-answer"));parent.append(ex)}}
function references(s,extras=false){headline(tr(extras?"Интересное":"Справочник"));let data=(extras?C.extras:C.reference).filter(x=>x.subject===s.id&&(!PILOT||!x.lessonId||done(lesson(x.lessonId)))&&(extras||(!/^(Запиши в тетради|Разминка|Конспект|Виртуальная лаборатория)/i.test(x.title)&&!!briefReference(x)))), output=el("div"), search=el("input");search.type="text";search.placeholder=tr("Поиск");search.setAttribute("aria-label",tr("Поиск"));function draw(){output.replaceChildren();let key=extras?"liked":"favorites";for(let item of data.filter(x=>(x.title+" "+x.text).toLowerCase().includes(search.value.toLowerCase())).sort((a,b)=>Number(state[key].includes(b.id))-Number(state[key].includes(a.id)))){let card=el("article",null,"reference");add(card,el("h2",item.title),el("p",extras?item.text:briefReference(item)));if(extras){richBlock(card,item.rich);withVisual(card,item.visual)}else if(item.lessonId)card.append(link(tr("Открыть урок"),"archive/"+item.lessonId,"button"));card.append(btn(tr(extras?"Понравилось":state[key].includes(item.id)?"Из избранного":"В избранное"),()=>{state[key]=state[key].includes(item.id)?state[key].filter(id=>id!==item.id):[...state[key],item.id];save();draw()}));output.append(card)}}search.oninput=draw;add(app,search,output);draw()}
function radios(parent,label,options,value,change){let f=el("fieldset"), id=Math.random().toString(36).slice(2);f.append(el("legend",label));for(let o of options){let lab=el("label",null,"choice"),i=el("input");i.type="radio";i.name=id;i.value=o;i.checked=value===o;i.onchange=()=>change(o);add(lab,i,el("span",tr(o)));f.append(lab)}parent.append(f)}
function exercise(box,l,a,s){let t=task(a,s);box.append(el("h2",s.prompt));richBlock(box,s.rich);if(s.exerciseVisual)withVisual(box,s.exerciseVisual);
if(l.diagnosticDisposition&&s.kind==="notebook"){
 const options=l.diagnosticDisposition.options;
 radios(box,"Как выполнено задание?",options.map(o=>o.label),options.find(o=>o.code===(t.status==="notebook"?"notebook":t.skipReason))?.label,label=>{
  const code=options.find(o=>o.label===label).code;
  t.skipReason=code==="notebook"?null:code;
  record(t,code==="notebook"?true:null,code==="notebook"?"notebook":"skipped");save();
 });
}else if(s.kind==="choice")radios(box,tr("Выбери"),s.options,t.answer,v=>record(t,v));else if(s.kind==="notebook"){let lab=el("label",null,"choice"),i=el("input");i.type="checkbox";i.checked=t.answer===true;i.onchange=()=>record(t,i.checked,i.checked?"notebook":"unanswered");add(lab,i,el("span",(s.confirmation||tr("Выполнено в тетради"))));box.append(lab)}else if(s.kind==="match"){for(let pair of s.pairs){let label=el("label",pair,"field"),select=el("select");select.setAttribute("aria-label",pair);let zero=el("option",tr("Выбери"));zero.value="";select.append(zero);for(let o of s.options)select.append(el("option",o));select.value=t.answer?.[pair]||"";select.onchange=()=>record(t,{...(t.answer||{}),[pair]:select.value});add(box,label,select)}}else if(s.kind==="sort"){let rows=el("div");function draw(){rows.replaceChildren();let vals=Array.isArray(t.answer)?t.answer:[...s.options];vals.forEach((v,i)=>{let r=el("div",null,"sort-row");function move(delta){let copy=[...vals];[copy[i],copy[i+delta]]=[copy[i+delta],copy[i]];record(t,copy);draw()}let up=btn("↑",()=>move(-1)),down=btn("↓",()=>move(1));up.disabled=i===0;down.disabled=i===vals.length-1;up.setAttribute("aria-label",v+" выше");down.setAttribute("aria-label",v+" ниже");add(r,el("span",v),up,down);rows.append(r)});rows.append(btn("Подтвердить порядок",()=>{record(t,vals);notice("Порядок сохранён")}))}draw();box.append(rows)}else{let input=el(s.kind==="fill"?"input":"textarea");if(s.kind==="fill")input.type="text";input.placeholder=tr("Запиши ответ");input.setAttribute("aria-label",tr("Запиши ответ"));input.value=typeof t.answer==="string"?t.answer:"";input.oninput=()=>record(t,input.value,input.value.trim()?"answered":"unanswered");box.append(input)}
if(!s.final&&s.hints?.length){let h=el("div");const show=()=>{h.replaceChildren();for(let i=0;i<Math.min(t.hintCount,s.hints.length);i++)h.append(el("p",s.hints[i],"hint"));if(t.hintCount<s.hints.length)h.append(btn(tr("Подсказка"),()=>{t.hintCount++;save();show()}))};show();box.append(h)}
if(!s.final&&s.phase!=="Повторение"&&!PILOT){let ref=C.reference.find(r=>r.subject===l.subject);if(ref){let d=el("details");add(d,el("summary",tr("Справочник")),el("p",ref.text));box.append(d)}}
if(s.complex){let d=el("details");add(d,el("summary",tr("Насколько уверен в ответе?")));radios(d,tr("Насколько уверен в ответе?"),["Уверена","Не совсем","Не уверена"],t.confidence,v=>{t.confidence=v;save()});radios(d,tr("Как выполнялось задание?"),["Самостоятельно","С подсказкой","С помощью"],t.independence,v=>{t.independence=v;save()});box.append(d)}}
function exportJson(obj,name,raw=false){let url=URL.createObjectURL(new Blob([raw?obj:JSON.stringify(obj,null,2)],{type:"application/json"})),a=el("a");a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)}
function report(l,a){return {schema:PILOT?"learning-journey-report/v2":"learning-journey-prototype-report/v2",synthetic:!PILOT,subject:l.subject,lessonId:l.id,lessonKey:l.id,contentVersion:a.contentVersion,submissionId:a.submissionId,startedAt:a.startedAt,finishedAt:a.finishedAt,elapsedSeconds:Math.max(0,Math.round((Date.parse(a.finishedAt)-Date.parse(a.startedAt))/1000)),tasks:l.steps.filter(s=>!["theory","review"].includes(s.kind)).map(s=>({taskId:s.id,kind:s.kind,originalPrompt:s.prompt,...clone(task(a,s))})),feedback:l.reflection?{understanding:a.feedback,reflection:a.reflectionText||""}:a.feedback,reviewStatus:"awaiting_teacher"}}
const archiveLabels={"Пройденные уроки":"Пройдзеныя ўрокі","Материал урока":"Матэрыял урока","Теория и примеры":"Тэорыя і прыклады","Задания и ответы":"Заданні і адказы","Твой ответ":"Твой адказ","Ответ, проверенный преподавателем":"Адказ, правераны настаўнікам","Правильный ответ":"Правільны адказ","Объяснение":"Тлумачэнне","Ответ не сохранён на этом устройстве.":"Адказ не захаваны на гэтай прыладзе.","Проверка преподавателя ещё не доступна.":"Праверка настаўніка яшчэ недаступная.","Закрепление":"Замацаванне","Повторить материал":"Паўтарыць матэрыял","Начать закрепление":"Пачаць замацаванне","Открыть урок":"Адкрыць урок","Последняя завершённая попытка":"Апошняя завершаная спроба","Не выполнено":"Не выканана","Пропущено":"Прапушчана","Пройдено":"Пройдзена","Варианты ответа":"Варыянты адказу","Решение":"Рашэнне","На проверку":"На праверку"};
Object.assign(dict,archiveLabels);
const reviewParent=l=>l?.parentLessonId||(
 l?.type==="Работа над ошибками"?(l.id.endsWith(" revision")?l.id.slice(0,-9):l.id.replace(/-REV-V2$/,"")):null);
const relatedReviews=l=>C.lessons.filter(r=>r.type==="Работа над ошибками"&&reviewParent(r)===l.id);
const completedAttempt=l=>attempts(l).filter(a=>a.finishedAt).at(-1);
function archiveVersion(l){const local=completedAttempt(l);if(local)return versionedLesson(l,local);const rec=historical(l).at(-1);if(rec)try{const raw=JSON.parse(rec.sourceRaw),v=raw.contentVersion||raw.version||rec.contentVersion;if(v)return versionedLesson(l,{contentVersion:v})}catch{}return l;}
function teacherReview(l){
 const key=l.id.startsWith(l.subject+"-")?l.id.slice(l.subject.length+1):l.id;
 return [...history.reviews,...(C.publishedReviews||[])].find(r=>r.subject===l.subject&&r.lessonId===key);
}
function reviewItem(l,s){const rows=teacherReview(l)?.items||[];return rows.find(x=>x.id===s.id||x.id===l.id+"-"+s.id)}
function historyAnswer(l,s){
 const record=historical(l).at(-1);
 if(!record)return null;
 try{
  const r=JSON.parse(record.sourceRaw);
  const items=[...(Array.isArray(r.tasks)?r.tasks:[]),...(Array.isArray(r.answers)?r.answers:[]),...(Array.isArray(r.practice)?r.practice:[]),...(Array.isArray(r.final)?r.final:[])];
  const x=items.find(v=>v.id===s.id||v.taskId===s.id||v.id===l.id+"-"+s.id);
  if(!x)return null;
  if(x.skipped||x.status==="skipped")return {status:"skipped",answer:null};
  return {status:x.status||"answered",answer:x.answer??x.attempts?.at(-1)??null};
 }catch{return null}
}
function displayAnswer(v,s){if(v===true&&s.kind==="notebook")return tr("Выполнено в тетради");if(typeof v==="object"&&v!==null)return Array.isArray(v)?v.join(" → "):JSON.stringify(v);return String(v??"")}
function paragraph(parent,label,value,cls=""){if(value===null||value===undefined||value==="")return;const block=el("div",null,"archive-answer "+cls);add(block,el("strong",tr(label)),el("p",String(value)));parent.append(block)}
function theoryContent(box,s){
 if(s.title)box.append(el("h3",s.title));if(s.text)box.append(el("p",s.text));richBlock(box,s.rich);if(s.pedagogicalSupplement)box.append(el("p",s.pedagogicalSupplement,"block"));formulaBlock(box,s.formula);withVisual(box,s.visual);
 if(s.extra){let d=el("details");add(d,el("summary",tr("Дополнительное объяснение")),el("p",s.extra));box.append(d)}
 if(s.notebook)box.append(el("div",tr("Запиши в тетради")+": "+s.notebook,"block notebook"));
}
function parentTheory(parent,l,open=false){
 const steps=l.steps.filter(s=>s.kind==="theory");if(!steps.length)return;
 const group=el("details",null,"panel archive-group");group.open=open;group.append(el("summary",tr("Теория и примеры")));
 steps.forEach(s=>{const box=el("section",null,"archive-theory");theoryContent(box,s);group.append(box)});parent.append(group);
}
function readOnlyTasks(parent,l,open=true){
 const steps=l.steps.filter(s=>s.kind!=="theory"), checked=teacherReview(l), attempt=completedAttempt(l);
 if(!steps.length)return;const group=el("details",null,"panel archive-group");group.open=open;group.append(el("summary",tr("Задания и ответы")+" · "+steps.length));
 for(const s of steps){
  const box=el("section",null,"archive-task");
  if(s.kind==="review"){add(box,el("h3",s.title),el("p",s.text));paragraph(box,"Ответ, проверенный преподавателем",s.original);paragraph(box,"Правильный ответ",s.correct,"review-good");paragraph(box,"Объяснение",s.explanation);group.append(box);continue}
  const item=reviewItem(l,s), saved=attempt?.tasks?.[s.id]||historyAnswer(l,s);
  box.append(el("h3",s.prompt||item?.question||s.id));richBlock(box,s.rich);
  if(s.options?.length){const options=el("ul",null,"archive-options");s.options.forEach(o=>options.append(el("li",String(o))));box.append(options)}
  if(saved&&saved.status==="skipped")paragraph(box,"Твой ответ",tr("Пропущено"));
  else if(saved?.answer!==null&&saved?.answer!==undefined&&(!item||String(saved.answer)!==String(item.answer)))paragraph(box,item?"Последняя завершённая попытка":"Твой ответ",displayAnswer(saved.answer,s));
  if(item){
   paragraph(box,"Ответ, проверенный преподавателем",item.answer);
   if(item.status)box.append(el("p",String(item.status),"muted"));
   paragraph(box,"Правильный ответ",item.correct,"review-good");
   if(item.status!=="правильно"){paragraph(box,"Решение",item.solution);paragraph(box,"Объяснение",item.explanation);if(item.source)box.append(el("p",item.source,"muted"))}
  }else{
   if(!saved)box.append(el("p",tr("Ответ не сохранён на этом устройстве."),"muted"));
   if(l.type!=="Работа над ошибками"||s.kind!=="review")box.append(el("p",tr("Проверка преподавателя ещё не доступна."),"muted"));
  }
  group.append(box)
 }
 // Teacher tasks absent in the original rendering still remain available without inventing a mapping.
 if(checked)for(const item of checked.items.filter(i=>!steps.some(s=>reviewItem(l,s)===i))){
  const box=el("section",null,"archive-task");box.append(el("h3",item.question));paragraph(box,"Ответ, проверенный преподавателем",item.answer);box.append(el("p",item.status,"muted"));paragraph(box,"Правильный ответ",item.correct,"review-good");if(item.status!=="правильно"){paragraph(box,"Решение",item.solution);paragraph(box,"Объяснение",item.explanation)}group.append(box)
 }
 parent.append(group);
}
function archive(l){
 const current=l;l=archiveVersion(l);
 headline(lessonTitle(l));app.append(el("p","✓ "+tr("Пройдено"),"status-done"));
 const parent=lesson(reviewParent(l));if(parent)app.append(link(tr("Открыть урок"),"lesson/"+parent.id,"button"));
 for(const r of relatedReviews(l))app.append(link(tr("Работа над ошибками")+" · "+(done(r)?tr("Пройдено"):last(r)?tr("Продолжить"):tr("Начать")),"lesson/"+r.id,"button "+(done(r)?"":"primary")));
 parentTheory(app,l,true);readOnlyTasks(app,l,true);
 for(const r of relatedReviews(l).filter(done)){const box=el("details",null,"panel archive-group");box.append(el("summary",tr("Закрепление")+" · ✓ "+tr("Пройдено")));const prior=archiveVersion(r);parentTheory(box,prior,false);readOnlyTasks(box,prior,false);app.append(box)}
 const a=completedAttempt(l);if(a&&!teacherReview(l))app.append(el("p",tr("На проверку"),"muted"));if(a?.report)app.append(btn(tr("Скачать отчёт"),()=>exportJson(a.report,l.id+"-"+a.submissionId+".json")));
 if(a?.report&&l.feedbackExport)app.append(el("p",l.feedbackExport));
 for(const r of historical(l))app.append(btn(tr("Скачать отчёт"),()=>exportJson(r.sourceRaw,l.id+"-"+r.submissionId+".json",true)));
 if(!l.archived)app.append(btn(tr("Новая попытка"),()=>{if(confirm(tr("Новая попытка")+"?")){newAttempt(current);location.hash="lesson/"+l.id;render()}}));
 app.append(link(tr("Меню"),"subject/"+l.subject,"button"));
}
function revisionIntro(l,parent){
 headline(lessonTitle(l));app.append(btn(tr("Начать закрепление"),()=>{newAttempt(l);render()},"primary"),el("h2",tr("Повторить материал")));
 if(parent){
  parentTheory(app,parent,true);
  // Only for a previously submitted lesson; no answer keys for assigned new tasks.
  if(done(parent))readOnlyTasks(app,parent,false);
  app.append(link(tr("Открыть урок"),"lesson/"+parent.id,"button"));
 }
 if(done(l))app.append(link(tr("Пройдено"),"archive/"+l.id,"button"));
 app.append(btn(tr("Начать закрепление"),()=>{newAttempt(l);render()},"primary"));
}
function briefReference(item){
 const summaries={
 "CHM-L002-THEORY-2-REF":"Атом — отдельная частица. Химический элемент — вид атомов с одинаковым зарядом ядра. Простое вещество состоит из атомов одного элемента; сложное — из атомов разных элементов. Индекс показывает число атомов, коэффициент относится ко всей формуле.",
 "CHM-L002-THEORY-3-REF":"Металлы обычно проводят ток и тепло; неметаллы обычно проводят плохо. Есть исключения, например графит. По одному внешнему признаку классифицировать нельзя.",
 "CHM-L002-THEORY-4-REF":"Mᵣ — относительная масса (без единиц). M — молярная масса (г/моль). Химическое количество: n = m / M (моль).",
 "RUS-L001-THEORY-2-REF":"Часть речи: что означает слово (предмет, действие, признак) и на какие вопросы отвечает. Член предложения: роль слова. Подлежащее — о ком или о чём говорится; сказуемое — что говорится о подлежащем. Вместе они образуют грамматическую основу.",
 "RUS-L002-THEORY-2-REF":"Сначала найди сказуемое, затем подлежащее; после этого задай вопросы к остальным словам. Обстоятельство поясняет действие, но не входит в грамматическую основу.",
 "PHY-L001-THEORY-2-REF":"Сила тока I — амперы (А); напряжение U — вольты (В); сопротивление R — омы (Ом).",
 "PHY-L001-THEORY-4-REF":"Закон Ома: I = U / R. Отсюда U = I · R, R = U / I."
 };
 if(summaries[item.id])return summaries[item.id];
 if(item.text)return item.text;
 let t=document.createElement("template");t.innerHTML=item.rich||"";
 // Keep full sentences / rule blocks only, never raw snippets or large original illustrations.
 const selected=[...t.content.querySelectorAll("p,li")].map(e=>e.textContent.trim()).filter(x=>x.length>15&&x.length<360&&!/^(Запиши|Назови|Перепиши|Сделай|Выполни|Попробуй)/i.test(x));
 return selected.slice(0,3).join("\n");
}

function completed(l,a){headline(tr("Урок завершён"));app.append(el("p",tr("Ответы сохранены.")),el("p",tr("На проверку"),"muted"));app.append(btn(tr("Скачать отчёт"),()=>exportJson(a.report,l.id+"-"+a.submissionId+".json"),"primary"),btn(tr("Новая попытка"),()=>{if(confirm(tr("Новая попытка")+"?")){newAttempt(l);render()}}),link(tr("Меню"),"home","button"))}
function showLesson(l){let a=last(l);
if(l.archived){headline(lessonTitle(l));app.append(el("p","Диагностика в архиве. Повторно проходить не нужно."));return}
if(done(l)&&(!a||a.finishedAt)){archive(l);return}
if(!a){if(l.type==="Работа над ошибками"){revisionIntro(l,lesson(reviewParent(l)));return}headline(lessonTitle(l));if(l.durationMin&&!l.hideDuration)app.append(el("p",l.durationMin+(l.subject==="BEL"?" хвілін":" мин"),"muted"));if(l.goal)app.append(el("p",l.goal));if(l.diagnosticDisposition)app.append(el("p",l.diagnosticDisposition.instruction));app.append(btn(tr("Начать"),()=>{newAttempt(l);render()},"primary"));return}

l=versionedLesson(l,a);
let s=l.steps[a.pos];headline(lessonTitle(l));const parent=lesson(reviewParent(l));if(parent&&done(parent))parentTheory(app,parent,false);let top=el("div",null,"lesson-head");add(top,el("span",s?s.phase:tr("Завершить"),"step-tag"),el("span",Math.min(a.pos+1,l.steps.length)+"/"+l.steps.length,"step-tag"));app.append(top);let bar=el("div",null,"progress"),f=el("span");f.style.width=(100*Math.min(a.pos+1,l.steps.length)/l.steps.length)+"%";bar.append(f);app.append(bar);let box=el("section",null,"panel");app.append(box);
if(!s){radios(box,l.reflection?.[0]||tr("Насколько понятна тема?"),["Понятна","Есть вопросы","Пока сложно"],a.feedback,v=>{a.feedback=v;save()});if(l.reflection?.[1]){const field=el("textarea");field.placeholder=tr("Запиши ответ");field.setAttribute("aria-label",l.reflection[1]);field.value=a.reflectionText||"";field.oninput=()=>{a.reflectionText=field.value;save()};add(box,el("label",l.reflection[1],"field"),field)}box.append(btn(tr("Подтвердить завершение"),()=>{if(!a.feedback){notice(tr("Насколько понятна тема?"));return}a.finishedAt=now();a.report=report(l,a);save();render()},"primary"));box.append(btn(tr("Назад"),()=>{a.pos--;save();render()}));return}
if(s.kind==="theory"||s.kind==="review"){add(box,el("h2",s.title),el("p",s.text));richBlock(box,s.rich);if(s.kind==="review"){add(box,el("p","Ответ: "+s.original,"block review-bad"),el("p","Верно: "+s.correct,"block review-good"),el("p",s.explanation))}if(s.pedagogicalSupplement)box.append(el("p",s.pedagogicalSupplement,"block"));formulaBlock(box,s.formula);withVisual(box,s.visual);if(s.extra){let d=el("details");add(d,el("summary",tr("Дополнительное объяснение")),el("p",s.extra));box.append(d)}if(s.notebook)add(box,el("div",tr("Запиши в тетради")+": "+s.notebook,"block notebook"));}else exercise(box,l,a,s);
let nav=el("div",null,"row between");function next(skip=false){if(!["theory","review"].includes(s.kind)){let t=task(a,s);if(skip)record(t,t.answer,"skipped");else if(t.status==="unanswered"){notice(tr("Запиши ответ")+" / "+tr("Пропустить"));return}}a.pos++;save();render()}
if(a.pos>0&&!s.final)nav.append(btn(tr("Назад"),()=>{a.pos--;save();render()}));if(!["theory","review"].includes(s.kind)&&!l.diagnosticDisposition)nav.append(btn(tr("Пропустить"),()=>next(true)));nav.append(btn(a.pos===l.steps.length-1?tr("Завершить"):tr("Далее"),()=>next(),"primary"));app.append(nav)}
function render(){let [page,id]=location.hash.slice(1).split("/");try{id=decodeURIComponent(id||"")}catch{id=""}let l=["lesson","archive"].includes(page)?lesson(id):null,s=l?subject(l.subject):subject(id);theme(s);q("#back").hidden=!page||page==="home";app.replaceChildren();if(page==="schedule")schedule();else if(page==="progress")progress();else if(page==="subject"&&s)subMenu(s);else if(page==="list"&&s)list(s,false);else if(page==="revision"&&s)list(s,true);else if(page==="reference"&&s)references(s);else if(page==="extras"&&s)references(s,true);else if(l&&page==="archive"&&done(l)&&!l.archived)archive(l);else if(l)showLesson(l);else home();window.scrollTo(0,0)}
if(PILOT&&q("#history-import")){q("#history-import-btn").onclick=()=>q("#history-import").click();q("#history-import").onchange=async e=>{try{let f=e.target.files[0];if(!f)return;if(f.size>5000000)throw Error("Файл слишком большой.");importHistory(JSON.parse(await f.text()))}catch(err){notice(err.message||"Не удалось импортировать. История не изменена.")}finally{e.target.value=""}}}
q("#backup").onclick=()=>exportJson(PILOT?{...state,privateHistory:history}:state,PILOT?"lj2-pilot-backup.json":"lj2-synthetic-backup.json");q("#restore").onclick=()=>q("#import").click();q("#import").onchange=async e=>{let file=e.target.files[0];if(!file)return;try{if(file.size>5e6)throw Error();let x=JSON.parse(await file.text());if(Object.keys(state.lessons).length||state.favorites.length||state.liked.length||(PILOT&&history.records.length))throw Error("existing");let oldHistory=history;if(PILOT&&x.privateHistory){if(!validHistory(x.privateHistory))throw Error();history=x.privateHistory;installReviews();}let ok=valid(x);history=oldHistory;installReviews();if(!ok)throw Error();if(PILOT&&x.privateHistory){localStorage.setItem(HK,JSON.stringify(x.privateHistory));history=x.privateHistory;installReviews()}let next=clone(x);delete next.privateHistory;try{localStorage.setItem(K,JSON.stringify(next))}catch(err){if(PILOT){localStorage.removeItem(HK);history=oldHistory;installReviews()}throw err}state=next;render();notice("Резервная копия восстановлена")}catch(err){notice(err.message==="existing"?"Восстановление только в пустом профиле. Данные не изменены.":"Неверный файл. Данные не изменены.")}e.target.value=""};window.addEventListener("hashchange",render);render();
})();
