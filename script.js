const menuButton=document.querySelector('.menu-button');
const nav=document.querySelector('.nav-links');
function closeNavigation(){if(!menuButton||!nav)return;nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open navigation');const symbol=menuButton.querySelector('span');if(symbol)symbol.textContent='＋'}
if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');const symbol=menuButton.querySelector('span');if(symbol)symbol.textContent=open?'−':'＋'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNavigation));document.addEventListener('keydown',event=>{if(event.key==='Escape')closeNavigation()})}
const revealItems=document.querySelectorAll('.reveal');
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.1});revealItems.forEach(el=>observer.observe(el));}else revealItems.forEach(el=>el.classList.add('visible'));
const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
const projectData={
 sochi:{kicker:'ARCHITECTURE / SOCHI',title:'Twelve villas on one slope',copy:'The portfolio describes a small mountain village shaped as a coordinated group of twelve homes. The work considered placement, paths, terraces, privacy, and the relation between individual houses and shared terrain.',note:'Source: artist-owned ArchPortfolio.pdf, pages 6–7. Team project; exact role, awards, and attribution to collaborators should be confirmed before a client-facing case study.'},
 barnhouse:{kicker:'RESIDENTIAL / 2022',title:'Barnhouse',copy:'A compact residential study designed on a short schedule and low budget. The portfolio frames this as an exercise in reducing waste and finding a clear plan within practical constraints.',note:'Source: artist-owned ArchPortfolio.pdf, page 8. Area, construction status, and project authorship should be checked before external claims.'},
 kolomna:{kicker:'INTERIOR / KOLOMNA / 2023',title:'A small loft, opened up',copy:'A compact apartment renovation using exposed brick, concrete, timber, and mirrors to add visual depth without pretending the footprint is larger than it is.',note:'Source: artist-owned ArchPortfolio.pdf, pages 9–11. Project images are portfolio-page snapshots; originals can replace these for a sharper public case study.'},
 moscow:{kicker:'INTERIOR / NEAR MOSCOW / 2021–23',title:'Villa Moscow',copy:'A large interior study developed across several stages. The source portfolio notes that the project did not reach completion after the client’s circumstances changed.',note:'Source: artist-owned ArchPortfolio.pdf, page 12. Shown as a study, with completion status disclosed.'},
 townhouse:{kicker:'ARCHITECTURE / SOCHI / 2023',title:'Townhouse renovation in progress',copy:'The artist portfolio describes a renovation responding to a problematic prior design and construction conditions, with attention to site context and corrective work.',note:'Source: artist-owned ArchPortfolio.pdf, page 13. Portfolio source says work was in progress; current status needs confirmation.'},
 garage:{kicker:'STUDIO / SPA / 2021–23',title:'Garage studio + spa',copy:'A garage conversion concept bringing a music studio, sauna, spa, and lounge into one sequence. The portfolio marks the project as still under construction at the time of documentation.',note:'Source: artist-owned ArchPortfolio.pdf, page 13. Current construction status needs an update.'},
 spectre:{kicker:'GAME / PLAYTEST NOTES',title:'Spectre Divide',copy:'A research folder of playtest remarks and ideas. This archive entry marks the thread as user research and observation rather than claiming a shipped game contribution.',note:'Source: user-described Drive folder title. Add the original notes, dates, and approved screenshots when the public portfolio assets are selected.'},
 luxor:{kicker:'SCULPTURE / CONSULTING / MANHATTAN',title:'Luxor Lounge',copy:'Nikita says he consulted and made sculptures for Luxor Lounge with LIBER Creative colleague Evgenii Borschov. The public portfolio entry is an early record of that applied art work and collaboration.',note:'Source: artist-provided description. Evgenii’s role and any image permissions should be confirmed. Public search identifies a Luxor Lounge in Greenwich Village, Manhattan, but does not independently establish this collaboration.'}
};
const dialog=document.querySelector('.project-dialog');
document.querySelectorAll('.project-open').forEach(button=>button.addEventListener('click',()=>{const d=projectData[button.dataset.project];if(!d||!dialog||typeof dialog.showModal!=='function')return;const kicker=document.querySelector('#dialogKicker'),title=document.querySelector('#dialogTitle'),copy=document.querySelector('#dialogCopy'),note=document.querySelector('#dialogNote'),image=document.querySelector('#dialogImage'),source=button.querySelector('img');if(!kicker||!title||!copy||!note)return;kicker.textContent=d.kicker;title.textContent=d.title;copy.textContent=d.copy;note.textContent=d.note;if(image){if(source){image.src=source.currentSrc||source.src;image.alt=source.alt||d.title;image.hidden=false}else{image.removeAttribute('src');image.alt='';image.hidden=true}}dialog.showModal()}));
const projectDialogClose=document.querySelector('.dialog-close');if(projectDialogClose&&dialog)projectDialogClose.addEventListener('click',()=>dialog.close());dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false')});button.classList.add('active');button.setAttribute('aria-pressed','true');document.querySelectorAll('.project-card').forEach(card=>{card.hidden=button.dataset.filter!=='all'&&card.dataset.category!==button.dataset.filter})}));
const deviceCopy={studio:['STUDIO NODE · 04','TODAY / STUDIO','Everything in its place.'],venue:['VENUE DISPLAY · 02','TONIGHT / FRONT ROOM','A room with a pulse.'],workshop:['WORKSHOP TABLE · 08','SESSION / OPEN LAB','Make the rough thing real.']};
document.querySelectorAll('.device').forEach(button=>button.addEventListener('click',()=>{const copy=deviceCopy[button.dataset.device],status=document.querySelector('#mockStatus'),eyebrow=document.querySelector('#mockEyebrow'),headline=document.querySelector('#mockHeadline'),mockUi=document.querySelector('#mockUi');if(!copy||!status||!eyebrow||!headline||!mockUi)return;document.querySelectorAll('.device').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false')});button.classList.add('active');button.setAttribute('aria-pressed','true');const [nextStatus,nextEyebrow,nextHeadline]=copy;status.textContent=nextStatus;eyebrow.textContent=nextEyebrow;headline.textContent=nextHeadline;mockUi.style.transform=`rotate(${button.dataset.device==='venue'?'1':'-1.3'}deg)`}));
const range=document.querySelector('#accountsRange');range?.addEventListener('input',()=>{const n=Number(range.value),rev=n*99,pool=rev*.3,margin=rev*.7,value=document.querySelector('#accountsValue'),revenue=document.querySelector('#poolRevenue'),cost=document.querySelector('#poolCost'),remainder=document.querySelector('#poolMargin');if(value)value.textContent=n;if(revenue)revenue.textContent='$'+rev.toLocaleString();if(cost)cost.textContent='$'+pool.toLocaleString(undefined,{maximumFractionDigits:2});if(remainder)remainder.textContent='$'+margin.toLocaleString(undefined,{maximumFractionDigits:2})});
const trackedSections=[
  {id:'top',label:'INTRO',element:document.querySelector('.hero')},
  {id:'opening',label:'OPENING NOTE',element:document.querySelector('#opening')},
  {id:'biography',label:'BIOGRAPHY',element:document.querySelector('#biography')},
  {id:'work',label:'SELECTED WORK',element:document.querySelector('#work')},
  {id:'digital-projects',label:'DIGITAL PROJECTS',element:document.querySelector('#digital-projects')},
  {id:'notes',label:'FIELD NOTES',element:document.querySelector('#notes')},
  {id:'liber',label:'LIBER',element:document.querySelector('#liber')},
  {id:'radio-club',label:'RADIO CLUB',element:document.querySelector('#radio-club')},
  {id:'contact',label:'CONTACT',element:document.querySelector('#contact')}
].filter(item=>item.element);
const progress=document.querySelector('#chapterProgress');
const current=document.querySelector('#chapterCurrent');
const sectionNow=document.querySelector('#sectionNow');
const railLinks=[...document.querySelectorAll('.section-rail a')];
let activeSection=-1;
function setActiveSection(index){
  if(index<0||index>=trackedSections.length||index===activeSection)return;
  activeSection=index;
  trackedSections.forEach((item,i)=>item.element.classList.toggle('is-current',i===index));
  railLinks.forEach((link,i)=>{if(i===index)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')});
  const number=String(index+1).padStart(2,'0');
  if(current)current.textContent=number;
  if(sectionNow)sectionNow.textContent=number+' / '+String(trackedSections.length).padStart(2,'0')+' · '+trackedSections[index].label;
}
function updatePageProgress(){
  const max=document.documentElement.scrollHeight-innerHeight;
  if(progress)progress.style.width=(max>0?Math.max(0,Math.min(100,scrollY/max*100)):0)+'%';
  const marker=innerHeight*.42;
  let nearest=0,best=Infinity;
  trackedSections.forEach((item,i)=>{
    const rect=item.element.getBoundingClientRect();
    const distance=marker<rect.top?rect.top-marker:marker>rect.bottom?marker-rect.bottom:0;
    if(distance<best){best=distance;nearest=i}
  });
  setActiveSection(nearest);
}
trackedSections.forEach(item=>item.element.classList.add('screen-section'));
if('IntersectionObserver'in window){
  const sectionObserver=new IntersectionObserver(entries=>{
    const visible=entries.filter(entry=>entry.isIntersecting);
    if(visible.length){
      const marker=innerHeight*.42;
      visible.sort((a,b)=>Math.abs((a.boundingClientRect.top+a.boundingClientRect.bottom)/2-marker)-Math.abs((b.boundingClientRect.top+b.boundingClientRect.bottom)/2-marker));
      const index=trackedSections.findIndex(item=>item.element===visible[0].target);
      setActiveSection(index);
    }
  },{rootMargin:'-18% 0px -42% 0px',threshold:[0,.08,.2,.4]});
  trackedSections.forEach(item=>sectionObserver.observe(item.element));
}
document.body.classList.add('section-fade-ready');
window.addEventListener('scroll',updatePageProgress,{passive:true});
window.addEventListener('resize',updatePageProgress,{passive:true});
railLinks.forEach((link,index)=>link.addEventListener('click',()=>setActiveSection(index)));
updatePageProgress();

const queueToggle=document.querySelector('.queue-toggle');const queuePanel=document.querySelector('#queuePanel');const queueIcon=queueToggle?.querySelector('span');if(queueToggle&&queuePanel)queueToggle.addEventListener('click',()=>{const open=queuePanel.hidden;queuePanel.hidden=!open;queueToggle.setAttribute('aria-expanded',String(open));if(queueIcon)queueIcon.textContent=open?'−':'＋'});

const embedDialog=document.querySelector('.embed-dialog');
const appFrame=document.querySelector('#appFrame');
const embedTitle=document.querySelector('#embedTitle');
const allowedEmbeds=new Set(['https://liberpict.com/jericho-alliance/sip','https://liberpict.com/jericho-alliance/id','https://liberpict.com/negotiations','https://liberpict.com/declaration-of-presence',...['calculator','downloads-manager','file-converter','gallery-control','media-enhancer','project-manager','project-tracker','revex','secure-chat','specifications'].map(name=>'https://liberpict.com/liber-apps/apps/'+name)]);
document.querySelectorAll('.embed-launch').forEach(button=>button.addEventListener('click',()=>{const src=button.dataset.embed;if(!allowedEmbeds.has(src)||!embedDialog||!appFrame||!embedTitle||typeof embedDialog.showModal!=='function')return;embedTitle.textContent=button.dataset.title||'LIBER app preview';appFrame.src=src;embedDialog.showModal()}));
function closeEmbed(){embedDialog?.close();if(appFrame)appFrame.removeAttribute('src')}
document.querySelector('.embed-close')?.addEventListener('click',closeEmbed);
embedDialog?.addEventListener('click',e=>{if(e.target===embedDialog)closeEmbed()});
const queueLinks=[...document.querySelectorAll('#queuePanel a')];let activeTrack=0;
function selectTrack(index){if(!queueLinks.length)return;activeTrack=(index+queueLinks.length)%queueLinks.length;const link=queueLinks[activeTrack];const label=link.textContent.replace(/^\d+\s*[·.]\s*/, '').replace(/\s*↗\s*$/,'');const play=document.querySelector('#playButton'),prompt=document.querySelector('#listenPrompt');if(prompt)prompt.textContent=label+' · open to listen';if(play){play.href=link.href;play.setAttribute('aria-label','Open '+label+' on its streaming platform')}queueLinks.forEach((item,i)=>item.setAttribute('aria-current',i===activeTrack?'true':'false'))}
document.querySelector('#previousTrack')?.addEventListener('click',()=>selectTrack(activeTrack-1));
document.querySelector('#nextTrack')?.addEventListener('click',()=>selectTrack(activeTrack+1));
queueLinks.forEach((link,i)=>link.addEventListener('click',()=>selectTrack(i)));
selectTrack(0);

const archiveDialog=document.querySelector('.image-dialog');const archiveImage=archiveDialog?.querySelector('img');const archiveCaption=archiveDialog?.querySelector('figcaption');document.querySelectorAll('.archive-image').forEach(button=>button.addEventListener('click',()=>{const label=button.querySelector('span');if(!archiveDialog||!archiveImage||!archiveCaption||!label||!button.dataset.full||typeof archiveDialog.showModal!=='function')return;archiveImage.src=button.dataset.full;archiveImage.alt=button.getAttribute('aria-label')||label.textContent;archiveCaption.textContent=label.textContent;archiveDialog.showModal()}));const imageDialogClose=document.querySelector('.image-dialog-close');if(imageDialogClose&&archiveDialog)imageDialogClose.addEventListener('click',()=>archiveDialog.close());archiveDialog?.addEventListener('click',e=>{if(e.target===archiveDialog)archiveDialog.close()});document.querySelectorAll('.archive-filter-btn').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.archive-filter-btn').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});document.querySelectorAll('.archive-image').forEach(card=>card.hidden=button.dataset.archiveFilter!=='all'&&card.dataset.archiveGroup!==button.dataset.archiveFilter)}));
+rev.toLocaleString();if(cost)cost.textContent=`${pool.toLocaleString(undefined,{maximumFractionDigits:2})}`;if(remainder)remainder.textContent=`${margin.toLocaleString(undefined,{maximumFractionDigits:2})}`});
const sections=[...document.querySelectorAll('main>section')];const progress=document.querySelector('#chapterProgress');const current=document.querySelector('#chapterCurrent');
function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight; if(progress)progress.style.width=`${max>0?scrollY/max*100:0}%`;let index=0;sections.forEach((section,i)=>{if(section.getBoundingClientRect().top<innerHeight*.45)index=i});if(current)current.textContent=String(Math.min(index+1,8)).padStart(2,'0')}
window.addEventListener('scroll',updateScroll,{passive:true});updateScroll();

const queueToggle=document.querySelector('.queue-toggle');const queuePanel=document.querySelector('#queuePanel');const queueIcon=queueToggle?.querySelector('span');if(queueToggle&&queuePanel)queueToggle.addEventListener('click',()=>{const open=queuePanel.hidden;queuePanel.hidden=!open;queueToggle.setAttribute('aria-expanded',String(open));if(queueIcon)queueIcon.textContent=open?'−':'＋'});

const embedDialog=document.querySelector('.embed-dialog');
const appFrame=document.querySelector('#appFrame');
const embedTitle=document.querySelector('#embedTitle');
const allowedEmbeds=new Set(['https://liberpict.com/jericho-alliance/sip','https://liberpict.com/jericho-alliance/id','https://liberpict.com/negotiations','https://liberpict.com/declaration-of-presence',...['calculator','downloads-manager','file-converter','gallery-control','media-enhancer','project-manager','project-tracker','revex','secure-chat','specifications'].map(name=>'https://liberpict.com/liber-apps/apps/'+name)]);
document.querySelectorAll('.embed-launch').forEach(button=>button.addEventListener('click',()=>{const src=button.dataset.embed;if(!allowedEmbeds.has(src)||!embedDialog||!appFrame||!embedTitle||typeof embedDialog.showModal!=='function')return;embedTitle.textContent=button.dataset.title||'LIBER app preview';appFrame.src=src;embedDialog.showModal()}));
function closeEmbed(){embedDialog?.close();if(appFrame)appFrame.removeAttribute('src')}
document.querySelector('.embed-close')?.addEventListener('click',closeEmbed);
embedDialog?.addEventListener('click',e=>{if(e.target===embedDialog)closeEmbed()});
const queueLinks=[...document.querySelectorAll('#queuePanel a')];let activeTrack=0;
function selectTrack(index){if(!queueLinks.length)return;activeTrack=(index+queueLinks.length)%queueLinks.length;const link=queueLinks[activeTrack];const label=link.textContent.replace(/^\d+\s*[·.]\s*/, '').replace(/\s*↗\s*$/,'');const play=document.querySelector('#playButton'),prompt=document.querySelector('#listenPrompt');if(prompt)prompt.textContent=label+' · open to listen';if(play){play.href=link.href;play.setAttribute('aria-label','Open '+label+' on its streaming platform')}queueLinks.forEach((item,i)=>item.setAttribute('aria-current',i===activeTrack?'true':'false'))}
document.querySelector('#previousTrack')?.addEventListener('click',()=>selectTrack(activeTrack-1));
document.querySelector('#nextTrack')?.addEventListener('click',()=>selectTrack(activeTrack+1));
queueLinks.forEach((link,i)=>link.addEventListener('click',()=>selectTrack(i)));
selectTrack(0);

const archiveDialog=document.querySelector('.image-dialog');const archiveImage=archiveDialog?.querySelector('img');const archiveCaption=archiveDialog?.querySelector('figcaption');document.querySelectorAll('.archive-image').forEach(button=>button.addEventListener('click',()=>{const label=button.querySelector('span');if(!archiveDialog||!archiveImage||!archiveCaption||!label||!button.dataset.full||typeof archiveDialog.showModal!=='function')return;archiveImage.src=button.dataset.full;archiveImage.alt=button.getAttribute('aria-label')||label.textContent;archiveCaption.textContent=label.textContent;archiveDialog.showModal()}));const imageDialogClose=document.querySelector('.image-dialog-close');if(imageDialogClose&&archiveDialog)imageDialogClose.addEventListener('click',()=>archiveDialog.close());archiveDialog?.addEventListener('click',e=>{if(e.target===archiveDialog)archiveDialog.close()});document.querySelectorAll('.archive-filter-btn').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.archive-filter-btn').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});document.querySelectorAll('.archive-image').forEach(card=>card.hidden=button.dataset.archiveFilter!=='all'&&card.dataset.archiveGroup!==button.dataset.archiveFilter)}));
+pool.toLocaleString(undefined,{maximumFractionDigits:2});if(remainder)remainder.textContent=`${margin.toLocaleString(undefined,{maximumFractionDigits:2})}`});
const sections=[...document.querySelectorAll('main>section')];const progress=document.querySelector('#chapterProgress');const current=document.querySelector('#chapterCurrent');
function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight; if(progress)progress.style.width=`${max>0?scrollY/max*100:0}%`;let index=0;sections.forEach((section,i)=>{if(section.getBoundingClientRect().top<innerHeight*.45)index=i});if(current)current.textContent=String(Math.min(index+1,8)).padStart(2,'0')}
window.addEventListener('scroll',updateScroll,{passive:true});updateScroll();

