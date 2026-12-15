const $=q=>document.querySelector(q);
const all=q=>Array.from(document.querySelectorAll(q));
const main=$('#main'), base='https://learning.oreilly.com/library/view/agentic-engineering/0642572392291/';
const chapterURL=i=>base+'ch'+String(i+1).padStart(2,'0')+'.html';
const icons={
 map:'<path d="M3 5 9 3l6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>',
 lab:'<path d="M9 3h6m-5 0v6L4 19a1.5 1.5 0 0 0 1.5 2h13a1.5 1.5 0 0 0 1.5-2L14 9V3M7 14h10"/>',
 cards:'<rect x="4" y="9" width="16" height="12" rx="2"/><path d="M6 6h12M8 3h8"/>',
 notes:'<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M3 7h4m-4 5h4m-4 5h4m4-10h5m-5 4h3"/>',
 book:'<path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14"/>',
 moon:'<path d="M20.9 13.3A9 9 0 0 1 10.7 3.1a9 9 0 1 0 10.2 10.2Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 external:'<path d="M6 18 18 6M7 6h11v11"/>',
 arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
 back:'<path d="M20 12H4m7-7-7 7 7 7"/>',
 right:'<path d="m9 6 6 6-6 6"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 up:'<path d="m6 15 6-6 6 6"/>',
 expand:'<path d="m7 8 5-5 5 5M7 16l5 5 5-5"/>',
 shrink:'<path d="m7 3 5 5 5-5M7 21l5-5 5 5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.4 9a2.65 2.65 0 0 1 5.3 0c0 2.4-2.7 2.2-2.7 4.2m0 3v.2"/>',
 check:'<path d="m5 12 4 4L19 6" stroke-width="2.6"/>',
 bulb:'<path d="M9 17c0-3-4-4-4-8a7 7 0 1 1 14 0c0 4-4 5-4 8zm1 4h4"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 reset:'<path d="M3 4v6h6m-6 0a9 9 0 1 1 2 8"/>',
 save:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
 shuffle:'<path d="M3 6h3c5 0 6 12 11 12h4m-3-3 3 3-3 3M3 18h3c1.5 0 2.5-1 3.5-2.4m5-8C15.5 6.4 16 6 18 6h3m-3-3 3 3-3 3"/>',
 flag:'<path d="M5 21V4c4-4 9 3 15-1v11c-6 4-11-3-15 1"/>',
 flip:'<path d="M4 8a9 9 0 0 1 16 0m-5 0h5V3M4 16a9 9 0 0 0 16 0M9 16H4v5"/>',
 pen:'<path d="M4 16 16 4c2-2 6 2 4 4L8 20l-5 1zm10-10 4 4"/>',
};
function icon(name,size=18,cls=''){return '<svg aria-hidden="true" class="'+cls+'" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>'}
const logo=`<svg aria-hidden="true" viewBox="0 0 48 44" fill="currentColor"><path d="M24 1 5 28h19Z"/><path fill="#dc622c" d="M26 6v22h16Z"/><path d="M2 30h44l-7 7c-8 3-10-3-16-1s-10 2-15 1ZM1 39q5 3 12 1t12 0 11 0 11-1q-7 5-12 4t-11-1-12 1-11-4Z"/></svg>`;
const bookLink=(slug,label)=>`<a class="arrow-link" target="_blank" rel="noopener noreferrer" href="${base}${slug}.html">${label} ${icon('external',15)}</a>`;
const ext=(i,label='Read chapter '+(i+1),classes='arrow-link')=>`<a class="${classes}" href="${chapterURL(i)}" target="_blank" rel="noopener noreferrer">${label} ${icon('external',16)}</a>`;
const art=p=>`<span aria-hidden="true" class="art art-${p}"></span>`;
const pad=n=>String(n).padStart(2,'0');
const clean=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const button=(action,label,cls='btn outline',extra='')=>`<button type="button" class="${cls}" data-do="${action}" ${extra}>${label}</button>`;
const iconBtn=(action,name,label,disabled=false)=>button(action,icon(name),'icon-btn',`aria-label="${label}" title="${label}" ${disabled?'disabled':''}`);
const link=(url,label,cls='btn solid')=>`<a class="${cls}" href="#${url}">${label}</a>`;
const keyName='agenttrail.guide.v1';
const empty={solved:{},labs:{},known:{},notes:{},last:null,dark:false,queue:[],filter:'all',audit:{},experiments:{},guideHidden:false};
let data={...empty},stored=true;
try{data={...empty,...JSON.parse(localStorage.getItem(keyName)||'{}')};}catch{stored=false}
function save(){try{localStorage.setItem(keyName,JSON.stringify(data));stored=true}catch{stored=false}$('#warning').hidden=stored}
save();
const count=o=>Object.values(o).filter(Boolean).length;
const nextIndex=()=>data.last!==null&&!data.solved[data.last]?data.last:lessons.findIndex((l,i)=>!data.solved[i]);
let expanded=parts.map((p,i)=>i===0||lessons[nextIndex()]?.part===i);
let route='',num=0,toastTimer;
function toast(message){let t=$('#toast');t.textContent=message;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2600)}
const nav=[['path','map','Learning path'],['lab','lab','Practice lab'],['cards','cards','Flashcards'],['notes','notes','Notebook']];
function header(){
 document.body.classList.toggle('dark',data.dark);
 const dest=route==='lesson'?num:route==='lab'?labChapters[num]:Math.max(0,nextIndex());
 $('#top').innerHTML=`<a class="logo" href="#path" aria-label="Agent Trail home">${logo}Agent Trail</a><nav class="nav" aria-label="Study tools">${nav.map(([url,id,name])=>`<a href="#${url}" ${(route==='lesson'?'path':route)===url?'class="active" aria-current="page"':''}>${icon(id,18)}${name}</a>`).join('')}</nav><div class="right"><div class="utilities">${iconBtn('help','help','How to use Agent Trail')}${iconBtn('theme',data.dark?'sun':'moon',data.dark?'Use light mode':'Use dark mode')}</div>${ext(dest,icon('book',17)+'Open book','btn outline small')}</div>`;
}
function pathRow(l,i){
 let next=nextIndex()===i,done=data.solved[i];
 return link('lesson/'+(i+1),`<span class="dot" aria-label="${done?'Complete':next?'Up next':'Incomplete'}">${done?icon('check',14):''}</span><span class="grow link-name">${l.title} ${next?'<span class="pill">Up next</span>':''}</span><span class="link-info"><span class="meta">${icon('book',15)} Ch. ${i+1}</span><span class="meta">${icon('clock',15)} ${l.minutes} min</span></span>${icon('right',17)}`,'lesson-link '+(done?'done':next?'next':''));
}
function pathList(){
 return parts.map((p,j)=>{
  let indices=lessons.map((l,i)=>l.part===j?i:-1).filter(i=>i>=0);
  return `<section class="panel part part-${j}"><h3><button class="part-top" data-do="part:${j}" aria-expanded="${expanded[j]}" aria-controls="rows${j}">${art(j)}<span class="grow"><span class="eyebrow">Part ${pad(j+1)}</span><span class="serif part-name">${p}</span></span><span class="part-count">${indices.filter(i=>data.solved[i]).length} / ${indices.length} lessons</span>${icon('down',20,'chev')}</button></h3><div class="rows" id="rows${j}" ${expanded[j]?'':'hidden'}>${indices.map(i=>pathRow(lessons[i],i)).join('')}</div></section>`;
 }).join('')
}
function expandText(){return expanded.every(Boolean)?icon('shrink',16)+'Collapse all':icon('expand',16)+'Expand all'}
let quickID=0;
function quick(){
 const c=cards[quickID];
 return `<div class="eyebrow">${icon('bulb',19)} Quick recall</div><h3>${c.q}</h3><div id="recall" hidden><p class="smalltext">${c.a}</p>${link('lesson/'+(c.i+1),'Review lesson '+(c.i+1),'arrow-link')}</div><div>${button('reveal','Show answer '+icon('down',15),'arrow-link')}</div>`
}
function guideSteps(){
 return `<section class="orientation" aria-labelledby="steps-title">
 <h2><button class="step-toggle title-row" data-do="toggle-guide" aria-expanded="${!data.guideHidden}" aria-controls="steps">
 <span id="steps-title">How to use Agent Trail</span>
 <span class="mini"><span id="toggle-label">${data.guideHidden?'Show steps':'Hide steps'}</span>${icon('down',16,'chev')}</span>
 </button></h2>
 <ol id="steps" ${data.guideHidden?'hidden':''}>
 <li><h3>Choose a lesson</h3><p>Start with <a href="#lesson/1">Lesson 1</a> or pick your chapter. Use “Read chapter” to follow along in the book, or study here on your own.</p></li>
 <li><h3>Solve the case</h3><p>Choose an answer and read the feedback. A correct answer completes the lesson.</p></li>
 <li><h3>Practice and review</h3><p>Try a <a href="#lab">lab</a>, review <a href="#cards">flashcards</a>, or save a rule for your project in the <a href="#notes">notebook</a>.</p></li>
 </ol></section>`
}
function lessonAction(){
 const next=nextIndex();
 if(next<0)return link('cards','Review flashcards '+icon('arrow',19));
 const label=(next===data.last?'Resume':'Start')+' lesson '+(next+1);
 return link('lesson/'+(next+1),label+icon('arrow',19))
}
function home(){
 const n=count(data.solved),pct=Math.round(n/lessons.length*100);
 main.innerHTML=`<section class="hero"><div class="eyebrow">${icon('book',19)} Reading companion · Addy Osmani</div>
 <h1>Agentic Engineering</h1>
 <p>Learn to direct coding agents, check their work and decide what’s ready to ship in 18 short lessons.</p>
 <div class="actions">${lessonAction()}${button('chapters','Choose a chapter '+icon('down',16),'how inline')}</div></section>
 ${guideSteps()}
 <div class="columns home"><div><div class="title-row path-title"><h2 tabindex="-1" id="path-title">Learning path</h2>${button('expand',expandText(),'mini')}</div>
 <div class="stack" id="parts">${pathList()}</div></div>
 <aside class="stack sidebar"><section class="panel pad"><h2>Your progress</h2>
 <div class="flex progress"><div class="ring" style="--pct:${pct}%"><span>${pct}%</span></div><div><b>${n} of ${lessons.length} lessons</b><p>${stored?'Saved in this browser':'This session only'}</p></div></div>
 <a class="stat stat-start" href="#lab"><span class="inline">${icon('lab',17)}Practice labs</span><b>${count(data.labs)} / ${labTitles.length}</b></a>
 <a class="stat" href="#cards"><span class="inline">${icon('cards',17)}Flashcards mastered</span><b>${count(data.known)} / ${cards.length}</b></a>
 </section>
 <section id="quick" class="panel pad quick">${quick()}</section><section class="panel pad reading"><h2>Reading along?</h2><p class="smalltext">Start with the opening pages of the O’Reilly Early Release. Book links require access to O’Reilly.</p><div class="flex">${bookLink("preface01","Preface")}${bookLink("introduction01","Introduction")}</div></section></aside></div>`
}
function help(){
 $('#guide').innerHTML=`<div class="title-row"><div class="eyebrow">${icon('map')}Agent Trail</div>${iconBtn('close','close','Close')}</div>
 <h2 id="guideTitle">How to use Agent Trail</h2>
 <p>Each lesson takes about 5–10 minutes. You’ll direct a coding agent working on Harbor, a fictional ferry timetable app. All exercises work without an account or a copy of the book.</p>
 <ol><li><b>Choose a lesson</b><br>Pick a chapter on the <a href="#path">learning path</a>. With O’Reilly access, “Read chapter” opens the book in a new tab.</li>
 <li><b>Complete the case</b><br>Read the example and choose an answer. Use the feedback to retry. A correct answer checks off the lesson.</li>
 <li><b>Apply what you learned</b><br>Try a <a href="#lab">lab</a>, test yourself with <a href="#cards">flashcards</a>, or write field notes about your own project.</li></ol>
 <p>${stored?'Your progress and notes stay in this browser.':'Storage is unavailable. Your work lasts only for this session.'} Export your <a href="#notes">notebook</a> to keep a copy.</p>
 ${route==='path'?lessonAction():button('close','Back to studying','btn solid')}`;
 $('#guide').showModal()
 $('#guide').scrollTop=0;
}
function notesField(i,rows=5){
 return `<label for="note-${i}" class="smalltext">${lessons[i].note}</label><textarea id="note-${i}" rows="${rows}" data-note="${i}" placeholder="Write your thoughts here…">${clean(data.notes[i])}</textarea><span class="note-status">${stored?'Saved locally':'This session only'}</span>`
}
function evidence(items){
 return '<dl class="evidence">'+items.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')+'</dl>'
}
function option(name,i,label,cls=''){return button(name+':'+i,'<span>'+String.fromCharCode(65+i)+'</span>'+label,'choice '+cls)}
function primer(){
 return '<div class="starter"><h3>What does a coding agent do?</h3><p>A coding agent can inspect a project, change files, run tools and use the results to decide what to try next. On Harbor, our fictional ferry app, you set the rules and decide whether the change is safe to ship.</p><details><summary>Walk through your first task</summary>'+
 evidence([['Plan','Riders need the earliest available departure. A cancelled ferry stays visible in the full timetable.'],['Direct','Allow changes to the departure picker and its tests. Keep the schedule feed and the rest of the app unchanged.'],['Test','Give the picker a timetable with only cancelled ferries. It should return no departure. See what happens before and after the change.'],['Own','Inspect the result and the actual patch. If a cancelled crossing still appears as available, hold the release and investigate.']])+
 '</details></div>'
}
function lesson(i){
 const l=lessons[i];
 expanded[l.part]=true;
 data.last=i;save();
 main.innerHTML=`<div class="title-row crumbs">${link('path',icon('back',16)+'Learning path','back')}<span class="meta">Lesson ${i+1} of ${lessons.length}</span></div>
 <div class="columns"><article><div class="eyebrow">Part ${pad(l.part+1)} &nbsp; / &nbsp; ${parts[l.part]}</div>
 <h1 class="lesson-title">${l.title}</h1>
 <div class="flex byline"><span class="meta">${icon('clock',16)} ${l.minutes} min</span>${ext(i,'Read chapter '+(i+1))}${button('case','Jump to case '+icon('down',15),'arrow-link')}<span id="lesson-done" class="pill" ${data.solved[i]?'':'hidden'}>Completed</span></div>
 <div class="mobile-focus"><b>While reading</b> ${l.look}</div>${i===0?primer():''}<p class="lead">${l.lead}</p>
 <div class="teaching">${l.teach.map(([h,p])=>`<section><h3>${h}</h3><p>${p}</p></section>`).join('')}</div>
 ${i===lessons.length-1?`<div class="starter"><h3>After the last chapter</h3><p>Try the five-change audit in your notebook. For each change, explain what you approved, how you checked it and how to undo it.</p><div class="actions">${bookLink("app01","Read the conclusion")}${link("notes","Open the audit","arrow-link")}</div></div>`:""}<section id="case" class="panel case" tabindex="-1" aria-labelledby="case-title"><div class="eyebrow">${icon('lab')}Case study</div><h2 id="case-title">${l.caseTitle}</h2>${evidence(l.evidence)}<h3>${l.ask}</h3><div id="options"></div></section>
 <div class="lesson-nav title-row">${i?link('lesson/'+i,icon('back',16)+'Previous lesson','mini'):link('path',icon('back',16)+'Learning path','mini')}${i<lessons.length-1?link('lesson/'+(i+2),'Next lesson '+icon('arrow',16),'arrow-link'):link('notes','Review notebook '+icon('arrow',16),'arrow-link')}</div></article>
 <aside class="stack sidebar lesson-side">
 <section class="panel pad reading"><div class="flex">${art(l.part)}<div><div class="eyebrow">Chapter ${pad(i+1)}</div><h3>${chapters[i]}</h3></div></div><p class="smalltext">${l.look}</p>${ext(i,'Open in O’Reilly','btn outline small')}</section>
 <section class="panel pad note"><h2>${icon('pen',19)} Field notes</h2>${notesField(i)}${link('notes','My notebook '+icon('right',15),'arrow-link')}</section>
 <section class="panel pad"><div class="eyebrow">${icon('lab')}Related lab</div><h3 style="margin:12px 0">${labTitles[l.lab]}</h3>${link('lab/'+(l.lab+1),'Try the lab '+icon('arrow',16),'arrow-link')}</section>
 </aside></div>`;
 answerView(data.solved[i]?l.key:null)
}
function answerView(choice){
 let l=lessons[num],correct=choice===l.key;$('.lesson-nav').classList.toggle('answered',correct);
 $('#options').innerHTML=`${!data.solved[num]?'<p class="case-hint smalltext">Choose one answer. You can retry until you get it right and complete the lesson.</p>':''}<div class="choices">${l.choices.map(([a],i)=>option('answer',i,a,choice===i?(correct?'good':'wrong'):'')).join('')}</div>
 <div aria-live="polite" id="feedback">${choice===null?'':`<div class="response ${correct?'good':'wrong'}"><b>${correct?'Correct · Lesson complete':'Try again'}</b><p>${l.choices[choice][1]}</p></div>`}</div>
 ${correct?`<div class="actions">${num<lessons.length-1?link('lesson/'+(num+2),'Next lesson '+icon('arrow',17)):link(nextIndex()<0?'notes':'path',nextIndex()<0?'Review my notebook':'Back to learning path')}${link('lab/'+(l.lab+1),'Try the related lab','arrow-link')}${button('retry',icon('reset',16)+'Retry case','mini')}</div>`:''}`
}
function showAnswer(i){
 if(i===lessons[num].key){data.solved[num]=true;const upNext=nextIndex();if(upNext>=0)expanded[lessons[upNext].part]=true;save();$('#lesson-done').hidden=false;header()}
 answerView(i);let active=$('[data-do="answer:'+i+'"]');active.focus({preventScroll:true});$('#feedback').scrollIntoView({block:'nearest'})
}
function titleBlock(title,desc,action=''){
 return `<div class="title-row section-top"><div><h1>${title}</h1><p>${desc}</p></div>${action}</div>`
}
const auditPrompt='Choose five recent or upcoming changes. For each one, explain from memory what you approved, the evidence you checked yourself, the remaining risk and how you would recover. Compare with the actual change and note one gap to close.';
const auditRows=Array.from({length:5},(_,i)=>'Change '+(i+1));
function auditFields(){
 return `<details class="panel pad note audit"><summary>Five-change audit · <span id="ac">${count(data.audit)}</span> of 5</summary><p>${auditPrompt}</p>${auditRows.map((name,i)=>`<label for="audit-${i}">${name}</label><textarea id="audit-${i}" rows="3" data-audit="${i}" placeholder="Decision, proof, risk, recovery and next step…">${clean(data.audit[i])}</textarea><span class="note-status">${stored?'Saved locally':'This session only'}</span>`).join('')}${bookLink('app01','Read the conclusion')}</details>`
}
function notebook(){
 main.innerHTML=titleBlock('Notebook','Answer the prompts here or in each lesson’s field notes. Export Markdown to download your own guide to working with agents.',button('export',icon('save')+'Export Markdown','btn solid'))+
 `<div class="note-count">${icon('notes',17)} <span id="nc">${count(data.notes)}</span> of ${lessons.length} entries &nbsp; · &nbsp; ${stored?'Saved in this browser':'This session only'}</div>${auditFields()}<div class="note-grid">${lessons.map((l,i)=>`<section class="panel pad note"><div class="title-row"><div class="eyebrow">Chapter ${pad(i+1)}</div>${link('lesson/'+(i+1),'Lesson '+icon('right',15),'mini')}</div><h2 class="subhead">${l.title}</h2>${notesField(i,4)}</section>`).join('')}</div>`
}
function download(){
 const nl=String.fromCharCode(10);
 const body=['# My guide to working with coding agents','Field notes for Agentic Engineering by Addy Osmani',count(data.solved)+'/'+lessons.length+' lessons complete · '+count(data.labs)+'/'+labTitles.length+' labs complete · '+count(data.known)+'/'+cards.length+' flashcards mastered',...lessons.flatMap((l,i)=>['## '+(i+1)+'. '+l.title,'[Chapter '+(i+1)+' · '+chapters[i]+']('+chapterURL(i)+')','> '+l.note,data.notes[i]||'_(Open question)_']),'## Five-change audit',auditPrompt,...auditRows.flatMap((name,i)=>['### '+name,data.audit[i]||'_(Open question)_'])].join(nl+nl);
 const url=URL.createObjectURL(new Blob([body],{type:'text/markdown;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='agent-trail-notebook.md';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
let flipped=false;
function eligible(){return cards.filter(c=>data.filter==='all'||data.filter==='due'&&!data.known[c.id]||String(lessons[c.i].part)===data.filter).map(c=>c.id)}
function startDeck(shuffle=false){
 data.queue=eligible();
 if(shuffle)for(let i=data.queue.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[data.queue[i],data.queue[j]]=[data.queue[j],data.queue[i]]}
 flipped=false;save()
}
function flashcards(){
 if(!data.queue.length&&eligible().length)startDeck();
 main.innerHTML=titleBlock('Flashcards','Answer from memory, then flip the card. “Got it” marks it as mastered. “Review again” sends it to the back of the deck.')+
 `<section class="study"><div class="title-row"><select id="deck" aria-label="Choose a flashcard deck">${[['all','All chapters'],['due','Still learning'],...parts.map((p,i)=>[String(i),p])].map(([id,name])=>`<option value="${id}" ${id===data.filter?'selected':''}>${name}</option>`).join('')}</select>${button('shuffle',icon('shuffle',16)+'Shuffle','mini')}</div><div id="practice"></div></section>`;
 cardFace()
}
function cardFace(){
 const c=cards[data.queue[0]],k=count(data.known);
 $('#practice').innerHTML=c?`<div class="title-row card-top"><span>Chapter ${c.i+1} · ${chapters[c.i]}</span><span>${data.queue.length} left</span></div>
 <button data-do="flip" class="panel flash ${flipped?'flipped':''}" aria-label="${flipped?'Answer':'Question'}. ${flipped?c.a:c.q} Flip card">
 <span class="eyebrow">${flipped?'Answer':'Question'}${data.known[c.id]?' · Mastered':''}</span><span class="serif">${flipped?c.a:c.q}</span><span class="mini">${icon('flip',17)} Flip card</span></button>
 <div class="card-actions">${flipped?button('again',icon('reset',17)+'Review again')+button('known',icon('check',17)+'Got it','btn solid'):button('flip','Show answer '+icon('arrow',17),'btn solid')}</div>
 <div class="title-row"><span class="smalltext">${k} of ${cards.length} mastered</span>${link('lesson/'+(c.i+1),'Review lesson '+icon('right',15),'arrow-link')}</div>`:
 `<div class="panel finish">${art(5)}<h2>Deck complete</h2><p>You’ve mastered ${k} of ${cards.length} cards across all chapters.</p>${button('restart',eligible().length?'Review this deck again':'Review all chapters','btn solid')}</div>`
}
function rateCard(known){
 let id=data.queue.shift();if(id===undefined)return;
 data.known[id]=known;if(!known)data.queue.push(id);flipped=false;save();cardFace();
 if(!known)toast('Card moved to the back of this deck.');
 $('#practice button')?.focus({preventScroll:true})
}
function jumpTo(selector){
 const target=$(selector);
 target.focus({preventScroll:true});
 target.scrollIntoView({block:'start'});
}
document.addEventListener('click',e=>{
 if(e.target.closest('#guide a'))$('#guide').close();
 const el=e.target.closest('[data-do]');if(!el||el.disabled)return;
 const [action,value]=el.dataset.do.split(':'),i=Number(value);
 switch(action){
  case 'theme': data.dark=!data.dark;save();header();$('[data-do=theme]').focus({preventScroll:true});break;
  case 'help':help();break;
  case 'close':$('#guide').close();break;
  case 'toggle-guide':
   data.guideHidden=!data.guideHidden;
   $('#steps').hidden=data.guideHidden;
   el.setAttribute('aria-expanded',String(!data.guideHidden));
   $('#toggle-label').textContent=data.guideHidden?'Show steps':'Hide steps';
   save();break;
  case 'case':jumpTo('#case');break;
  case 'part':
   expanded[i]=!expanded[i];el.setAttribute('aria-expanded',String(expanded[i]));$('#rows'+i).hidden=!expanded[i];$('[data-do=expand]').innerHTML=expandText();break;
  case 'chapters':
  case 'expand':
   expanded.fill(action==='chapters'||!expanded.every(Boolean));
   $('[data-do=expand]').innerHTML=expandText();
   $('#parts').innerHTML=pathList();
   if(action==='chapters')jumpTo('#path-title');
   break;
  case 'reveal':
   $('#recall').hidden=false;el.dataset.do='more';el.innerHTML='Next question '+icon('arrow',15);break;
  case 'more':quickID=(quickID+1)%cards.length;$('#quick').innerHTML=quick();break;
  case 'answer':showAnswer(i);break;
  case 'retry':answerView(null);$('#options button').focus({preventScroll:true});break;
  case 'export':download();break;
  case 'flip':flipped=!flipped;cardFace();$('.flash').focus({preventScroll:true});break;
  case 'known':case 'again':rateCard(action==='known');break;
  case 'restart':if(!eligible().length){data.filter='all';$('#deck').value='all'}startDeck();cardFace();break;
  case 'shuffle':startDeck(true);cardFace();break;
  case 'resetlab': resetLab();break;
 }
});
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.matches('[data-lab]')){labInput(el);return}
 if(el.matches('[data-note],[data-audit]')){
  const audit=el.hasAttribute('data-audit'), entries=audit?data.audit:data.notes;
  entries[el.dataset.audit??el.dataset.note]=el.value;save();
  el.nextElementSibling.textContent=stored?'Saved locally':'This session only';
  const counter=$(audit?'#ac':'#nc');if(counter)counter.textContent=count(entries)
 }
});
document.addEventListener('change',e=>{if(e.target.id==='deck'){data.filter=e.target.value;startDeck();cardFace()}});
function render(){
 const [name,n]=location.hash.slice(1).split('/');
 route=['path','lesson','lab','cards','notes'].includes(name)?name:'path';
 num=Number.isInteger(+n)&&+n>0&&+n<=(route==='lab'?labTitles.length:lessons.length)?+n-1:0;
 if($('#guide').open)$('#guide').close();
 header();flipped=false;
 ({path:home,lesson:()=>lesson(num),lab:labs,cards:flashcards,notes:notebook})[route]();
 document.title=main.querySelector('h1').textContent+' · Agent Trail';
 window.scrollTo(0,0);main.focus({preventScroll:true})
}
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus()});
window.addEventListener('hashchange',render);render();
