/* Sudheer Rao Pulluri portfolio: all behaviour. Loaded with defer, so the page HTML is ready when this runs. */
{
const root=document.documentElement;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const fine=matchMedia('(hover: hover) and (pointer: fine)');
document.getElementById('yr').textContent=new Date().getFullYear();

/* theme */
const themeBtn=document.getElementById('themeBtn');
const syncTheme=()=>{const d=root.dataset.theme!=='light';themeBtn.setAttribute('aria-label',d?'Switch to light theme':'Switch to dark theme');
  document.querySelector('meta[name=theme-color]').content=d?'#0b0716':'#fbf8ff'};
syncTheme();
themeBtn.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('sp-theme',root.dataset.theme)}catch(e){}syncTheme()});

/* mobile menu */
const nav=document.getElementById('nav'),menuBtn=document.getElementById('menuBtn');
const setMenu=o=>{nav.classList.toggle('open',o);menuBtn.setAttribute('aria-expanded',o);menuBtn.setAttribute('aria-label',o?'Close menu':'Open menu')};
menuBtn.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menuBtn.focus()}});
document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!e.target.closest('.bar'))setMenu(false)});

/* reveals */
const revealIO=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');revealIO.unobserve(e.target)}},{rootMargin:'0px 0px -8% 0px',threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>revealIO.observe(el));

/* active nav link */
const links=[...nav.querySelectorAll('a[href^="#"]')];

/* scroll progress + timeline fill */
const bar=document.querySelector('.progress'),tl=document.getElementById('timeline'),jobs=[...tl.querySelectorAll('.job')];
let ticking=false;
const onScroll=()=>{ticking=false;
  const h=document.documentElement.scrollHeight-innerHeight;bar.style.setProperty('--p',h>0?scrollY/h:0);
  const r=tl.getBoundingClientRect(),mid=innerHeight*.6;
  const p=Math.min(1,Math.max(0,(mid-r.top)/r.height));tl.style.setProperty('--tp',reduce.matches?1:p);
  for(const j of jobs){const d=j.querySelector('.dot').getBoundingClientRect();j.classList.toggle('lit',reduce.matches||d.top<mid)}};
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
addEventListener('resize',onScroll);onScroll();

/* card spotlight + tilt */
document.querySelectorAll('.glow').forEach(c=>{
  c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');
    if(c.classList.contains('tilt')&&fine.matches&&!reduce.matches){c.style.setProperty('--rx',((.5-y)*6).toFixed(2)+'deg');c.style.setProperty('--ry',((x-.5)*8).toFixed(2)+'deg')}});
  c.addEventListener('pointerleave',()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')});
});

/* hero orbit follows pointer */
const stage=document.getElementById('stage'),hero=document.querySelector('.hero');
hero.addEventListener('pointermove',e=>{if(!fine.matches||reduce.matches)return;const r=hero.getBoundingClientRect();
  stage.style.setProperty('--tx',(((e.clientX-r.left)/r.width-.5)*24).toFixed(1)+'deg');stage.style.setProperty('--ty',(-((e.clientY-r.top)/r.height-.5)*16).toFixed(1)+'deg')});
hero.addEventListener('pointerleave',()=>{stage.style.setProperty('--tx','0deg');stage.style.setProperty('--ty','0deg')});

/* project screenshots: saved preview first, live mshots capture swapped in when it loads; fallback tile if both fail */
document.querySelectorAll('.shot img').forEach(img=>{
  img.addEventListener('error',()=>img.remove(),{once:true});
  if(!img.dataset.shot)return;
  const live=new Image();
  live.onload=()=>{if(live.naturalWidth>=600)img.src=live.src};
  live.src='https://s0.wp.com/mshots/v1/'+encodeURIComponent(img.dataset.shot)+'?w=800&h=500';
});
/* UX playground */
const play=document.getElementById('play'),tabs=[...play.querySelectorAll('[role=tab]')],panels=tabs.map(t=>document.getElementById(t.getAttribute('aria-controls')));
const uxPhone=matchMedia('(max-width:600px)');
{const SHORT={'t-ai':'AI build','t-fig':'Figma','t-a11y':'Accessible','t-mob':'Mobile first'};
 tabs.forEach(t=>{const sp=document.createElement('span');sp.className='short';sp.setAttribute('aria-hidden','true');sp.textContent=SHORT[t.id]||t.querySelector('b').textContent;t.append(sp)})}
/* keep the UX panels one steady height so the page below never shifts while tabs auto-play */
function evenPanels(){const ps=[...play.querySelectorAll('.panel')];ps.forEach(p=>p.style.minHeight='');let m=0;
  ps.forEach(p=>{const was=p.hidden;if(was){p.hidden=false;p.style.visibility='hidden';p.style.position='absolute';p.style.width=play.querySelector('.panel:not([hidden])')?.offsetWidth+'px'}
    m=Math.max(m,p.offsetHeight);if(was){p.hidden=true;p.style.visibility='';p.style.position='';p.style.width=''}});
  ps.forEach(p=>p.style.minHeight=m+'px')}
{let sx=0,sy=0,on=false;const wrap=play;
 wrap.addEventListener('touchstart',e=>{if(!uxPhone.matches||!e.target.closest('.panel'))return;on=true;sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
 wrap.addEventListener('touchend',e=>{if(!on)return;on=false;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;
  if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.8){const i=tabs.findIndex(t=>t.getAttribute('aria-selected')==='true');const n=(i+(dx<0?1:-1)+tabs.length)%tabs.length;tabs[n].click()}},{passive:true})}
evenPanels();addEventListener('resize',()=>{clearTimeout(evenPanels.t);evenPanels.t=setTimeout(evenPanels,150)});document.fonts&&document.fonts.ready.then(evenPanels);
const pp=document.getElementById('pp');
let cur=0,auto=!reduce.matches,hold=false,runId=0;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const CODE=[
 ['cm','// Claude AI: scaffold an accessible amount picker\n',0],
 ['k','export function '],['t','AmountPicker'],['','({ amounts, value, onChange }) {\n  '],['k','return '],['','(\n    <'],['t','div'],[' ',' role='],['s','"radiogroup"'],['',' aria-label='],['s','"Gift amount"'],['','>\n      {amounts.map(a => <'],['t','AmountChip'],['',' key={a} checked={a === value} />)}\n    </'],['t','div'],['','>\n  );\n}\n'],
 ['cm','// Copilot: refactor chip into <AmountChip />\n',1],
 ['cm','// write unit tests for keyboard + selection\n',2]];
async function runAI(id){
  const pre=document.getElementById('code'),term=document.getElementById('term'),st=[...play.querySelectorAll('.steps span')];
  st.forEach(s=>s.classList.remove('lit'));term.innerHTML='&nbsp;';
  if(reduce.matches){pre.innerHTML=CODE.map(([c,t])=>`<span class="${c}">${esc(t)}</span>`).join('');st.forEach(s=>s.classList.add('lit'));term.innerHTML='$ npm test <span class="ok">✓ tests passed</span>';return}
  let html='';pre.innerHTML='<span class="caret"></span>';
  for(const [c,t,step] of CODE){
    if(step!==undefined){st[step].classList.add('lit');await wait(350)}
    for(let i=1;i<=t.length;i+=2){if(id!==runId)return;pre.innerHTML=html+`<span class="${c}">${esc(t.slice(0,i))}</span><span class="caret"></span>`;await wait(16)}
    html+=`<span class="${c}">${esc(t)}</span>`;
  }
  pre.innerHTML=html+'<span class="caret"></span>';await wait(300);if(id!==runId)return;
  term.textContent='$ npm test';await wait(700);if(id!==runId)return;
  term.innerHTML='$ npm test <span class="ok">✓ AmountPicker tests passed</span>';
}
async function runA11y(id){
  const els=[...play.querySelectorAll('.a11y .el')],key=document.getElementById('tabKey'),srb=document.getElementById('srb');
  let i=0;
  const step=()=>{els.forEach(e=>e.classList.remove('f'));els[i].classList.add('f');srb.textContent=els[i].dataset.sr};
  step();if(reduce.matches)return;
  while(id===runId){await wait(1300);if(id!==runId)return;key.classList.add('press');await wait(130);key.classList.remove('press');i=(i+1)%els.length;step()}
}
function select(i,focus){
  cur=i;runId++;
  tabs.forEach((t,j)=>{const on=j===i;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;panels[j].hidden=!on;
    const b=t.querySelector('.bar');b.style.animation='none';void b.offsetWidth;b.style.animation=''});
  if(!auto)tabs.forEach(t=>t.querySelector('.bar').style.animation='none');
  if(focus)tabs[i].focus();
  const id=panels[i].id;if(id==='p-ai')runAI(runId);else if(id==='p-a11y')runA11y(runId);
}
const stopAuto=()=>{auto=false;pp.querySelector('.pp-l').textContent='Play';pp.querySelector('svg').innerHTML='<path d="M7 4.5v15l12-7.5z"/>';tabs.forEach(t=>t.querySelector('.bar').style.animation='none')};
tabs.forEach((t,i)=>{
  t.addEventListener('click',()=>{if(auto)stopAuto();select(i);
    if(uxPhone.matches){/* tabs are pinned on phones: only nudge the page if the demo's top is hidden under them */
      const tb=play.querySelector('.side').getBoundingClientRect(),pt=panels[i].getBoundingClientRect().top;
      if(pt<tb.bottom-2)scrollBy({top:pt-tb.bottom-8,behavior:reduce.matches?'auto':'smooth'});return}
    const r=panels[i].getBoundingClientRect();if(r.bottom>innerHeight)panels[i].scrollIntoView({block:r.height<innerHeight-90?'end':'start'})});
  t.addEventListener('keydown',e=>{const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];
    if(k){e.preventDefault();if(auto)stopAuto();select((i+k+tabs.length)%tabs.length,true)}
    else if(e.key==='Home'||e.key==='End'){e.preventDefault();if(auto)stopAuto();select(e.key==='Home'?0:tabs.length-1,true)}});
  t.querySelector('.bar').addEventListener('animationend',()=>{if(auto&&!hold)select((i+1)%tabs.length)});
});
pp.addEventListener('click',()=>{if(auto)stopAuto();else{auto=true;pp.querySelector('.pp-l').textContent='Pause';pp.querySelector('svg').innerHTML='<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>';select(cur)}});
if(reduce.matches){pp.hidden=true;stopAuto()}
/* phones: no autoplay; the pinned tabs are switched by tap */
{const ph=()=>{if(uxPhone.matches&&auto)stopAuto()};ph();uxPhone.addEventListener?.('change',ph)}
play.addEventListener('pointerenter',()=>{hold=true;play.classList.add('paused')});
play.addEventListener('pointerleave',()=>{hold=false;play.classList.remove('paused')});
play.addEventListener('focusin',()=>{hold=true;play.classList.add('paused')});
play.addEventListener('focusout',e=>{if(!play.contains(e.relatedTarget)){hold=false;play.classList.remove('paused')}});
const playIO=new IntersectionObserver(es=>{for(const e of es){const was=play.classList.contains('vis');play.classList.toggle('vis',e.isIntersecting);if(e.isIntersecting&&!was)select(cur)}},{threshold:.25});
playIO.observe(play);

