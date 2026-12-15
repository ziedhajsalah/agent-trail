const labTitles=['Delegation','Spec tests','Task split','Run limits','Review load'];
const labChapters=[1,4,7,11,14];
const experiments=[
 {
  title:'Choose the level of oversight',
  intro:'You own Harbor’s release. Decide how to handle each task. Match the risk, available checks and number of independent jobs to the way the work is supervised.',
  goal:'Choose a suitable working arrangement for all four tasks. Read the feedback and change any choice to try again.',
  initial:[0,0,0,0], build:delegateControls, check:checkDelegation
 },
 {
  title:'Can the tests catch the bugs?',
  intro:'It’s 10:00 on a single route. Pick the earliest active sailing at or after 10:00, even if the list is unsorted. Return no result when none qualify. Select examples to run them against five implementations.',
  goal:'Catch all four bugs with the smallest possible suite. Each test must also pass on the reference implementation.',
  initial:[true,false,false,false,false], build:testControls, check:checkTests
 },
 {
  title:'Split the work without a collision',
  intro:'A feed reports delay in seconds. Riders should see minutes. The parser and display can be built in parallel once the interface is agreed. Plan for two workers who can each own one task per round.',
  goal:'Finish in three rounds. Give the contract one owner, let two workers build in parallel, then verify the integrated change independently.',
  initial:[0,0,0,0], build:splitControls, check:checkSplit
 },
 {
  title:'Give a background run a stopping rule',
  intro:'Each attempt costs $2. Four named checks cover time, cancellations, sorting and empty results. A skipped check counts as missing evidence. Both simulations replay automatically as you adjust the rules.',
  goal:'Let the repair finish within $6. Stop the stalled run on its second identical failure and hand it to a person. Never approve a skipped check.',
  initial:[0,5,0], build:runControls, check:checkRuns
 },
 {
  title:'Keep the review queue under control',
  intro:'You have 120 minutes for review each day. Each agent submits one change per day. A packet with the patch, checks and risks reduces review time from 30 to 20 minutes in this exercise. You still check every change.',
  goal:'Review four changes each day, leave at least 30 minutes for interruptions and end the week with an empty queue.',
  initial:[6,15,0], build:reviewControls, check:checkReview
 }
];
function labs(){
 const x=experiments[num];
 const state=data.experiments[num]??=[...x.initial];
 main.innerHTML=titleBlock('Practice lab','Choose any experiment. Change a setting to see the result and meet the goal to earn a checkmark.')+
 `<nav class="lab-tabs" aria-label="Choose a lab">${labTitles.map((title,i)=>`<a href="#lab/${i+1}" ${i===num?'class="chosen" aria-current="page"':''}><span class="stage-no">${data.labs[i]?icon('check',15):i+1}</span>${title}</a>`).join('')}</nav>
 <div class="columns labs">
 <section class="lab-main panel"><h2>${x.title}</h2><p class="smalltext">${x.intro}</p><div id="controls">${x.build(state)}</div>
 <div id="results" aria-live="polite"></div><div id="verdict" aria-live="polite"></div>
 <div class="title-row after">${button('resetlab',icon('reset',16)+'Reset experiment','mini')}${num+1<experiments.length?link('lab/'+(num+2),'Next lab '+icon('arrow',16),'arrow-link'):link('notes','Open notebook '+icon('arrow',16),'arrow-link')}</div></section>
 <aside class="stack sidebar"><section class="panel pad target"><div class="eyebrow">${icon('flag')} Your goal</div><p id="goal">${x.goal}</p><div id="credit"></div></section>
 <section class="panel pad reading"><div class="eyebrow">${icon('book')} Behind the lab</div><p>${lessons[labChapters[num]].title}</p>${link('lesson/'+(labChapters[num]+1),'Review lesson '+(labChapters[num]+1)+icon('arrow',16),'arrow-link')}</section></aside>
 </div>`;
 refreshLab()
}
function resetLab(){
 data.experiments[num]=[...experiments[num].initial];save();labs();
 $('[data-do=resetlab]').focus({preventScroll:true});toast('Settings reset. Completed labs stay credited.')
}
function labInput(el){
 const state=data.experiments[num],i=Number(el.dataset.lab);
 state[i]=el.type==='checkbox'?el.checked:Number(el.value);
 if(el.type==='range')$('#out'+i).textContent=state[i]+el.dataset.unit;
 save();refreshLab()
}
function refreshLab(){
 const [ok,feedback,output='']=experiments[num].check(data.experiments[num]);
 $('#results').innerHTML=output;
 $('#verdict').innerHTML=`<div class="response ${ok?'good':'hint'}"><b>${ok?'Goal reached':'What to try'}</b><p>${feedback}</p></div>`;
 if(ok&&!data.labs[num]){
  data.labs[num]=true;save();$('.chosen .stage-no').innerHTML=icon('check',15);toast('Lab complete · '+labTitles[num])
 }
 $('#credit').innerHTML=data.labs[num]?`<span class="pill">${icon('check',14)} Completed</span>`:''
}
function selectField(state,i,name,options,desc=''){
 return `<div class="lab-field"><label for="field${i}">${name}</label>${desc?`<p class="smalltext">${desc}</p>`:''}
 <select id="field${i}" data-lab="${i}">${options.map((v,j)=>`<option value="${j}" ${state[i]===j?'selected':''}>${v}</option>`).join('')}</select><div class="signal" id="signal${i}" aria-live="polite"></div></div>`
}
function slider(state,i,name,max,step=1,unit='',min=1){
 return `<label class="slider">${name}<output id="out${i}">${state[i]}${unit}</output><input aria-label="${name}" type="range" min="${min}" max="${max}" step="${step}" value="${state[i]}" data-lab="${i}" data-unit="${unit}"></label>`
}
function metrics(pairs){
 return '<div class="metrics">'+pairs.map(([val,label])=>`<div><strong>${val}</strong><small>${label}</small></div>`).join('')+'</div>'
}
const jobs=[
 ['Publish a service alert','Two dispatchers disagree on the time. Sent alerts cannot be recalled.',1,'A human must resolve the time and explicitly approve delivery. Drafting the notice can still be delegated.'],
 ['Rebuild schedule fixtures','There is a trusted reference for comparison. The branch is disposable. One worker is enough and no one is on shift.',3,'Let one worker rebuild and compare results unattended. Stop at a mismatch and leave the branch for review.'],
 ['Investigate an ambiguous badge','One developer is available. You need to test hypotheses together and ask a rider which reading makes sense.',2,'Pair with one worker. Keep an interactive decision point while the expected behavior is uncertain.'],
 ['Audit three feeds by noon','Three separate reports take an hour each. One hour remains. Each worker can inspect a different read-only snapshot.',4,'Assign one report per worker. Agree on a common format and review the three reports together.']
];
function delegateControls(state){
 return jobs.map(([name,desc],i)=>selectField(state,i,name,['Choose an arrangement','S1 · Require approval','S2 · Work side by side','S3 · One worker runs alone','S4 · Parallel workers'],desc)).join('')
}
function checkDelegation(state){
 let matches=0;
 jobs.forEach(([,,key,why],i)=>{
  const ok=key===state[i];if(ok)matches++;
  $('#signal'+i).innerHTML=state[i]?`<div class="response ${ok?'good':'wrong'}">${ok?'Good fit. ':'Reconsider. '}${why}</div>`:''
 });
 return [matches===jobs.length,matches===jobs.length?'You adjusted both autonomy and coordination. Revisit the plan if the rollback path or the available checks change.':`${matches} of 4 matched. Ask what must be decided before the agent acts and which work can proceed independently.`]
}