const queueToggle=document.querySelector('.queue-toggle');const queuePanel=document.querySelector('#queuePanel');const queueIcon=queueToggle?.querySelector('span');if(queueToggle&&queuePanel)queueToggle.addEventListener('click',()=>{const open=queuePanel.hidden;queuePanel.hidden=!open;queueToggle.setAttribute('aria-expanded',String(open));if(queueIcon)queueIcon.textContent=open?'−':'＋'});

const embedDialog=document.querySelector('.embed-dialog');
const appFrame=document.querySelector('#appFrame');
const embedTitle=document.querySelector('#embedTitle');
const allowedEmbeds=new Set(['https://liberpict.com/jericho-alliance/sip','https://liberpict.com/jericho-alliance/id','https://liberpict.com/negotiations','https://liberpict.com/declaration-of-presence',...['calculator','downloads-manager','file-converter','gallery-control','media-enhancer','project-manager','project-tracker','revex','secure-chat','specifications'].map(name=>'https://liberpict.com/liber-apps/apps/'+name)]);
document.querySelectorAll('.embed-launch').forEach(button=>button.addEventListener('click',()=>{const src=button.dataset.embed;if(!allowedEmbeds.has(src)||!embedDialog||!appFrame||!embedTitle||typeof embedDialog.showModal!=='function')return;embedTitle.textContent=button.dataset.title||'LIBER app preview';appFrame.src=src;embedDialog.showModal()}));
function closeEmbed(){embedDialog?.close();if(appFrame)appFrame.removeAttribute('src')}
document.querySelector('.embed-close')?.addEventListener('click',closeEmbed);
embedDialog?.addEventListener('click',e=>{if(e.target===embedDialog)closeEmbed()});
const queueLinks=[...document.querySelectorAll('#queuePanel a')];let activeTrack=0;
function selectTrack(index){if(!queueLinks.length)return;activeTrack=(index+queueLinks.length)%queueLinks.length;const link=queueLinks[activeTrack];const label=link.textContent.replace(/^\d+\s*[·.]\s*/, '').replace(/\s*↗\s*$/,'');const play=document.querySelector('#playButton'),prompt=document.querySelector('#listenPrompt');if(prompt)prompt.textContent=label+' · open to listen';if(play){play.href=link.href;play.setAttribute('aria-label','Open '+label+' on its streaming platform')}queueLinks.forEach((item,i)=>item.setAttribute('aria-current',i===activeTrack?'true':'false'))}
document.querySelector('#previousTrack')?.addEventListener('click',()=>selectTrack(activeTrack-1));
document.querySelector('#nextTrack')?.addEventListener('click',()=>selectTrack(activeTrack+1));
queueLinks.forEach((link,i)=>link.addEventListener('click',()=>selectTrack(i)));
selectTrack(0);

