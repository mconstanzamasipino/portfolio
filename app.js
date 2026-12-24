/* =================================================================
   APP.JS — cursor · i18n · reveal · modal · tilt
================================================================= */
(function(){
'use strict';

/* ---------- CUSTOM CURSOR (clave de sol) ---------- */
const clef  = document.getElementById('cur-clef');
const label = document.getElementById('cur-label');
let mx=window.innerWidth/2, my=window.innerHeight/2, cxp=mx, cyp=my;
const fine = window.matchMedia('(pointer:fine)').matches;

if(fine){
  window.addEventListener('mousemove', e=>{ mx=e.clientX; my=e.clientY; });
  (function loop(){
    cxp += (mx-cxp)*0.22; cyp += (my-cyp)*0.22;
    clef.style.left = cxp+'px'; clef.style.top = cyp+'px';
    requestAnimationFrame(loop);
  })();
  window.addEventListener('mousedown', ()=>document.body.classList.add('cur-press'));
  window.addEventListener('mouseup', ()=>document.body.classList.remove('cur-press'));

  function bindHover(){
    document.querySelectorAll('[data-cursor]').forEach(el=>{
      if(el.__cb) return; el.__cb=true;
      el.addEventListener('mouseenter', ()=>{
        document.body.classList.add('cur-hover');
        label.textContent = el.getAttribute('data-cursor') || '';
      });
      el.addEventListener('mouseleave', ()=>document.body.classList.remove('cur-hover'));
    });
  }
  bindHover();
  window.__bindHover = bindHover;
} else {
  document.body.setAttribute('data-cursor-on','0');
}

/* ---------- LANGUAGE TOGGLE ---------- */
const I18N = {
  en:{
    'eb-1':'About me',
    'feed-head':'Content that <span class="mark">stops the scroll</span> and makes your brand recognizable.',
    'fact-1':'completed projects','fact-2':'countries with clients','fact-3-n':'3 years','fact-3':'designing for brands and agencies',
    'tape-r1':'Graphic design','tape-r2':'Reels','tape-r3':'Carousels','tape-r4':'Motion graphics','tape-r5':'Landing pages','tape-r6':'Branding',
    'eb-2':'Tech sheet',
    'eb-3':'Projects',
    'eb-4':'Testimonials',
    'eb-5':'Contact',
    'fh-edu':'Education','fh-sw':'Software','fh-exp':'Experience','fh-int':'Interests',
    'sub-edu':'where I learned','sub-sw':'daily','sub-exp':'my journey',
    'kicker':'María Constanza Masi Pino · Designer',
    'hero-sub':'open a folder or scroll',
    's1-title':'ABOUT M<span class="o">E</span>',
    's1-tail':'Graphic &amp; digital designer<br>Mendoza, Argentina',
    's1-p1':'<strong>Hi! I\u2019m María Constanza Masi Pino</strong>, a graphic and digital designer based in Mendoza, Argentina. My work lives at the intersection of visual creativity, digital content and strategic design, with artificial intelligence built into the creative process and a designer\u2019s judgment in charge.',
    's1-p2':'Today I\u2019m a graphic designer on the Growth team at <strong>ADEN International Business School</strong>, where I create ads, videos and landing pages for its campaigns, and I work with the marketing team at <strong>Miami Dade Bar</strong>. Before that I worked with agencies like <strong>La Ofitcina</strong> and <strong>Viralclip.io</strong>, and I still work independently with clients across very different industries: real estate, athletes, coaches and more. Agencies taught me to work at pace and meet deadlines without sacrificing quality; freelancing taught me to listen to the client and translate their vision into concrete pieces.',
    's1-p3':'I\u2019m currently studying a <strong>Bachelor\u2019s in Graphic &amp; Digital Design</strong> at Universidad Champagnat, adding theory to what I built in practice over three years. When I\u2019m not designing, I explore visual trends, travel to discover new expressions of creativity, sing old songs on stage and watch the musicals I love.',
    's1-p4':'I use <strong>AI at different stages of the creative process</strong>: to explore ideas, generate images, video and voices, and test more directions in less time. The <strong>judgment is mine</strong>: I define the concept, choose what works and what gets discarded, and refine composition, typography, color and rhythm until the piece fits the brand and its goal.',
    's2-title':'TECH SH<span class="o">E</span>ET',
    's2-tail':'Education · software<br>interests · experience',
    's2-edu-sub':'— where I learned','s2-edu-1-t':'Economics, Admin &amp; HR','s2-edu-1-p':'Colegio Las Candelas',
    's2-edu-2-t':'BA Graphic &amp; Digital Design','s2-edu-2-p':'Universidad Champagnat',
    's2-edu-3-t':'Community Manager','s2-edu-3-p':'Domestika',
    's2-sw-sub':'— daily','s2-sw-pop':'✦ I\u2019m always learning new tools. I adapt easily to any software :)',
    's2-int-sub':'— hover ✦',
    'int-1':'Packaging','int-2':'Interactive design','int-3':'Musicals','int-4':'Music','int-5':'US pop culture','int-6':'Crafts','int-7':'Books','int-8':'Guitar &amp; singing','int-9':'Dance','int-10':'Editorial design','int-11':'Branding','int-12':'English B2','int-13':'UX/UI Design',
    's2-exp-sub':'— my journey',
    'exp-aden-yr':'2026 — PRESENT','exp-1-yr':'2023 — PRESENT','exp-4-yr':'2026 — PRESENT',
    'exp-loc-aden':'Growth team',
    'exp-aden-p':'I work as a graphic designer on the Growth team at ADEN International Business School. I design the pieces behind its acquisition and growth strategies: paid-campaign ads, social content, landing pages and promotional materials for its programs, working alongside the marketing team so every piece communicates clearly and converts.',
    'exp-loc-remote':'remote · worldwide','exp-loc-andorra':'Andorra · remote','exp-loc-andorra2':'Andorra · remote','exp-loc-miami':'USA · remote',
    'exp-1-p':'I serve clients from Argentina, the US, Spain, Australia, South Africa and other countries. I design social content, branding and visual identity, and documents tailored to each client\u2019s brand. With 45+ completed projects, I learned to listen to what each client needs and translate it into designs that don\u2019t just look good, but communicate and connect.',
    'exp-2-p':'A digital marketing agency specialized in fitness-world creators. It\u2019s where I truly trained as a designer in a demanding professional setting. I managed up to 10 simultaneous projects, built visual identities from scratch and designed social content with monthly planning. I learned to work with real deadlines, organize with Notion and Slack, and understand that in a 20-person team everyone\u2019s work impacts the rest.',
    'exp-3-p':'An ads agency from Andorra. It placed me in a pioneering role: I was the team\u2019s first graphic designer. I drove aesthetic alignments for ad design based on the brand identity of AI companies, going viral with ads and boosting their clients\u2019 subscriptions.',
    'exp-4-p':'I work side by side with the marketing department designing promotional pieces for their activities, flyers and supporting graphic resources for every occasion.',
    'playlist-note':'if my creative process were a playlist, it\u2019d sound like this…','playlist-title':'Creative Flow ★','playlist-sub':'▶ coming soon · spotify embed',
    's3-title':'PR<span class="o">O</span>JECTS','s3-tail':'Click a card<br>to open the case ↗',
    'proj-1-meta':'2024–2025 · ANDORRA · ADS AGENCY','proj-1-desc':'First graphic designer on the team. I drove aesthetic alignments and went viral with ads for AI companies.',
    'proj-2-meta':'2024–2025 · ANDORRA · DIGITAL MKT','proj-2-desc':'Social content and branding. Up to 10 simultaneous projects for fitness creators.',
    'proj-3-meta':'2026 — PRESENT · USA · LEGAL','proj-3-desc':'Promotional pieces, flyers and graphic resources for the marketing department.',
    'proj-4-meta':'2024 · SPAIN · FITNESS','proj-4-desc':'Brand identity and content for a dietitian and her Empodérate Comiendo program. Carousels, reels and presentations that surpassed 1M views.',
    's4-title':'TESTIM<span class="o">O</span>NIALS','s4-tail':'What people say<br>about working with me',
    't-1':'Constanza is a beast at social media design. She got our content to go viral with super attractive, well-executed pieces.','t-1-who':'La Ofitcina',
    't-2':'She solves with creativity and efficiency. Her pieces have their own identity and the attention to detail shows in every delivery.','t-2-name':'Viralclip Team',
    't-3':'Coming soon — real testimonials from my clients will go here.','t-3-name':'Your testimonial','t-soon':'coming soon ✦',
    't-4':'Coming soon — real testimonials from my clients will go here.','t-4-name':'Your testimonial','t-soon2':'coming soon ✦',
    's5-title':'LET\u2019S T<span class="o">A</span>LK','s5-tail':'Available<br>for projects',
    'ask-wa':'Send on WhatsApp','ask-mail':'Send by email',
    'm-overview':'Overview','m-deliv':'Deliverables','m-hint':'static grid · replace with your screenshots',
    'footer':'portfolio 2026 · chacras de coria · argentina',
    'hero-portfolio':'Portfolio','hero-name':'María Constanza Masi Pino',
    'notif-t':'Portfolio 2026 · available','notif-s':'Tap here to see my work →',
    'contact-btn':'Contact me',
    'shot-1':'image 1 — replace','shot-2':'image 2 — replace','shot-3':'image 3 — replace','shot-4':'image 4 — replace','shot-5':'image 5 — replace','shot-6':'image 6 — replace',
    'loc-us':'United States','loc-au':'Australia','loc-be':'Belgium',
    't1':'Maria’s work on our templates was nothing short of amazing. She brings a level of creativity and professionalism that’s truly top-tier. Her designs are not only visually stunning but also perfectly tailored to our brand’s identity and needs. We’re thrilled with the results and highly recommend her for anyone seeking exceptional design work.',
    't2':'Amazing! We love working with this designer. The company that printed our designs commented on how awesome they were! We look forward to working with you next time. Thanks so much!',
    't3':'Maria over-delivered with the work I wanted. She understood what I wanted and returned it in a project that not only aligned with my brand but also was creative and entertaining to the eye. I will definitely recommend her and will work with her again.',
    't4':'It’s great how Maria works, from communication with the client to the very final work! The reactivity and quality of work is top. I absolutely recommend! Thank you so much.',
    't5':'She did an amazing job very quickly! Order is exactly as expected and I loved the fonts and formats she chose for my Instagram templates. She understood my description perfectly. Would be happy to work with her again for future orders!',
    't6':'Great work as always. Hits the point every time and I look forward to working with you again!',
    't7':'Always amazing to do business with Maria. Highly recommend.',
    'foot-copy':'© 2026 María Constanza Masi Pino — All rights reserved',
    'foot-back':'↑ back to top',
    'foot-wa':'Tell me about your project','foot-alt':'or write to',
    'notif-s':'Tap here to see my work ↓',
    'book-note':'This month’s read','book-title':'How to Use Graphic Design','book-author':'by Michael Bierut',
    'logos-label':'— brands &amp; clients who trusted me —',
    'foot-tag':'Let’s design something that connects with the people you want to reach.',
    'proj-5-t':'AcademIA Fixer','proj-5-meta':'2025 · ANDORRA · AI','proj-5-desc':'Visual identity for the first Spanish-speaking academy in AI process optimization and automation. A futuristic style built to stand out from international competitors.',
    'proj-6-t':'Project 06','proj-6-meta':'COMING SOON','proj-6-desc':'Send me the title, description and photos of this project and I’ll complete it.',
    'proj-7-t':'Project 07','proj-7-meta':'COMING SOON','proj-7-desc':'Send me the title, description and photos of this project and I’ll complete it.',
    'proj-8-t':'Project 08','proj-8-meta':'COMING SOON','proj-8-desc':'Send me the title, description and photos of this project and I’ll complete it.',
    'proj-silvia-meta':'2025 · ANDORRA · MARKETING','proj-silvia-desc':'Reel covers, posts and carousels for Silvia, CEO of La Ofitcina. A clean yet eye-catching feed to win clients — and my first approach to using AI to generate clones of the client.',
    'proj-teresa-meta':'2024–2025 · SPAIN · PSYCHOLOGY','proj-teresa-desc':'AI-generated animated avatars for the psychologist and author of <strong>Mente Umami</strong>. Characters that illustrate situations and make her carousels more engaging.',
    'proj-alex-meta':'2024–2025 · SPAIN · FITNESS','proj-alex-desc':'Reel covers and carousels for the personal trainer. His content jumped from 1K to 100K+ views, with pieces reaching 144K.',
    'proj-aden-meta':'2026 · BUSINESS SCHOOL · ADS & LANDINGS','proj-aden-desc':'Video ads and ad graphics for Meta Ads and ChatGPT Ads, with design and motion graphics built to hold attention and lift CTR.',
    'proj-armonia-meta':'2026 · BRANDING · AI','proj-armonia-desc':'Brand guidelines for a studio that builds custom AI-powered management systems. Logo, symbol, palette and typography built around one idea: calm that moves.',
    'proj-david-meta':'2024–2025 · SPAIN · NUTRITION','proj-david-desc':'Rebranding and full graphics for the integrative women\u2019s nutritionist and his Rompe Los Moldes program, with 100+ success stories. Static posts, carousels and reel covers.'
  }
};
// snapshot Spanish defaults from DOM
const ES = {};
document.querySelectorAll('[data-i18n]').forEach(el=>{ ES[el.getAttribute('data-i18n')] = el.innerHTML; });
let lang='es';
function setLang(l){
  if(l!=='en') l='es';
  lang=l;
  const dict = l==='en' ? I18N.en : ES;
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const k=el.getAttribute('data-i18n');
    const v = l==='en' ? (I18N.en[k] ?? ES[k]) : ES[k];
    if(v!=null) el.innerHTML=v;
  });
  document.documentElement.lang=l;
  document.querySelectorAll('#lang button').forEach(b=>b.classList.toggle('active', b.dataset.lang===l));
  localStorage.setItem('mc_lang', l);
  moveSeg();
  if(window.__feedLang) window.__feedLang();
  if(window.__askLang) window.__askLang();
}
// la pastilla del idioma se desliza hasta el botón activo
function moveSeg(){
  const t=document.getElementById('lang'), b=t.querySelector('button.active'); if(!b) return;
  [['--sx',b.offsetLeft],['--sy',b.offsetTop],['--sw',b.offsetWidth],['--sh',b.offsetHeight]].forEach(([k,v])=>t.style.setProperty(k,v+'px'));
}
window.addEventListener('load',moveSeg); window.addEventListener('resize',moveSeg);
document.getElementById('lang').addEventListener('click', e=>{
  const b=e.target.closest('button'); if(!b) return; setLang(b.dataset.lang);
});
setLang(localStorage.getItem('mc_lang')||'es');