/* skill filter: where each skill shows up in the resume */
const ALL='sj ss lc bx ih pg ms';
const SK={'React.js':'sj ss psj pss','Next.js':'sj psj','Angular (7–18)':'ss lc bx pg pssa plc pbx','React Native':'sj ss ih pss pih','Vue.js':'bx pbx','Redux':'sj ss psj pss','NgRx':'ss lc pssa plc',
 'JavaScript (ES6+)':ALL+' psj pss pssa plc pbx pih','TypeScript':'sj lc bx psj plc pbx','Java 17':'sj','HTML5':'lc ms plc','CSS3':'lc ms plc',
 'Tailwind CSS':'sj ss psj pss','Bootstrap':'pg','SASS/LESS':'bx pbx','jQuery':'bx pg ms','Responsive Design':'sj ss psj pss','WCAG 2.1 AA':'sj psj','Figma':'sj ss bx ih psj pss pih',
 'REST API':'sj ss lc bx ih pg','GraphQL':'sj ss psj pss','AJAX':'lc bx plc','JSON':'ih pih','Auth0 (OAuth2/OIDC)':'sj ss','JWT':'sj ih pih',
 'Jest':'sj','React Testing Library':'sj','Cypress':'ss lc bx pss plc pbx','Playwright':'sj','Karma':'lc pg plc','Jasmine':'lc pg plc','Webpack':'bx pbx','Storybook':'sj psj','Chromatic':'sj psj','Lighthouse':'sj lc',
 'Node.js/Express':'sj ss lc bx ih plc pih','Java/Spring Boot':'sj ss ih','AWS':'sj ih pih','Azure':'sj','GCP':'sj','Docker':'sj','Kubernetes':'sj','Kafka':'ss pssa',
 'MySQL':'bx','PostgreSQL':'sj','Cloud SQL':'sj','MongoDB':'pg','Adobe AEM/HTL':'sj psj','CI/CD':'sj','Git/GitHub':'sj','GitHub Copilot':'sj','Claude AI':'sj'};
const fbar=document.getElementById('fbar'),fbText=document.getElementById('fbText'),fbLive=document.getElementById('fbLive');
const cards=[...document.querySelectorAll('.job[data-id],.proj[data-id]')];
let activeSkill=null;
const ICON={'React.js':'react','Next.js':'nextjs','Angular (7–18)':'angular','AngularJS':'angularjs','React Native':'react','Vue.js':'vuejs','Redux':'redux','NgRx':'ngrx','Context API':'react',
 'JavaScript (ES6+)':'javascript','TypeScript':'typescript','Java 17':'java','HTML5':'html5','CSS3':'css3','Tailwind CSS':'tailwindcss','Bootstrap':'bootstrap','Material UI':'materialui','SASS/LESS':'sass','jQuery':'jquery','Figma':'figma',
 'GraphQL':'graphql','JSON':'json','JWT':'jwt','Jest':'jest','Cypress':'cypressio','Playwright':'playwright','Karma':'karma','Jasmine':'jasmine','Webpack':'webpack','Vite':'vitejs','Babel':'babel','Storybook':'storybook',
 'Node.js/Express':'nodejs','Java/Spring Boot':'spring','AWS':'amazonwebservices','Azure':'azure','GCP':'googlecloud','Docker':'docker','Kubernetes':'kubernetes','Kafka':'apachekafka',
 'MySQL':'mysql','PostgreSQL':'postgresql','Cloud SQL':'googlecloud','MongoDB':'mongodb','Oracle':'oracle','Sanity CMS':'sanity','Git/GitHub':'git'};
const MONO=['nextjs','apachekafka','cypressio','amazonwebservices','mysql','json'];
document.querySelectorAll('.skill .chips li').forEach(li=>{const t=li.textContent.trim();li.innerHTML='';const b=document.createElement('button');b.type='button';b.className='sk';
  if(ICON[t]){const im=document.createElement('img');im.className='ci'+(MONO.includes(ICON[t])?' mono':'');im.src='icons/'+ICON[t]+'.svg';im.alt='';im.width=16;im.height=16;im.decoding='async';im.loading='lazy';b.append(im)}else{const d=document.createElement('span');d.className='cdot';d.setAttribute('aria-hidden','true');b.append(d)}
  b.append(t);b.dataset.l=t;b.setAttribute('aria-pressed','false');li.append(b);b.addEventListener('click',()=>activeSkill===t?clearFilter():applyFilter(t))});
function applyFilter(t){
  activeSkill=t;const ids=(SK[t]||'').split(' ').filter(Boolean);
  document.querySelectorAll('.sk').forEach(b=>b.setAttribute('aria-pressed',b.textContent===t));
  cards.forEach(c=>c.classList.toggle('hit',ids.includes(c.dataset.id)));
  const jobs=cards.filter(c=>c.classList.contains('job')&&c.classList.contains('hit')).length,projs=cards.filter(c=>c.classList.contains('proj')&&c.classList.contains('hit')).length;
  document.body.classList.toggle('filtering',jobs+projs>0);
  const msg=jobs+projs?`${jobs} role${jobs===1?'':'s'}${projs?` and ${projs} project${projs===1?'':'s'}`:''}`:'';
  fbText.innerHTML='';const b=document.createElement('b');b.textContent=t;
  if(msg){fbText.append('Where I used ',b,': '+msg)}else{fbText.append(b,' is in my toolkit, but not tied to one role on this page.')}
  document.getElementById('fbExp').hidden=!jobs;document.getElementById('fbProj').hidden=!projs;
  fbar.hidden=false;fbLive.textContent=fbText.textContent;
}
function clearFilter(){activeSkill=null;document.body.classList.remove('filtering');cards.forEach(c=>c.classList.remove('hit'));document.querySelectorAll('.sk').forEach(b=>b.setAttribute('aria-pressed','false'));fbar.hidden=true;fbLive.textContent='Skill filter cleared'}
const firstHit=sel=>document.querySelector(sel+'.hit')||document.querySelector(sel);
document.getElementById('fbExp').addEventListener('click',()=>{const el=firstHit('.job');el.scrollIntoView({block:'center'});flash(el.querySelector('.box'))});
document.getElementById('fbProj').addEventListener('click',()=>{const el=firstHit('.proj');el.scrollIntoView({block:'center'});flash(el)});
document.getElementById('fbClear').addEventListener('click',clearFilter);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&activeSkill&&!cmdk.open)clearFilter()});
function flash(el){if(!el||reduce.matches)return;el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')}

/* command menu */
const cmdk=document.getElementById('cmdk'),ckq=document.getElementById('ckq'),ckl=document.getElementById('ckl');
const go=sel=>()=>{const el=document.querySelector(sel);el.scrollIntoView({block:sel.startsWith('#')&&!sel.includes(' ')?'start':'center'});flash(el.matches('.job')?el.querySelector('.box'):el)};
const items=[];
[['About','#about','var(--pink)'],['Skills','#skills','var(--orange)'],['UX & UI Design','#ux','var(--cyan)'],['Work experience','#experience','var(--violet)'],['Projects','#projects','var(--pink)'],['Education','#education','var(--lime)'],['Contact','#contact','var(--orange)']]
 .forEach(([l,h,c])=>items.push({g:'Sections',l,s:'',c,ic:'#',run:()=>{goToId(h.slice(1))}}));
document.querySelectorAll('.proj[data-id]').forEach(p=>items.push({g:'Projects',l:p.querySelector('h3').textContent,s:p.querySelector('.org').textContent,c:getComputedStyle(p).getPropertyValue('--c')||'var(--pink)',ic:'◆',run:go(`.proj[data-id="${p.dataset.id}"]`)}));
document.querySelectorAll('.job[data-id]').forEach(j=>items.push({g:'Experience',l:j.querySelector('.co').textContent,s:j.querySelector('h3').firstChild.textContent.trim()+' · '+j.querySelector('.when').textContent,c:'var(--violet)',ic:'●',run:go(`.job[data-id="${j.dataset.id}"]`)}));
document.querySelectorAll('.sk').forEach(b=>items.push({g:'Skills',l:b.textContent,s:'Show where I used it',c:'var(--orange)',ic:'✦',im:ICON[b.textContent],run:()=>{applyFilter(b.textContent);const el=firstHit('.job');(document.body.classList.contains('filtering')?el:document.getElementById('skills')).scrollIntoView({block:'center'})}}));
items.push({g:'Actions',l:'Switch light / dark theme',s:'',c:'var(--cyan)',ic:'◐',run:()=>themeBtn.click()});
items.push({g:'Actions',l:'Copy email address',s:'sudheerrao179@gmail.com',c:'var(--pink)',ic:'@',run:()=>document.querySelector('[data-copy]').click()});
items.push({g:'Actions',l:'Open LinkedIn',s:'linkedin.com/in/sudheer-pulluri-200569186',c:'var(--cyan)',ic:'in',run:()=>document.querySelector('a[href*="linkedin.com"]').click()});
items.push({g:'Actions',l:'Download resume (PDF)',s:'',c:'var(--lime)',ic:'↓',run:()=>document.querySelector('a[download]').click()});
let shown=[],ai=0,lastFocus=null;
function render(){
  const q=ckq.value.trim().toLowerCase();
  shown=items.filter(i=>!q||(i.l+' '+i.s+' '+i.g).toLowerCase().includes(q));
  if(!q)shown=shown.filter(i=>i.g!=='Skills'||['React.js','Angular (7–18)','TypeScript','GraphQL','Figma','WCAG 2.1 AA'].includes(i.l));
  ai=Math.min(ai,Math.max(0,shown.length-1));
  ckl.innerHTML='';let g='';
  if(!shown.length){const li=document.createElement('li');li.className='none';li.textContent='No matches. Try “React”, “St. Jude” or “contact”.';ckl.append(li);ckq.removeAttribute('aria-activedescendant');return}
  shown.forEach((it,k)=>{
    if(it.g!==g){g=it.g;const h=document.createElement('li');h.className='g';h.setAttribute('role','presentation');h.textContent=g;ckl.append(h)}
    const li=document.createElement('li');li.className='it';li.id='ck'+k;li.setAttribute('role','option');li.setAttribute('aria-selected',k===ai);li.style.setProperty('--c',it.c);
    const d=document.createElement('span');d.className='ckd';d.setAttribute('aria-hidden','true');d.textContent=it.ic;if(it.im){d.textContent='';const im=document.createElement('img');im.src='icons/'+it.im+'.svg';im.alt='';im.width=18;im.height=18;if(MONO.includes(it.im))im.className='mono';d.append(im)}
    const t=document.createElement('span');t.className='t';t.textContent=it.l;li.append(d,t);
    if(it.s){const sm=document.createElement('small');sm.textContent=it.s;li.append(sm)}
    li.addEventListener('pointermove',()=>{if(ai!==k){ai=k;mark()}});
    li.addEventListener('click',()=>pick(k));ckl.append(li)});
  mark();
}
function mark(){ckl.querySelectorAll('.it').forEach(li=>li.setAttribute('aria-selected',li.id==='ck'+ai));const a=document.getElementById('ck'+ai);if(a){ckq.setAttribute('aria-activedescendant',a.id);a.scrollIntoView({block:'nearest'})}}
function pick(k){const it=shown[k];if(!it)return;closeCk();setTimeout(it.run,30)}
function openCk(){if(cmdk.open)return;lastFocus=document.activeElement;setMenu(false);ckq.value='';ai=0;render();cmdk.showModal();ckq.focus()}
function closeCk(){if(cmdk.open)cmdk.close()}
cmdk.addEventListener('close',()=>{if(lastFocus&&document.contains(lastFocus))lastFocus.focus({preventScroll:true})});
cmdk.addEventListener('click',e=>{if(e.target===cmdk)closeCk()});
document.getElementById('ckClose').addEventListener('click',closeCk);
document.getElementById('ckBtn').addEventListener('click',openCk);
ckq.addEventListener('input',()=>{ai=0;render()});
ckq.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'){e.preventDefault();ai=(ai+1)%Math.max(1,shown.length);mark()}
  else if(e.key==='ArrowUp'){e.preventDefault();ai=(ai-1+shown.length)%Math.max(1,shown.length);mark()}
  else if(e.key==='Enter'){e.preventDefault();pick(ai)}});
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();cmdk.open?closeCk():openCk()}
  else if(e.key==='/'&&!cmdk.open&&!/input|textarea/i.test(document.activeElement.tagName)){e.preventDefault();openCk()}});