const archiveDialog=document.querySelector('.image-dialog');const archiveImage=archiveDialog?.querySelector('img');const archiveCaption=archiveDialog?.querySelector('figcaption');document.querySelectorAll('.archive-image').forEach(button=>button.addEventListener('click',()=>{const label=button.querySelector('span');if(!archiveDialog||!archiveImage||!archiveCaption||!label||!button.dataset.full||typeof archiveDialog.showModal!=='function')return;archiveImage.src=button.dataset.full;archiveImage.alt=button.getAttribute('aria-label')||label.textContent;archiveCaption.textContent=label.textContent;archiveDialog.showModal()}));const imageDialogClose=document.querySelector('.image-dialog-close');if(imageDialogClose&&archiveDialog)imageDialogClose.addEventListener('click',()=>archiveDialog.close());archiveDialog?.addEventListener('click',e=>{if(e.target===archiveDialog)archiveDialog.close()});document.querySelectorAll('.archive-filter-btn').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.archive-filter-btn').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});document.querySelectorAll('.archive-image').forEach(card=>card.hidden=button.dataset.archiveFilter!=='all'&&card.dataset.archiveGroup!==button.dataset.archiveFilter)}));
+rev.toLocaleString();if(cost)cost.textContent=`${pool.toLocaleString(undefined,{maximumFractionDigits:2})}`;if(remainder)remainder.textContent=`${margin.toLocaleString(undefined,{maximumFractionDigits:2})}`});
const sections=[...document.querySelectorAll('main>section')];const progress=document.querySelector('#chapterProgress');const current=document.querySelector('#chapterCurrent');
function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight; if(progress)progress.style.width=`${max>0?scrollY/max*100:0}%`;let index=0;sections.forEach((section,i)=>{if(section.getBoundingClientRect().top<innerHeight*.45)index=i});if(current)current.textContent=String(Math.min(index+1,8)).padStart(2,'0')}
window.addEventListener('scroll',updateScroll,{passive:true});updateScroll();