// Expected IDs are specified independently of the picker. Times are minutes after midnight.
const schedules=[
 ['One future sailing', [['North',610]], 'North'],
 ['A cancellation', [['East',603,true],['South',615]], 'South'],
 ['On the boundary', [['North',600],['South',605]], 'North'],
 ['Out of order', [['West',640],['East',618]], 'East'],
 ['No eligible trip', [['North',599]], null]
];
function nextSailing(trips,now){
 const eligible=trips.filter(t=>!t.cancelled && t.minute>=now);
 eligible.sort((a,b)=>a.minute-b.minute);
 return eligible[0]?.id??null;
}
const implementations=[
 ['Reference',nextSailing],
 ['Allows cancelled trips',(trips,now)=>nextSailing(trips.map(t=>({...t,cancelled:false})),now)],
 ['Excludes exactly now',(trips,now)=>nextSailing(trips.filter(t=>t.minute>now),now)],
 ['Takes first in list',(trips,now)=>trips.find(t=>!t.cancelled&&t.minute>=now)?.id??null],
 ['Falls back to first trip',(trips,now)=>nextSailing(trips,now)??trips[0]?.id??null]
];
function testControls(state){
 return `<fieldset class="fixtures"><legend>Choose tests to run</legend>${schedules.map(([name,rows,expected],i)=>`<label>
 <input type="checkbox" data-lab="${i}" ${state[i]?'checked':''}><span><b>${name}</b>
 <span class="smalltext">${rows.map(([id,min,cancelled])=>`${pad(Math.floor(min/60))}:${pad(min%60)} ${id}${cancelled?' (cancelled)':''}`).join(', ')} → ${expected??'No result'}</span></span></label>`).join('')}</fieldset>
 <details><summary>View the reference code</summary><p>Times are minutes after midnight. The test clock is fixed at 600. The function returns a sailing ID or null.</p><pre><code>${clean(nextSailing.toString())}</code></pre></details>`
}
function runTests(state){
 const chosen=schedules.filter((_,i)=>state[i]);
 return implementations.map(([name,fn])=>{
  const failures=[];
  for(const [label,rows,expected] of chosen){
   const trips=rows.map(([id,minute,cancelled=false])=>({id,minute,cancelled}));
   const actual=fn(trips,600);
   if(actual!==expected)failures.push(`${label} expected ${expected??'no result'}, got ${actual??'no result'}`)
  }
  return {name,failures}
 })
}
function checkTests(state){
 const results=runTests(state),size=state.filter(Boolean).length;
 const caught=results.slice(1).filter(r=>r.failures.length).length;
 const referenceOK=!results[0].failures.length;
 const ok=caught===4&&referenceOK&&size===4;
 const feedback=!size?'Select a timetable to start testing.':!referenceOK?'The reference disagrees with a test. Check the expected result first.':caught<4?'Look at the surviving bugs. Choose a timetable where the incorrect rule would produce a different ID.':ok?'Every remaining test catches a different bug. This proves the suite can distinguish these four mistakes. Other defects can still escape.':'Try removing the test that every implementation passes. Check whether you still catch all four bugs.';
 const table=results.map(({name,failures},i)=>{
  const pass=i?failures.length:!failures.length;
  const verdict=!size?'Idle':i?(pass?'Caught':'Survived'):(pass?'Pass':'Fail');
  return `<div class="result-row"><div>${name}${failures.length?`<p class="smalltext">${failures.join('. ')}</p>`:''}</div><b class="pill ${size&&!pass?'wrong':''}">${verdict}</b></div>`
 }).join('');
 return [ok,feedback,`<h3 class="result-title">${caught} of 4 bugs caught · ${size} ${size===1?'test':'tests'}</h3>${table}`]
}