if(!/Mac|iPhone|iPad/.test(navigator.platform)){const h=document.querySelector('.ck-hint');h.textContent='Ctrl K'}

/* point at a skill chip: scroll it to the middle of the screen and pulse it */
function showChip(l){const b=[...document.querySelectorAll('.sk')].find(x=>(x.dataset.l||x.textContent)===l);if(!b)return;if(window.openSkillGroup)window.openSkillGroup(b);
  const card=b.closest('.reveal');if(card)card.classList.add('in');
  setTimeout(()=>{b.scrollIntoView({block:'center'});b.focus({preventScroll:true});const li=b.closest('li');li.classList.remove('pulse');void li.offsetWidth;li.classList.add('pulse');setTimeout(()=>li.classList.remove('pulse'),3200)},60)}
/* Orbi: answers from this page's own content */
const askBtn=document.getElementById('askBtn'),chat=document.getElementById('chat'),log=document.getElementById('chatLog'),chatIn=document.getElementById('chatIn'),sugg=document.getElementById('chatSugg');
const buds=[...document.querySelectorAll('.bud')],chatBud=document.getElementById('chatBud');
new MutationObserver(()=>document.body.classList.toggle('fb-on',!fbar.hidden)).observe(fbar,{attributes:true,attributeFilter:['hidden']});
const EMAIL='sudheerrao179@gmail.com',LI='https://www.linkedin.com/in/sudheer-pulluri-200569186/';
const norm=t=>t.toLowerCase().replace(/[’']/g,"'").replace(/[^a-z0-9+#.'/ -]/g,' ').replace(/\s+/g,' ').trim();
const JOBS=[...document.querySelectorAll('.job[data-id]')].map(j=>({id:j.dataset.id,co:j.querySelector('.co').textContent,title:j.querySelector('h3').firstChild.textContent.trim(),
  when:j.querySelector('.when').textContent,loc:j.querySelector('.loc').textContent,hl:[...j.querySelectorAll('.box > ul li')].map(li=>li.textContent.trim())}));
const PROJ=[...document.querySelectorAll('.proj[data-id]')].map(p=>({id:p.dataset.id,org:p.querySelector('.org').textContent,name:p.querySelector('h3').textContent,desc:p.querySelector('.body p').textContent,url:(p.querySelector('a.go')||{}).href}));
const CO={sj:['st jude','st. jude','stjude','donation'],ss:['shake shack','shakeshack','shake'],lc:['labcorp','lab corp'],bx:['baxter'],ih:['intermountain'],pg:['progressive'],ms:['mel star','melstar']};
const ALIAS={'React.js':['react','reactjs','react.js'],'React Native':['react native','react-native'],'Next.js':['nextjs','next.js'],'Angular (7–18)':['angular'],'AngularJS':['angularjs','angular js','angular 1'],'Vue.js':['vue','vuejs','vue.js','vuex'],
 'JavaScript (ES6+)':['javascript','js','es6'],'TypeScript':['typescript','ts'],'Java 17':['java'],'Java/Spring Boot':['spring','spring boot','springboot'],'Node.js/Express':['node','nodejs','node.js','express'],'Tailwind CSS':['tailwind'],
 'SASS/LESS':['sass','scss'],'Material UI':['material ui','mui'],'REST API':['restful','rest api','rest apis'],'Auth0 (OAuth2/OIDC)':['auth0','oauth','oidc','sso'],'React Testing Library':['rtl','testing library','react testing library'],
 'WCAG 2.1 AA':['wcag','a11y'],'Responsive Design':['responsive'],'Git/GitHub':['git','github'],'GitHub Copilot':['copilot','github copilot'],'Claude AI':['claude'],'Adobe AEM/HTL':['aem','adobe','htl'],'Sanity CMS':['sanity'],
 'Cloud SQL':['cloud sql','cloudsql'],'GCP':['gcp','google cloud'],'AWS':['aws','amazon web services','lambda'],'CI/CD':['ci/cd','cicd','ci cd','pipeline','pipelines'],'Agile/Scrum':['agile','scrum'],'Context API':['context api']};
const allSkills=[...document.querySelectorAll('.sk')].map(b=>b.dataset.l||b.textContent);
const skillTerms=[];allSkills.forEach(l=>{(ALIAS[l]||[l.toLowerCase().replace(/\s*\(.*\)/,'')]).forEach(a=>skillTerms.push([a,l]))});
skillTerms.sort((a,b)=>b[0].length-a[0].length);
const has=(q,words)=>words.some(w=>new RegExp('(^|[^a-z0-9])'+w.replace(/[.+*?^$()[\]{}|\\/]/g,'\\$&')+'($|[^a-z0-9])').test(q));
const jobName=id=>{const j=JOBS.find(x=>x.id===id);return j?j.co:''};
const projName=id=>{const p=PROJ.find(x=>x.id===id);return p?p.name+' ('+p.org+')':''};
const goTo=sel=>()=>{closeChat();setTimeout(()=>{const el=document.querySelector(sel);if(/^#[\w-]+$/.test(sel)&&el.matches('section.band'))goToId(sel.slice(1));else el.scrollIntoView({block:'start'});flash(el.matches('.job')?el.querySelector('.box'):el)},60)};

function answer(raw){
  const q=norm(raw);
  if(!q)return null;
  if(has(q,['hi','hello','hey','hola','yo','good morning','good evening']) && q.split(' ').length<=4)
    return {t:["Hi! I'm "+BOT+". I can tell you about Sudheer's experience, skills, projects, education and how to reach him."],sugg:true};
  if(has(q,['thanks','thank you','thx','cool','great','awesome']) && q.split(' ').length<=5) return {t:["You're welcome! Anything else you'd like to know?"]};
  if(has(q,['phone','call','number','cell','mobile number']))return {t:["His phone number isn't shared on this site. Email is the quickest way to reach him: "+EMAIL+"."],acts:[['Copy email',()=>document.querySelector('[data-copy]').click()],['Email',()=>location.href='mailto:'+EMAIL,1]]};
  if(has(q,['location','located','live','lives','city','relocate','relocation','remote','onsite','hybrid','visa','salary','rate','pay','compensation','citizen']))
    return {t:["That isn't covered on this site, so it's best to ask Sudheer directly at "+EMAIL+"."],acts:[['Copy email',()=>document.querySelector('[data-copy]').click()]]};
  if(has(q,['contact','email','reach','hire','hiring','linkedin','get in touch','message him','connect','available','availability','open to']))
    return {t:["Sudheer is open to conversations about front-end engineering roles and projects. Email is the quickest way to reach him.","Email: "+EMAIL,"LinkedIn: linkedin.com/in/sudheer-pulluri-200569186"],acts:[['Copy email',()=>document.querySelector('[data-copy]').click()],['Open LinkedIn',()=>document.querySelector('a[href*="linkedin.com"]').click()],['Contact section',goTo('#contact')]]};
  if(has(q,['resume','cv','pdf','download']))return {t:["You can download his resume as a PDF."],acts:[['Download resume',()=>document.querySelector('a[download]').click()]]};
  if(has(q,['education','degree','degrees','university','college','masters','master','bachelor','bachelors','study','studied','graduate','graduated','school','texas a&m','jntu']))
    return {t:["Education:"],list:["M.S., Computer Science, Texas A&M University–Commerce (2018)","B.S., Computer Science & Engineering, Jawaharlal Nehru Technological University (JNTU), Hyderabad (2016)"],acts:[['Education section',goTo('#education')]]};
  // companies
  const coHit=Object.keys(CO).filter(id=>has(q,CO[id]));
  if(coHit.length){const j=JOBS.find(x=>x.id===coHit[0]);const pr=PROJ.filter(p=>p.org.toLowerCase().startsWith(j.co.toLowerCase().slice(0,6)));
    return {t:[`${j.title} at ${j.co}, ${j.when} (${j.loc}).`],list:j.hl.slice(0,3).map(h=>h.length>230?h.slice(0,227).replace(/\s\S*$/,'')+'…':h),
      acts:[['See this role',goTo(`.job[data-id="${j.id}"]`)],...pr.map(p=>[p.name,goTo(`.proj[data-id="${p.id}"]`)])]}}
  if(has(q,['current','currently','now','present','today','where does he work','where is he working','job','role','position','title']) && !has(q,['skill','skills']))
    {const j=JOBS[0];return {t:[`He's currently a ${j.title} at ${j.co} (${j.when}), where he owns the front-end architecture of the donation platform.`],list:j.hl.slice(0,2).map(h=>h.split(':')[0]),acts:[['See this role',goTo(`.job[data-id="${j.id}"]`)]]}}
  // skills
  const found=[];let qq=' '+q+' ';
  for(const [a,l] of skillTerms){if(found.length>=3)break;if(!found.includes(l)&&has(qq,[a])){found.push(l);qq=qq.replace(new RegExp('(^|[^a-z0-9])'+a.replace(/[.+*?^$()[\]{}|\\/]/g,'\\$&')+'(?=$|[^a-z0-9])','g'),' ')}}
  if(found.length){
    const t=[],acts=[];
    found.forEach(l=>{const ids=(SK[l]||'').split(' ').filter(Boolean);const jobs=ids.filter(i=>JOBS.some(j=>j.id===i)).map(jobName),projs=ids.filter(i=>PROJ.some(p=>p.id===i)).map(projName);
      if(jobs.length)t.push(`Yes, ${l}. He used it at ${jobs.join(', ')}${projs.length?`, including ${projs.join('; ')}`:''}.`);
      else t.push(`${l} is in his toolkit, but the site doesn't tie it to one specific role.`);
      if(jobs.length)acts.push([`Highlight ${l}`,()=>{closeChat();applyFilter(l);setTimeout(()=>{const el=document.querySelector('.job.hit');el.scrollIntoView({block:'center'});flash(el.querySelector('.box'))},60)}]);
      else acts.push([`Show ${l} in Skills`,()=>{closeChat();showChip(l)}])});
    return {t,acts};
  }
  const askedSpecific=has(q,['know','knows','use','uses','used','experience with','familiar','worked with','work with'])&&!has(q,['skills','stack','technologies','tools','languages','frameworks']);
  if(askedSpecific||has(q,['skills','skill','stack','tech','technologies','tools','languages','frameworks']))
    return {t:[(askedSpecific?"I don't see that in the skills listed on this site. ":'')+"His main stack is React and Angular, plus Vue and React Native, all in TypeScript. Around that:"],list:["State: Redux, NgRx, Context API","APIs: REST, GraphQL, Auth0, JWT","Testing: Jest, React Testing Library, Cypress, Playwright","Backend & cloud: Node.js/Express, Java/Spring Boot, AWS, Azure, GCP, Docker, Kubernetes"],t2:"Ask about any one, like “Does he know Kafka?”, and I'll show where he used it.",acts:[['Skills section',goTo('#skills')]]};
  if(has(q,['project','projects','portfolio','work samples','built','build','apps','examples','case study']))
    return {t:["Selected projects:"],list:PROJ.map(p=>`${p.name} (${p.org})${p.url?'':', internal'}`),acts:PROJ.filter(p=>p.url).map(p=>[p.name,goTo(`.proj[data-id="${p.id}"]`)]).concat([['All projects',goTo('#projects')]])};
  if(has(q,['years','experience','how long','how many','senior','background','career','history','companies','worked']))
    return {t:["Sudheer has 10+ years of front-end experience across healthcare, retail and insurance:"],list:JOBS.map(j=>`${j.co}: ${j.title}, ${j.when}`),acts:[['Work experience',goTo('#experience')]]};
  if(has(q,['accessibility','accessible','wcag','screen reader','a11y','ada']))
    return {t:["Accessibility has been a constant in every product he's worked on. He pushed the St. Jude app to WCAG 2.1 AA, with Jest and React Testing Library covering the checks."],acts:[['See the UX section',goTo('#ux')]]};
  if(has(q,['ux','ui','design','designer','figma','ai','artificial intelligence','mobile first','mobile-first','responsive']))
    return {t:["He's passionate about learning UX and UI together. He builds components straight from Figma and reviews them in Storybook and Chromatic. On St. Jude he uses Claude AI and GitHub Copilot for scaffolding, refactors and tests, which took roughly a third off the routine work. He designs mobile-first."],acts:[['See the UX section',goTo('#ux')]]};
  if(has(q,['about','who','summary','tell me','introduce','overview','himself','sudheer']))
    return {t:["Sudheer Rao Pulluri is a Senior Front-End Engineer with 10+ years of experience, mostly in React and Angular, plus Vue and React Native. He's currently a Senior UI Developer at St. Jude Children's Research Hospital, and accessibility (WCAG 2.1 AA) has been a constant across his work."],acts:[['About section',goTo('#about')]],sugg:true};
  if(has(q,['location','located','live','lives','city','relocate','relocation','remote','onsite','hybrid','visa','salary','rate','pay','compensation','citizen']))
    return {t:["That isn't covered on this site, so it's best to ask Sudheer directly at "+EMAIL+"."],acts:[['Copy email',()=>document.querySelector('[data-copy]').click()]]};
  if(has(q,['park','fun','kids','kid','children','child','amusement','welcome','game','play']))return {t:["There's a whole amusement park! Sudheer's Tech Park has a Ferris wheel of tech, a project roller coaster and balloons to pop."],acts:[['Go to the Tech Park',()=>location.href='park.html']]};
  if(has(q,['tour','walk me through','show me around','guide']))return {t:["Sure! I'll walk you through the site in about 30 seconds."],acts:[['Start the tour',()=>window.startTour()]]};
  if(has(q,['help','what can you','what do you','options','menu']))return {t:["I can answer questions about Sudheer's current role, past companies, skills (for example “Does he know GraphQL?”), projects, education, and how to contact him or get his resume."],sugg:true};
  return {t:["I don't have an answer for that on this site. Try asking about his skills, projects, experience or education, or reach Sudheer at "+EMAIL+"."],sugg:true};
}
const SUGG=["Take a 30-second tour","What's his current role?","Does he know GraphQL?","Show his projects","Tell me about Shake Shack","Education","How do I contact him?","Download resume"];
function renderSugg(){sugg.innerHTML='';SUGG.forEach(s=>{const b=document.createElement('button');b.type='button';b.textContent=s;b.addEventListener('click',()=>/tour/i.test(s)?window.startTour():ask(s));sugg.append(b)})}
function addMsg(who,a){
  const m=document.createElement('div');m.className='msg '+who;
  if(typeof a==='string'){m.textContent=a}else{
    (a.t||[]).forEach(t=>{const p=document.createElement('p');p.textContent=t;m.append(p)});
    if(a.list){const ul=document.createElement('ul');a.list.forEach(t=>{const li=document.createElement('li');li.textContent=t;ul.append(li)});m.append(ul)}
    if(a.t2){const p=document.createElement('p');p.textContent=a.t2;m.append(p)}
    if(a.acts&&a.acts.length){const d=document.createElement('div');d.className='acts';a.acts.slice(0,4).forEach(([l,fn])=>{const b=document.createElement('button');b.type='button';b.textContent=l;b.addEventListener('click',fn);d.append(b)});m.append(d)}
  }
  log.append(m);log.scrollTop=log.scrollHeight;return m;
}
let busy=false;
async function ask(text){
  text=text.trim();if(!text||busy)return;busy=true;chatIn.value='';
  addMsg('me',text);
  const ty=document.createElement('div');ty.className='typing';ty.setAttribute('aria-label',BOT+' is typing');ty.innerHTML='<i></i><i></i><i></i>';log.append(ty);log.scrollTop=log.scrollHeight;
  mood(chatBud,'think');
  await new Promise(r=>setTimeout(r,reduce.matches?150:550+Math.random()*450));
  ty.remove();
  const a=answer(text);addMsg('bot',a);
  const unsure=/^(I don't|That isn't|His phone)/.test((a.t||[''])[0])||/isn't|but the site doesn't/.test((a.t||[]).join(' '));
  mood(chatBud,unsure?'unsure':'happy',unsure?2200:1600);
  busy=false;
}
let greeted=false,chatReturn=null;
function openChat(){chatReturn=document.activeElement;chat.hidden=false;askBtn.setAttribute('aria-expanded','true');setMenu(false);mood(chatBud,'hi',1900);
  if(!greeted){greeted=true;addMsg('bot',{t:["Hi! I'm "+BOT+". Ask me anything about Sudheer's experience, skills, projects or education."]});renderSugg()}
  setTimeout(()=>chatIn.focus(),50)}
function closeChat(){if(chat.hidden)return;chat.hidden=true;askBtn.setAttribute('aria-expanded','false');(chatReturn&&document.contains(chatReturn)&&chatReturn!==document.body?chatReturn:askBtn).focus({preventScroll:true})}
askBtn.addEventListener('click',openChat);
document.getElementById('chatClose').addEventListener('click',closeChat);
document.getElementById('chatForm').addEventListener('submit',e=>{e.preventDefault();ask(chatIn.value)});
chat.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();closeChat()}});
const BOT='Orbi';
/* moods: hi, happy, think, unsure, sleep */
const moodT=new WeakMap();
function mood(b,m,ms){clearTimeout(moodT.get(b));b.classList.remove('m-hi','m-happy','m-think','m-unsure','m-sleep');void b.offsetWidth;if(m)b.classList.add('m-'+m);
  if(ms)moodT.set(b,setTimeout(()=>b.classList.remove('m-'+m),ms))}
const launchBud=askBtn.querySelector('.bud');
{let last=Date.now(),asleep=false;
 const wake=()=>{last=Date.now();if(asleep){asleep=false;buds.forEach(b=>{if(b.classList.contains('m-sleep'))mood(b,'hi',1200)})}};
 ['pointermove','pointerdown','keydown','scroll','touchstart'].forEach(ev=>addEventListener(ev,wake,{passive:true}));
 setInterval(()=>{if(!asleep&&Date.now()-last>15000&&!busy){asleep=true;mood(chat.hidden?launchBud:chatBud,'sleep')}},1500);
 setTimeout(()=>mood(launchBud,'hi',1900),1200);}
/* eyes follow the pointer */
if(fine.matches&&!reduce.matches){let raf=0;addEventListener('pointermove',e=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;
  buds.forEach(b=>{if(!b.offsetParent)return;const r=b.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),d=Math.hypot(dx,dy)||1,k=Math.min(1,d/300)*r.width*.09;
    const ey=b.querySelector('.eyes');ey.style.setProperty('--ex',(dx/d*k).toFixed(1)+'px');ey.style.setProperty('--ey',(dy/d*k).toFixed(1)+'px')})})},{passive:true})}