const queueToggle=document.querySelector('.queue-toggle');const queuePanel=document.querySelector('#queuePanel');const queueIcon=queueToggle?.querySelector('span');if(queueToggle&&queuePanel)queueToggle.addEventListener('click',()=>{const open=queuePanel.hidden;queuePanel.hidden=!open;queueToggle.setAttribute('aria-expanded',String(open));if(queueIcon)queueIcon.textContent=open?'−':'＋'});

const embedDialog=document.querySelector('.embed-dialog');
const appFrame=document.querySelector('#appFrame');
const embedTitle=document.querySelector('#embedTitle');
const allowedEmbeds=new Set(['https://liberpict.com/jericho-alliance/sip','https://liberpict.com/jericho-alliance/id','https://liberpict.com/negotiations','https://liberpict.com/declaration-of-presence',...['calculator','downloads-manager','file-converter','gallery-control','media-enhancer','project-manager','project-tracker','revex','secure-chat','specifications'].map(name=>'https://liberpict.com/liber-apps/apps/'+name)]);
document.querySelectorAll('.embed-launch').forEach(button=>button.addEventListener('click',()=>{const src=button.dataset.embed;if(!allowedEmbeds.has(src)||!embedDialog||!appFrame||!embedTitle||typeof embedDialog.showModal!=='function')return;embedTitle.textContent=button.dataset.title||'LIBER app preview';appFrame.src=src;embedDialog.showModal()}));
function closeEmbed(){embedDialog?.close();if(appFrame)appFrame.removeAttribute('src')}
document.querySelector('.embed-close')?.addEventListener('click',closeEmbed);
embedDialog?.addEventListener('click',e=>{if(e.target===embedDialog)closeEmbed()});
const queueLinks=[...document.querySelectorAll('#queuePanel a')];let activeTrack=0;
function selectTrack(index){if(!queueLinks.length)return;activeTrack=(index+queueLinks.length)%queueLinks.length;const link=queueLinks[activeTrack];const label=link.textContent.replace(/^\d+\s*[·.]\s*/, '').replace(/\s*↗\s*$/,'');const play=document.querySelector('#playButton'),prompt=document.querySelector('#listenPrompt');if(prompt)prompt.textContent=label+' · open to listen';if(play){play.href=link.href;play.setAttribute('aria-label','Open '+label+' on its streaming platform')}queueLinks.forEach((item,i)=>item.setAttribute('aria-current',i===activeTrack?'true':'false'))}
document.querySelector('#previousTrack')?.addEventListener('click',()=>selectTrack(activeTrack-1));
document.querySelector('#nextTrack')?.addEventListener('click',()=>selectTrack(activeTrack+1));
queueLinks.forEach((link,i)=>link.addEventListener('click',()=>selectTrack(i)));
selectTrack(0);