/* ---------- REVEAL + POP-OUT (staggered) ---------- */
const io = new IntersectionObserver((ents)=>{
  ents.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
},{threshold:.12, rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// pop individual items in, staggered by their position within their group
const POP_SEL = '.section-head, .facts > div, .edu, .sw, .chip, .testim, .contact, .fblock-int, .fblock-play, .about-card, .playlist, .ask';
const popEls = [...document.querySelectorAll(POP_SEL)];
popEls.forEach(el=>el.classList.add('pop'));
const popIO = new IntersectionObserver((ents)=>{
  ents.forEach(en=>{
    if(!en.isIntersecting) return;
    const el = en.target;
    // stagger relative to siblings sharing the same parent that are also popping in now
    const group = [...el.parentElement.querySelectorAll(':scope > .pop')];
    const idx = Math.max(0, group.indexOf(el));
    el.style.setProperty('--pop-d', Math.min(idx*55, 440) + 'ms');
    el.classList.add('in');
    popIO.unobserve(el);
    // al terminar la entrada se sueltan las clases: así el hover responde sin demora
    setTimeout(()=>el.classList.remove('pop','in'), Math.min(idx*55,440)+1000);
  });
},{threshold:.12, rootMargin:'0px 0px -6% 0px'});
popEls.forEach(el=>popIO.observe(el));

/* ---------- APERTURAS iOS · cada pieza crece desde donde se tocó y vuelve a su lugar ---------- */
const calmUI=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const css=getComputedStyle(document.documentElement);
const EASE=n=>css.getPropertyValue(n).trim();
function play(el,frames,ms,ease){
  try{ return el.animate(frames,{duration:ms,easing:ease,fill:'both'}); }
  catch(_){ return el.animate(frames,{duration:ms,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'}); }
}
const seen=el=>{ if(!el||!el.isConnected) return null; const r=el.getBoundingClientRect(); return r.width&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth ? r : null; };
let tapped=null; // último elemento tocado: de ahí nace la apertura
document.addEventListener('click',e=>{ tapped=e.target.closest('[data-project],[data-video],[data-slides],img'); },true);
// fotos y videos: escala uniforme desde la miniatura
function growFrame(el,from){
  const r=seen(from), t=el.getBoundingClientRect();
  if(!r||!t.width) return {transform:'scale(.9)',opacity:0};
  return {transform:'translate('+(r.left+r.width/2-t.left-t.width/2)+'px,'+(r.top+r.height/2-t.top-t.height/2)+'px) scale('+(r.width/t.width)+')',opacity:.2};
}
function grow(el,from){ if(calmUI) return; el.getAnimations().forEach(a=>a.cancel()); const a=play(el,[growFrame(el,from),{opacity:1,offset:.25},{transform:'none',opacity:1}],720,EASE('--smooth')); a.finished.then(()=>a.cancel(),()=>{}); }
function shrink(el,from,box,done){
  if(calmUI||box._out){ if(!box._out) done(); return; }
  box._out=true;
  const a=play(el,[{opacity:1},{...growFrame(el,from),opacity:0}],300,'cubic-bezier(.4,0,.2,1)');
  const b=play(box,[{backgroundColor:getComputedStyle(box).backgroundColor},{backgroundColor:'rgba(10,8,6,0)'}],300,'ease-out');
  const end=()=>{ if(!box._out) return; box._out=false; done(); a.cancel(); b.cancel(); };
  a.finished.then(end,end);
}

/* ---------- PROJECT MODAL ---------- */
const PROJ = {
  aden:{file:'aden.html',client:'BUSINESS SCHOOL · ADS',name:'ADEN',
    desc_es:'Desarrollo los videos para ads y las placas publicitarias de <strong>ADEN</strong> para <strong>Meta Ads</strong> y <strong>ChatGPT Ads</strong>. Cada pieza combina edición, diseño y <strong>motion graphics</strong> pensados para frenar el scroll, retener la atención durante todo el video y generar resultados que impacten en el <strong>CTR</strong>. Integro herramientas de <strong>IA</strong> en el proceso para producir más variantes y testear qué creatividad rinde mejor. También diseño y armo las <strong>landing pages</strong> de sus becas y programas.',
    desc_en:'I produce the video ads and ad graphics for <strong>ADEN</strong> on <strong>Meta Ads</strong> and <strong>ChatGPT Ads</strong>. Each piece combines editing, design and <strong>motion graphics</strong> built to stop the scroll, hold attention through the whole video and drive results that move <strong>CTR</strong>. I bring <strong>AI</strong> tools into the process to produce more variants and test which creative performs best. I also design and build the <strong>landing pages</strong> for its scholarships and programs.',
    deliv_es:['Videos para ads','Motion graphics','Edición de video','Placas publicitarias','Landing pages','Meta Ads y ChatGPT Ads'],
    deliv_en:['Video ads','Motion graphics','Video editing','Ad graphics','Landing pages','Meta Ads & ChatGPT Ads'],
    gallery:{videos:[
      {name:'Growth Marketing', items:[
        {video:'assets/projects/aden/growth-1.mp4'},
        {video:'assets/projects/aden/growth-2.mp4'}
      ]},
      {name:'Big Data', items:[
        {video:'assets/projects/aden/bigdata-1.mp4'}
      ]},
      {name:'Ciberseguridad', items:[
        {video:'assets/projects/aden/ciberseguridad-1.mp4'},
        {video:'assets/projects/aden/ciberseguridad-2.mp4'}
      ]}
    ],
    landings:[
      {file:'lider-aumentado-diseno', label_es:'Líder Aumentado', label_en:'Líder Aumentado', kind_es:'Decisiones de diseño', kind_en:'Design decisions', full:true},
      {file:'lider-aumentado-recorrido', label_es:'Líder Aumentado', label_en:'Líder Aumentado', kind_es:'Recorrido', kind_en:'Walkthrough'},
      {file:'lider-aumentado-recursos', label_es:'Líder Aumentado', label_en:'Líder Aumentado', kind_es:'Recursos gráficos', kind_en:'Graphic assets'},
      {file:'beca-doctoral-recorrido', label_es:'Beca Doctoral', label_en:'Doctoral Scholarship', kind_es:'Recorrido', kind_en:'Walkthrough'},
      {file:'beca-doctoral-recursos', label_es:'Beca Doctoral', label_en:'Doctoral Scholarship', kind_es:'Recursos gráficos', kind_en:'Graphic assets'},
      {file:'ciberseguridad-recorrido', label_es:'Ciberseguridad', label_en:'Cybersecurity', kind_es:'Recorrido', kind_en:'Walkthrough'},
      {file:'ciberseguridad-recursos', label_es:'Ciberseguridad', label_en:'Cybersecurity', kind_es:'Recursos gráficos', kind_en:'Graphic assets'},
      {file:'compliance-officer-recorrido', label_es:'Compliance Officer', label_en:'Compliance Officer', kind_es:'Recorrido', kind_en:'Walkthrough'},
      {file:'compliance-officer-recursos', label_es:'Compliance Officer', label_en:'Compliance Officer', kind_es:'Recursos gráficos', kind_en:'Graphic assets'}
    ],
    placas:[
      {thumb:'assets/projects/aden/placa-bigdata.jpg', label_es:'Big Data & Business Analytics', label_en:'Big Data & Business Analytics'},
      {thumb:'assets/projects/aden/placa-ciber-1.jpg', label_es:'Ciberseguridad', label_en:'Cybersecurity'},
      {thumb:'assets/projects/aden/placa-ciber-2.jpg', label_es:'Ciberseguridad', label_en:'Cybersecurity'},
      {thumb:'assets/projects/aden/placa-capital-humano.jpg', label_es:'Remarketing · Capital Humano', label_en:'Remarketing · Human Capital', vertical:true},
      {thumb:'assets/projects/aden/placa-business-coaching.jpg', label_es:'Remarketing · Business Coaching', label_en:'Remarketing · Business Coaching', vertical:true}
    ]}},
  viralclip:{file:'viralclip.html',client:'AGENCIA · ANDORRA',name:'Viralclip.io',
    desc_es:'Me sumé como la primera diseñadora gráfica del equipo. Construí alineamientos estéticos para el diseño de anuncios partiendo de la identidad de marca de empresas desarrolladoras de IA, logrando viralizar ads y aumentar las suscripciones de sus clientes.',
    desc_en:'I joined as the team\u2019s first graphic designer. I built aesthetic alignments for ad design starting from the brand identity of AI companies, going viral with ads and boosting their clients\u2019 subscriptions.',
    deliv_es:['Identidad visual para ads','Diseño de anuncios para redes','Alineamientos estéticos de marca','Contenido viral de performance'],
    deliv_en:['Visual identity for ads','Ad design for social','Brand aesthetic alignments','Viral performance content'],
    gallery:{empresas:[
      {name:'Vocable', images:['assets/projects/viralclip/vocable-1.jpg','assets/projects/viralclip/vocable-2.jpg','assets/projects/viralclip/vocable-3.jpg','assets/projects/viralclip/vocable-4.jpg']},
      {name:'aiApply', images:['assets/projects/viralclip/aiapply-1.jpg','assets/projects/viralclip/aiapply-2.jpg','assets/projects/viralclip/aiapply-3.jpg','assets/projects/viralclip/aiapply-4.jpg','assets/projects/viralclip/aiapply-5.jpg','assets/projects/viralclip/aiapply-6.jpg']},
      {name:'A-Leads', images:['assets/projects/viralclip/aleads-1.jpg','assets/projects/viralclip/aleads-2.jpg','assets/projects/viralclip/aleads-3.jpg']},
      {name:'RealEstateContent.ai', images:['assets/projects/viralclip/realestate-1.jpg','assets/projects/viralclip/realestate-2.jpg','assets/projects/viralclip/realestate-3.jpg']},
      {name:'Revid.ai', images:['assets/projects/viralclip/revid-1.jpg','assets/projects/viralclip/revid-2.jpg','assets/projects/viralclip/revid-3.jpg','assets/projects/viralclip/revid-4.jpg']},
      {name:'Odin', images:['assets/projects/viralclip/odin-1.jpg','assets/projects/viralclip/odin-2.jpg','assets/projects/viralclip/odin-3.jpg']},
      {name:'Outrank', images:['assets/projects/viralclip/outrank-1.jpg','assets/projects/viralclip/outrank-2.jpg']},
      {name:'AnswerThis', images:['assets/projects/viralclip/answerthis-1.jpg','assets/projects/viralclip/answerthis-2.jpg','assets/projects/viralclip/answerthis-3.jpg']}
    ]}},
  silvia:{file:'soy-silvia-ruiz.html',client:'MARKETING · ANDORRA',name:'Soy Silvia Ruiz',
    desc_es:'Diseño de portadas, posts y carruseles para <strong>Silvia</strong>, CEO de <strong>La Ofitcina</strong>. Buscaba un feed limpio pero llamativo para conseguir clientes a través de sus redes, transmitir sus conocimientos de social media y cerrar proyectos con nuevos clientes. Trabajé en conjunto con un editor y la project manager de la agencia. Fue mi <strong>primer approach al uso de la IA</strong> para generar clones, así mi clienta no perdía tiempo en la captura de contenidos.',
    desc_en:'Reel covers, posts and carousels for <strong>Silvia</strong>, CEO of <strong>La Ofitcina</strong>. She wanted a clean yet eye-catching feed to win clients through her social media, share her social-media expertise and close projects with new clients. I worked alongside an editor and the agency\u2019s project manager. It was my <strong>first approach to using AI</strong> to generate clones, so my client wouldn\u2019t lose time shooting content.',
    deliv_es:['Posts','Carruseles','Portadas de reels'],
    deliv_en:['Posts','Carousels','Reel covers'],
    gallery:{
      carruseles:[
        {label_es:'¿Qué hacer después de publicar un Reel?', label_en:'What to do after posting a Reel?', slides:['assets/projects/silvia/c1-1.jpg','assets/projects/silvia/c1-2.jpg','assets/projects/silvia/c1-3.jpg','assets/projects/silvia/c1-v1.mp4','assets/projects/silvia/c1-v2.mp4','assets/projects/silvia/c1-v3.mp4','assets/projects/silvia/c1-4.jpg','assets/projects/silvia/c1-5.jpg']},
        {label_es:'Ópal · Estrategia viral +1M', label_en:'Ópal · Viral strategy +1M', slides:['assets/projects/silvia/c2-1.jpg','assets/projects/silvia/c2-2.jpg','assets/projects/silvia/c2-3.jpg','assets/projects/silvia/c2-4.jpg','assets/projects/silvia/c2-5.jpg','assets/projects/silvia/c2-6.jpg','assets/projects/silvia/c2-7.jpg','assets/projects/silvia/c2-8.jpg','assets/projects/silvia/c2-9.jpg']},
        {label_es:'Novedades de Instagram · Abril 2025', label_en:'Instagram updates · April 2025', slides:['assets/projects/silvia/c3-1.jpg','assets/projects/silvia/c3-2.jpg','assets/projects/silvia/c3-3.jpg','assets/projects/silvia/c3-4.jpg','assets/projects/silvia/c3-5.jpg','assets/projects/silvia/c3-6.jpg','assets/projects/silvia/c3-7.jpg']},
        {label_es:'Salón 66 · Estrategia viral 2,4M', label_en:'Salón 66 · Viral strategy 2.4M', slides:['assets/projects/silvia/c4-1.jpg','assets/projects/silvia/c4-v1.mp4','assets/projects/silvia/c4-2.jpg','assets/projects/silvia/c4-3.jpg','assets/projects/silvia/c4-4.jpg','assets/projects/silvia/c4-5.jpg','assets/projects/silvia/c4-6.jpg','assets/projects/silvia/c4-7.jpg','assets/projects/silvia/c4-8.jpg']}
      ],
      portadas:[
        {thumb:'assets/projects/silvia/portada-reel-1.jpg'},
        {thumb:'assets/projects/silvia/portada-reel-2.jpg'},
        {thumb:'assets/projects/silvia/portada-reel-3.jpg'},
        {thumb:'assets/projects/silvia/portada-reel-4.jpg'}
      ]
    }},
  mariadelluc:{file:'maria-de-lluc.html',client:'FITNESS · ESPAÑA',name:'María de Lluc',
    desc_es:'Manejo y creación de contenido para María de Lluc, dietista y creadora del programa <strong>Empodérate Comiendo</strong>, con el que ya ayudó a más de <strong>1000 mujeres</strong> a mejorar su relación con la comida. Trabajé sus piezas de contenido —posts, stories, carruseles y reels— llegando a superar <strong>1M de visualizaciones</strong>, y también desarrollé su identidad de marca y las presentaciones para sus webinars.',
    desc_en:'Content management and creation for María de Lluc, a dietitian and creator of the <strong>Empodérate Comiendo</strong> program, which has already helped over <strong>1,000 women</strong> improve their relationship with food. I produced her content pieces —posts, stories, carousels and reels— surpassing <strong>1M views</strong>, and also developed her brand identity and the presentations for her webinars.',
    deliv_es:['Logotipo','Posts','Carruseles','Reels','Stories','Presentaciones'],
    deliv_en:['Logo','Posts','Carousels','Reels','Stories','Presentations'],
    gallery:{
      carruseles:[
        {label_es:'Un día conmigo', label_en:'A day with me', slides:['assets/projects/maria-de-lluc/dia-1.jpg','assets/projects/maria-de-lluc/dia-2.jpg','assets/projects/maria-de-lluc/dia-3.jpg','assets/projects/maria-de-lluc/dia-4.jpg','assets/projects/maria-de-lluc/dia-5.jpg','assets/projects/maria-de-lluc/dia-6.jpg','assets/projects/maria-de-lluc/dia-7.jpg','assets/projects/maria-de-lluc/dia-8.jpg','assets/projects/maria-de-lluc/dia-9.jpg']},
        {label_es:'Acciones del programa', label_en:'Program actions', slides:['assets/projects/maria-de-lluc/car2-1.jpg','assets/projects/maria-de-lluc/car2-2.jpg','assets/projects/maria-de-lluc/car2-3.jpg','assets/projects/maria-de-lluc/car2-4.jpg','assets/projects/maria-de-lluc/car2-5.jpg']}
      ],
      presentaciones:[
        {label_es:'Webinar · Clase N°1', label_en:'Webinar · Class 1', slides:['assets/projects/maria-de-lluc/pres1-1.jpg','assets/projects/maria-de-lluc/pres1-2.jpg','assets/projects/maria-de-lluc/pres1-3.jpg','assets/projects/maria-de-lluc/pres1-4.jpg','assets/projects/maria-de-lluc/pres1-5.jpg']},
        {label_es:'Webinar · Clase N°3', label_en:'Webinar · Class 3', slides:['assets/projects/maria-de-lluc/pres2-1.jpg','assets/projects/maria-de-lluc/pres2-2.jpg','assets/projects/maria-de-lluc/pres2-3.jpg','assets/projects/maria-de-lluc/pres2-4.jpg','assets/projects/maria-de-lluc/pres2-5.jpg']}
      ],
      portadas:[
        {thumb:'assets/projects/maria-de-lluc/reel-1.jpg'},
        {thumb:'assets/projects/maria-de-lluc/reel-2.jpg'},
        {thumb:'assets/projects/maria-de-lluc/reel-3.jpg'}
      ],
      reels:[
        {video:'assets/projects/maria-de-lluc/reel-1.mp4'},
        {video:'assets/projects/maria-de-lluc/reel-2.mp4'},
        {video:'assets/projects/maria-de-lluc/reel-3.mp4'},
        {video:'assets/projects/maria-de-lluc/reel-4.mp4'},
        {video:'assets/projects/maria-de-lluc/reel-5.mp4'},
        {video:'assets/projects/maria-de-lluc/reel-6.mp4'}
      ]
    }},
  teresa:{file:'teresa-terol.html',client:'PSICOLOGÍA · ESPAÑA',name:'Teresa Terol',
    desc_es:'Teresa Terol es psicóloga especializada en la relación con la comida y autora del libro <strong>Mente Umami</strong>. Durante mi paso por <strong>La Ofitcina</strong> trabajé su estética en redes y, sobre todo, creé <strong>avatares animados con IA</strong>: personajes que la representan y que ilustran cada situación que cuenta. Así sus carruseles se volvieron más atractivos, claros y fáciles de recordar, manteniendo la coherencia visual de su marca en cada publicación.',
    desc_en:'Teresa Terol is a psychologist specialized in our relationship with food and author of the book <strong>Mente Umami</strong>. During my time at <strong>La Ofitcina</strong> I worked on her social-media aesthetic and, above all, created <strong>AI-generated animated avatars</strong>: characters that represent her and illustrate each situation she shares. Her carousels became more engaging, clearer and easier to remember, keeping her brand visually consistent across every post.',
    deliv_es:['Avatares animados con IA','Carruseles ilustrados','Diseño para redes sociales','Coherencia visual de marca'],
    deliv_en:['AI-generated animated avatars','Illustrated carousels','Social media design','Brand visual consistency'],
    gallery:{
      carruseles:[
        {label_es:'5 señales de que eres una persona mentalmente fuerte', label_en:'5 signs you\u2019re a mentally strong person', slides:['assets/projects/teresa-terol/mente-fuerte-1.jpg','assets/projects/teresa-terol/mente-fuerte-2.jpg','assets/projects/teresa-terol/mente-fuerte-3.jpg','assets/projects/teresa-terol/mente-fuerte-4.jpg','assets/projects/teresa-terol/mente-fuerte-5.jpg','assets/projects/teresa-terol/mente-fuerte-6.jpg','assets/projects/teresa-terol/mente-fuerte-7.jpg']},
        {label_es:'Un atracón no es comer demasiado', label_en:'A binge isn\u2019t just eating too much', slides:['assets/projects/teresa-terol/atracon-1.jpg','assets/projects/teresa-terol/atracon-2.jpg','assets/projects/teresa-terol/atracon-3.jpg','assets/projects/teresa-terol/atracon-4.jpg','assets/projects/teresa-terol/atracon-5.jpg','assets/projects/teresa-terol/atracon-6.jpg']},
        {label_es:'Tu perspectiva cambia lo que sientes', label_en:'Your perspective changes how you feel', slides:['assets/projects/teresa-terol/perspectiva-1.jpg','assets/projects/teresa-terol/perspectiva-2.jpg','assets/projects/teresa-terol/perspectiva-3.jpg','assets/projects/teresa-terol/perspectiva-4.jpg','assets/projects/teresa-terol/perspectiva-5.jpg']},
        {label_es:'7 cosas que debes dejar de hacer según los estoicos', label_en:'7 things to stop doing according to the Stoics', slides:['assets/projects/teresa-terol/estoicos-1.jpg','assets/projects/teresa-terol/estoicos-2.jpg','assets/projects/teresa-terol/estoicos-3.jpg','assets/projects/teresa-terol/estoicos-4.jpg','assets/projects/teresa-terol/estoicos-5.jpg','assets/projects/teresa-terol/estoicos-6.jpg','assets/projects/teresa-terol/estoicos-7.jpg','assets/projects/teresa-terol/estoicos-8.jpg','assets/projects/teresa-terol/estoicos-9.jpg']},
        {label_es:'Ejercicio para aumentar la autoestima', label_en:'An exercise to boost your self-esteem', slides:['assets/projects/teresa-terol/autoestima-1.jpg','assets/projects/teresa-terol/autoestima-2.jpg','assets/projects/teresa-terol/autoestima-3.jpg','assets/projects/teresa-terol/autoestima-4.jpg','assets/projects/teresa-terol/autoestima-5.jpg','assets/projects/teresa-terol/autoestima-6.jpg']}
      ]
    }},
  alex:{file:'alex-celada.html',client:'FITNESS · ESPAÑA',name:'Alex Celada',
    desc_es:'Alex Celada es entrenador personal y coach de nutrición. Cuando empezamos, sus publicaciones rondaban las <strong>1.000 visualizaciones</strong>; trabajando su estética en redes —carruseles y portadas de reels— pasó a superar las <strong>100.000 visualizaciones</strong> de forma recurrente, con piezas que llegaron a <strong>144 mil</strong>.',
    desc_en:'Alex Celada is a personal trainer and nutrition coach. When we started, his posts hovered around <strong>1,000 views</strong>; by reworking his social-media aesthetic —carousels and reel covers— he began consistently passing <strong>100,000 views</strong>, with pieces reaching <strong>144K</strong>.',
    deliv_es:['Portadas de reels','Carruseles de casos de éxito','Sistema visual de ganchos','Coherencia de marca'],
    deliv_en:['Reel covers','Success-case carousels','Visual hook system','Brand consistency'],
    gallery:{
      portadas:[
        {thumb:'assets/projects/alex-celada/azucar.png', label_es:'¿El cuerpo te pide azúcar? Haz esta dieta', label_en:'Is your body craving sugar? Try this diet', views:'144 mil'},
        {thumb:'assets/projects/alex-celada/comopoco.png', label_es:'Como poco y no pierdo peso', label_en:'I eat little and don\u2019t lose weight', views:'80,6 mil'},
        {thumb:'assets/projects/alex-celada/fallado.webp', label_es:'Me he fallado a mí mismo', label_en:'I\u2019ve failed myself', views:'78,4 mil'},
        {thumb:'assets/projects/alex-celada/estatus.png', label_es:'Un físico fuerte es símbolo de estatus', label_en:'A strong physique is a status symbol', views:'41,3 mil'},
        {thumb:'assets/projects/alex-celada/snack.png', label_es:'Snack para la ansiedad por el dulce', label_en:'A snack for sweet cravings', views:'26,4 mil'},
        {thumb:'assets/projects/alex-celada/engorda.png', label_es:'¿Cuál engorda más?', label_en:'Which one is more fattening?', views:'26 mil'},
        {thumb:'assets/projects/alex-celada/entrenar.png', label_es:'Cómo entrenar para perder peso', label_en:'How to train to lose weight', views:'23,1 mil'},
        {thumb:'assets/projects/alex-celada/mesymedio.png', label_es:'-5kg en mes y medio', label_en:'-5kg in a month and a half', views:'18,6 mil'},
        {thumb:'assets/projects/alex-celada/pringles.png', label_es:'Bajar de peso comiendo Pringles y Oreos', label_en:'Losing weight eating Pringles and Oreos', views:'10 mil'},
        {thumb:'assets/projects/alex-celada/rosa.png', label_es:'Carrusel · Caso Rosa: perdió 5kg sin dietas', label_en:'Carousel · Rosa\u2019s case: lost 5kg without dieting'}
      ]
    }},
  academia:{file:'academia-fixer.html',client:'IA · ANDORRA',name:'AcademIA Fixer',
    desc_es:'AcademIA Fixer es la primera academia de habla hispana en capacitar personas para optimizar y automatizar procesos con IA. El reto: aunque eran los primeros en español, ya competían con academias internacionales del mismo rubro, por lo que la elección de color y estilo era esencial para destacarse y diferenciarse. A pedido de sus dueños, la identidad debía demostrar la innovación con la que surgió el proyecto y orientarse a un estilo futurista.',
    desc_en:'AcademIA Fixer is the first Spanish-speaking academy training people to optimize and automate processes with AI. The challenge: even as the first in Spanish, they already competed with international academies in the same field, so color and style were key to standing out and setting them apart. At the owners\u2019 request, the identity had to convey the innovation behind the project and lean into a futuristic style.',
    deliv_es:['Isologotipo','Logotipo','Isotipo','Manual de marca','Patrón'],
    deliv_en:['Isologo','Logotype','Isotype','Brand guidelines','Pattern'],
    images:['assets/projects/academia/academia-01.jpg','assets/projects/academia/academia-08.jpg','assets/projects/academia/academia-10.jpg','assets/projects/academia/academia-13.jpg','assets/projects/academia/academia-15.jpg','assets/projects/academia/academia-10a.jpg','assets/projects/academia/academia-10b.jpg','assets/projects/academia/academia-02.jpg']},
  armonia:{file:'armonia.html',client:'BRANDING · IA',name:'armon.ia',
    desc_es:'<strong>armon.ia</strong> construye sistemas de gestión a medida para empresas que ya funcionan pero crecieron más rápido que su estructura. Diseñé su <strong>manual de marca</strong> partiendo de su manifiesto, <em>calma que mueve</em>: un wordmark geométrico donde la <strong>IA</strong> se destaca en naranja y se convierte en el isotipo, una paleta de negro cálido, blanco hueso, naranja y azul, y un sistema tipográfico en tres niveles. El manual reúne el proceso de construcción del logo, sus versiones, el área segura y las reglas de uso.',
    desc_en:'<strong>armon.ia</strong> builds custom management systems for companies that already work but grew faster than their structure. I designed its <strong>brand guidelines</strong> starting from its manifesto, <em>calm that moves</em>: a geometric wordmark where the <strong>AI</strong> stands out in orange and becomes the symbol, a palette of warm black, bone white, orange and blue, and a three-level type system. The manual covers the logo construction process, its versions, the clear space and usage rules.',
    deliv_es:['Manifiesto','Logotipo','Isotipo','Paleta de color','Sistema tipográfico','Manual de marca'],
    deliv_en:['Manifesto','Logotype','Symbol','Color palette','Type system','Brand guidelines'],
    images:['assets/projects/armonia/armonia-01.jpg','assets/projects/armonia/armonia-02.jpg','assets/projects/armonia/armonia-03.jpg','assets/projects/armonia/armonia-06.jpg','assets/projects/armonia/armonia-07.jpg','assets/projects/armonia/armonia-08.jpg','assets/projects/armonia/armonia-09.jpg','assets/projects/armonia/armonia-10.jpg']},
  david:{file:'david-gracia.html',client:'NUTRICIÓN · ESPAÑA',name:'David Gracia',
    desc_es:'David Gracia es nutricionista integral especializado en mujeres y creador del programa <strong>Rompe Los Moldes</strong>, con el que acumula más de <strong>100 casos de éxito</strong> de mujeres que aprendieron a comer y perdieron peso para siempre, sin dietas restrictivas. Para él me encargué de toda su gráfica de principio a fin: arranqué con un <strong>rebranding</strong> completo —nueva identidad, paleta azul y naranja y un sistema de plantillas coherente— y a partir de ahí produje sus <strong>estáticos, carruseles y portadas de reel</strong>. El reto era traducir un método educativo (no una dieta más) en piezas que enganchen: titulares con jerarquía clara, destacados en color para guiar la lectura, casos reales de antes y después que generan prueba social, y llamadas a la acción que invitan a comentar y a entrar al programa. Todo pensado para sostener una línea visual reconocible en cada publicación y convertir seguidoras en clientas.',
    desc_en:'David Gracia is an integrative nutritionist specialized in women and creator of the <strong>Rompe Los Moldes</strong> program, with over <strong>100 success stories</strong> of women who learned to eat and lost weight for good, without restrictive diets. I handled his entire graphics output end to end: I started with a full <strong>rebranding</strong> —new identity, a blue-and-orange palette and a consistent template system— and from there produced his <strong>static posts, carousels and reel covers</strong>. The challenge was translating an educational method (not just another diet) into pieces that hook: headlines with clear hierarchy, color highlights guiding the read, real before-and-after cases that build social proof, and calls to action that invite comments and program sign-ups. All designed to hold a recognizable visual line across every post and turn followers into clients.',
    deliv_es:['Rebranding e identidad','Estáticos','Carruseles','Portadas de reel','Sistema de plantillas'],
    deliv_en:['Rebranding & identity','Static posts','Carousels','Reel covers','Template system'],
    gallery:{
      carruseles:[
        {label_es:'No pierdes peso porque no sabes lo que haces', label_en:'You don\u2019t lose weight because you don\u2019t know what you\u2019re doing', slides:['assets/projects/david-gracia/noidea-1.jpg','assets/projects/david-gracia/noidea-2.jpg','assets/projects/david-gracia/noidea-3.jpg','assets/projects/david-gracia/noidea-4.jpg','assets/projects/david-gracia/noidea-5.jpg','assets/projects/david-gracia/noidea-6.jpg','assets/projects/david-gracia/noidea-7.jpg','assets/projects/david-gracia/noidea-8.jpg']},
        {label_es:'3 motivos por los que debes aprender a comer', label_en:'3 reasons you should learn to eat', slides:['assets/projects/david-gracia/motivos-1.jpg','assets/projects/david-gracia/motivos-2.jpg','assets/projects/david-gracia/motivos-3.jpg','assets/projects/david-gracia/motivos-4.jpg','assets/projects/david-gracia/motivos-5.jpg','assets/projects/david-gracia/motivos-6.jpg','assets/projects/david-gracia/motivos-7.jpg','assets/projects/david-gracia/motivos-8.jpg']},
        {label_es:'Guía para perder peso en septiembre y no recuperarlo en octubre', label_en:'Guide to lose weight in September and not regain it in October', slides:['assets/projects/david-gracia/guia-1.jpg','assets/projects/david-gracia/guia-2.jpg','assets/projects/david-gracia/guia-3.jpg','assets/projects/david-gracia/guia-4.jpg','assets/projects/david-gracia/guia-5.jpg','assets/projects/david-gracia/guia-6.jpg','assets/projects/david-gracia/guia-7.jpg','assets/projects/david-gracia/guia-8.jpg','assets/projects/david-gracia/guia-9.jpg','assets/projects/david-gracia/guia-10.jpg']},
        {label_es:'"Yo como sano y no hay manera de perder": la solución', label_en:'"I eat healthy and there\u2019s no way to lose weight": the solution', slides:['assets/projects/david-gracia/comosano-1.jpg','assets/projects/david-gracia/comosano-2.jpg','assets/projects/david-gracia/comosano-3.jpg','assets/projects/david-gracia/comosano-4.jpg','assets/projects/david-gracia/comosano-5.jpg','assets/projects/david-gracia/comosano-6.jpg','assets/projects/david-gracia/comosano-7.jpg','assets/projects/david-gracia/comosano-8.jpg','assets/projects/david-gracia/comosano-9.jpg','assets/projects/david-gracia/comosano-10.jpg']}
      ],
      estaticos:[
        {thumb:'assets/projects/david-gracia/estatico-1.jpg', label_es:'Clase gratis · Cómo perder peso para siempre', label_en:'Free class · How to lose weight for good'}
      ],
      portadas:[
        {thumb:'assets/projects/david-gracia/reel-1.jpg', label_es:'Las 3 opciones para perder peso y no recuperarlo', label_en:'The 3 options to lose weight and not regain it'},
        {thumb:'assets/projects/david-gracia/reel-2.jpg', label_es:'¿Por qué tú también lo puedes conseguir?', label_en:'Why you can also achieve it'},
        {thumb:'assets/projects/david-gracia/reel-3.jpg', label_es:'Cómo comer para perder peso para siempre', label_en:'How to eat to lose weight for good'}
      ]
    }}
};
const overlay=document.getElementById('overlay');
const shotsEl=document.getElementById('m-shots');
const shotsPlaceholder=shotsEl?shotsEl.innerHTML:'';
const carouselHint=document.querySelector('.carousel-hint');
let curProjName='';
function altTxt(){ return (curProjName||'Proyecto')+' — '+(lang==='en'?'design piece':'pieza de diseño'); }
function mlStack(g, ar){
  const s=g.slides;
  const lbl = lang==='en'? (g.label_en||g.label_es) : g.label_es;
  const word = lang==='en'?'slides':'diapositivas';
  const isVid=x=>/\.mp4(\?|#|$)/i.test(x);
  const imgsOnly=s.filter(x=>!isVid(x));
  const cover=isVid(s[0])?(imgsOnly[0]||s[0]):s[0];
  const peek3 = imgsOnly[2]?'<span class="peek p3" style="--pk:url(\''+imgsOnly[2]+'\')"></span>':'';
  const peek2 = imgsOnly[1]?'<span class="peek p2" style="--pk:url(\''+imgsOnly[1]+'\')"></span>':'';
  return '<div class="ml-item">'
    + '<div class="ml-stack" data-slides=\''+JSON.stringify(s)+'\' data-cursor="ABRIR" style="--ar:'+ar+'">'
    + peek3 + peek2
    + '<div class="cover"><img src="'+cover+'" alt="'+altTxt()+'" loading="lazy"></div>'
    + '<span class="ml-count">▦ '+s.length+'</span>'
    + '</div>'
    + '<div class="ml-lbl">'+lbl+'<span>'+s.length+' '+word+'</span></div>'
    + '</div>';
}
function renderGallery(G){
  let h='<div class="ml-gallery">';
  if(G.carruseles && G.carruseles.length){
    h+='<div class="ml-group"><h4>'+(lang==='en'?'Carousels':'Carruseles')+'</h4><div class="ml-row cols-2">';
    h+=G.carruseles.map(g=>mlStack(g,'4/5')).join('');
    h+='</div></div>';
  }
  if(G.estaticos && G.estaticos.length){
    h+='<div class="ml-group"><h4>'+(lang==='en'?'Static posts':'Estáticos')+'</h4><div class="ml-row cols-2">';
    h+=G.estaticos.map(r=>{
      const lbl = r.label_es ? (lang==='en'?(r.label_en||r.label_es):r.label_es) : '';
      return '<div class="ml-item"><div class="est-shot" data-cursor="AMPLIAR"><img src="'+r.thumb+'" alt="'+altTxt()+'" loading="lazy"></div>'+(lbl?'<div class="ml-lbl">'+lbl+'</div>':'')+'</div>';
    }).join('');
    h+='</div></div>';
  }
  if(G.presentaciones && G.presentaciones.length){
    h+='<div class="ml-group"><h4>'+(lang==='en'?'Presentations':'Presentaciones')+'</h4><div class="ml-row cols-1">';
    h+=G.presentaciones.map(g=>mlStack(g,'16/9')).join('');
    h+='</div></div>';
  }
  if(G.portadas && G.portadas.length){
    h+='<div class="ml-group"><h4>'+(lang==='en'?'Reel covers':'Portadas')+'</h4><div class="ml-row reels">';
    h+=G.portadas.map(r=>{
      const reel='<div class="ml-reel is-portada ml-portada" data-cursor="AMPLIAR"><img src="'+r.thumb+'" alt="'+altTxt()+'" loading="lazy"><span class="ml-kind">'+(lang==='en'?'cover':'portada')+'</span></div>';
      const lbl = r.label_es ? (lang==='en'?(r.label_en||r.label_es):r.label_es) : '';
      if(!lbl && !r.views) return reel;
      return '<div class="ml-item">'+reel+'<div class="ml-lbl">'+lbl+(r.views?'<span>▶ '+r.views+'</span>':'')+'</div></div>';
    }).join('');
    h+='</div></div>';
  }
  if(G.reels && G.reels.length){
    h+='<div class="ml-group"><h4>'+(lang==='en'?'Videos':'Reels')+'</h4><div class="ml-row reels">';
    h+=G.reels.map(r=>'<div class="ml-reel has-video" data-video=\''+r.video+'\' data-cursor="VER"><video src="'+r.video+'#t=0.1" muted playsinline preload="metadata"></video><span class="ml-kind">reel</span><span class="ml-play"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="rgba(0,0,0,.45)"/><path d="M10 8l6 4-6 4z" fill="#fff"/></svg></span></div>').join('');
    h+='</div></div>';
  }
  if(G.videos && G.videos.length){
    const play='<span class="ml-play"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="rgba(0,0,0,.45)"/><path d="M10 8l6 4-6 4z" fill="#fff"/></svg></span>';
    G.videos.forEach(grp=>{
      const allWide=grp.items.every(v=>v.wide);
      h+='<div class="ml-group"><h4>'+grp.name+'</h4><div class="ml-row '+(allWide?'cols-2':'reels')+'">';
      h+=grp.items.map(v=>'<div class="ml-reel has-video'+(v.wide?' is-wide':'')+'" data-video=\''+v.video+'\' data-cursor="VER"><video class="ml-preview" src="'+v.video+'" muted playsinline loop preload="metadata"></video><span class="ml-kind">video</span>'+play+'</div>').join('');
      h+='</div></div>';
    });
  }
  if(G.landings && G.landings.length){
    const en=lang==='en', dir='assets/projects/aden/landings/';
    h+='<div class="ml-group"><h4>Landing pages</h4><div class="ml-row cols-2">';
    h+=G.landings.map(r=>'<div class="ml-item'+(r.full?' is-full':'')+'"><div class="ml-reel has-video is-wide" data-video=\''+dir+r.file+'.mp4\' data-cursor="VER"><video class="ml-preview" src="'+dir+r.file+'.mp4" poster="'+dir+r.file+'.jpg" muted playsinline loop preload="none"></video><span class="ml-play"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="rgba(0,0,0,.45)"/><path d="M10 8l6 4-6 4z" fill="#fff"/></svg></span></div><div class="ml-lbl">'+(en?r.label_en:r.label_es)+'<span>'+(en?r.kind_en:r.kind_es)+'</span></div></div>').join('');
    h+='</div></div>';
  }
  if(G.placas && G.placas.length){
    h+='<div class="ml-group"><h4>'+(lang==='en'?'Ad graphics':'Placas publicitarias')+'</h4><div class="ml-row cols-3">';
    h+=G.placas.map(r=>{
      const lbl = lang==='en'?(r.label_en||r.label_es):r.label_es;
      return '<div class="ml-item"><div class="est-shot placa'+(r.vertical?' is-vertical':'')+'" data-cursor="AMPLIAR"><img src="'+r.thumb+'" alt="'+altTxt()+'" loading="lazy"></div><div class="ml-lbl">'+lbl+'</div></div>';
    }).join('');
    h+='</div></div>';
  }
  if(G.empresas && G.empresas.length){
    G.empresas.forEach(emp=>{
      const logo = emp.logo ? '<span class="ml-emp-logo" style="background-image:url(\''+emp.logo+'\')"></span>' : '';
      h+='<div class="ml-group ml-group-emp"><h4>'+logo+emp.name+'</h4><div class="ml-empresa">';
      h+=emp.images.map(s=>'<div class="adshot" data-cursor="AMPLIAR"><img src="'+s+'" alt="'+altTxt()+'" loading="lazy"></div>').join('');
      h+='</div></div>';
    });
  }
  h+='</div>';
  return h;
}
/* Miniaturas de video: reproducen en silencio y en loop los primeros 10 s mientras están a la vista */
const PREVIEW_SECS=10;
let previewIO=null;
function bindPreviews(){
  if(previewIO) previewIO.disconnect();
  const vids=shotsEl?shotsEl.querySelectorAll('video.ml-preview'):[];
  if(!vids.length) return;
  previewIO=new IntersectionObserver(ents=>ents.forEach(en=>{
    const v=en.target;
    if(en.isIntersecting){ const p=v.play(); if(p&&p.catch) p.catch(()=>{}); }
    else v.pause();
  }),{threshold:.25});
  vids.forEach(v=>{
    v.muted=true;
    v.addEventListener('timeupdate',()=>{ if(v.currentTime>=PREVIEW_SECS) v.currentTime=0; });
    previewIO.observe(v);
  });
}
function stopPreviews(){
  if(previewIO){ previewIO.disconnect(); previewIO=null; }
  if(shotsEl) shotsEl.querySelectorAll('video.ml-preview').forEach(v=>v.pause());
}
/* Mientras un video está ampliado se sueltan las vistas previas, para que no compitan por la carga */
function parkPreviews(park){
  if(!shotsEl) return;
  if(park) stopPreviews();
  shotsEl.querySelectorAll('video.ml-preview').forEach(v=>{
    if(park){ if(v.getAttribute('src')){ v.dataset.src=v.getAttribute('src'); v.removeAttribute('src'); v.load(); } }
    else if(v.dataset.src){ v.src=v.dataset.src; delete v.dataset.src; }
  });
  if(!park && overlay.classList.contains('active')) bindPreviews();
}
function openProj(key){
  const p=PROJ[key]; if(!p) return;
  curProjName=p.name;
  document.getElementById('m-file').textContent=p.file;
  document.getElementById('m-client').textContent=p.client;
  document.getElementById('m-name').textContent=p.name;
  document.getElementById('m-desc').innerHTML = lang==='en'?p.desc_en:p.desc_es;
  const list=document.getElementById('m-list'); list.innerHTML='';
  (lang==='en'?p.deliv_en:p.deliv_es).forEach(d=>{ const li=document.createElement('li'); li.innerHTML=d; list.appendChild(li); });
  if(shotsEl){
    if(p.gallery){
      shotsEl.style.display='block';
      shotsEl.innerHTML = renderGallery(p.gallery);
      bindPreviews();
      if(window.__bindHover) window.__bindHover();
      if(carouselHint) carouselHint.style.display='none';
    }else if(p.images && p.images.length){
      shotsEl.style.display='';
      shotsEl.innerHTML = p.images.map(s=>'<div class="shot shot-photo" data-cursor="AMPLIAR"><img src="'+s+'" alt="'+altTxt()+'" loading="lazy"></div>').join('');
      if(window.__bindHover) window.__bindHover();
      if(carouselHint) carouselHint.style.display='none';
    }else{
      shotsEl.style.display='';
      shotsEl.innerHTML = shotsPlaceholder;
      if(carouselHint) carouselHint.style.display='';
    }
  }
  overlay.classList.add('active');
  overlay.scrollTop=0;
  document.documentElement.style.overflowY='hidden';
  openAnim(tapped&&tapped.closest('[data-project]'));
}
const modalEl=overlay.querySelector('.modal'), isSheet=()=>innerWidth<=820;
let modalFrom=null, closing=false;
// la tarjeta del proyecto se convierte en la ventana (en celular, hoja que sube desde abajo)
function cardFrame(r,t){
  const s=r.width/t.width, top=Math.max(0,-t.top);
  return {transform:'translate('+(r.left-t.left)+'px,'+(r.top-t.top-top*s)+'px) scale('+s+')',
    clipPath:'inset('+top+'px 0px '+Math.max(0,t.height-top-r.height/s)+'px 0px round '+(16/s)+'px)'};
}
const fullFrame=t=>{ const top=Math.max(0,-t.top); return {transform:'none',clipPath:'inset('+top+'px 0px '+Math.max(0,t.height-top-innerHeight)+'px 0px round 18px)'}; };
const veil=(a,b,ms)=>play(overlay,[{backgroundColor:'rgba(26,20,16,'+a+')',backdropFilter:'blur('+a*18+'px)'},{backgroundColor:'rgba(26,20,16,'+b+')',backdropFilter:'blur('+b*18+'px)'}],ms,'ease-out');
function openAnim(from){
  closing=false; modalFrom=from;
  [modalEl,overlay].forEach(x=>x.getAnimations().forEach(a=>a.cancel()));
  if(calmUI) return;
  const t=modalEl.getBoundingClientRect(), r=seen(from), v=veil(0,.55,350);
  const a=isSheet() ? play(modalEl,[{transform:'translateY('+innerHeight+'px)'},{transform:'none'}],800,EASE('--smooth'))
    : r ? play(modalEl,[{...cardFrame(r,t),opacity:.3},{opacity:1,offset:.2},{...fullFrame(t),opacity:1}],820,EASE('--smooth'))
    : play(modalEl,[{transform:'translateY(40px)',opacity:0},{transform:'none',opacity:1}],700,EASE('--smooth'));
  a.finished.then(()=>{ a.cancel(); v.cancel(); },()=>{});
}
function closeProj(dy){
  if(!overlay.classList.contains('active')||closing) return;
  stopPreviews();
  const end=()=>{ if(!closing) return; closing=false; overlay.classList.remove('active'); document.documentElement.style.overflowY=''; [modalEl,overlay].forEach(x=>x.getAnimations().forEach(a=>a.cancel())); modalEl.style.transform=''; };
  closing=true;
  if(calmUI) return end();
  const y=typeof dy==='number'?dy:0, t=modalEl.getBoundingClientRect(), r=seen(modalFrom);
  modalEl.getAnimations().forEach(a=>a.cancel());
  veil(.55,0,360);
  const a=isSheet() ? play(modalEl,[{transform:'translateY('+y+'px)'},{transform:'translateY('+(innerHeight+20)+'px)'}],320,'cubic-bezier(.4,0,.6,1)')
    : r ? play(modalEl,[{...fullFrame(t),opacity:1},{opacity:1,offset:.6},{...cardFrame(r,t),opacity:0}],420,'cubic-bezier(.3,0,.1,1)')
    : play(modalEl,[{transform:'none',opacity:1},{transform:'translateY(30px)',opacity:0}],260,'ease-in');
  a.finished.then(end,()=>{});
}
// celular: la hoja sigue al dedo y se descarta hacia abajo
(function(){
  const bar=modalEl.querySelector('.modal-bar'); let y0=null, dy=0, lastY=0, lastT=0, v=0;
  bar.addEventListener('pointerdown',e=>{ if(!isSheet()||e.target.closest('button')) return; y0=lastY=e.clientY; lastT=e.timeStamp; dy=v=0; bar.setPointerCapture(e.pointerId); });
  bar.addEventListener('pointermove',e=>{ if(y0===null) return; const d=e.clientY-y0; dy=d>0?d:d*.15; v=(e.clientY-lastY)/Math.max(1,e.timeStamp-lastT); lastY=e.clientY; lastT=e.timeStamp; modalEl.style.transform='translateY('+dy+'px)'; });
  const up=()=>{ if(y0===null) return; y0=null;
    if(dy>140||(v>.6&&dy>20)) return closeProj(dy);
    modalEl.style.transform=''; if(!calmUI){ const a=play(modalEl,[{transform:'translateY('+dy+'px)'},{transform:'none'}],600,EASE('--snappy')); a.finished.then(()=>a.cancel(),()=>{}); } };
  bar.addEventListener('pointerup',up); bar.addEventListener('pointercancel',up);
})();
document.addEventListener('click', e=>{
  const card = e.target.closest('[data-project]');
  if(card) openProj(card.getAttribute('data-project'));
});
document.getElementById('m-close').addEventListener('click', ()=>closeProj());
overlay.addEventListener('click', e=>{ if(e.target===overlay) closeProj(); });
window.addEventListener('keydown', e=>{ if(e.key==='Escape' && !document.getElementById('lightbox').classList.contains('active') && !document.getElementById('vlb').classList.contains('active')) closeProj(); });

/* ---------- LIGHTBOX · imágenes del proyecto a tamaño completo ---------- */
const lb=document.getElementById('lightbox');
const lbImg=document.getElementById('lb-img');
const lbCount=document.getElementById('lb-count');
const lbStrip=document.getElementById('lb-strip');
let lbList=[], lbIdx=0;
const lbVideo=document.getElementById('lb-video');
function lbIsVid(x){ return /\.mp4(\?|#|$)/i.test(x); }
let lbFrom=null, lbStart=0;
function openLb(i){
  if(!lbList.length||lb._out) return;
  const was=lb.classList.contains('active'), dir=i-lbIdx;
  lbIdx=(i+lbList.length)%lbList.length;
  const src=lbList[lbIdx];
  if(lbIsVid(src)){
    lbImg.style.display='none'; lbImg.removeAttribute('src');
    if(lbVideo){ lbVideo.style.display=''; lbVideo.src=src; const pp=lbVideo.play(); if(pp&&pp.catch) pp.catch(()=>{}); }
  }else{
    if(lbVideo){ lbVideo.pause(); lbVideo.style.display='none'; lbVideo.removeAttribute('src'); }
    lbImg.style.display=''; lbImg.src=src;
  }
  lb.classList.add('active'); lb.setAttribute('aria-hidden','false');
  const pic=lbIsVid(src)?lbVideo:lbImg;
  if(!was){ lbFrom=tapped; lbStart=lbIdx; const go=()=>grow(pic,lbFrom); pic===lbImg&&!lbImg.complete ? lbImg.addEventListener('load',go,{once:true}) : go(); }
  else if(dir&&!calmUI){ pic.getAnimations().forEach(a=>a.cancel()); const a=play(pic,[{transform:'translateX('+(dir>0?1:-1)*innerWidth*.35+'px)',opacity:0},{transform:'none',opacity:1}],620,EASE('--smooth')); a.finished.then(()=>a.cancel(),()=>{}); }
  const multi=lbList.length>1;
  if(lbCount){ lbCount.style.display=multi?'block':'none'; lbCount.textContent=(lbIdx+1)+' / '+lbList.length; }
  document.querySelectorAll('.lb-nav').forEach(b=>{ b.style.display=multi?'':'none'; });
  if(lbStrip){
    lbStrip.style.display=multi?'flex':'none';
    if(multi){
      if(lbStrip.__first!==lbList[0] || lbStrip.children.length!==lbList.length){
        lbStrip.innerHTML=lbList.map((s,k)=> lbIsVid(s)
          ? '<video src="'+s+'#t=0.1" data-i="'+k+'" muted playsinline preload="metadata"></video>'
          : '<img src="'+s+'" data-i="'+k+'" alt="">').join('');
        lbStrip.__first=lbList[0];
      }
      [...lbStrip.children].forEach((c,k)=>c.classList.toggle('on',k===lbIdx));
      const act=lbStrip.children[lbIdx];
      if(act) lbStrip.scrollLeft=act.offsetLeft-lbStrip.clientWidth/2+act.clientWidth/2;
    }
  }
}
function closeLb(){ shrink(lbImg.style.display==='none'?lbVideo:lbImg, lbIdx===lbStart?lbFrom:null, lb, endLb); }
function endLb(){ lb.classList.remove('active'); lb.setAttribute('aria-hidden','true'); lbImg.removeAttribute('src'); if(lbVideo){ lbVideo.pause(); lbVideo.removeAttribute('src'); lbVideo.style.display='none'; } }

// como en Fotos: deslizar a los lados pasa de imagen, hacia abajo cierra
(function(){
  let p=null;
  lbImg.addEventListener('pointerdown',e=>{ p={x:e.clientX,y:e.clientY,dx:0,dy:0}; lbImg.setPointerCapture(e.pointerId); e.preventDefault(); });
  lbImg.addEventListener('pointermove',e=>{ if(!p) return; p.dx=e.clientX-p.x; p.dy=e.clientY-p.y;
    const side=Math.abs(p.dx)>Math.abs(p.dy);
    lbImg.style.transform=side?'translateX('+p.dx*(lbList.length>1?1:.2)+'px)':'translateY('+(p.dy>0?p.dy:p.dy*.15)+'px) scale('+(1-Math.max(0,p.dy)/1600)+')'; });
  const up=()=>{ if(!p) return; const q=p, back=lbImg.style.transform||'none'; p=null; lbImg.style.transform='';
    const side=Math.abs(q.dx)>Math.abs(q.dy);
    if(side&&Math.abs(q.dx)>70&&lbList.length>1) return openLb(lbIdx+(q.dx<0?1:-1));
    if(!side&&q.dy>110) return closeLb();
    if(back!=='none'&&!calmUI){ const a=play(lbImg,[{transform:back},{transform:'none'}],550,EASE('--snappy')); a.finished.then(()=>a.cancel(),()=>{}); } };
  lbImg.addEventListener('pointerup',up); lbImg.addEventListener('pointercancel',up);
})();

/* ---------- VIDEO LIGHTBOX · reels en reproducción ---------- */
const vlb=document.getElementById('vlb');
const vlbVideo=document.getElementById('vlb-video');
let vlbFrom=null;
function openVlb(src){
  if(!vlb||!vlbVideo||!src||vlb._out) return;
  vlbFrom=tapped;
  parkPreviews(true);
  vlbVideo.src=src;
  vlb.classList.add('active'); vlb.setAttribute('aria-hidden','false');
  document.documentElement.style.overflowY='hidden';
  const p=vlbVideo.play(); if(p&&p.catch) p.catch(()=>{});
  grow(vlbVideo,vlbFrom);
}
function closeVlb(){ if(vlb&&vlbVideo) shrink(vlbVideo,vlbFrom,vlb,endVlb); }
function endVlb(){
  vlbVideo.pause(); vlbVideo.removeAttribute('src'); vlbVideo.load();
  vlb.classList.remove('active'); vlb.setAttribute('aria-hidden','true');
  parkPreviews(false);
  if(!overlay.classList.contains('active')) document.documentElement.style.overflowY='';
}
if(vlb){
  document.getElementById('vlb-x').addEventListener('click', closeVlb);
  vlb.addEventListener('click', e=>{ if(e.target===vlb) closeVlb(); });
  window.addEventListener('keydown', e=>{ if(e.key==='Escape' && vlb.classList.contains('active')){ e.stopPropagation(); closeVlb(); } });
}
if(shotsEl){
  shotsEl.addEventListener('click', e=>{
    const reel=e.target.closest('[data-video]');
    if(reel){ vlb.classList.toggle('is-wide', reel.classList.contains('is-wide')); openVlb(reel.getAttribute('data-video')); return; }
    const port=e.target.closest('.ml-portada');
    if(port){
      const imgs=[...shotsEl.querySelectorAll('.ml-portada img')];
      lbList=imgs.map(n=>n.getAttribute('src'));
      openLb(imgs.indexOf(port.querySelector('img')));
      return;
    }
    const est=e.target.closest('.est-shot');
    if(est){
      const imgs=[...shotsEl.querySelectorAll('.est-shot img')];
      lbList=imgs.map(n=>n.getAttribute('src'));
      openLb(imgs.indexOf(est.querySelector('img')));
      return;
    }
    const ad=e.target.closest('.adshot');
    if(ad){
      const imgs=[...shotsEl.querySelectorAll('.adshot img')];
      lbList=imgs.map(n=>n.getAttribute('src'));
      openLb(imgs.indexOf(ad.querySelector('img')));
      return;
    }
    const stack=e.target.closest('[data-slides]');
    if(stack){
      try{ lbList=JSON.parse(stack.getAttribute('data-slides')); }catch(_){ lbList=[]; }
      if(lbList.length) openLb(0);
      return;
    }
    const img=e.target.closest('.shot-photo img'); if(!img) return;
    const imgs=[...shotsEl.querySelectorAll('.shot-photo img')];
    lbList=imgs.map(n=>n.getAttribute('src'));
    openLb(imgs.indexOf(img));
  });
}
document.querySelectorAll('.testim-shots').forEach(g=>{
  g.addEventListener('click', e=>{
    const img=e.target.closest('img'); if(!img) return;
    const imgs=[...g.querySelectorAll('img')];
    lbList=imgs.map(n=>n.getAttribute('src'));
    openLb(imgs.indexOf(img));
  });
});
document.getElementById('lb-x').addEventListener('click', closeLb);
document.getElementById('lb-prev').addEventListener('click', ()=>openLb(lbIdx-1));
document.getElementById('lb-next').addEventListener('click', ()=>openLb(lbIdx+1));
if(lbStrip){ lbStrip.addEventListener('click', e=>{ const t=e.target.closest('[data-i]'); if(t) openLb(+t.getAttribute('data-i')); }); }
lb.addEventListener('click', e=>{ if(e.target===lb) closeLb(); });
window.addEventListener('keydown', e=>{
  if(!lb.classList.contains('active')) return;
  if(e.key==='Escape'){ e.stopPropagation(); closeLb(); }
  if(e.key==='ArrowLeft') openLb(lbIdx-1);
  if(e.key==='ArrowRight') openLb(lbIdx+1);
});

/* ---------- MEJORAS POR SECCIÓN (titular que se pinta, dock, marquesinas con velocidad, imán, pie) ---------- */
(function(){
  const calm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const head=document.querySelector('.fill-head');

  // feed: el titular se pinta a medida que se baja · marcas y cintas: aceleran con la velocidad del scroll
  if(!calm){
    const tracks=[...document.querySelectorAll('.logo-track,.tape-track')];
    let last=window.scrollY, rate=1, run=false;
    const stairs=document.querySelector('.stairs'), cover=document.querySelector('.hero');
    const bars=stairs?[...stairs.children]:[];
    const ease=(t,o)=>{ t=Math.max(0,Math.min(1,t)); return o ? 1-Math.pow(1-t,3) : t*t*(3-2*t); };
    let prog=-1;
    // escalera: de 0 a .5 tapa la portada, de .54 a 1 se desarma; devuelve true mientras le falte asentarse
    const climb=()=>{
      if(!stairs) return false;
      const vh=window.innerHeight, start=Math.max(0,cover.offsetHeight-vh);
      const goal=Math.max(0,Math.min(1,(window.scrollY-start)/(vh*1.8)));
      prog = prog<0 || Math.abs(goal-prog)<.0008 ? goal : prog+(goal-prog)*.22;
      const vis=bars.filter(b=>b.offsetWidth), k=11/Math.max(1,vis.length-1);
      vis.forEach((b,c)=>{ c*=k;
        const up=ease((prog-c*.018)/.3,true), out=ease((prog-.54-c*.022)/.218,false);
        b.style.transform='translate3d(0,'+(132*(1-up)-132*out).toFixed(2)+'vh,0)';
      });
      stairs.style.visibility = prog>0&&prog<1 ? 'visible' : 'hidden';
      cover.style.setProperty('--pin',-start+'px'); // si la portada es más alta que la pantalla, se fija por su borde inferior
      cover.classList.toggle('is-gone',prog>=.52);
      return prog!==goal;
    };
    const paint=()=>{
      if(!head) return;
      const r=head.getBoundingClientRect(), vh=window.innerHeight;
      // primero se pinta el texto y después el marcador, cuando la escalera ya lo dejó a la vista
      const span=(from,to)=>(Math.max(0,Math.min(1,(vh*from-r.top)/(vh*(from-to))))*100).toFixed(1)+'%';
      head.style.setProperty('--fill',span(.62,.36));
      head.style.setProperty('--mark',span(.36,.1));
    };
    const step=()=>{
      const y=window.scrollY, v=Math.abs(y-last); last=y;
      rate+=(1+Math.min(5,v*.12)-rate)*.12;
      tracks.forEach(t=>t.getAnimations().forEach(a=>{ a.playbackRate=rate; }));
      paint();
      const busy=climb();
      if(v>0 || rate>1.02 || busy) requestAnimationFrame(step); else run=false;
    };
    window.addEventListener('scroll',()=>{ if(!run){ run=true; requestAnimationFrame(step); } },{passive:true});
    window.addEventListener('resize',()=>{ paint(); climb(); }); paint(); climb();
  }

  // la portada queda fija: «volver arriba» tiene que ir al comienzo de la página
  document.querySelectorAll('a[href="#top"]').forEach(a=>a.addEventListener('click',e=>{ e.preventDefault(); window.scrollTo({top:0,behavior:calm?'auto':'smooth'}); }));

  if(!fine || calm) return;

  // software: los íconos crecen según la cercanía del cursor
  const band=document.querySelector('.sw-band');
  if(band){
    const sw=[...band.querySelectorAll('.sw')];
    band.addEventListener('mousemove',e=>{
      const b=band.getBoundingClientRect();
      sw.forEach(s=>{
        const d=Math.hypot(e.clientX-b.left-s.offsetLeft-s.offsetWidth/2, e.clientY-b.top-s.offsetTop-s.offsetHeight/2);
        s.style.scale=(1+.32*Math.max(0,1-d/130)).toFixed(3);
      });
    });
    band.addEventListener('mouseleave',()=>sw.forEach(s=>{ s.style.scale=''; }));
  }

  // contacto: las tarjetas se inclinan hacia el cursor como un imán
  document.querySelectorAll('.contact').forEach(c=>{
    c.addEventListener('mousemove',e=>{
      const r=c.getBoundingClientRect();
      c.style.translate=((e.clientX-r.left-r.width/2)*.05).toFixed(1)+'px '+((e.clientY-r.top-r.height/2)*.08).toFixed(1)+'px';
    });
    c.addEventListener('mouseleave',()=>{ c.style.translate=''; });
  });
})();

/* ---------- FOIL holográfico en las tarjetas de proyecto · sigue al cursor ---------- */
if(fine && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.addEventListener('mousemove',e=>{
    const c=e.target.closest && e.target.closest('.proj'); if(!c) return;
    const r=c.getBoundingClientRect(), x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
    c.style.setProperty('--hx',(x*100).toFixed(1)+'%'); c.style.setProperty('--hy',(y*100).toFixed(1)+'%');
    c.style.setProperty('--rx',((.5-y)*7).toFixed(2)+'deg'); c.style.setProperty('--ry',((x-.5)*9).toFixed(2)+'deg');
  },{passive:true});
}

/* ---------- FOLDER TILT (subtle parallax in hero) ---------- */
const hero=document.querySelector('.hero');
if(fine && hero){
  hero.addEventListener('mousemove', e=>{
    const cx=(e.clientX/window.innerWidth-.5);
    const cy=(e.clientY/window.innerHeight-.5);
    document.querySelectorAll('.hero .folder').forEach((f,i)=>{
      const d=(i%3+1)*4;
      f.style.setProperty('--px', (cx*d).toFixed(1)+'px');
      f.style.setProperty('--py', (cy*d).toFixed(1)+'px');
    });
  });
}

/* ---------- HERO FOLDERS · 2 derecha + 2 izquierda, sin quedar cortadas ---------- */
(function(){
  const wrap=document.querySelector('.hero[data-portada="centrada"] .hero-folders');
  if(!wrap) return;
  const folders=[...wrap.querySelectorAll('.folder')];
  // dos slots a la derecha y dos a la izquierda, siempre lejos del corte inferior
  const right=[
    {x:'8%',  top:'17%', rot:-5},
    {x:'14%', top:'54%', rot:5}
  ];
  const left=[
    {x:'7%',  top:'42%', rot:-6},
    {x:'15%', top:'68%', rot:6}
  ];
  const shuffle=a=>{ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
  shuffle(right); shuffle(left);
  // intercalamos para repartir 2 y 2 sin importar el orden de las carpetas
  const slots=[{side:'right',...right[0]},{side:'left',...left[0]},{side:'right',...right[1]},{side:'left',...left[1]}];
  folders.forEach((f,i)=>{
    const s=slots[i%slots.length];
    if(s.side==='left'){ f.style.left=s.x; f.style.right='auto'; }
    else { f.style.right=s.x; f.style.left='auto'; }
    f.style.top=s.top;
    f.style.setProperty('--frot', (s.rot + (Math.random()*4-2)).toFixed(1)+'deg');
  });
})();

/* ---------- PROYECTOS · la sección queda fija y el scroll recorre todos los proyectos ----------
   La página recién sigue de largo cuando pasó el último. Las flechas y el
   arrastre mueven el mismo scroll, así nunca se desincronizan. */
(function(){
  const stage=document.querySelector('.proj-stage'), pin=document.querySelector('.proj-pin');
  const carousel=document.querySelector('.proj-carousel'), track=document.getElementById('proj-track');
  if(!stage || !carousel || !track) return;
  const cards=[...track.children], prev=pin.querySelector('.proj-arrow-prev'), next=pin.querySelector('.proj-arrow-next');
  const num=pin.querySelector('.proj-num'), bar=pin.querySelector('.proj-bar i');
  const stepW=()=>cards[1].offsetLeft-cards[0].offsetLeft;

  // con movimiento reducido no se fija nada: carrusel común con scroll horizontal
  if(calmUI){
    prev.addEventListener('click',()=>carousel.scrollBy({left:-stepW()}));
    next.addEventListener('click',()=>carousel.scrollBy({left:stepW()}));
    return;
  }
  stage.classList.add('is-pinned');

  const RATE=1.15; // px de scroll por cada px que se corren las tarjetas
  let travel=0, top=0, start=0, hold=0, pos=-1, running=false, lastW=0;
  function measure(){
    const vh=window.innerHeight, last=cards[cards.length-1];
    travel=Math.max(0,last.offsetLeft+last.offsetWidth-carousel.clientWidth);
    hold=vh*.14; // respiro antes de arrancar y después del último
    top=Math.round((vh-pin.offsetHeight)/2); if(top<0) top=vh-pin.offsetHeight;
    pin.style.top=top+'px';
    stage.style.height=Math.round(pin.offsetHeight+travel*RATE+hold*2)+'px';
    lastW=window.innerWidth; wake();
  }
  const scrollFor=x=>stage.getBoundingClientRect().top+window.scrollY-top+hold+x*RATE;
  const goal=()=>Math.max(0,Math.min(travel,(top-stage.getBoundingClientRect().top-hold)/RATE));
  function draw(){
    track.style.transform='translate3d('+(-pos).toFixed(2)+'px,0,0)';
    const p=travel?pos/travel:1, seen=Math.min(cards.length,Math.max(1,Math.floor((pos+carousel.clientWidth+30)/stepW())));
    num.textContent=seen+' / '+cards.length;
    bar.style.transform='scaleX('+(seen>=cards.length&&p>.995?1:(carousel.clientWidth+pos)/(carousel.clientWidth+travel)).toFixed(4)+')';
    carousel.style.setProperty('--fl',(1-Math.min(1,pos/60)).toFixed(2));
    carousel.style.setProperty('--fr',(1-Math.min(1,(travel-pos)/60)).toFixed(2));
    prev.disabled=pos<2; next.disabled=pos>travel-2;
  }
  let tPrev=0;
  function loop(t){
    const g=goal(), k=1-Math.exp(-Math.min(400,Math.max(8,t-tPrev))/65); tPrev=t; // mismo ritmo con cualquier tasa de cuadros
    pos = pos<0 || pressing || Math.abs(g-pos)<.3 ? g : pos+(g-pos)*k;
    draw();
    if(pos!==g) requestAnimationFrame(loop); else running=false;
  }
  function wake(){ if(!running){ running=true; tPrev=performance.now(); requestAnimationFrame(loop); } }

  const go=dir=>{
    const w=stepW(), k=Math.round(goal()/w)+dir;
    window.scrollTo({top:scrollFor(Math.max(0,Math.min(travel,k*w))),behavior:'smooth'});
  };
  prev.addEventListener('click',()=>go(-1));
  next.addEventListener('click',()=>go(1));

  // arrastre lateral (mouse y dedo): el scroll vertical del dedo lo sigue manejando el navegador
  let pressing=false, dragging=false, moved=0, x0=0, y0=0, vx=0, px=0, pt=0, id=null;
  carousel.addEventListener('pointerdown',e=>{
    if(e.button) return;
    pressing=true; dragging=false; moved=0; vx=0; x0=px=e.clientX; pt=e.timeStamp; id=e.pointerId;
    y0=goal();
    document.body.classList.add('cur-grab');
  });
  carousel.addEventListener('pointermove',e=>{
    if(!pressing) return;
    const dx=e.clientX-x0; moved=Math.max(moved,Math.abs(dx));
    if(!dragging && moved>6){ dragging=true; try{ carousel.setPointerCapture(id); }catch(_){} carousel.classList.add('dragging'); }
    if(!dragging) return;
    vx=.6*vx+.4*(px-e.clientX)/Math.max(1,e.timeStamp-pt); px=e.clientX; pt=e.timeStamp;
    window.scrollTo({top:scrollFor(Math.max(0,Math.min(travel,y0-dx))),behavior:'instant'});
  });
  function end(){
    if(!pressing) return;
    pressing=false; document.body.classList.remove('cur-grab');
    if(!dragging) return;
    dragging=false; carousel.classList.remove('dragging');
    try{ carousel.releasePointerCapture(id); }catch(_){}
    if(Math.abs(vx)>.15 && performance.now()-pt<90) window.scrollTo({top:scrollFor(Math.max(0,Math.min(travel,goal()+vx*320))),behavior:'smooth'});
  }
  ['pointerup','pointercancel'].forEach(t=>window.addEventListener(t,end));
  // si fue un arrastre, no abrir el proyecto
  carousel.addEventListener('click',e=>{ if(moved>6){ e.stopPropagation(); e.preventDefault(); moved=0; } },true);

  window.addEventListener('scroll',wake,{passive:true});
  // en el celular la barra del navegador cambia el alto al scrollear: ahí no se vuelve a medir
  window.addEventListener('resize',()=>{ if(window.innerWidth!==lastW || !window.matchMedia('(hover:none)').matches) measure(); });
  if(window.ResizeObserver) new ResizeObserver(measure).observe(track);
  measure();
})();


/* ---------- CONTACTO · la frase se arma con lo que se elige ---------- */
(function(){
  const box=document.querySelector('.ask'); if(!box) return;
  const line=box.querySelector('.ask-line'), opts=box.querySelector('.ask-opts'), copy=document.getElementById('ask-copy');
  const MAIL='constanzamasi02@gmail.com', WA='5492613824773', on=new Set();
  const T={
    es:{pre:'Hola Constanza, necesito',post:'para mi marca.',and:' y ',none:'Hola Constanza, quiero contarte sobre un proyecto.',subj:'Quiero trabajar con vos',copy:'Copiar email',ok:'¡Copiado!',group:'¿Qué necesitás?',
      items:['reels y videos','ads','carruseles','branding','una landing page','motion graphics']},
    en:{pre:'Hi Constanza, I need',post:'for my brand.',and:' and ',none:'Hi Constanza, I\u2019d like to tell you about a project.',subj:'I\u2019d like to work with you',copy:'Copy email',ok:'Copied!',group:'What do you need?',
      items:['reels and videos','ads','carousels','branding','a landing page','motion graphics']}
  };
  const t=()=>T[document.documentElement.lang]||T.es;
  function paint(){
    const L=t(), pick=L.items.filter((_,i)=>on.has(i));
    const parts=pick.map((x,i)=>(i?(i===pick.length-1?L.and:', '):'')+'<span class="ask-word">'+x+'</span>').join('');
    line.innerHTML=L.pre+' '+(parts||'<span class="ask-blank" aria-hidden="true"></span>')+' '+L.post;
    const msg=pick.length ? L.pre+' '+pick.map((x,i)=>(i?(i===pick.length-1?L.and:', '):'')+x).join('')+' '+L.post : L.none;
    document.getElementById('ask-wa').href='https://wa.me/'+WA+'?text='+encodeURIComponent(msg);
    const fw=document.getElementById('foot-wa'); if(fw) fw.href='https://wa.me/'+WA+'?text='+encodeURIComponent(L.none);
    document.getElementById('ask-mail').href='mailto:'+MAIL+'?subject='+encodeURIComponent(L.subj)+'&body='+encodeURIComponent(msg);
  }
  function build(){
    const L=t();
    opts.setAttribute('aria-label',L.group);
    opts.innerHTML=L.items.map((x,i)=>'<button type="button" class="ask-opt" aria-pressed="'+on.has(i)+'" data-i="'+i+'">'+x+'</button>').join('');
    copy.textContent=L.copy; paint();
  }
  opts.addEventListener('click',e=>{
    const b=e.target.closest('.ask-opt'); if(!b) return;
    box.classList.add('is-used'); // ya entendió que se toca: el pulso se apaga
    const i=+b.dataset.i; if(on.has(i)) on.delete(i); else on.add(i);
    b.setAttribute('aria-pressed',on.has(i)); paint();
  });
  let ct;
  copy.addEventListener('click',async()=>{
    try{ await navigator.clipboard.writeText(MAIL); copy.textContent=t().ok; }catch(_){ copy.textContent=MAIL; } // si el navegador no deja copiar, al menos lo muestra
    clearTimeout(ct); ct=setTimeout(()=>{ copy.textContent=t().copy; },2600);
  });
  build();
  window.__askLang=build;
})();

/* ---------- MARQUEE de logos · loop sin fin ---------- */
(function(){
  ['logo-track','hero-logo-track'].forEach(id=>{
    const track=document.getElementById(id);
    if(!track) return;
    [...track.children].forEach(s=>{ const c=s.cloneNode(true); c.setAttribute('aria-hidden','true'); track.appendChild(c); });
  });
})();

/* ---------- INTERESES · se desordenan al pasar el cursor, se reordenan al salir ---------- */
(function(){
  const box=document.querySelector('.interests');
  if(!box) return;
  const chips=[...box.querySelectorAll('.chip')];
  box.addEventListener('mouseenter',()=>{
    chips.forEach(ch=>{
      ch.style.setProperty('--sx',(Math.random()*44-22).toFixed(1)+'px');
      ch.style.setProperty('--sy',(Math.random()*40-20).toFixed(1)+'px');
      ch.style.setProperty('--sr',(Math.random()*32-16).toFixed(1)+'deg');
      ch.style.setProperty('--ss',(0.9+Math.random()*0.18).toFixed(2));
    });
    box.classList.add('scatter');
  });
  box.addEventListener('mouseleave',()=>box.classList.remove('scatter'));
})();

/* ---------- FEED · columnas que se mueven en sentidos alternos; cada pieza abre su proyecto ---------- */
(function(){
  const grid=document.getElementById('feed-grid');
  if(!grid) return;
  const F='assets/feed/';
  // [proyecto, archivo, ancho, alto, esVideo, mockup, cuenta]
  // redes → ig (publicación en el feed de Instagram) · reel (pantalla de Reels) · car (carrusel que pasa todas sus páginas;
  //         "archivo" es el número de carrusel dentro de PROJ[proyecto].gallery.carruseles)
  // ad → anuncio en el feed de Instagram, más grande. Mandan los videos y los ads; carruseles y marcas acompañan
  // resto → laptop · browser · paper (láminas impresas)
  const ITEMS=[
    ['aden','aden-growth',9,16,1,'reel'], ['viralclip','ad-vocable-3',4,5,0,'ad','Vocable'], ['mariadelluc','mdl-col',9,16,1,'reel'],
    ['viralclip','ad-aiapply-2',4,5,0,'ad','aiApply'], ['aden','aden-ciber-2',9,16,1,'reel'], ['viralclip','ad-revid-1',4,5,0,'ad','Revid.ai'],
    ['mariadelluc','mdl-tortitas',9,16,1,'reel'], ['aden','landing-lider',16,9,1,'laptop'], ['aden','aden-bigdata',9,16,1,'reel'],
    ['teresa',0,4,5,0,'car'], ['mariadelluc','mdl-becas',9,16,1,'reel'], ['viralclip','ad-odin-3',4,5,0,'ad','Odin'],
    ['viralclip','ad-answerthis-2',4,5,0,'ad','AnswerThis'], ['silvia',0,4,5,0,'car'], ['aden','aden-growth-2',9,16,1,'reel'],
    ['aden','aden-ciber',9,16,1,'reel'], ['viralclip','ad-outrank-2',4,5,0,'ad','Outrank'], ['aden','landing-doctoral',16,9,1,'browser'],
    ['armonia','armonia-marca',16,9,0,'laptop'], ['silvia','silvia-v4',4,5,1,'ig'], ['viralclip','ad-aleads-2',4,5,0,'ad','A-Leads'],
    ['viralclip','ad-vocable-1',4,5,0,'ad','Vocable'], ['mariadelluc','mdl-reel4',9,16,1,'reel'], ['david',0,4,5,0,'car'],
    ['aden','landing-ciber',16,9,1,'laptop'], ['viralclip','ad-realestate-2',4,5,0,'ad','RealEstateContent.ai'], ['alex','alex-azucar',820,1280,0,'reel'],
    ['david','david-portada',9,16,0,'reel'], ['academia','academia-1',16,9,0,'laptop'], ['viralclip','ad-aiapply-4',4,5,0,'ad','aiApply'],
    ['viralclip','ad-revid-3',4,5,0,'ad','Revid.ai'], ['aden','aden-placa-1',1,1,0,'ig'], ['aden','landing-compliance',16,9,1,'browser'],
    ['mariadelluc','mdl-pres',16,9,0,'laptop'], ['mariadelluc',0,4,5,0,'car'], ['armonia','armonia-01',16,9,0,'paper']
  ];
  // proporción de cada escena (alto / ancho)
  const STAGE={ad:1.46, ig:1.36, car:1.36, reel:1.44, paper:.86, laptop:.78, browser:.78};
  const AD_BG=['var(--orange)','var(--olive)','var(--lime)','var(--hot-pink)'];
  const SLIDE_MS=1900;
  const IC={
    heart:'<path d="M12 20.5S3.5 15.6 3.5 9.3A4.6 4.6 0 0 1 12 6.8a4.6 4.6 0 0 1 8.5 2.5c0 6.3-8.5 11.2-8.5 11.2Z"/>',
    chat:'<path d="M20.5 20.5 19 16.2A8.6 8.6 0 1 0 16 19.4Z"/>',
    send:'<path d="M21 3.5 2.8 9l7.4 4L14 20.8 21 3.5ZM10.2 13 21 3.5"/>',
    save:'<path d="M5.5 3.5h13v17L12 14.6 5.5 20.5Z"/>'
  };
  const ic=n=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+IC[n]+'</svg>';
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nameOf=k=>(PROJ[k]&&PROJ[k].name)||k;
  let cols=0, vidIO=null;

  // miniatura liviana de cada página: assets/projects/x/y.jpg → assets/feed/car/x-y.jpg
  const slideSrc=p=>F+'car/'+p.replace('assets/projects/','').replace(/\//g,'-');

  // marcas: las páginas del manual pasan dentro del mockup; cada pieza arranca en una página distinta
  const pages=(dir,list)=>list.split(' ').map(x=>'assets/projects/'+dir+x+'.jpg');
  const DECKS={
    armonia:pages('armonia/armonia-','01 02 03 06 07 08 09 10'),
    academia:pages('academia/academia-','01 02 08 10 13 15 10a 10b'),
    mariadelluc:pages('maria-de-lluc/pres1-','1 2 3 4 5')
  };
  const DECK_START={'academia-2':3,'armonia-02':1};
  const DECK_MS=2300;

  // foto o logo real de cada cuenta (assets/feed/av); las personas y ADEN usan su propia clave
  const AV={'Vocable':'vocable','aiApply':'aiapply','Revid.ai':'revid','Odin':'odin','AnswerThis':'answerthis','Outrank':'outrank','A-Leads':'aleads','RealEstateContent.ai':'realestate'};
  function tile(it, hidden, n){
    const [k,f,w,h,v,m,who]=it;
    const user=who||nameOf(k), ini='<span class="ig-av"><img src="'+F+'av/'+(AV[who]||k)+'.jpg?v=3" alt="" loading="lazy" decoding="async"></span>';
    const deck = !v && (m==='laptop'||m==='browser'||m==='paper') && DECKS[k];
    const media = f==='armonia-marca' ? '<div class="mk-mc"></div>' : deck
      ? '<div class="mk-deck'+(m==='paper'?' is-pile':'')+'" data-start="'+(DECK_START[f]||0)+'">'+deck.map((p,x)=>'<img data-src="'+slideSrc(p)+'" style="z-index:'+(deck.length-x)+'" alt="" decoding="async">').join('')+'</div>'
      : v
      ? '<video src="'+F+f+'.mp4" poster="'+F+f+'.jpg" muted loop playsinline preload="none"></video>'
      : (m==='car' ? '' : '<img src="'+F+f+'.jpg" alt="" loading="lazy" decoding="async">');
    const scr = '<div class="mk-scr">'+media+'<i class="mk-glare"></i></div>';
    let body;
    if(m==='ig' || m==='car' || m==='ad'){
      const C = m==='car' ? PROJ[k].gallery.carruseles[f] : null, ad = k==='viralclip'||k==='aden';
      const head='<div class="ig-head">'+ini+'<b>'+user+(ad?'<small>'+(lang==='en'?'Sponsored':'Publicidad')+'</small>':'')+'</b><em>•••</em></div>';
      const view = C
        ? '<div class="ig-media"><div class="ig-track">'+C.slides.map(p=>/\.mp4$/.test(p)
            ? '<video data-src="'+slideSrc(p)+'" muted loop playsinline preload="none"></video>'
            : '<img data-src="'+slideSrc(p)+'" alt="" decoding="async">').join('')+'</div><span class="ig-num">1/'+C.slides.length+'</span></div>'
        : '<div class="ig-media" style="aspect-ratio:var(--par)">'+media+'</div>';
      const dots = C ? '<span class="ig-dots">'+C.slides.map((_,x)=>'<i'+(x?'':' class="is-on"')+'></i>').join('')+'</span>' : '';
      const cap = C ? (lang==='en'?(C.label_en||C.label_es):C.label_es) : '';
      body='<div class="ig-app">'+head+view+'<div class="ig-acts">'+ic('heart')+ic('chat')+ic('send')+dots+ic('save')+'</div>'
        +(cap?'<p class="ig-cap"><b>'+user+'</b> '+cap+'</p>':'')
        +'<div class="ig-head ig-next">'+ini+'<b>'+user+'</b><em>•••</em></div><div class="ig-rest"></div></div>';
    }else if(m==='reel'){
      body='<div class="mk-scr">'+media+'<div class="rl-side">'+ic('heart')+ic('chat')+ic('send')+'</div>'
        +(k==='alex'?'':'<div class="rl-user">'+ini+'<b>'+user+'</b></div>')+'</div>'; // las portadas de Alex ya traen las vistas en esa esquina
    }else{
      body = m==='laptop' ? '<div class="mk-lid">'+scr+'</div><div class="mk-base"></div>'
        : m==='browser' ? '<div class="mk-bar"><i></i><i></i><i></i></div>'+scr
        : '<i class="mk-sheet s2"></i><i class="mk-sheet s1"></i>'+scr;
    }
    const a11y = hidden ? ' aria-hidden="true" tabindex="-1"' : ' role="link" tabindex="0" aria-label="'+nameOf(k)+'"';
    return '<div class="feed-item p-'+k+(reduce?' on':'')+'" data-project="'+k+'" data-cursor="VER" style="--ar:1/'+STAGE[m]+';--par:'+w+'/'+h+';--dl:-'+(n*1.7%9).toFixed(1)+'s'+(m==='ad'?';background:'+AD_BG[ITEMS.filter(x=>x[5]==='ad').indexOf(it)%4]:'')+'"'+a11y+'>'
      + '<div class="mk-in"><div class="mk mk-'+m+(w>h?' is-land':'')+(n%2?' is-alt':'')+'">'+body+'</div></div>'
      + '<span class="feed-tag">'+nameOf(k)+'</span></div>';
  }

  function colCount(){ const w=window.innerWidth; return w>700?3:2; }

  function build(){
    const n=colCount(); if(n===cols) return; cols=n;
    grid.querySelectorAll('.feed-item').forEach(el=>clearInterval(el._t));
    // reparte cada pieza en la columna más corta para que queden parejas
    const buckets=Array.from({length:n},()=>({h:0,items:[]}));
    ITEMS.forEach(it=>{ const b=buckets.reduce((a,c)=>c.h<a.h?c:a); b.items.push(it); b.h+=STAGE[it[5]]; });
    grid.innerHTML=buckets.map((b,i)=>{
      const once=b.items.map((it,x)=>tile(it,false,x+i)).join('');
      const twice=reduce?'':b.items.map((it,x)=>tile(it,true,x+i)).join('');
      return '<div class="feed-col'+(i%2?' is-down':'')+'"><div class="feed-inner">'+once+twice+'</div></div>';
    }).join('');
    if(window.__bindHover) window.__bindHover();
    setSpeeds(); bindVideos();
  }

  // misma velocidad en px/s para todas, con una variación leve por columna
  function setSpeeds(){
    const base=window.innerWidth>700?26:20;
    grid.querySelectorAll('.feed-inner').forEach((el,i)=>{
      const half=el.scrollHeight/2;
      el.style.setProperty('--feed-dur', (half/(base*(1+(i%3)*0.12))).toFixed(1)+'s');
    });
  }

  // carruseles: pasan página por página y vuelven a empezar
  function showSlide(el,i){
    const t=el.querySelector('.ig-track'), n=t.children.length; i=i%n; el._i=i;
    t.style.transform='translateX('+(-100*i)+'%)';
    el.querySelector('.ig-num').textContent=(i+1)+'/'+n;
    el.querySelectorAll('.ig-dots i').forEach((d,x)=>d.classList.toggle('is-on',x===i));
    [...t.children].forEach((c,x)=>{ if(c.tagName!=='VIDEO') return; if(x===i&&!reduce){ c.muted=true; const p=c.play(); if(p&&p.catch) p.catch(()=>{}); } else c.pause(); });
  }
  function startCar(el){
    el.querySelectorAll('[data-src]').forEach(c=>{ c.src=c.dataset.src; c.removeAttribute('data-src'); });
    clearInterval(el._t);
    if(reduce) return;
    el._t=setInterval(()=>showSlide(el,(el._i||0)+1),SLIDE_MS);
  }
  function showPage(el,i){
    const d=el.querySelector('.mk-deck'), P=[...d.children]; i=i%P.length; el._i=i;
    if(!d.classList.contains('is-pile')){ P.forEach(c=>{ c.style.transform='translateX('+(-100*i)+'%)'; }); return; }
    P.forEach((c,x)=>c.classList.toggle('is-off',x<i));
  }
  function startDeck(el){
    const d=el.querySelector('.mk-deck');
    d.querySelectorAll('[data-src]').forEach(c=>{ c.src=c.dataset.src; c.removeAttribute('data-src'); });
    clearInterval(el._t);
    if(el._i==null) showPage(el,+d.dataset.start);
    if(!reduce) el._t=setInterval(()=>showPage(el,el._i+1),DECK_MS);
  }
  function stopCar(el){ clearInterval(el._t); showSlide(el,0); }

  // cada mockup se arma al entrar en pantalla; animación, video y carrusel solo corren mientras se ven
  function bindVideos(){
    if(vidIO) vidIO.disconnect();
    vidIO=new IntersectionObserver(ents=>ents.forEach(en=>{
      const el=en.target, isCar=!!el.querySelector('.ig-track'), v=isCar?null:el.querySelector('video');
      if(!reduce) el.classList.toggle('on', en.isIntersecting);
      if(el.querySelector('.mk-mc')){ if(window.__marca) window.__marca[en.isIntersecting?'start':'stop'](el); return; }
      if(el.querySelector('.mk-deck')){ if(en.isIntersecting) startDeck(el); else clearInterval(el._t); return; }
      if(isCar){ if(en.isIntersecting) startCar(el); else stopCar(el); return; }
      if(!v || reduce) return;
      if(en.isIntersecting){ v.muted=true; const p=v.play(); if(p&&p.catch) p.catch(()=>{}); }
      else v.pause();
    }),{threshold:.08});
    grid.querySelectorAll('.feed-item').forEach(el=>vidIO.observe(el));
  }

  grid.addEventListener('keydown',e=>{
    if(e.key!=='Enter' && e.key!==' ') return;
    const it=e.target.closest('.feed-item'); if(!it) return;
    e.preventDefault(); openProj(it.getAttribute('data-project'));
  });

  build();
  window.__feedLang=()=>{ cols=0; build(); };
  let rt; window.addEventListener('resize',()=>{ clearTimeout(rt); rt=setTimeout(()=>{ const before=cols; build(); if(before===cols) setSpeeds(); },200); });
})();

/* ---------- ESCENAS · la pantalla queda fija y el scroll mueve las piezas ---------- */
(function(){
  const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  const seg=(p,a,b)=>cl((p-a)/(b-a));                    // tramo a→b convertido en 0→1
  const io3=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2, out=t=>1-Math.pow(1-t,3);
  const mix=(a,b,t)=>a+(b-a)*t;

  // sigue el scroll con una inercia corta, igual con cualquier tasa de cuadros; solo trabaja cerca de la pantalla
  function follow(el,goal,paint){
    let pos=-1, run=false, tp=0;
    const loop=t=>{
      const g=goal(), k=1-Math.exp(-Math.min(400,Math.max(8,t-tp))/70); tp=t;
      pos=pos<0||Math.abs(g-pos)<.0004?g:pos+(g-pos)*k; paint(pos);
      if(pos!==g) requestAnimationFrame(loop); else run=false;
    };
    const wake=()=>{
      const r=el.getBoundingClientRect(), vh=window.innerHeight;
      if(run || (pos>=0 && (r.top>vh*1.5||r.bottom<-vh*.5) && (pos===0||pos===1))) return;
      run=true; tp=performance.now(); requestAnimationFrame(loop);
    };
    window.addEventListener('scroll',wake,{passive:true});
    window.addEventListener('resize',()=>{ paint(Math.max(0,pos)); wake(); });
    wake();
  }
  const pinned=(el,paint)=>{
    if(calmUI){ el.classList.add('is-still'); paint(1); window.addEventListener('resize',()=>paint(1)); return; }
    follow(el,()=>cl(-el.getBoundingClientRect().top/Math.max(1,el.offsetHeight-el.firstElementChild.offsetHeight)),paint);
  };
  const opens=el=>{
    el.addEventListener('click',()=>openProj(el.dataset.project));
    if(el.tagName!=='BUTTON') el.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); openProj(el.dataset.project); } });
  };

  /* 1 · el reel que sale del feed */
  const rs=document.getElementById('reels');
  if(rs){
    const ph=[...rs.querySelectorAll('.rs-ph')]; ph.forEach(opens);
    pinned(rs,p=>{
      const grow=io3(seg(p,0,.5)), open=out(seg(p,.4,.88)), w=ph[0].offsetWidth, s=mix(.44,1,grow);
      ph.forEach(el=>{
        const o=+el.dataset.o, a=Math.abs(o), S=[1,.82,.66][a];
        const x=a?Math.sign(o)*(w*(1+S)/2+24+(a>1?w*.74+24:0)):0;
        el.style.zIndex=3-a;
        el.style.transform='translate('+(x*open).toFixed(1)+'px,'+(a?mix(0,(o%2?1:-1)*w*.05,open):0).toFixed(1)+'px) scale('+(a?s*mix(.9,S,open):s).toFixed(4)+')';
        el.style.visibility=a&&open<=0?'hidden':'visible';
      });
    });
    if(!calmUI) new IntersectionObserver(en=>en.forEach(x=>rs.querySelectorAll('video').forEach(v=>{
      if(x.isIntersecting){ v.muted=true; const q=v.play(); if(q&&q.catch) q.catch(()=>{}); } else v.pause();
    }))).observe(rs);
  }

  /* 2 · armon.ia en el mockup del feed: trazos → logotipo → isotipo → paleta → manual, en bucle mientras se ve */
  const marca=mc=>{
    const $=s=>mc.querySelector(s), cam=$('.mc-cam'), G=$('.mc-lines'), L=[...G.children], clip=$('clipPath rect'), word=$('.mc-word'), bar=$('.mc-i'), iso=$('.mc-iso0'),
      tile=$('.mc-tile'), pal=[...mc.querySelectorAll('.mc-pal i')], pg=[...mc.querySelectorAll('.mc-pages img')];
    const X=L.map(l=>cl((+l.dataset.x+300)/2700)), CX=1160, CY=554, IX=2132, base=word.getAttribute('transform');
    return p=>{
      const W=mc.clientWidth, H=mc.clientHeight, fit=W*.84/2350;
      // cámara: arranca cerca, recorre las letras y se aleja hasta ver la palabra completa
      const back=io3(seg(p,.1,.32)), z=mix(1.7,1,back)*fit, fx=mix(640,CX,back);
      const toIso=io3(seg(p,.47,.6)), side=tile.offsetWidth, zi=side*.62/92/4.272;
      const Z=mix(z,zi,toIso), px=mix(fx,IX,toIso), cy=H*.5;
      cam.setAttribute('transform','translate('+(W/2-px*Z).toFixed(2)+' '+(cy-CY*Z).toFixed(2)+') scale('+Z.toFixed(5)+')');
      G.setAttribute('stroke-width',(.8/Z).toFixed(3));
      G.style.opacity=(mix(.62,.2,seg(p,.3,.4))*(1-seg(p,.42,.5))).toFixed(3);
      const d=seg(p,0,.27);
      L.forEach((l,i)=>{ l.style.strokeDashoffset=(1-io3(seg(d,X[i]*.55,X[i]*.55+.45))).toFixed(4); });
      clip.setAttribute('width',(2700*io3(seg(p,.26,.42))).toFixed(0));
      word.style.opacity=bar.style.opacity=(1-seg(p,.47,.54)).toFixed(3);
      // isotipo dentro del ícono
      const t=seg(p,.585,.64), away=io3(seg(p,.83,.92));
      iso.style.opacity=p>=.6?0:1;
      tile.style.opacity=p>=.6?(1-seg(away,.5,1)).toFixed(3):0;
      tile.style.backgroundColor='rgba(247,244,242,'+seg(p,.6,.65).toFixed(3)+')';
      tile.style.transform='scale('+mix(1,.6,away).toFixed(4)+')';
      pal.forEach((c,i)=>{ c.style.transform='translateY('+(H*1.02*(1-out(seg(p,.67+i*.025,.76+i*.025)))).toFixed(1)+'px)'; });
      pg.forEach((c,i)=>{ const q=out(seg(p,.82+i*.016,.92+i*.016)); c.style.transform='translateY('+(H*1.1*(1-q)).toFixed(1)+'px) rotate('+((i%2?5:-5)*(1-q)).toFixed(2)+'deg)'; });
    };
  };
  let mcN=0;
  window.__marca={
    start(el){
      const s=el.querySelector('.mk-mc'); if(!s) return;
      if(!s._paint){
        const n=document.getElementById('marca-tpl').content.cloneNode(true), id='mc-clip-'+(++mcN);
        n.querySelector('clipPath').id=id; n.querySelector('[clip-path]').setAttribute('clip-path','url(#'+id+')');
        n.querySelectorAll('[data-src]').forEach(c=>{ c.src=c.dataset.src; c.removeAttribute('data-src'); });
        s.appendChild(n); s._paint=marca(s.firstElementChild); s._t=0;
      }
      if(calmUI){ s._paint(.45); return; }
      if(s._on) return;
      s._on=true; let last=performance.now();
      const step=t=>{
        if(!s._on) return;
        s._t=(s._t+Math.min(100,t-last))%13200; last=t;              // 11 s de animación + pausa en el manual
        s._paint(cl(s._t/11000)); s.firstElementChild.style.opacity=(1-seg(s._t,12850,13150)).toFixed(3);
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    },
    stop(el){ const s=el.querySelector('.mk-mc'); if(s) s._on=false; }
  };

  /* 3 · experiencia: tarjetas que se apilan; la de abajo se achica cuando llega la siguiente */
  const ex=document.querySelector('.exp');
  if(ex && !calmUI){
    const R=[...ex.children]; R.forEach((r,i)=>r.style.setProperty('--n',i));
    let q=false;
    const fit=()=>{ // si una tarjeta no entra en la pantalla, no se apilan: así nunca queda texto tapado
      ex.classList.toggle('is-stack',R.every(r=>r.offsetHeight<=window.innerHeight-70-14*(R.length-1)-10)); draw();
    };
    const draw=()=>{
      q=false; const on=ex.classList.contains('is-stack'), vh=window.innerHeight;
      R.forEach((r,i)=>{
        const nx=R[i+1]; if(!on||!nx){ r.style.transform=''; return; }
        const T=70+14*(i+1), c=cl(1-(nx.getBoundingClientRect().top-T)/(vh*.6));
        r.style.transform='scale('+(1-.05*c).toFixed(4)+')';
      });
    };
    window.addEventListener('scroll',()=>{ if(!q){ q=true; requestAnimationFrame(draw); } },{passive:true});
    window.addEventListener('resize',fit); window.addEventListener('load',fit); fit();
    if(document.fonts&&document.fonts.ready) document.fonts.ready.then(fit);
  }

  if(window.__bindHover) window.__bindHover();
})();

})();
