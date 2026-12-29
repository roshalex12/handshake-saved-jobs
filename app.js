const $ = id => document.getElementById(id);
const paths = {
 Home:'M3 10l9-7 9 7v11h-7v-7h-4v7H3z',
 Jobs:'M2 7h20v14H2z M8 7V3h8v4M2 12q10 4 20 0M12 13v3',
 'Career center':'M2 8l10-5 10 5-10 5z M6 11v6q6 5 12 0v-6M22 8v8',
 'Jobs toolkit':'M10 3l2 7 7 2-7 2-2 7-2-7-6-2 6-2zM19 2v6m-3-3h6',
 Inbox:'M2 5h20v14H2z M2 5l10 8L22 5',
 Events:'M3 5h18v16H3zM8 3v4m8-4v4M3 10h18',
 People:'M15 21v-2a6 5 0 0 0-12 0v2 M9 4a4 4 0 1 0 .1 0M16 4q7 4 0 8m1 3q5 1 4 6',
 Employers:'M3 21h18M5 21V3h11v18m0-12h4v12M9 7h3m-3 4h3m-3 4h3',
 Feed:'M3 4h18v16H3zM7 8h10M7 12h10M7 16h6',
 'AI Skills Studio':'M12 2l10 10-10 10L2 12zM12 8v8m-4-4h8',
 Showcase:'M3 5h18v14H3zM3 17l6-6 5 5 3-3 4 4M15 9h1',
 clock:'M12 2a10 10 0 1 0 .1 0M12 6v6l4 2',
 bookmark:'M6 3h12v18l-6-4-6 4z'
};
function icon(name,size=21){
 return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${name==='bookmark'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
}
$('nav').innerHTML=Object.keys(paths).slice(0,11).map((name,i)=>
 ([4,9].includes(i)?'<hr>':'')+`<div class="navitem ${i===1?'active':''}">${icon(name)}${name}</div>`).join('');
// Task durations are illustrative estimates, in minutes.
const resume=['Tailor your resume',10], review=['Review application',5],
 letter=['Write a cover letter',20], link=['Add a portfolio link',5];
const jobs=[
 ['Orbit Grove','Software Engineering Intern','San Francisco, CA','Hybrid',42,0,'#5035bc','<g fill="none" stroke="white" stroke-width="3"><ellipse cx="18" cy="18" rx="8" ry="16" transform="rotate(45 18 18)"/><ellipse cx="18" cy="18" rx="8" ry="16" transform="rotate(-45 18 18)"/></g>',[resume,['Answer two short questions',10],review],'Build a search interface for campus clubs. Work with a mentor to test how quickly new students can find a group to join.'],
 ['Fernbyte','Product Design Intern','New York, NY','On-site',36,1,'#095645','<path fill="#c1fc75" d="M4 30V16Q4 3 18 3v13Q5 16 4 30M18 17Q18 3 33 3q0 14-15 14M4 33q0-15 15-15h13q0 15-15 15"/>',[resume,link,letter,review],'Design an onboarding flow for a neighborhood garden exchange. Include a case study that explains one design tradeoff.'],
 ['Sundial Labs','Data Science Intern','United States','Remote',38,2,'#ffe5b8',Array.from({length:12},(_,i)=>'<path transform="rotate('+i*30+' 18 18)" stroke="#ed521a" stroke-width="4" d="M18 2v11"/>').join(''),[resume,['Attach your transcript',5],review],'Explore patterns in solar panel output and build a forecast that small energy co-ops can use.'],
 ['Peakparcel','Frontend Engineering Intern','Austin, TX','Hybrid',40,4,'#cde7ff','<path fill="#1454bb" d="M1 29L14 5h9L10 29zm13 0L27 5l8 24z"/>',[resume,link,review],'Build accessible tracking pages for bike couriers. Share a project that works well on mobile.'],
 ['Petalframe','UX Research Intern','Seattle, WA','Hybrid',34,6,'#ffd6e5','<path fill="#9f2058" d="M18 18C-8 19 5-8 18 13 31-8 44 19 18 18 44 17 31 44 18 23 5 44-8 17 18 18"/>',[resume,letter,review],'Interview student artists about how they organize their portfolios and share your findings with the design team.']
].map(([company,title,city,mode,pay,days,color,mark,tasks,about],id)=>({company,title,city,mode,pay,days,color,mark,tasks,about,id}));
const fresh=()=>jobs.map((_,i)=>({done:[[0],[],[0],[],[0]][i],applied:false}));
let state=fresh(), selected=0, applied=false, limit=0, timer;
try{state=JSON.parse(localStorage.getItem('jobBreak-v1'))||state}catch{}
function save(){
 try{localStorage.setItem('jobBreak-v1',JSON.stringify(state))}catch{notify('Progress is available for this session only.')}
}
function notify(msg){
 $('notice').textContent=msg;
 clearTimeout(timer);timer=setTimeout(()=>$('notice').textContent='',3000);
}
const remaining=j=>j.tasks.reduce((sum,t,i)=>sum+(state[j.id].done.includes(i)?0:t[1]),0);
const due=j=>j.days===0?'Due today':j.days===1?'Due tomorrow':'Due in '+j.days+' days';
const logo=j=>`<span class="logo" style="background:${j.color}"><svg aria-hidden="true" width="34" height="34" viewBox="0 0 36 36">${j.mark}</svg></span>`;
const badge=j=>`<span class="pill">${applied?'✓ Applied':remaining(j)?icon('clock',15)+remaining(j)+' min left':'✓ Ready to apply'}</span>`;
function render(){
 const n=state.filter(s=>s.applied).length;
 $('tabs').innerHTML=['Saved','Applied'].map((v,i)=>`<button aria-pressed="${applied===!!i}" class="${applied===!!i?'on':''}" data-tab="${i}">${v} (${i?n:jobs.length-n})</button>`).join('');
 $('budget').hidden=applied;
 $('times').innerHTML=[0,15,30,45].map(m=>`<button aria-pressed="${limit===m}" data-min="${m}" class="${limit===m?'on':''}">${m?m+' min':'Any time'}</button>`).join('');
 const visible=jobs.filter(j=>state[j.id].applied===applied&&(applied||!limit||remaining(j)<=limit));
 visible.sort([(a,b)=>a.days-b.days,(a,b)=>remaining(a)-remaining(b),(a,b)=>b.pay-a.pay][$('sort').selectedIndex]);
 $('count').textContent=visible.length+(visible.length===1?' job':' jobs')+(limit&&!applied?' within '+limit+' min':'');
 const j=visible.find(x=>x.id===selected)||visible[0];
 selected=j?.id;
 $('list').innerHTML=visible.map(x=>`<button class="card ${x===j?'selected':''}" aria-pressed="${x===j}" data-job="${x.id}">
 <span class="identity">${logo(x)}<span style="flex:1"><strong>${x.company}</strong><span style="display:block;font-size:17px;font-weight:bold;margin-top:5px">${x.title}</span><span class="meta">${x.city} · ${x.mode}</span></span>${icon(applied?'Jobs':'bookmark',18)}</span>
 <span class="row">${badge(x)}<span class="due ${!applied&&x.days<2?'soon':''}">${applied?'Demo only':due(x)}</span></span></button>`).join('');
 $('detail').hidden=!j;
 if(!j){
 $('list').innerHTML=`<div class="empty"><h3>${applied?'No applications yet':limit&&n<jobs.length?'Nothing fits this break':'All caught up'}</h3><p>${applied?'Finish a saved checklist and submit a demo application.':limit&&n<jobs.length?'Choose a longer break or select Any time.':'See your completed applications under Applied.'}</p></div>`;return;
 }
 const done=state[j.id].done;
 $('detail').innerHTML=`<div class="identity">${logo(j)}<div><strong>${j.company}</strong><h2>${j.title}</h2></div></div>
 <div class="meta">${j.city} · ${j.mode} &nbsp; · &nbsp; $${j.pay}/hr &nbsp; · &nbsp; Summer internship</div>
 ${applied?'':'<p class="due '+(j.days<2?'soon':'')+'">'+due(j)+' at 11:59 PM</p>'}
 <hr><div class="row"><h3>Application checklist</h3>${badge(j)}</div>
 <p>${done.length} of ${j.tasks.length} complete${applied?' · Demo application only':' · Times are estimates'}</p>
 <progress aria-label="Tasks completed" max="${j.tasks.length}" value="${done.length}"></progress>
 ${j.tasks.map(([task,min],i)=>`<label class="task"><input type="checkbox" data-task="${i}" ${done.includes(i)?'checked':''} ${applied?'disabled':''}><span>${task}</span><span>${min} min</span></label>`).join('')}
 <div class="actions"><p>${applied?'Nothing was sent.':remaining(j)?'Check off each task to apply.':'Ready for a final check.'}</p>
 <button class="primary" id="apply" ${remaining(j)?'disabled':''}>${applied?'Move to saved':'Apply in demo'}</button></div>
 <hr><h3>About the role</h3><p>${j.about}</p>`;
}
function confirmAction(title,body,label,action){
 $('question').textContent=title;$('explain').textContent=body;$('yes').textContent=label;
 const dialog=document.querySelector('dialog');dialog.returnValue='';
 dialog.onclose=()=>{if(dialog.returnValue==='yes'){action();save();render()}};
 dialog.showModal();
}
$('sort').onchange=render;
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const {tab,min,job}=b.dataset;
 if(b.id==='reset')return confirmAction('Reset the demo?','Restore the five saved jobs and their original checklists.','Reset',()=>{
 state=fresh();selected=0;limit=0;applied=false;$('sort').selectedIndex=0;
 });
 if(b.id==='apply'){
 if(applied){state[selected].applied=false;applied=false;limit=0;save();render();return}
 return confirmAction('Submit demo application?',jobs[selected].title+' at '+jobs[selected].company+'. This moves the job to Applied. Nothing will be sent to an employer.','Submit demo',()=>{
 state[selected].applied=true;applied=true;notify('Demo application complete');
 });
 }
 if(tab!==undefined){applied=!!Number(tab);selected=null}
 else if(min!==undefined)limit=Number(min);
 else if(job!==undefined)selected=Number(job);
 else return;
 render();
 document.querySelector(tab!==undefined?'[data-tab="'+tab+'"]':min!==undefined?'[data-min="'+min+'"]':'[data-job="'+job+'"]')?.focus({preventScroll:true});
 if(job!==undefined&&innerWidth<=820)$('detail').scrollIntoView({block:'start'});
});
$('detail').onchange=e=>{
 const i=Number(e.target.dataset.task),s=state[selected];
 s.done=e.target.checked?[...s.done,i]:s.done.filter(t=>t!==i);
 save();render();
 const input=document.querySelector('[data-task="'+i+'"]');
 if(selected===sIndex(s))input?.focus({preventScroll:true});
 else notify('Time estimate changed. Choose Any time to see this job.');
};
function sIndex(s){return state.indexOf(s)}
render();