const archiveDialog=document.querySelector('.image-dialog');const archiveImage=archiveDialog?.querySelector('img');const archiveCaption=archiveDialog?.querySelector('figcaption');document.querySelectorAll('.archive-image').forEach(button=>button.addEventListener('click',()=>{const label=button.querySelector('span');if(!archiveDialog||!archiveImage||!archiveCaption||!label||!button.dataset.full||typeof archiveDialog.showModal!=='function')return;archiveImage.src=button.dataset.full;archiveImage.alt=button.getAttribute('aria-label')||label.textContent;archiveCaption.textContent=label.textContent;archiveDialog.showModal()}));const imageDialogClose=document.querySelector('.image-dialog-close');if(imageDialogClose&&archiveDialog)imageDialogClose.addEventListener('click',()=>archiveDialog.close());archiveDialog?.addEventListener('click',e=>{if(e.target===archiveDialog)archiveDialog.close()});document.querySelectorAll('.archive-filter-btn').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.archive-filter-btn').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});document.querySelectorAll('.archive-image').forEach(card=>card.hidden=button.dataset.archiveFilter!=='all'&&card.dataset.archiveGroup!==button.dataset.archiveFilter)}));
+margin.toLocaleString(undefined,{maximumFractionDigits:2})});
const sections=[...document.querySelectorAll('main>section')];const progress=document.querySelector('#chapterProgress');const current=document.querySelector('#chapterCurrent');
function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight; if(progress)progress.style.width=`${max>0?scrollY/max*100:0}%`;let index=0;sections.forEach((section,i)=>{if(section.getBoundingClientRect().top<innerHeight*.45)index=i});if(current)current.textContent=String(Math.min(index+1,8)).padStart(2,'0')}
window.addEventListener('scroll',updateScroll,{passive:true});updateScroll();

const queueToggle=document.querySelector('.queue-toggle');const queuePanel=document.querySelector('#queuePanel');const queueIcon=queueToggle?.querySelector('span');if(queueToggle&&queuePanel)queueToggle.addEventListener('click',()=>{const open=queuePanel.hidden;queuePanel.hidden=!open;queueToggle.setAttribute('aria-expanded',String(open));if(queueIcon)queueIcon.textContent=open?'−':'＋'});