/* Orbi shrinks out of the way while reading */
{let t=0;const upd=()=>{askBtn.classList.toggle('mini',scrollY>innerHeight*.6)};
 addEventListener('scroll',()=>{upd();if(reduce.matches)return;askBtn.classList.add('scrolling');clearTimeout(t);t=setTimeout(()=>askBtn.classList.remove('scrolling'),450)},{passive:true});upd()}
items.push({g:'Actions',l:'Ask the portfolio assistant',s:'',c:'var(--violet)',ic:'?',run:openChat});

/* interactive orbit: spins on its own, drag to spin, inertia, click a logo to highlight that skill */
{const orb=document.getElementById('orbit'),car=orb.querySelector('.carousel');
 let rot=0,vel=reduce.matches?0:12,last=performance.now(),drag=null,moved=false,raf=0,seen=false;
 const base=()=>reduce.matches?0:12;
 const loop=t=>{const dt=Math.min(.05,(t-last)/1000);last=t;
   if(!drag){vel+=(base()-vel)*Math.min(1,dt*1.2);rot+=vel*dt}
   car.style.setProperty('--rot',(rot%360).toFixed(2)+'deg');raf=seen?requestAnimationFrame(loop):0};
 const orbIO=new IntersectionObserver(es=>{seen=es[0].isIntersecting;if(seen&&!raf){last=performance.now();raf=requestAnimationFrame(loop)}});orbIO.observe(orb);
 orb.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag={x:e.clientX,start:e.clientX,t:performance.now(),id:e.pointerId};moved=false});
 orb.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;
   if(!moved&&Math.abs(e.clientX-drag.start)>6){moved=true;try{orb.setPointerCapture(drag.id)}catch(_){}orb.classList.add('dragging')}
   if(moved){const dx=e.clientX-drag.x,now=performance.now();rot+=dx*.45;vel=Math.max(-720,Math.min(720,dx*.45/Math.max(.008,(now-drag.t)/1000)));drag.x=e.clientX;drag.t=now}});
 let justDragged=false;
 const end=()=>{if(!drag)return;drag=null;orb.classList.remove('dragging');if(moved){justDragged=true;setTimeout(()=>justDragged=false,0)}moved=false};
 orb.addEventListener('pointerup',end);orb.addEventListener('pointercancel',end);
 orb.querySelectorAll('.chip').forEach(c=>c.addEventListener('click',e=>{if(justDragged){e.preventDefault();return}
   const k=c.dataset.skill;applyFilter(k);const el=document.querySelector('.job.hit')||document.getElementById('skills');
   setTimeout(()=>{el.scrollIntoView({block:'center'});flash(el.querySelector('.box')||el)},40)}));
 orb.addEventListener('keydown',e=>{if(e.target.classList.contains('chip')&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();rot+=e.key==='ArrowLeft'?-45:45}});
}
/* playful mode: off by default for a calm first impression */
const playBtn=document.getElementById('playBtn');
function toast(msg){const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=msg;document.body.append(t);setTimeout(()=>t.remove(),3300)}
let hinted=false;function hint(){if(hinted)return;hinted=true;toast('Tip: turn on Playful mode (the sparkle button at the top) for confetti.');playBtn.animate([{scale:1},{scale:1.25},{scale:1}],{duration:500,iterations:2})}
function setPlay(on,announce){document.documentElement.classList.toggle('play',on);playBtn.setAttribute('aria-pressed',on);try{localStorage.setItem('sp-play',on?'1':'0')}catch(e){}
  if(announce)toast(on?'Playful mode on: click the SP sphere, or type a certain name…':'Playful mode off');if(on)buds.forEach(b=>mood(b,'happy',1400))}