const handoffs=[
 ['Agree on the delay field','Choose a single owner to publish a shared example of the unit and rounding rule.'],
 ['Implement the parser','Use the agreed example to convert the incoming feed to the shared format.'],
 ['Render the delay badge','Use the same example to display a delay in whole minutes.'],
 ['Check a real feed through both layers','A person outside both implementations owns the expected result. A 600-second delay should display as 10 minutes.']
];
function splitControls(state){
 const roles=['Assign work','Round 1 · Lead','Round 2 · Worker A','Round 2 · Worker B','Round 3 · Reviewer'];
 return handoffs.map(([name,desc],i)=>selectField(state,i,name,i?roles:[...roles,'Round 1 · Two editors'],desc)).join('')
}
function checkSplit([spec,parser,view,review]){
 const errors=[];
 if(spec!==1)errors.push(spec===5?'Two people are editing the same contract. Give the final wording to one lead.':'Publish the contract before either implementation starts.');
 if(![2,3].includes(parser)||![2,3].includes(view))errors.push('Assign the two implementation tasks to workers in round 2.');
 else if(parser===view)errors.push('One worker has two tasks in the same round. Move either one to the other worker.');
 if(review!==4)errors.push('Once both layers are ready, send the combined result to an independent reviewer.');
 const ok=!errors.length;
 const named=n=>['Unassigned','Lead','Worker A','Worker B','Reviewer','Both workers'][n];
 const output=evidence([['Contract',named(spec)],['Parallel work',`Parser → ${named(parser)} · Badge → ${named(view)}`],['Integration',named(review)]]);
 return [ok,ok?'The handoff is explicit. Ask the reviewer to feed 600 seconds through the parser and confirm the badge displays 10 minutes. A separate check of each layer might miss a unit mismatch.':errors[0],output]
}