const embedDialog=document.querySelector('.embed-dialog');
const appFrame=document.querySelector('#appFrame');
const embedTitle=document.querySelector('#embedTitle');
const allowedEmbeds=new Set(['https://liberpict.com/jericho-alliance/sip','https://liberpict.com/jericho-alliance/id','https://liberpict.com/negotiations','https://liberpict.com/declaration-of-presence',...['calculator','downloads-manager','file-converter','gallery-control','media-enhancer','project-manager','project-tracker','revex','secure-chat','specifications'].map(name=>'https://liberpict.com/liber-apps/apps/'+name)]);
document.querySelectorAll('.embed-launch').forEach(button=>button.addEventListener('click',()=>{const src=button.dataset.embed;if(!allowedEmbeds.has(src)||!embedDialog||!appFrame||!embedTitle||typeof embedDialog.showModal!=='function')return;embedTitle.textContent=button.dataset.title||'LIBER app preview';appFrame.src=src;embedDialog.showModal()}));
function closeEmbed(){embedDialog?.close();if(appFrame)appFrame.removeAttribute('src')}
document.querySelector('.embed-close')?.addEventListener('click',closeEmbed);
embedDialog?.addEventListener('click',e=>{if(e.target===embedDialog)closeEmbed()});
const queueLinks=[...document.querySelectorAll('#queuePanel a')];let activeTrack=0;
function selectTrack(index){if(!queueLinks.length)return;activeTrack=(index+queueLinks.length)%queueLinks.length;const link=queueLinks[activeTrack];const label=link.textContent.replace(/^\d+\s*[·.]\s*/, '').replace(/\s*↗\s*$/,'');const play=document.querySelector('#playButton'),prompt=document.querySelector('#listenPrompt');if(prompt)prompt.textContent=label+' · open to listen';if(play){play.href=link.href;play.setAttribute('aria-label','Open '+label+' on its streaming platform')}queueLinks.forEach((item,i)=>item.setAttribute('aria-current',i===activeTrack?'true':'false'))}
document.querySelector('#previousTrack')?.addEventListener('click',()=>selectTrack(activeTrack-1));
document.querySelector('#nextTrack')?.addEventListener('click',()=>selectTrack(activeTrack+1));
queueLinks.forEach((link,i)=>link.addEventListener('click',()=>selectTrack(i)));
selectTrack(0);

const archiveDialog=document.querySelector('.image-dialog');const archiveImage=archiveDialog?.querySelector('img');const archiveCaption=archiveDialog?.querySelector('figcaption');document.querySelectorAll('.archive-image').forEach(button=>button.addEventListener('click',()=>{const label=button.querySelector('span');if(!archiveDialog||!archiveImage||!archiveCaption||!label||!button.dataset.full||typeof archiveDialog.showModal!=='function')return;archiveImage.src=button.dataset.full;archiveImage.alt=button.getAttribute('aria-label')||label.textContent;archiveCaption.textContent=label.textContent;archiveDialog.showModal()}));const imageDialogClose=document.querySelector('.image-dialog-close');if(imageDialogClose&&archiveDialog)imageDialogClose.addEventListener('click',()=>archiveDialog.close());archiveDialog?.addEventListener('click',e=>{if(e.target===archiveDialog)archiveDialog.close()});document.querySelectorAll('.archive-filter-btn').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.archive-filter-btn').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});document.querySelectorAll('.archive-image').forEach(card=>card.hidden=button.dataset.archiveFilter!=='all'&&card.dataset.archiveGroup!==button.dataset.archiveFilter)}));
+rev.toLocaleString();if(cost)cost.textContent=`${pool.toLocaleString(undefined,{maximumFractionDigits:2})}`;if(remainder)remainder.textContent=`${margin.toLocaleString(undefined,{maximumFractionDigits:2})}`});
const sections=[...document.querySelectorAll('main>section')];const progress=document.querySelector('#chapterProgress');const current=document.querySelector('#chapterCurrent');
function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight; if(progress)progress.style.width=`${max>0?scrollY/max*100:0}%`;let index=0;sections.forEach((section,i)=>{if(section.getBoundingClientRect().top<innerHeight*.45)index=i});if(current)current.textContent=String(Math.min(index+1,8)).padStart(2,'0')}
window.addEventListener('scroll',updateScroll,{passive:true});updateScroll();

const queueToggle=document.querySelector('.queue-toggle');const queuePanel=document.querySelector('#queuePanel');const queueIcon=queueToggle?.querySelector('span');if(queueToggle&&queuePanel)queueToggle.addEventListener('click',()=>{const open=queuePanel.hidden;queuePanel.hidden=!open;queueToggle.setAttribute('aria-expanded',String(open));if(queueIcon)queueIcon.textContent=open?'−':'＋'});

const embedDialog=document.querySelector('.embed-dialog');
const appFrame=document.querySelector('#appFrame');
const embedTitle=document.querySelector('#embedTitle');
const allowedEmbeds=new Set(['https://liberpict.com/jericho-alliance/sip','https://liberpict.com/jericho-alliance/id','https://liberpict.com/negotiations','https://liberpict.com/declaration-of-presence',...['calculator','downloads-manager','file-converter','gallery-control','media-enhancer','project-manager','project-tracker','revex','secure-chat','specifications'].map(name=>'https://liberpict.com/liber-apps/apps/'+name)]);
document.querySelectorAll('.embed-launch').forEach(button=>button.addEventListener('click',()=>{const src=button.dataset.embed;if(!allowedEmbeds.has(src)||!embedDialog||!appFrame||!embedTitle||typeof embedDialog.showModal!=='function')return;embedTitle.textContent=button.dataset.title||'LIBER app preview';appFrame.src=src;embedDialog.showModal()}));
function closeEmbed(){embedDialog?.close();if(appFrame)appFrame.removeAttribute('src')}
document.querySelector('.embed-close')?.addEventListener('click',closeEmbed);
embedDialog?.addEventListener('click',e=>{if(e.target===embedDialog)closeEmbed()});
const queueLinks=[...document.querySelectorAll('#queuePanel a')];let activeTrack=0;
function selectTrack(index){if(!queueLinks.length)return;activeTrack=(index+queueLinks.length)%queueLinks.length;const link=queueLinks[activeTrack];const label=link.textContent.replace(/^\d+\s*[·.]\s*/, '').replace(/\s*↗\s*$/,'');const play=document.querySelector('#playButton'),prompt=document.querySelector('#listenPrompt');if(prompt)prompt.textContent=label+' · open to listen';if(play){play.href=link.href;play.setAttribute('aria-label','Open '+label+' on its streaming platform')}queueLinks.forEach((item,i)=>item.setAttribute('aria-current',i===activeTrack?'true':'false'))}
document.querySelector('#previousTrack')?.addEventListener('click',()=>selectTrack(activeTrack-1));
document.querySelector('#nextTrack')?.addEventListener('click',()=>selectTrack(activeTrack+1));
queueLinks.forEach((link,i)=>link.addEventListener('click',()=>selectTrack(i)));
selectTrack(0);