setPlay(document.documentElement.classList.contains('play'),false);
playBtn.addEventListener('click',()=>setPlay(!document.documentElement.classList.contains('play'),true));
items.push({g:'Actions',l:'Visit the Tech Park',s:'A playful tour for all ages',c:'var(--lime)',ic:'◎',run:()=>location.href='park.html'});
items.push({g:'Actions',l:'Toggle Playful mode',s:'Confetti, sparkle trail, hidden surprise',c:'var(--orange)',ic:'✦',run:()=>playBtn.click()});
/* sphere burst: full-screen confetti cannon from the sphere, with a wobble */
{const hit=document.getElementById('core'),ball=document.getElementById('coreBall');
 const COLS=['#ff5c9a','#ffb547','#b9f26b','#3ee6e8','#9d8cff','#ffffff'],LOGOS=['react','angular','vuejs','typescript','graphql','nodejs','figma','tailwindcss','redux','storybook','nextjs'];
 let live=0,layer=null,clear=0;
 hit.addEventListener('click',()=>{
   ball.animate([{scale:1},{scale:.84},{scale:1.14},{scale:.95},{scale:1}],{duration:reduce.matches?1:750,easing:'cubic-bezier(.3,1.4,.5,1)'});
   buds.forEach(b=>mood(b,'happy',1600));
   if(!document.documentElement.classList.contains('play')){hint();return}
   if(reduce.matches||live>260)return;
   if(!layer||!layer.isConnected){layer=document.createElement('div');layer.className='burst-layer';layer.setAttribute('aria-hidden','true');document.body.append(layer)}
   const r=ball.getBoundingClientRect(),ox=r.left+r.width/2,oy=r.top+r.height/2,W=innerWidth,H=innerHeight,reach=Math.max(W,H);
   for(let i=0;i<190;i++){
     const el=document.createElement('span'),kind=i<14?'logo':['rect','rect','dot','star'][i%4];el.className='cfp '+kind;
     if(kind==='logo'){const im=document.createElement('img');im.src='icons/'+LOGOS[i%LOGOS.length]+'.svg';im.alt='';el.append(im)}else el.style.background=COLS[i%COLS.length];
     layer.append(el);live++;
     const ang=-Math.PI/2+(Math.random()-.5)*Math.PI*1.9,v=reach*(.3+Math.random()*.55),dx=Math.cos(ang)*v,dy=Math.sin(ang)*v*.8,
       fall=H*(.6+Math.random()*.7),spin=(Math.random()-.5)*1440,d=2200+Math.random()*1400,sz=kind==='logo'?1:.8+Math.random()*.6;
     el.animate([
       {transform:`translate(${ox}px,${oy}px) scale(.5) rotate(0deg)`,opacity:1},
       {transform:`translate(${ox+dx*.8}px,${oy+dy}px) scale(${sz}) rotate(${spin*.4}deg)`,opacity:1,offset:.28,easing:'cubic-bezier(.25,.5,.45,1)'},
       {transform:`translate(${ox+dx*.92}px,${oy+dy+fall*.45}px) scale(${sz}) rotate(${spin*.7}deg)`,opacity:1,offset:.7},
       {transform:`translate(${ox+dx}px,${oy+dy+fall}px) scale(${sz*.9}) rotate(${spin}deg)`,opacity:0}],
       {duration:d,easing:'linear',fill:'forwards'}).onfinish=()=>{el.remove();live--};
   }
   clearTimeout(clear);clear=setTimeout(()=>{if(!live&&layer){layer.remove();layer=null}},4000);
 });
}
/* cursor sparkle trail in the hero (desktop, motion allowed) */
if(fine.matches&&!reduce.matches){const trail=document.getElementById('trail');const playOn=()=>document.documentElement.classList.contains('play');const COLS=['#ff5c9a','#ffb547','#b9f26b','#3ee6e8','#9d8cff'];let lx=-99,ly=-99,n=0,ci=0;
 hero.addEventListener('pointermove',e=>{if(!playOn())return;const r=hero.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(Math.hypot(x-lx,y-ly)<14||n>28)return;lx=x;ly=y;
   const d=document.createElement('span');d.className='spk';const sz=3+Math.random()*5;d.style.cssText=`left:${x}px;top:${y}px;width:${sz}px;height:${sz}px;--c:${COLS[ci++%COLS.length]}`;trail.append(d);n++;
   d.animate([{transform:'translate(0,0) scale(1)',opacity:.95},{transform:`translate(${(Math.random()-.5)*26}px,${8+Math.random()*18}px) scale(0)`,opacity:0}],{duration:650+Math.random()*300,easing:'ease-out'}).onfinish=()=>{d.remove();n--}})}