const requiredChecks=['time','cancellations','sorting','empty'];
const allPassed=Object.fromEntries(requiredChecks.map(key=>[key,'pass']));
const fixes=[{...allPassed,cancellations:'skip'},{...allPassed,cancellations:'fail'},allPassed];
const blocked=[{...allPassed,sorting:'fail'}];
function runControls(state){
 return selectField(state,0,'Success rule',['Zero failures','All four named checks pass'])+
 slider(state,1,'Maximum attempts',6)+
 selectField(state,2,'Repeated failure',['Retry until the cap','Escalate on a repeat'])
}
function simulateRun(stream,[strict,limit,stop]){
 let previous='',status='Limit reached';
 const log=[];
 for(let i=0;i<limit;i++){
  const report=stream[Math.min(stream.length-1,i)];
  const failed=requiredChecks.filter(k=>report[k]==='fail');
  const missing=requiredChecks.filter(k=>!['fail','pass'].includes(report[k]));
  const signature=JSON.stringify([failed,missing]);
  const count=requiredChecks.length-failed.length-missing.length;
  const summary=[count+' passed',...failed.map(k=>k+' failed'),...missing.map(k=>k+' skipped')].join(', ');
  log.push([`Try ${i+1} · $${(i+1)*2}`,summary]);
  if(!failed.length&&(!strict||!missing.length)){
   status=missing.length?'False success':'Verified';break
  }
  if(stop&&failed.length&&previous===signature){status='Escalated';break}
  previous=signature
 }
 return {log,status}
}
function checkRuns(state){
 const a=simulateRun(fixes,state),b=simulateRun(blocked,state);
 const ok=a.status==='Verified'&&b.status==='Escalated'&&state[1]<=3;
 const hint=a.status==='False success'?'The runner declared success even though cancellations were never checked. Strengthen the rule.':state[1]>3?'The configured cap allows more than $6. Limit the total number of attempts, including the first one.':a.status!=='Verified'?'The repair needs three attempts to finish. Allow enough attempts within the budget.':b.status!=='Escalated'?'The sorting failure repeats with no new evidence. Send it to a person before spending more.':'The repair passed on attempt three. The stalled run handed off on attempt two. Include the failing sorting fixture and the last patch in the handoff.';
 return [ok,hint,`<p class="formula">${state[1]} × $2 = $${state[1]*2} maximum per run</p>`+[a,b].map(({status,log},i)=>`<h3 class="result-title">${i?'Stalled run':'Repair run'} · ${status}</h3>${evidence(log)}`).join('')]
}
function reviewControls(state){
 return slider(state,0,'Workers',8)+slider(state,1,'Time reserved each day',60,5,' min',0)+
 selectField(state,2,'Review materials',['Patch only · 30 min','Evidence packet · 20 min'])
}
function checkReview([workers,reserve,packet]){
 const duration=packet?20:30,minutes=120-reserve;
 const capacity=Math.floor(minutes/duration),reviewed=Math.min(workers,capacity),queue=5*(workers-reviewed);
 const ok=reviewed===4&&!queue&&reserve>=30;
 const hint=reserve<30?'Reserve at least 30 minutes first. Time for interruptions is part of the plan.':!packet?'Even three reviews at 30 minutes each consume 90 minutes. Try requiring a short evidence packet.':capacity<4?'The reserved time leaves fewer than 80 minutes. Adjust it while protecting the minimum buffer.':queue?'Changes are arriving faster than you can review them. Reduce the number of active workers.':workers<4?'You have room for more work. Increase the worker count while checking the queue.':'You can review four changes and protect the buffer. Measure your own review times before applying this model to a real team.';
 return [ok,hint,metrics([[capacity,'Daily capacity'],[reviewed,'Reviewed per day'],[queue,'Waiting after 5 days']])+`<div class="formula">${minutes} min ÷ ${duration} min = ${capacity} full reviews per day</div><p class="smalltext">Each day starts with yesterday’s queue. Unused minutes expire at the end of each day. The model assumes uniform changes and no rework.</p>`]
}