const archiveDialog=document.querySelector('.image-dialog');const archiveImage=archiveDialog?.querySelector('img');const archiveCaption=archiveDialog?.querySelector('figcaption');document.querySelectorAll('.archive-image').forEach(button=>button.addEventListener('click',()=>{const label=button.querySelector('span');if(!archiveDialog||!archiveImage||!archiveCaption||!label||!button.dataset.full||typeof archiveDialog.showModal!=='function')return;archiveImage.src=button.dataset.full;archiveImage.alt=button.getAttribute('aria-label')||label.textContent;archiveCaption.textContent=label.textContent;archiveDialog.showModal()}));const imageDialogClose=document.querySelector('.image-dialog-close');if(imageDialogClose&&archiveDialog)imageDialogClose.addEventListener('click',()=>archiveDialog.close());archiveDialog?.addEventListener('click',e=>{if(e.target===archiveDialog)archiveDialog.close()});document.querySelectorAll('.archive-filter-btn').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.archive-filter-btn').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});document.querySelectorAll('.archive-image').forEach(card=>card.hidden=button.dataset.archiveFilter!=='all'&&card.dataset.archiveGroup!==button.dataset.archiveFilter)}));
+pool.toLocaleString(undefined,{maximumFractionDigits:2});if(remainder)remainder.textContent=`${margin.toLocaleString(undefined,{maximumFractionDigits:2})}`});
const sections=[...document.querySelectorAll('main>section')];const progress=document.querySelector('#chapterProgress');const current=document.querySelector('#chapterCurrent');
function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight; if(progress)progress.style.width=`${max>0?scrollY/max*100:0}%`;let index=0;sections.forEach((section,i)=>{if(section.getBoundingClientRect().top<innerHeight*.45)index=i});if(current)current.textContent=String(Math.min(index+1,8)).padStart(2,'0')}
window.addEventListener('scroll',updateScroll,{passive:true});updateScroll();

const queueToggle=document.querySelector('.queue-toggle');const queuePanel=document.querySelector('#queuePanel');const queueIcon=queueToggle?.querySelector('span');if(queueToggle&&queuePanel)queueToggle.addEventListener('click',()=>{const open=queuePanel.hidden;queuePanel.hidden=!open;queueToggle.setAttribute('aria-expanded',String(open));if(queueIcon)queueIcon.textContent=open?'−':'＋'});

const embedDialog=document.querySelector('.embed-dialog');
const appFrame=document.querySelector('#appFrame');
const embedTitle=document.querySelector('#embedTitle');
const allowedEmbeds=new Set(['https://liberpict.com/jericho-alliance/sip','https://liberpict.com/jericho-alliance/id','https://liberpict.com/negotiations','https://liberpict.com/declaration-of-presence',...['calculator','downloads-manager','file-converter','gallery-control','media-enhancer','project-manager','project-tracker','revex','secure-chat','specifications'].map(name=>'https://liberpict.com/liber-apps/apps/'+name)]);
document.querySelectorAll('.embed-launch').forEach(button=>button.addEventListener('click',()=>{const src=button.dataset.embed;if(!allowedEmbeds.has(src)||!embedDialog||!appFrame||!embedTitle||typeof embedDialog.showModal!=='function')return;embedTitle.textContent=button.dataset.title||'LIBER app preview';appFrame.src=src;embedDialog.showModal()}));
function closeEmbed(){embedDialog?.close();if(appFrame)appFrame.removeAttribute('src')}
document.querySelector('.embed-close')?.addEventListener('click',closeEmbed);
embedDialog?.addEventListener('click',e=>{if(e.target===embedDialog)closeEmbed()});
const queueLinks=[...document.querySelectorAll('#queuePanel a')];let activeTrack=0;
function selectTrack(index){if(!queueLinks.length)return;activeTrack=(index+queueLinks.length)%queueLinks.length;const link=queueLinks[activeTrack];const label=link.textContent.replace(/^\d+\s*[·.]\s*/, '').replace(/\s*↗\s*$/,'');const play=document.querySelector('#playButton'),prompt=document.querySelector('#listenPrompt');if(prompt)prompt.textContent=label+' · open to listen';if(play){play.href=link.href;play.setAttribute('aria-label','Open '+label+' on its streaming platform')}queueLinks.forEach((item,i)=>item.setAttribute('aria-current',i===activeTrack?'true':'false'))}
document.querySelector('#previousTrack')?.addEventListener('click',()=>selectTrack(activeTrack-1));
document.querySelector('#nextTrack')?.addEventListener('click',()=>selectTrack(activeTrack+1));
queueLinks.forEach((link,i)=>link.addEventListener('click',()=>selectTrack(i)));
selectTrack(0);