/* guided tour by the mascot */
{const tour=document.getElementById('tour'),tBud=document.getElementById('tourBud'),tStep=document.getElementById('tourStep'),tTxt=document.getElementById('tourTxt'),tNext=document.getElementById('tourNext'),tSkip=document.getElementById('tourSkip'),tBar=document.getElementById('tourBar');
 const STOPS=[['#about',"Meet Sudheer: a senior front-end engineer with 10+ years of experience, mostly in React and Angular, plus Vue and React Native."],
  ['#skills',"The toolkit. Click any skill to see exactly where he used it."],
  ['#ux',"He's learning UX and UI together: Figma to components, WCAG 2.1 AA, mobile-first, and AI-assisted builds."],
  ['#experience',"A decade across healthcare, retail and insurance. He's at St. Jude Children's Research Hospital today."],
  ['#projects',"Selected work. Open any card for a short case study."],
  ['#education',"M.S. in Computer Science from Texas A&M University–Commerce."],
  ['#contact',"Email is the quickest way to reach him. Or ask me anything!"]];
 let i=0,on=false,timer=0,spot=null,back=null;
 const place=()=>{const sec=document.querySelector(STOPS[i][0]),h=sec.querySelector('h2')||sec;const r=h.getBoundingClientRect(),w=tour.offsetWidth,ch=tour.offsetHeight;
   const left=Math.max(12,Math.min(innerWidth-w-12,r.left+Math.min(r.width,560)-w*.35)),top=Math.max(80,Math.min(innerHeight-ch-16,r.bottom+28));
   tour.style.left=left+'px';tour.style.top=top+'px';
   spot&&spot.remove();const head=sec.querySelector('.head')||sec.querySelector('.contact');if(head){if(getComputedStyle(head).position==='static')head.style.position='relative';spot=document.createElement('span');spot.className='tour-spot';head.append(spot)}};
 const show=()=>{clearTimeout(timer);tBar.classList.remove('run');
   tStep.textContent=`Stop ${i+1} of ${STOPS.length}`;tTxt.textContent=STOPS[i][1];tNext.textContent=i===STOPS.length-1?'Ask me something':'Next';tSkip.textContent=i===STOPS.length-1?'Done':'Skip tour';
   {const el=document.querySelector(STOPS[i][0]);if(el.matches('section.band')&&el.id)goToId(el.id);else el.scrollIntoView({block:'start'})}mood(tBud,i===0?'hi':'happy',1500);
   const go=()=>{if(!on)return;clearTimeout(timer);removeEventListener('scrollend',go);place();tBar.classList.remove('run');void tBar.offsetWidth;if(i<STOPS.length-1)tBar.classList.add('run')};
   addEventListener('scrollend',go,{once:true});timer=setTimeout(go,reduce.matches?80:1100)};
 tBar.addEventListener('animationend',()=>{if(on&&i<STOPS.length-1){i++;show()}});
 function start(){if(on)return;back=document.activeElement;closeChat();setMenu(false);i=0;on=true;tBud.className='bud';tour.hidden=false;
   tour.style.left=(innerWidth-tour.offsetWidth)/2+'px';tour.style.top=(innerHeight/2)+'px';show();setTimeout(()=>tNext.focus({preventScroll:true}),80)}
 function stop(){on=false;clearTimeout(timer);tour.hidden=true;spot&&spot.remove();spot=null;tBar.classList.remove('run');(back&&document.contains(back)?back:askBtn).focus({preventScroll:true})}
 tNext.addEventListener('click',()=>{if(i<STOPS.length-1){i++;show()}else{stop();openChat()}});
 tSkip.addEventListener('click',stop);
 tour.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();stop()}else if(e.key==='ArrowRight'&&i<STOPS.length-1){i++;show()}else if(e.key==='ArrowLeft'&&i>0){i--;show()}});
 addEventListener('resize',()=>{if(on)place()});
 document.getElementById('tourBtn')?.addEventListener('click',start);
 window.startTour=start;
 items.push({g:'Actions',l:'Take the 30-second tour',s:'',c:'var(--pink)',ic:'▶',run:start});
}
/* case studies: drawn only from the resume and this page */
{const CS={
 psj:{c:'var(--pink)',ch:"The giving experience spans many pages and payment types and has to work for every donor. Marketing also needs to change donation pages without waiting on a developer or a code release.",
  did:["Own the front-end architecture: React function components with Hooks, fully typed in TypeScript, and a reusable component library shared across every giving page.","Next.js server-side rendering keeps the main giving pages fast and search-friendly.","Built the give form end to end: card, ACH, digital wallets, one-time and recurring gifts, tokenized payment fields, schema-based validation, and multi-step state in Redux (Thunk).","Build components straight from the design team's Figma files and review each one in Storybook and Chromatic. A shared Tailwind config maps the Figma design tokens to utility classes.","Built the React components that render inside AEM HTL templates, with editable templates, component dialogs and Content Fragments."],
  res:["Pushed the app to WCAG 2.1 AA, with Jest and React Testing Library covering the checks.","Marketing can build, reorder and preview donation pages without a developer or a code release.","Shared TypeScript models, validation schemas and tokens with a React Native build, so a donation form change ships to web and native from one source.","Core Web Vitals tracked with Lighthouse CI in the pipeline; LCP and CLS issues fixed through image optimization, code splitting and lazy loading.","Claude AI and GitHub Copilot took roughly a third off the routine work."],
  st:['React','Next.js','TypeScript','Redux','AEM/HTL','Tailwind CSS','Storybook','Jest/RTL']},
 pss:{c:'var(--orange)',ch:"Shake Shack's ordering and customer screens ran on legacy ExtJS, and each screen made over-fetching REST calls to three services.",
  did:["Replaced the legacy screens a piece at a time, running new React modules next to the old ones.","Covered the ordering paths with Cypress end-to-end tests so every swap could ship safely.","Moved the screens onto GraphQL with Apollo Client.","Built the new screens mobile-first from Figma prototypes for in-store tablets and guest phones, styled with a custom Tailwind theme matching the brand palette.","Built a Node.js/Express gateway so web and mobile made one call per screen."],
  res:["Each swap shipped without breaking checkout.","One typed query replaced calls to three services per screen.","React logic and Redux stores were reused in React Native."],
  st:['React','GraphQL','Apollo','Redux','Tailwind CSS','Cypress','Node.js']},
 pih:{c:'var(--lime)',ch:"Intermountain needed one mobile app for both iOS and Android, with maps, push notifications and live data.",
  did:["Built the React Native app with tab navigation, map view and push notifications.","Live data over WebSockets with a Node.js/Socket.io backend.","Passport/JWT authentication and RESTful Node.js APIs on AWS Lambda and API Gateway.","Bridged native modules for maps, geolocation and push (APNs/FCM).","Built the shared component layer from the Figma design kit, with list virtualization for long patient and location lists."],
  res:["One codebase covered both app stores.","Handled the App Store and Play Store submissions."],
  st:['React Native','Node.js','Socket.io','AWS Lambda','JWT']},
 pssa:{c:'var(--orange)',ch:"Kitchen and counter terminals in each restaurant needed to see incoming orders as they arrived.",
  did:["Built the in-store order-receiving app in Angular 16 with lazy-loaded modules and reactive forms.","Managed state with NgRx and RxJS streams.","Fed the screens from Kafka order events."],
  res:["Live order-queue updates pushed to kitchen and counter terminals."],
  st:['Angular 16','NgRx','RxJS','Kafka']},
 plc:{c:'var(--cyan)',ch:"Lab staff and clinicians use a patient records platform where each screen needed four or five calls to the lab-results services, and initial load time needed to come down.",
  did:["Built the presentation layer (HTML5, CSS3, AJAX, XML/XSLT).","Custom Angular 12 directives and services with lazy loading and AOT compilation.","NgRx and RxJS for state, reactive forms with custom validators, and HTTP interceptors for auth headers and retries.","Built a Node.js/Express middleware layer in front of the lab-results services.","Covered components, services and NgRx reducers with Karma and Jasmine, plus Cypress tests for order entry and patient search."],
  res:["Four or five calls per screen collapsed into one, with normalized errors and slower lookups cached.","Lazy loading and AOT compilation brought down initial load time."],
  st:['Angular 12','NgRx','RxJS','Node.js','Express','Cypress']},
 pbx:{c:'var(--violet)',ch:"Baxter's enterprise hierarchy platform is the system of record for every medical device, model and component, and some branches hold thousands of nodes. Two teams also needed to release independently.",
  did:["Built the tree UI on Angular CDK with virtual scroll and OnPush change detection.","Added drag-to-reparent, inline rename and search-to-match.","Shipped newer screens as Vue.js micro-frontends (Vue + Vuex) mounted into the Angular shell at runtime.","Owned the team's Node.js build tooling, Webpack config and Cypress end-to-end tests."],
  res:["Branches with thousands of nodes scrolled smoothly.","The two teams could release independently."],
  st:['Angular 8','Angular CDK','Vue.js','Vuex','Webpack']}};
 const dlg=document.getElementById('csd'),body=document.getElementById('csBody');let back=null;
 const el=(t,c,txt)=>{const e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e};
 function openCS(id,btn){const d=CS[id],card=document.querySelector(`.proj[data-id="${id}"]`);back=btn||null;
   dlg.style.setProperty('--c',d.c);document.getElementById('csOrg').textContent=card.querySelector('.org').textContent;document.getElementById('csTitle').textContent=card.querySelector('h3').textContent;
   body.innerHTML='';
   [['1','The challenge',[d.ch],'#ff7aab'],['2','What I did',d.did,'#ffc56b'],['3','The result',d.res,'#5cf0f1']].forEach(([n,h,items,k])=>{
     const sec=el('section','cs-sec');sec.style.setProperty('--k',k);sec.append(el('span','n',n),el('h3','',h));
     if(items.length===1&&n==='1'){sec.append(el('p','',items[0]))}else{const ul=el('ul');items.forEach(t=>ul.append(el('li','',t)));sec.append(ul)}body.append(sec)});
   const st=el('ul','cs-stack');st.setAttribute('aria-label','Stack');d.st.forEach(t=>st.append(el('li','',t)));body.append(st);
   const ft=el('div','cs-foot'),live=card.querySelector('a.go');
   if(live){const a=el('a','','Visit the live site ↗');a.href=live.href;a.target='_blank';a.rel='noopener';ft.append(a)}else ft.append(el('span','','Internal application · not public'));
   body.append(ft);body.scrollTop=0;dlg.showModal();mood(launchBud,'happy',1200)}
 document.querySelectorAll('.cs-btn').forEach(b=>b.addEventListener('click',()=>openCS(b.dataset.cs,b)));
 document.getElementById('csClose').addEventListener('click',()=>dlg.close());
 dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
 dlg.addEventListener('close',()=>{if(back)back.focus({preventScroll:true})});
 document.querySelectorAll('.proj[data-id]').forEach(p=>items.push({g:'Projects',l:p.querySelector('h3').textContent+': case study',s:p.querySelector('.org').textContent,c:'var(--pink)',ic:'❯',run:()=>openCS(p.dataset.id)}));
 window.openCS=openCS;
}
/* hidden surprise: type "sudheer" anywhere */
{let buf='';const live=document.getElementById('fbLive');
 addEventListener('keydown',e=>{const t=e.target;if(e.ctrlKey||e.metaKey||e.altKey||/input|textarea|select/i.test(t.tagName)||t.isContentEditable||document.querySelector('dialog[open]'))return;
   if(e.key.length!==1)return;buf=(buf+e.key.toLowerCase()).slice(-7);if(buf==='sudheer'&&document.documentElement.classList.contains('play')){buf='';celebrate()}});
 function celebrate(){
   const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent='You found the secret! Thanks for exploring.';document.body.append(t);setTimeout(()=>t.remove(),3300);
   buds.concat([document.getElementById('tourBud')]).forEach(b=>{if(!b)return;mood(b,'happy',2200);b.classList.remove('dance');void b.offsetWidth;b.classList.add('dance');setTimeout(()=>b.classList.remove('dance'),2100)});
   if(reduce.matches)return;
   const layer=document.createElement('div');layer.className='confetti';layer.setAttribute('aria-hidden','true');document.body.append(layer);
   const COLS=['#ff5c9a','#ffb547','#b9f26b','#3ee6e8','#9d8cff','#ffffff'];
   for(let i=0;i<110;i++){const c=document.createElement('span');c.className='cf';c.style.left=Math.random()*100+'vw';c.style.background=COLS[i%COLS.length];if(i%4===0)c.style.borderRadius='50%';
     layer.append(c);const dx=(Math.random()-.5)*240,rot=(Math.random()-.5)*1080,d=2000+Math.random()*1600;
     c.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:`translate(${dx}px,${innerHeight+60}px) rotate(${rot}deg)`,opacity:.9}],{duration:d,delay:Math.random()*500,easing:'cubic-bezier(.25,.4,.5,1)',fill:'forwards'})}
   setTimeout(()=>layer.remove(),4400)}
 window.celebrate=celebrate;
}
/* print: open every "more highlights" list, show all UX panels */
{let opened=[];addEventListener('beforeprint',()=>{opened=[...document.querySelectorAll('details:not([open])')];opened.forEach(d=>d.open=true);document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in'))});
 addEventListener('afterprint',()=>{opened.forEach(d=>d.open=false);opened=[]})}
/* ---------- phone-only layout (600px and narrower) ---------- */
{const phone=matchMedia('(max-width: 600px)');
 /* sticky jump bar: appears after the hero, follows the section in view */
 const bar=document.querySelector('.bar'),jump=document.getElementById('jump'),jl=[...jump.querySelectorAll('a')];
 const onScrollJ=()=>bar.classList.toggle('jumping',scrollY>hero.offsetHeight*.8);addEventListener('scroll',onScrollJ,{passive:true});onScrollJ();
 /* work experience: show / hide details */
 document.querySelectorAll('.job').forEach((j,i)=>{const box=j.querySelector('.box'),ul=box.querySelector(':scope > ul');const b=document.createElement('button');b.type='button';b.className='job-tog';
   const set=o=>{j.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.innerHTML=(o?'Hide details':'Show details')+' <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>'};
   set(false);b.addEventListener('click',()=>{set(!j.classList.contains('open'));if(!j.classList.contains('open'))j.scrollIntoView({block:'nearest'})});(ul||box).after(b)});
 /* skills: tappable groups, first one open */
 const skills=[...document.querySelectorAll('.skill')];
 const CHEV='<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
 skills.forEach((k,i)=>{const h=k.querySelector('h3');k.dataset.title=h.textContent;const ch=k.querySelector('.chips');ch.id=ch.id||'skg'+i});
 function enhance(){skills.forEach((k,i)=>{if(k.classList.contains('collapsible'))return;const h=k.querySelector('h3'),ch=k.querySelector('.chips'),ic=k.querySelector('.ic');
   const b=document.createElement('button');b.type='button';b.className='sk-tog';b.setAttribute('aria-controls',ch.id);
   const mi=document.createElement('span');mi.className='mi';mi.setAttribute('aria-hidden','true');mi.innerHTML=ic?ic.innerHTML:'';
   const t=document.createElement('span');t.textContent=k.dataset.title;const n=document.createElement('span');n.className='n';n.textContent=ch.children.length+' skills';
   b.append(mi,t,n);b.insertAdjacentHTML('beforeend',CHEV);h.textContent='';h.append(b);k.classList.add('collapsible');
   const set=o=>{k.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};set(i===0);b.addEventListener('click',()=>set(!k.classList.contains('open')))})}
 function plain(){skills.forEach(k=>{if(!k.classList.contains('collapsible'))return;k.classList.remove('collapsible','open');k.querySelector('h3').textContent=k.dataset.title})}
 const applyMode=()=>{phone.matches?enhance():plain();projSetup()};
 window.openSkillGroup=chip=>{const k=chip.closest('.skill');if(k&&k.classList.contains('collapsible')&&!k.classList.contains('open'))k.querySelector('.sk-tog').click()};
 /* projects: swipe row with prev / next and dots */
 const row=document.querySelector('.projects'),cards=[...row.querySelectorAll('.proj')],dots=document.getElementById('projDots'),prev=document.getElementById('projPrev'),next=document.getElementById('projNext'),pos=document.getElementById('projPos');
 cards.forEach(()=>dots.append(document.createElement('i')));
 const cur=()=>{const mid=row.scrollLeft+row.clientWidth/2;let best=0,d=1e9;cards.forEach((c,i)=>{const cm=c.offsetLeft+c.offsetWidth/2,dd=Math.abs(cm-mid);if(dd<d){d=dd;best=i}});return best};
 const go=i=>{i=Math.max(0,Math.min(cards.length-1,i));row.scrollTo({left:cards[i].offsetLeft-(row.clientWidth-cards[i].offsetWidth)/2,behavior:reduce.matches?'auto':'smooth'})};
 const upd=()=>{const i=cur();cards.forEach((c,k)=>c.classList.toggle('cur',k===i));[...dots.children].forEach((d,k)=>d.classList.toggle('on',k===i));prev.disabled=i===0;next.disabled=i===cards.length-1;pos.textContent=`Project ${i+1} of ${cards.length}: ${cards[i].querySelector('h3').textContent}`};
 let t=0,hr=0;row.addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(upd,80);if(!hr)hr=requestAnimationFrame(()=>{hr=0;const i=cur();cards.forEach((c,k)=>c.classList.toggle('cur',k===i))})},{passive:true});
 prev.addEventListener('click',()=>go(cur()-1));next.addEventListener('click',()=>go(cur()+1));
 row.addEventListener('keydown',e=>{if(!phone.matches)return;if(e.key==='ArrowRight'){e.preventDefault();go(cur()+1)}else if(e.key==='ArrowLeft'){e.preventDefault();go(cur()-1)}});
 function projSetup(){if(phone.matches){row.setAttribute('tabindex','0');row.setAttribute('role','region');row.setAttribute('aria-label','Projects, swipe or use the arrow buttons');upd()}else{row.removeAttribute('tabindex');row.removeAttribute('role');row.removeAttribute('aria-label')}}
 /* swipe hint: a one-time peek when the row first comes into view, and a hint that leaves once they swipe */
 const hint=document.getElementById('swipeHint');let peeking=false,hinted=false;
 const dismiss=()=>{if(!hinted){hinted=true;hint.classList.add('gone')}};
 row.addEventListener('scroll',()=>{if(!peeking&&row.scrollLeft>24)dismiss()},{passive:true});
 [prev,next].forEach(btn=>btn.addEventListener('click',dismiss));
 row.addEventListener('pointerdown',()=>{if(!peeking)dismiss()});
 const peekIO=new IntersectionObserver(es=>{for(const e of es){if(!e.isIntersecting||!phone.matches||hinted||reduce.matches||row.scrollLeft>4)continue;
   peekIO.disconnect();peeking=true;row.classList.add('peek');row.style.scrollSnapType='none';
   setTimeout(()=>{row.scrollTo({left:Math.min(110,row.scrollWidth-row.clientWidth),behavior:'smooth'})},350);
   setTimeout(()=>{row.scrollTo({left:0,behavior:'smooth'})},1250);
   setTimeout(()=>{peeking=false;row.classList.remove('peek');row.style.scrollSnapType=''},2100)}},{threshold:.6});
 peekIO.observe(row);
 phone.addEventListener('change',applyMode);applyMode();
}
/* in-page links: scroll with our own code (works inside the Claude preview too) and keep the header offset */
const scrollPad=()=>parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||84;
function goToId(id,focus){const t=document.getElementById(id);if(!t)return false;setMenu(false);
  const a=t.matches('section.band')?(t.querySelector(':scope > .wrap')?.firstElementChild||t):t;
    let y=0;if(id!=='top'){if(a===t)y=t.getBoundingClientRect().top+scrollY-scrollPad();else{
      /* land the section's heading just under the bar (and the phone tab row), ignoring its slide-in offset */
      let dy=0;try{dy=new DOMMatrix(getComputedStyle(a).transform).m42||0}catch(e){}
      const bar=document.querySelector('.bar'),jb=document.getElementById('jump'),phone=matchMedia('(max-width:600px)').matches;
      const chrome=bar.offsetHeight+(phone&&jb?jb.offsetHeight:0);
      y=a.getBoundingClientRect().top-dy+scrollY-chrome-28}}
  scrollTo({top:Math.max(0,y),behavior:reduce.matches?'auto':'smooth'});
  if(focus){if(!t.hasAttribute('tabindex'))t.setAttribute('tabindex','-1');t.focus({preventScroll:true})}return true}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey)return;
  const id=a.getAttribute('href').slice(1);if(!id)return;if(goToId(id,id!=='top'))e.preventDefault()});