const archiveDialog=document.querySelector('.image-dialog');const archiveImage=archiveDialog?.querySelector('img');const archiveCaption=archiveDialog?.querySelector('figcaption');document.querySelectorAll('.archive-image').forEach(button=>button.addEventListener('click',()=>{const label=button.querySelector('span');if(!archiveDialog||!archiveImage||!archiveCaption||!label||!button.dataset.full||typeof archiveDialog.showModal!=='function')return;archiveImage.src=button.dataset.full;archiveImage.alt=button.getAttribute('aria-label')||label.textContent;archiveCaption.textContent=label.textContent;archiveDialog.showModal()}));const imageDialogClose=document.querySelector('.image-dialog-close');if(imageDialogClose&&archiveDialog)imageDialogClose.addEventListener('click',()=>archiveDialog.close());archiveDialog?.addEventListener('click',e=>{if(e.target===archiveDialog)archiveDialog.close()});document.querySelectorAll('.archive-filter-btn').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.archive-filter-btn').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});document.querySelectorAll('.archive-image').forEach(card=>card.hidden=button.dataset.archiveFilter!=='all'&&card.dataset.archiveGroup!==button.dataset.archiveFilter)}));
+rev.toLocaleString();if(cost)cost.textContent=`${pool.toLocaleString(undefined,{maximumFractionDigits:2})}`;if(remainder)remainder.textContent=`${margin.toLocaleString(undefined,{maximumFractionDigits:2})}`});
const sections=[...document.querySelectorAll('main>section')];const progress=document.querySelector('#chapterProgress');const current=document.querySelector('#chapterCurrent');
function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight; if(progress)progress.style.width=`${max>0?scrollY/max*100:0}%`;let index=0;sections.forEach((section,i)=>{if(section.getBoundingClientRect().top<innerHeight*.45)index=i});if(current)current.textContent=String(Math.min(index+1,8)).padStart(2,'0')}
window.addEventListener('scroll',updateScroll,{passive:true});updateScroll();

const queueToggle=document.querySelector('.queue-toggle');const queuePanel=document.querySelector('#queuePanel');const queueIcon=queueToggle?.querySelector('span');if(queueToggle&&queuePanel)queueToggle.addEventListener('click',()=>{const open=queuePanel.hidden;queuePanel.hidden=!open;queueToggle.setAttribute('aria-expanded',String(open));if(queueIcon)queueIcon.textContent=open?'−':'＋'});

const embedDialog=document.querySelector('.embed-dialog');
const appFrame=document.querySelector('#appFrame');
const embedTitle=document.querySelector('#embedTitle');
const allowedEmbeds=new Set(['https://liberpict.com/jericho-alliance/sip','https://liberpict.com/jericho-alliance/id','https://liberpict.com/negotiations','https://liberpict.com/declaration-of-presence',...['calculator','downloads-manager','file-converter','gallery-control','media-enhancer','project-manager','project-tracker','revex','secure-chat','specifications'].map(name=>'https://liberpict.com/liber-apps/apps/'+name)]);
document.querySelectorAll('.embed-launch').forEach(button=>button.addEventListener('click',()=>{const src=button.dataset.embed;if(!allowedEmbeds.has(src)||!embedDialog||!appFrame||!embedTitle||typeof embedDialog.showModal!=='function')return;embedTitle.textContent=button.dataset.title||'LIBER app preview';appFrame.src=src;embedDialog.showModal()}));
function closeEmbed(){embedDialog?.close();if(appFrame)appFrame.removeAttribute('src')}
document.querySelector('.embed-close')?.addEventListener('click',closeEmbed);
embedDialog?.addEventListener('click',e=>{if(e.target===embedDialog)closeEmbed()});
const queueLinks=[...document.querySelectorAll('#queuePanel a')];let activeTrack=0;
function selectTrack(index){if(!queueLinks.length)return;activeTrack=(index+queueLinks.length)%queueLinks.length;const link=queueLinks[activeTrack];const label=link.textContent.replace(/^\d+\s*[·.]\s*/, '').replace(/\s*↗\s*$/,'');const play=document.querySelector('#playButton'),prompt=document.querySelector('#listenPrompt');if(prompt)prompt.textContent=label+' · open to listen';if(play){play.href=link.href;play.setAttribute('aria-label','Open '+label+' on its streaming platform')}queueLinks.forEach((item,i)=>item.setAttribute('aria-current',i===activeTrack?'true':'false'))}
document.querySelector('#previousTrack')?.addEventListener('click',()=>selectTrack(activeTrack-1));
document.querySelector('#nextTrack')?.addEventListener('click',()=>selectTrack(activeTrack+1));
queueLinks.forEach((link,i)=>link.addEventListener('click',()=>selectTrack(i)));
selectTrack(0);

const archiveDialog=document.querySelector('.image-dialog');const archiveImage=archiveDialog?.querySelector('img');const archiveCaption=archiveDialog?.querySelector('figcaption');document.querySelectorAll('.archive-image').forEach(button=>button.addEventListener('click',()=>{const label=button.querySelector('span');if(!archiveDialog||!archiveImage||!archiveCaption||!label||!button.dataset.full||typeof archiveDialog.showModal!=='function')return;archiveImage.src=button.dataset.full;archiveImage.alt=button.getAttribute('aria-label')||label.textContent;archiveCaption.textContent=label.textContent;archiveDialog.showModal()}));const imageDialogClose=document.querySelector('.image-dialog-close');if(imageDialogClose&&archiveDialog)imageDialogClose.addEventListener('click',()=>archiveDialog.close());archiveDialog?.addEventListener('click',e=>{if(e.target===archiveDialog)archiveDialog.close()});document.querySelectorAll('.archive-filter-btn').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.archive-filter-btn').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});document.querySelectorAll('.archive-image').forEach(card=>card.hidden=button.dataset.archiveFilter!=='all'&&card.dataset.archiveGroup!==button.dataset.archiveFilter)}));