/* which section is on screen: the last one whose top has passed just under the header */
const trackSecs=[...new Set([...document.querySelectorAll('.nav a[href^="#"],.jump a')].map(a=>a.getAttribute('href').slice(1)))].map(id=>document.getElementById(id)).filter(Boolean);
let curSec='',trackRaf=0;
function trackSection(){trackRaf=0;const line=scrollPad()+24;let id='';for(const s of trackSecs){if(s.getBoundingClientRect().top<=line)id=s.id}
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)id=trackSecs[trackSecs.length-1].id;
  if(id===curSec)return;curSec=id;
  document.querySelectorAll('.nav a[href^="#"],.jump a').forEach(a=>{const on=a.getAttribute('href')==='#'+id;a.classList.toggle('active',on);on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});
  const jp=document.querySelector('.jump a.active'),jb=document.getElementById('jump');if(jp&&jb&&jb.offsetParent)jb.scrollTo({left:jp.offsetLeft-(jb.clientWidth-jp.offsetWidth)/2,behavior:'auto'})}
addEventListener('scroll',()=>{if(!trackRaf)trackRaf=requestAnimationFrame(trackSection)},{passive:true});addEventListener('resize',trackSection);trackSection();

/* first-visit welcome: a greeting that fits the visitor, then Orbi offers the tour */
{const H=new Date().getHours(),G=H<5?['Up late?','🌙']:H<12?['Good morning!','☀️']:H<17?['Good afternoon!','🌤️']:H<22?['Good evening!','🌆']:['Working late?','🌙'];
 const qs=new URLSearchParams(location.search),q=(qs.get('from')||qs.get('utm_source')||'').toLowerCase(),ref=document.referrer;
 const from=/linkedin/.test(q)||/linkedin\.com|lnkd\.in/.test(ref)?'LinkedIn':(/github/.test(q)||/github\.com/.test(ref))?'GitHub':'';
 let back=false;try{back=localStorage.getItem('sp-seen')==='1';localStorage.setItem('sp-seen','1')}catch(e){}
 const gr=document.getElementById('greet');
 if(gr){const [pre,last]=back?['Welcome','back']:from?['Thanks for coming over from','<span class="src">'+from+'</span>']:['Thanks for stopping','by'];
   gr.innerHTML=G[0]+' '+pre+' <span class="nw">'+last+'<span class="gem" aria-hidden="true">'+G[1]+'</span></span>';gr.hidden=false}
 const oh=document.getElementById('ohello');
 if(oh){let shown=false,auto=0,shownAt=0;
  const LS='sp-hello';const done=()=>{try{return !!localStorage.getItem(LS)}catch(e){return false}};const mark=v=>{try{localStorage.setItem(LS,v)}catch(e){}};
  const place=()=>{const r=askBtn.getBoundingClientRect();oh.style.setProperty('--ohb',Math.round(innerHeight-r.top+14)+'px');
    if(oh.hidden)return;const o=oh.getBoundingClientRect(),b=launchBud.getBoundingClientRect();oh.style.setProperty('--tx',Math.round(Math.min(o.width-40,Math.max(18,o.right-(b.left+b.width/2)-8)))+'px')};
  /* never cover the hero buttons, stats, header or contact links */
  const KEEP='.bar,#jump,.hero .cta,.hero .tour-btn,.hero .stats,.hero .park-banner,#contact .links,#contact .contact a';
  const covers=()=>{const o=oh.getBoundingClientRect();return [...document.querySelectorAll(KEEP)].some(e=>{const r=e.getBoundingClientRect();
    return r.width&&r.height&&r.bottom>0&&r.top<innerHeight&&!(r.right<o.left||r.left>o.right||r.bottom<o.top||r.top>o.bottom)})};
  const hide=(why)=>{if(oh.hidden||oh.classList.contains('out'))return;clearTimeout(auto);oh.classList.add('out');if(why)mark(why);
    setTimeout(()=>{oh.hidden=true;oh.classList.remove('out')},reduce.matches?0:300);removeEventListener('scroll',onScroll);removeEventListener('resize',place)};
  const onScroll=()=>{if(Math.abs(scrollY-shownAt)>innerHeight*.9||covers())hide('seen')};
  const tryShow=()=>{if(shown||done()||!chat.hidden||!document.getElementById('tour').hidden)return false;
    oh.style.visibility='hidden';oh.hidden=false;place();
    if(covers()){oh.hidden=true;oh.style.visibility='';return false}
    oh.style.visibility='';shown=true;shownAt=scrollY;mark('seen');mood(launchBud,'hi',2200);
    addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',place);
    const arm=()=>{clearTimeout(auto);auto=setTimeout(()=>hide('seen'),15000)};arm();
    oh.addEventListener('pointerenter',()=>clearTimeout(auto));oh.addEventListener('pointerleave',arm);oh.addEventListener('focusin',()=>clearTimeout(auto));return true};
  document.getElementById('ohGo').addEventListener('click',()=>{hide('tour');window.startTour()});
  document.getElementById('ohNo').addEventListener('click',()=>hide('dismissed'));document.getElementById('ohX').addEventListener('click',()=>hide('dismissed'));
  oh.addEventListener('keydown',e=>{if(e.key==='Escape'){hide('dismissed');askBtn.focus()}});
  askBtn.addEventListener('click',()=>hide('chat'));document.getElementById('tourBtn')?.addEventListener('click',()=>hide('tour'));
  if(!done()&&!matchMedia('print').matches&&location.hash.length<2){
    /* try a moment after load (desktop: lands beside the hero); if that would cover the hero, wait until the visitor scrolls past it */
    setTimeout(()=>{if(innerWidth>600&&tryShow())return;const hero=document.getElementById('top');let past=false,t=0;
      const io=new IntersectionObserver(es=>{past=!es[0].isIntersecting});io.observe(hero);
      const settle=()=>{clearTimeout(t);t=setTimeout(()=>{if(past&&tryShow()){io.disconnect();removeEventListener('scroll',settle)}else if(shown||done()){io.disconnect();removeEventListener('scroll',settle)}},500)};
      addEventListener('scroll',settle,{passive:true})},1600)}}}
/* little shine once the name has finished writing itself */
{const h=document.getElementById('hero-name');if(h&&document.documentElement.classList.contains('write'))setTimeout(()=>h.classList.add('wdone'),2250)}

/* keep words apart for screen readers and copy/paste: add a real space between neighbouring items laid out as separate blocks */
{const INL=/^inline(?!-(flex|grid))/;
 const gap=root=>{if(!root||root.nodeType!==1||root.closest('svg,script,style'))return;
   root.querySelectorAll('*').forEach(a=>{const b=a.nextSibling;if(!b||b.nodeType!==1||a.closest('svg'))return;
     if(!a.textContent.trim()||!b.textContent.trim())return;const pd=getComputedStyle(a.parentElement).display;
     if(/flex|grid/.test(pd)||!INL.test(getComputedStyle(a).display)||!INL.test(getComputedStyle(b).display))a.after(document.createTextNode(' '))})};
 const run=()=>gap(document.body);(window.requestIdleCallback||setTimeout)(run);
 const LIVE=['fbar','csd','chat','ckl','greet','tour'].map(id=>document.getElementById(id)).filter(Boolean);
 const mo=new MutationObserver(ms=>{const seen=new Set();ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1&&n.parentElement)seen.add(n.parentElement)}));seen.forEach(gap)});
 LIVE.forEach(el=>mo.observe(el,{childList:true,subtree:true}))}

/* pause decorative motion while it is off screen */
{const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('offscreen',!e.isIntersecting)),{rootMargin:'120px 0px'});
 document.querySelectorAll('#top,.marquee,section.band,footer').forEach(el=>io.observe(el))}

/* phones: About practice cards collapse to tappable headings (Product areas stays open) */
{const mq=matchMedia('(max-width:600px)');const cards=[...document.querySelectorAll('.practice .pr')];
 cards.forEach((li,k)=>{const h=li.querySelector('h3'),p=li.querySelector('p');p.id=p.id||'pr-p'+k;
   const b=document.createElement('button');b.type='button';b.className='pr-tog';b.setAttribute('aria-controls',p.id);
   b.innerHTML='<span></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
   b.firstChild.textContent=h.textContent;li.dataset.title=h.textContent;
   b.addEventListener('click',()=>{const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);p.hidden=!o;li.classList.toggle('open',o)});
   li._tog=b});
 const apply=()=>cards.forEach((li,k)=>{const h=li.querySelector('h3'),p=li.querySelector('p'),b=li._tog;
   if(mq.matches){if(!h.contains(b)){h.textContent='';h.append(b)}const o=k===0;b.setAttribute('aria-expanded',o);p.hidden=!o;li.classList.toggle('open',o)}
   else{if(h.contains(b)){h.textContent=li.dataset.title}p.hidden=false;li.classList.remove('open')}});
 apply();mq.addEventListener?.('change',apply)}
/* copy buttons */
const status=document.getElementById('copyStatus');
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Copied!';status.textContent='Email address copied'}
  catch(e){b.textContent='Select & copy';status.textContent='Copy failed, please select the address'}
  setTimeout(()=>{b.textContent='Copy'},1800)}));
}
