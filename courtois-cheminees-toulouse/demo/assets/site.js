/* Courtois Cheminées — maquette : script partagé */
(function(){
  'use strict';
  document.documentElement.classList.remove('no-js');
  var PAGE = document.body.dataset.page || '';
  var TEL = '05 32 00 20 47', TEL_HREF = 'tel:+33532002047';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ico = {
    tel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>',
    cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
    check:'<svg viewBox="0 0 24 24" fill="none" stroke="#171614" stroke-width="2.4" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>'
  };
  var NAV = [
    ['index.html','Accueil','home'],['poeles.html','Poêles','poeles'],['cheminees.html','Cheminées','cheminees'],
    ['realisations.html','Réalisations','realisations'],['marques.html','Marques','marques'],
    ['savoir-faire.html','Savoir-faire','savoir-faire'],['contact.html','Contact','contact']
  ];
  function cur(k){ return k === PAGE ? ' aria-current="page"' : ''; }

  /* ---------- shared header, drawer, footer, mobile bar ---------- */
  var header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = '<div class="wrap">'
    + '<a class="brand" href="index.html" aria-label="Courtois Cheminées, accueil"><img src="assets/img/logo.png" alt="Courtois, poêles et cheminées" width="171" height="70"></a>'
    + '<nav class="nav" aria-label="Navigation principale">' + NAV.slice(1,7).map(function(n){ return '<a href="'+n[0]+'"'+cur(n[2])+'>'+n[1]+'</a>'; }).join('') + '</nav>'
    + '<a class="h-tel" href="'+TEL_HREF+'">'+TEL+'</a>'
    + '<a class="btn btn-gold btn-sm" href="contact.html#devis">Demander un devis</a>'
    + '<button class="burger" type="button" aria-expanded="false" aria-controls="drawer"><span aria-hidden="true"><i></i><i></i><i></i></span>Menu</button>'
    + '</div>';
  var strip = document.querySelector('.demo');
  if(strip) strip.after(header); else document.body.prepend(header);

  var drawer = document.createElement('div');
  drawer.className = 'drawer'; drawer.id = 'drawer';
  drawer.setAttribute('role','dialog'); drawer.setAttribute('aria-modal','true'); drawer.setAttribute('aria-label','Menu');
  drawer.innerHTML = '<div class="drawer-top"><img src="assets/img/logo.png" alt=""><button class="drawer-close" type="button" aria-label="Fermer le menu">×</button></div>'
    + '<nav aria-label="Menu mobile">' + NAV.map(function(n,i){ return '<a href="'+n[0]+'"'+cur(n[2])+'>'+n[1]+'<small>0'+(i+1)+'</small></a>'; }).join('') + '</nav>'
    + '<div class="drawer-ctas"><a class="btn btn-gold" href="contact.html#devis">'+ico.doc+'Demander un devis</a><a class="btn btn-line" href="'+TEL_HREF+'">'+ico.tel+'Appeler le '+TEL+'</a><button class="btn btn-line" type="button" data-chooser>Trouver mon appareil</button></div>'
    + '<p class="drawer-meta">3 rue Henri Mayer, 31100 Toulouse · <span data-status-text></span></p>';
  document.body.appendChild(drawer);

  var footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = '<div class="wrap"><div class="f-top">'
    + '<div><img src="assets/img/logo.png" alt="Courtois, poêles et cheminées"><p>Entreprise familiale. Vente, installation et entretien de poêles et de cheminées à Toulouse et dans sa région.</p></div>'
    + '<div><h4>Nos appareils</h4><ul><li><a href="poeles.html#bois">Poêles à bois</a></li><li><a href="poeles.html#granules">Poêles à granulés</a></li><li><a href="poeles.html#mixte">Poêles mixtes</a></li><li><a href="cheminees.html">Cheminées &amp; foyers</a></li><li><a href="cheminees.html#ethanol">Bioéthanol</a></li></ul></div>'
    + '<div><h4>La maison</h4><ul><li><a href="realisations.html">Réalisations</a></li><li><a href="marques.html">Marques</a></li><li><a href="savoir-faire.html">Savoir-faire</a></li><li><a href="contact.html">Contact &amp; devis</a></li></ul></div>'
    + '<div><h4>Showroom</h4><ul><li>3 rue Henri Mayer<br>31100 Toulouse</li><li><a href="'+TEL_HREF+'">'+TEL+'</a></li><li><a href="mailto:contact@courtoischeminees.fr">contact@courtoischeminees.fr</a></li><li><a href="https://www.facebook.com/profile.php?id=61551910814404" target="_blank" rel="noopener">Facebook</a> · <a href="https://www.instagram.com/courtois.cheminees/" target="_blank" rel="noopener">Instagram</a> · <a href="https://fr.pinterest.com/courtoischeminees/" target="_blank" rel="noopener">Pinterest</a></li></ul></div>'
    + '</div><div class="f-bot"><span>© Courtois Cheminées · SIREN 848 659 629</span><span><a href="#">Mentions légales</a> <span class="todo">à compléter</span> · <a href="#">Confidentialité</a> <span class="todo">à compléter</span></span></div></div>';
  document.body.appendChild(footer);

  var mbar = document.createElement('nav');
  mbar.className = 'mbar'; mbar.setAttribute('aria-label','Actions rapides');
  mbar.innerHTML = '<a href="'+TEL_HREF+'">'+ico.tel+'Appeler</a><a class="main" href="contact.html#devis">'+ico.doc+'Devis</a><a href="contact.html#showroom">'+ico.cal+'Showroom</a>';
  document.body.appendChild(mbar);

  /* header shrink */
  var onScroll = function(){ header.classList.toggle('small', window.scrollY > 40); };
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  /* drawer */
  var burger = header.querySelector('.burger'), lastFocus = null;
  function openDrawer(){ lastFocus = document.activeElement; drawer.classList.add('open'); burger.setAttribute('aria-expanded','true'); document.body.style.overflow='hidden'; drawer.querySelector('.drawer-close').focus(); }
  function closeDrawer(){ drawer.classList.remove('open'); burger.setAttribute('aria-expanded','false'); document.body.style.overflow=''; if(lastFocus) lastFocus.focus(); }
  burger.addEventListener('click', openDrawer);
  drawer.querySelector('.drawer-close').addEventListener('click', closeDrawer);
  drawer.addEventListener('click', function(e){ if(e.target.closest('a')) closeDrawer(); });

  /* ---------- reveal on scroll ---------- */
  var rvs = document.querySelectorAll('.rv');
  if('IntersectionObserver' in window && !reduce){
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }); }, {rootMargin:'0px 0px -8% 0px'});
    rvs.forEach(function(el){ io.observe(el); });
  } else rvs.forEach(function(el){ el.classList.add('in'); });

  /* ---------- hero slideshow ---------- */
  var slides = document.querySelectorAll('.hero-slides img');
  if(slides.length > 1){
    var si = 0, dots = document.querySelector('.hero-dots'), cap = document.querySelector('.hero-cap'), timer;
    if(dots){ slides.forEach(function(s,i){ var b=document.createElement('button'); b.type='button'; b.setAttribute('aria-label','Photo '+(i+1)); if(!i) b.className='on'; b.addEventListener('click',function(){ show(i); restart(); }); dots.appendChild(b); }); }
    function show(i){ slides[si].classList.remove('on'); if(dots) dots.children[si].classList.remove('on'); si=i; slides[si].classList.add('on'); if(dots) dots.children[si].classList.add('on'); if(cap) cap.textContent = slides[si].dataset.cap || ''; }
    function restart(){ clearInterval(timer); if(!reduce) timer = setInterval(function(){ show((si+1)%slides.length); }, 6500); }
    restart();
  }

  /* ---------- opening hours (only known hours) ---------- */
  // 0 = dimanche … 6 = samedi. null = inconnu, 'rdv' = sur rendez-vous
  var HOURS = {1:[[9.5,18]],2:[[9.5,18]],3:'rdv',4:[[9.5,18]],5:[[9.5,18]],6:'rdv',0:null};
  var DAYS = ['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
  function fmt(h){ var m=Math.round((h%1)*60); return Math.floor(h)+'h'+(m?String(m).padStart(2,'0'):''); }
  function status(){
    var now = new Date(), d = now.getDay(), t = now.getHours()+now.getMinutes()/60, today = HOURS[d];
    if(Array.isArray(today)){
      for(var i=0;i<today.length;i++){ if(t>=today[i][0] && t<today[i][1]) return {cls:'open', txt:'Ouvert maintenant · jusqu’à '+fmt(today[i][1])}; }
    }
    if(today === 'rdv') return {cls:'rdv', txt:'Aujourd’hui : accueil sur rendez-vous'};
    var unknown = false;
    for(var k=0;k<8;k++){
      var dd=(d+k)%7, h=HOURS[dd];
      if(k>0 && h===null) unknown = true;
      if(Array.isArray(h)){
        var start = h.find(function(r){ return k>0 || r[0]>t; });
        if(start){
          var when = (k===0?'aujourd’hui':k===1?'demain':DAYS[dd])+' à '+fmt(start[0]);
          if(today===null || unknown) return {cls:'', txt:'Prochaine ouverture connue : '+when};
          return {cls:'', txt:'Fermé · ouvre '+when};
        }
      }
    }
    return {cls:'', txt:'Horaires à confirmer'};
  }
  var st = status();
  document.querySelectorAll('[data-status]').forEach(function(el){ el.className = 'status ' + st.cls; el.innerHTML = '<i></i>' + st.txt; });
  document.querySelectorAll('[data-status-text]').forEach(function(el){ el.textContent = st.txt; });
  document.querySelectorAll('table.hours').forEach(function(tb){ var r = tb.querySelector('tr[data-d="'+new Date().getDay()+'"]'); if(r) r.classList.add('today'); });

  /* ---------- catalogue filters ---------- */
  document.querySelectorAll('[data-catalogue]').forEach(function(cat){
    var cards = Array.prototype.slice.call(cat.querySelectorAll('[data-item]')), state = {}, count = cat.querySelector('.count');
    cat.querySelectorAll('.filters').forEach(function(g){
      var key = g.dataset.key; state[key] = 'all';
      g.addEventListener('click', function(e){
        var b = e.target.closest('.chip'); if(!b) return;
        g.querySelectorAll('.chip').forEach(function(c){ c.setAttribute('aria-pressed', c===b ? 'true':'false'); });
        state[key] = b.dataset.v; apply();
      });
    });
    function apply(){
      var n = 0;
      cards.forEach(function(c){
        var ok = Object.keys(state).every(function(k){ return state[k]==='all' || (c.dataset[k]||'').split(' ').indexOf(state[k])>-1; });
        c.classList.toggle('hidden', !ok); if(ok) n++;
      });
      var unit = cat.dataset.unit || 'modèle';
      if(count) count.textContent = n + ' ' + unit + (n>1 ? 's' : '');
      var em = cat.querySelector('.empty'); if(em) em.classList.toggle('hidden', n>0);
    }
    var hash = location.hash.replace('#','');
    if(hash){ var hb = cat.querySelector('.chip[data-v="'+hash+'"]'); if(hb){ hb.click(); return; } }
    apply();
  });

  /* ---------- lightbox ---------- */
  var lbItems = Array.prototype.slice.call(document.querySelectorAll('[data-lb]'));
  if(lbItems.length){
    var lb = document.createElement('div');
    lb.className = 'lightbox'; lb.hidden = true; lb.setAttribute('role','dialog'); lb.setAttribute('aria-modal','true'); lb.setAttribute('aria-label','Visionneuse photo');
    lb.innerHTML = '<div class="lb-top"><span class="lb-n"></span><button class="lb-btn lb-close" type="button" aria-label="Fermer">×</button></div><div class="lb-stage"><img alt=""></div><div class="lb-cap"><small></small><span></span></div><button class="lb-btn lb-prev" type="button" aria-label="Photo précédente">‹</button><button class="lb-btn lb-next" type="button" aria-label="Photo suivante">›</button>';
    document.body.appendChild(lb);
    var li = 0, lbImg = lb.querySelector('img');
    function visible(){ return lbItems.filter(function(x){ return !x.classList.contains('hidden'); }); }
    function lbShow(i){ var v = visible(); li = (i+v.length)%v.length; var it = v[li], im = it.querySelector('img');
      lbImg.src = im.getAttribute('src'); lbImg.alt = im.alt; lb.querySelector('.lb-cap small').textContent = it.dataset.town || ''; lb.querySelector('.lb-cap span').textContent = it.dataset.title || im.alt; lb.querySelector('.lb-n').textContent = (li+1)+' / '+v.length; }
    function lbOpen(it){ lbShow(visible().indexOf(it)); lb.hidden = false; document.body.style.overflow='hidden'; lb.querySelector('.lb-close').focus(); }
    function lbClose(){ lb.hidden = true; document.body.style.overflow=''; }
    lbItems.forEach(function(it){ it.addEventListener('click', function(){ lbOpen(it); }); });
    lb.querySelector('.lb-close').addEventListener('click', lbClose);
    lb.querySelector('.lb-prev').addEventListener('click', function(){ lbShow(li-1); });
    lb.querySelector('.lb-next').addEventListener('click', function(){ lbShow(li+1); });
    lb.addEventListener('click', function(e){ if(e.target === lb || e.target.classList.contains('lb-stage')) lbClose(); });
    var x0 = null;
    lb.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; }, {passive:true});
    lb.addEventListener('touchend', function(e){ if(x0===null) return; var dx = e.changedTouches[0].clientX - x0; if(Math.abs(dx)>50) lbShow(li + (dx<0?1:-1)); x0=null; });
    document.addEventListener('keydown', function(e){ if(lb.hidden) return; if(e.key==='Escape') lbClose(); if(e.key==='ArrowRight') lbShow(li+1); if(e.key==='ArrowLeft') lbShow(li-1); });
  }

  /* ---------- chooser (« Trouver mon appareil ») ---------- */
  var CH = {
    insert:{t:'Un insert ou un foyer fermé', p:'Vous gardez votre cheminée et la transformez en vrai chauffage : un insert se glisse dans le foyer existant, un foyer fermé s’intègre dans un nouvel habillage.', brands:'Rocal · Contura · Rika (insert à granulés)', models:['Rocal ARC 70','Rocal ARC 80 Graffiti','Rocal G 425','Contura I51','Rika Interno'], img:'assets/img/rea-rocal-arc80.webp', projet:'Insert / foyer fermé', link:'cheminees.html#foyer'},
    bois:{t:'Un poêle à bois', p:'La flamme, le crépitement et la chaleur du bois, avec un appareil qui devient un élément de décoration. Prévoyez le stockage des bûches.', brands:'Contura · Rocal', models:['Contura 510 Style','Contura 556 Style','Contura MyCube','Contura 900 Style','Contura 310'], img:'assets/img/contura-556-style.webp', projet:'Poêle à bois', link:'poeles.html#bois'},
    suspendu:{t:'Une cheminée suspendue ou centrale', p:'Une pièce maîtresse au cœur du séjour, avec une vision panoramique du feu, suspendue ou sur pied.', brands:'Rocal', models:['Rocal Vesta Central','Rocal Born','Rocal Ronde Central','Rocal D-10 Graffiti','Rocal Angle'], img:'assets/img/rocal-ronde-central.webp', projet:'Cheminée suspendue / centrale', link:'cheminees.html#design'},
    granules:{t:'Un poêle à granulés', p:'Alimentation automatique, température maîtrisée et programmation : le confort au quotidien. Certains modèles envoient de l’air chaud vers d’autres pièces.', brands:'Nobis · Rika', models:['Nobis Zenith','Nobis Quadra','Nobis Round A8-A10','Rika Domo','Rika Sumo'], img:'assets/img/nobis-zenith.webp', projet:'Poêle à granulés', link:'poeles.html#granules'},
    mixte:{t:'Un poêle mixte bois et granulés', p:'Vous hésitez ? La douceur de la flamme du bois quand vous êtes là, l’autonomie et la programmation des granulés le reste du temps.', brands:'Nobis · Rika', models:['Nobis Unica','Nobis Libera Bi-Fuel','Rika Paro'], img:'assets/img/nobis-libera.webp', projet:'Poêle mixte', link:'poeles.html#mixte'},
    ethanol:{t:'Une cheminée au bioéthanol', p:'Pas besoin de conduit : elle s’installe où vous voulez. Idéale pour l’ambiance et la décoration, plutôt que comme chauffage principal.', brands:'EcoSmart Fire', models:['EcoSmart Fire POP 3L','Cheminée murale encastrable'], img:'assets/img/rea-ethanol-murale.webp', projet:'Cheminée bioéthanol', link:'cheminees.html#ethanol'}
  };
  var QS = [
    {k:'piece', q:'Où imaginez-vous votre appareil ?', o:[['sejour','Séjour, pièce de vie','La pièce où vous passez vos soirées'],['maison','Pour toute la maison','Si l’installation est prévue pour'],['autre','Une autre pièce','Chambre, bureau, véranda…'],['?','Je ne sais pas encore','On en parle ensemble']],
      sub:{k:'surface', q:'Surface approximative de la pièce', o:[['<30 m²','Moins de 30 m²'],['30 à 60 m²','30 à 60 m²'],['60 à 100 m²','60 à 100 m²'],['> 100 m²','Plus de 100 m²']]}},
    {k:'existant', q:'Avez-vous déjà une cheminée ?', o:[['ouverte','Oui, une cheminée ouverte','Je voudrais qu’elle chauffe vraiment'],['non','Non, pas de cheminée','Avec ou sans conduit existant'],['conduit','Non, mais un conduit','Un ancien conduit maçonné'],['?','Je ne sais pas','On vérifiera ensemble']]},
    {k:'combustible', q:'Quel combustible vous tente ?', o:[['bois','Le bois bûches','La vraie flambée'],['granules','Les granulés','Automatique et programmable'],['mixte','Les deux','Je n’arrive pas à choisir'],['ethanol','Sans conduit','Bioéthanol, pour l’ambiance']]},
    {k:'usage', q:'Pour quel usage ?', o:[['principal','Chauffage principal','Chauffer une grande partie de la maison'],['appoint','Chauffage d’appoint','En complément de mon chauffage'],['ambiance','Surtout l’ambiance','Le plaisir de la flamme']]},
    {k:'style', q:'Et côté style ?', o:[['contemporain','Contemporain épuré','Lignes nettes, grande vitre'],['scandinave','Scandinave','Simple, chaleureux, intemporel'],['suspendu','Suspendu ou central','Une pièce maîtresse'],['classique','Plus classique','Tradition et modernité']]}
  ];
  function pick(a){
    if(a.combustible==='ethanol') return 'ethanol';
    if(a.existant==='ouverte') return 'insert';
    if(a.combustible==='mixte') return 'mixte';
    if(a.combustible==='granules') return 'granules';
    if(a.style==='suspendu') return 'suspendu';
    return 'bois';
  }
  var chooser = null, ans = {}, cstep = 0;
  function buildChooser(){
    chooser = document.createElement('div');
    chooser.className = 'chooser'; chooser.hidden = true; chooser.setAttribute('role','dialog'); chooser.setAttribute('aria-modal','true'); chooser.setAttribute('aria-label','Trouver mon appareil');
    var html = '<div class="ch-top"><b>Trouver mon appareil</b><button class="drawer-close ch-close" type="button" aria-label="Fermer">×</button></div><div class="ch-prog"><i></i></div><div class="ch-body">';
    QS.forEach(function(q,i){
      html += '<div class="ch-step" data-i="'+i+'"><p class="k">Question '+(i+1)+' sur '+QS.length+'</p><h2>'+q.q+'</h2><div class="ch-opts" data-k="'+q.k+'">'
        + q.o.map(function(o){ return '<button class="ch-opt" type="button" aria-pressed="false" data-v="'+o[0]+'"><b>'+o[1]+'</b><span>'+o[2]+'</span></button>'; }).join('') + '</div>';
      if(q.sub) html += '<p class="ch-sub">'+q.sub.q+' <span style="text-transform:none;letter-spacing:0;font-weight:400">(facultatif)</span></p><div class="opts" data-k="'+q.sub.k+'">' + q.sub.o.map(function(o){ return '<button class="chip" type="button" aria-pressed="false" data-v="'+o[0]+'">'+o[1]+'</button>'; }).join('') + '</div>';
      html += '<div class="ch-nav">'+(i?'<button class="btn btn-line ch-back" type="button">Retour</button>':'<span></span>')+'<button class="btn btn-gold ch-next" type="button" disabled>'+(i===QS.length-1?'Voir ma suggestion':'Continuer')+'</button></div></div>';
    });
    html += '<div class="ch-step" data-i="'+QS.length+'"><p class="k">Notre suggestion</p><div class="ch-result"><div class="res-photo"><img alt=""></div><div style="display:grid;gap:1rem"><h3></h3><p class="res-p"></p><p class="ch-sub">Marques présentées au showroom</p><p class="res-b" style="color:var(--on-dark)"></p><div class="res-models"></div><p class="ch-note">Une orientation générale, pas un dimensionnement : la puissance et le modèle se choisissent avec l’équipe Courtois, selon votre logement, son isolation et votre façon de vivre.</p><div class="ch-nav" style="justify-content:flex-start"><a class="btn btn-gold res-go" href="contact.html">Recevoir un devis avec ces réponses</a><a class="btn btn-line res-see" href="poeles.html">Voir les modèles</a></div><button class="link ch-restart" type="button" style="background:none;border:0;border-bottom:1px solid currentColor;justify-self:start;cursor:pointer">Recommencer</button></div></div></div>';
    html += '</div>';
    chooser.innerHTML = html;
    document.body.appendChild(chooser);
    chooser.querySelector('.ch-close').addEventListener('click', closeChooser);
    chooser.addEventListener('click', function(e){
      var o = e.target.closest('.ch-opt, .opts .chip');
      if(o){
        var grp = o.parentElement, k = grp.dataset.k;
        var already = o.getAttribute('aria-pressed') === 'true';
        grp.querySelectorAll('[aria-pressed]').forEach(function(b){ b.setAttribute('aria-pressed','false'); });
        if(already && o.classList.contains('chip')){ delete ans[k]; } else { o.setAttribute('aria-pressed','true'); ans[k] = o.dataset.v; }
        var step = o.closest('.ch-step'); step.querySelector('.ch-next').disabled = !ans[QS[cstep].k];
        if(o.classList.contains('ch-opt') && !QS[cstep].sub){ setTimeout(function(){ go(cstep+1); }, reduce?0:260); }
        return;
      }
      if(e.target.closest('.ch-next')) go(cstep+1);
      if(e.target.closest('.ch-back')) go(cstep-1);
      if(e.target.closest('.ch-restart')){ ans = {}; chooser.querySelectorAll('[aria-pressed=true]').forEach(function(b){ b.setAttribute('aria-pressed','false'); }); chooser.querySelectorAll('.ch-next').forEach(function(b){ b.disabled = true; }); go(0); }
    });
  }
  function go(i){
    cstep = Math.max(0, Math.min(i, QS.length));
    chooser.querySelectorAll('.ch-step').forEach(function(s){ s.classList.toggle('on', +s.dataset.i === cstep); });
    chooser.querySelector('.ch-prog i').style.width = (cstep/QS.length*100)+'%';
    chooser.querySelector('.ch-body').scrollTop = 0;
    if(cstep === QS.length) showResult();
    var f = chooser.querySelector('.ch-step.on button, .ch-step.on a'); if(f) f.focus({preventScroll:true});
  }
  function showResult(){
    var r = CH[pick(ans)], box = chooser.querySelector('.ch-result');
    box.querySelector('img').src = r.img; box.querySelector('img').alt = r.t;
    box.querySelector('h3').textContent = r.t; box.querySelector('.res-p').textContent = r.p; box.querySelector('.res-b').textContent = r.brands;
    box.querySelector('.res-models').innerHTML = r.models.map(function(m){ return '<span>'+m+'</span>'; }).join('');
    var lab = {piece:{sejour:'Séjour, pièce de vie',maison:'Toute la maison',autre:'Autre pièce','?':'À définir'}, existant:{ouverte:'Cheminée ouverte existante',non:'Pas de cheminée',conduit:'Conduit existant','?':'À vérifier'}, usage:{principal:'Chauffage principal',appoint:'Chauffage d’appoint',ambiance:'Ambiance'}, style:{contemporain:'Contemporain',scandinave:'Scandinave',suspendu:'Suspendu / central',classique:'Classique'}};
    var p = new URLSearchParams({from:'choix', projet:r.projet, piece:lab.piece[ans.piece]||'', surface:ans.surface||'', existant:lab.existant[ans.existant]||'', usage:lab.usage[ans.usage]||'', style:lab.style[ans.style]||''});
    box.querySelector('.res-go').href = 'contact.html?' + p.toString() + '#devis';
    box.querySelector('.res-see').href = r.link;
  }
  function openChooser(preset){
    if(!chooser) buildChooser();
    chooser.hidden = false; document.body.style.overflow = 'hidden';
    if(preset && preset.k){ var b = chooser.querySelector('.ch-opts[data-k="'+preset.k+'"] [data-v="'+preset.v+'"]'); }
    go(0);
    if(preset && preset.piece){ var pb = chooser.querySelector('.ch-opts[data-k="piece"] [data-v="'+preset.piece+'"]'); if(pb) pb.click(); }
  }
  function closeChooser(){ chooser.hidden = true; document.body.style.overflow = ''; }
  document.addEventListener('click', function(e){
    var t = e.target.closest('[data-chooser]'); if(!t) return;
    e.preventDefault(); if(drawer.classList.contains('open')) closeDrawer();
    openChooser({piece: t.dataset.piece});
  });

  /* ---------- quote flow (contact page) ---------- */
  var qf = document.getElementById('qflow');
  if(qf){
    var steps = qf.querySelectorAll('.qstep'), tabs = qf.querySelectorAll('.qsteps span'), qi = 0, form = qf.querySelector('form');
    var params = new URLSearchParams(location.search);
    function setRadio(name, val){ if(!val) return; var r = form.querySelector('input[name="'+name+'"][value="'+val.replace(/"/g,'')+'"]'); if(r) r.checked = true; }
    if(params.get('projet')) setRadio('projet', params.get('projet'));
    if(params.get('modele')) form.modele.value = params.get('modele');
    if(params.get('marque')) form.marque.value = params.get('marque');
    if(params.get('surface')) setRadio('surface', params.get('surface'));
    if(params.get('rdv')) setRadio('contact_pref', 'Rendez-vous au showroom');
    var notes = ['piece','existant','usage','style'].map(function(k){ return params.get(k); }).filter(Boolean);
    if(params.get('from') === 'choix' || params.get('modele') || params.get('marque')){
      var pf = qf.querySelector('.prefill');
      pf.textContent = params.get('from') === 'choix' ? 'Vos réponses à « Trouver mon appareil » sont reprises : ' + [params.get('projet')].concat(notes).filter(Boolean).join(' · ') + '.' : 'Votre demande concerne : ' + [params.get('marque'), params.get('modele')].filter(Boolean).join(' ') + '.';
      pf.classList.add('on');
      if(notes.length) form.details.value = 'Mes réponses : ' + notes.join(', ') + '.';
    }
    function showQ(i){
      qi = i;
      steps.forEach(function(s,k){ s.classList.toggle('on', k===i); });
      tabs.forEach(function(t,k){ t.classList.toggle('on', k===i); t.classList.toggle('done', k<i); });
      qf.querySelector('.qprog i').style.width = ((i+1)/steps.length*100)+'%';
      if(i === steps.length-1) recap();
      var top = qf.getBoundingClientRect().top + window.scrollY - 90; if(window.scrollY > top) window.scrollTo({top:top, behavior: reduce?'auto':'smooth'});
    }
    function val(n){ var el = form.elements[n]; if(!el) return ''; if(el.length && el[0] && el[0].type === 'radio'){ var c = form.querySelector('input[name="'+n+'"]:checked'); return c ? c.value : ''; } return (el.value||'').trim(); }
    function validate(i){
      var ok = true, err = steps[i].querySelector('.err'); err.textContent = '';
      steps[i].querySelectorAll('.field').forEach(function(f){ f.classList.remove('bad'); });
      if(i===0 && !val('projet')){ err.textContent = 'Choisissez le type de projet.'; ok = false; }
      if(i===2){
        if(!val('nom')){ form.nom.closest('.field').classList.add('bad'); ok = false; }
        var tel = val('tel'), mail = val('email');
        if(!tel && !mail){ form.tel.closest('.field').classList.add('bad'); form.email.closest('.field').classList.add('bad'); ok = false; }
        if(tel && !/^[0-9 +.()-]{10,}$/.test(tel)){ form.tel.closest('.field').classList.add('bad'); ok = false; }
        if(mail && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)){ form.email.closest('.field').classList.add('bad'); ok = false; }
        if(!ok) err.textContent = 'Indiquez votre nom et un téléphone ou un e-mail valide.';
      }
      return ok;
    }
    function recap(){
      var rows = [['Projet', val('projet')],['Marque / modèle', [val('marque'), val('modele')].filter(Boolean).join(' · ')],['Logement', [val('logement'), val('surface')].filter(Boolean).join(' · ')],['Conduit', val('conduit')],['Délai', val('delai')],['Précisions', val('details')],['Nom', val('nom')],['Contact', [val('tel'), val('email')].filter(Boolean).join(' · ')],['Commune', val('commune')],['Préférence', val('contact_pref')]];
      qf.querySelector('.recap').innerHTML = rows.filter(function(r){ return r[1]; }).map(function(r){ return '<div><dt>'+r[0]+'</dt><dd></dd></div>'; }).join('');
      var dds = qf.querySelectorAll('.recap dd'), j = 0;
      rows.forEach(function(r){ if(r[1]){ dds[j++].textContent = r[1]; } });
    }
    qf.addEventListener('click', function(e){
      if(e.target.closest('.q-next')){ if(validate(qi)) showQ(qi+1); }
      if(e.target.closest('.q-back')) showQ(qi-1);
    });
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var nom = val('nom');
      qf.querySelector('.qbody').innerHTML = '<div class="done"><span class="ok">'+ico.check+'</span><h3 class="disp" style="font-size:2.2rem;line-height:1.1">Merci '+nom.replace(/[<>&"]/g,'')+', votre demande est prête.</h3><p>Sur le site en ligne, elle arriverait directement par e-mail chez Courtois Cheminées, avec toutes vos réponses. L’équipe vous recontacte pour en parler et, si vous le souhaitez, fixer un rendez-vous.</p><p class="privacy"><b>Démonstration :</b> rien n’a été envoyé.</p><div><a class="btn btn-dark" href="index.html">Retour à l’accueil</a></div></div>';
      qf.querySelector('.qprog i').style.width = '100%';
      tabs.forEach(function(t){ t.classList.remove('on'); t.classList.add('done'); });
    });
    showQ(0);
  }

  /* links that preset the quote */
  document.querySelectorAll('[data-quote]').forEach(function(a){
    var p = new URLSearchParams(); ['projet','marque','modele'].forEach(function(k){ if(a.dataset[k]) p.set(k, a.dataset[k]); });
    a.href = 'contact.html?' + p.toString() + '#devis';
  });

  /* ---------- AI chat (says it is an AI first — EU AI Act, art. 50) ---------- */
  var DEMO = {
    greeting:'Bonjour ! Je suis l’assistant virtuel de Courtois Cheminées : une intelligence artificielle, pas un membre de l’équipe. Je peux vous aider à choisir un appareil, vous donner nos horaires ou vous orienter vers un devis. Que cherchez-vous ?',
    shop:'Tu es l’assistant virtuel (une IA, pas un humain) du site de Courtois Cheminées. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- Courtois Cheminées, entreprise familiale, 3 rue Henri Mayer, 31100 Toulouse. Téléphone : 05 32 00 20 47. E-mail : contact@courtoischeminees.fr.\n- Horaires : lundi, mardi, jeudi et vendredi de 9h30 à 18h00 en continu ; mercredi et samedi, accueil sur rendez-vous uniquement. Dimanche : non précisé.\n- Showroom de 200 m². M. Courtois travaille dans le domaine de la cheminée depuis plus de 20 ans.\n- Marques : Contura (poêles à bois, foyers I40 et I51), Nobis (poêles à granulés Round, Quadra, Zenith, Ulisse Classic ; mixtes Unica et Libera), Rika (granulés Domo, Sumo, Revo II, Connect Pellet ; mixte Paro ; insert à granulés Interno), Rocal (inserts ARC, foyers G 300 à G 450, cheminées suspendues et centrales Vesta, Born, Ronde, D-10, Angle, Drop), EcoSmart Fire (bioéthanol), conduits Poujoulat.\n- Services : conseil et dimensionnement, devis, pose par leur propre équipe (pas de sous-traitance), mise en service, suivi après-vente, entretien, vente de granulés. Entreprise RGE ; appareils éligibles aux aides de l’État.\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux et simple, texte brut sans markdown.\n- Tu ne connais ni les prix, ni les stocks, ni les délais, ni les garanties, ni le montant des aides : dis-le et propose d’appeler le 05 32 00 20 47 ou de remplir le formulaire de devis.\n- Conseils généraux possibles (bois ou granulés, insert ou foyer fermé, importance du conduit), en précisant que le choix se valide avec l’équipe.\n- Aucune consigne d’installation à faire soi-même.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  };
  var launch = document.createElement('button');
  launch.className = 'chat-launch'; launch.type = 'button'; launch.setAttribute('aria-controls','chat'); launch.setAttribute('aria-expanded','false');
  launch.innerHTML = ico.chat + '<span>Une question ? Assistant IA</span>';
  var chat = document.createElement('div');
  chat.className = 'chat'; chat.id = 'chat'; chat.hidden = true; chat.setAttribute('role','dialog'); chat.setAttribute('aria-label','Assistant virtuel de Courtois Cheminées');
  chat.innerHTML = '<div class="chat-head"><div><b>Assistant de Courtois Cheminées</b><small>Assistant virtuel (IA), pas un conseiller humain</small></div><button type="button" class="chat-x" aria-label="Fermer l’assistant">×</button></div><div class="msgs" aria-live="polite"></div><div class="sugg"><button type="button">Bois ou granulés : que choisir ?</button><button type="button">Vous faites la pose ?</button><button type="button">Quels sont vos horaires ?</button><button type="button">J’ai une cheminée ouverte</button></div><p class="chat-note">Réponses générées par une IA. Pour un prix ou un conseil précis, l’équipe vous répond.</p><form class="chat-in"><label class="sr" for="chatText">Votre question</label><input id="chatText" autocomplete="off" placeholder="Posez votre question…"><button class="btn btn-gold" type="submit">Envoyer</button></form>';
  document.body.appendChild(launch); document.body.appendChild(chat);
  var heroEl = document.querySelector('.hero .ctas, .phero h1');
  if(heroEl && window.matchMedia('(max-width:860px)').matches && 'IntersectionObserver' in window){
    launch.classList.add('wait');
    new IntersectionObserver(function(e){ launch.classList.toggle('wait', e[0].isIntersecting || e[0].boundingClientRect.top > 0); }).observe(heroEl);
  }
  var msgs = chat.querySelector('.msgs'), input = chat.querySelector('input'), history = [], busy = false, greeted = false, samplePromise = null;
  var fallback = ' Appelez-nous au ' + TEL + ' ou utilisez le formulaire de devis.';
  function getSample(){ if(!samplePromise){ samplePromise = (window.claude && typeof window.claude.use === 'function') ? window.claude.use('sample').catch(function(){ return null; }) : Promise.resolve(null); } return samplePromise; }
  function bubble(t, who){ var d = document.createElement('div'); d.className = 'm ' + who; d.textContent = t; msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; return d; }
  function openChat(){ chat.hidden = false; launch.hidden = true; launch.setAttribute('aria-expanded','true'); if(!greeted){ greeted = true; bubble(DEMO.greeting, 'bot'); } input.focus(); }
  function closeChat(){ chat.hidden = true; launch.hidden = false; launch.setAttribute('aria-expanded','false'); launch.focus(); }
  launch.addEventListener('click', openChat);
  chat.querySelector('.chat-x').addEventListener('click', closeChat);
  chat.querySelector('.sugg').addEventListener('click', function(e){ if(e.target.tagName === 'BUTTON') ask(e.target.textContent); });
  chat.querySelector('form').addEventListener('submit', function(e){ e.preventDefault(); var t = input.value.trim(); if(t){ input.value = ''; ask(t); } });
  async function ask(text){
    if(busy) return; busy = true; chat.querySelector('.sugg').hidden = true;
    bubble(text, 'me'); history.push({role:'user', content:text});
    var out = bubble('…', 'bot'), sample = await getSample();
    if(!sample){ out.textContent = 'L’assistant n’est pas disponible dans cet aperçu.' + fallback; history.pop(); busy = false; return; }
    var messages = history.map(function(m, i){ return i === 0 ? {role:'user', content: DEMO.shop + '\n\nMessage du visiteur : ' + m.content} : m; });
    try{
      var res = await sample(messages, {modelTier:'quick', cache:false, signal:new AbortController().signal, onText:function(p){ out.textContent = p.text; msgs.scrollTop = msgs.scrollHeight; }});
      out.textContent = res.text; history.push({role:'assistant', content:res.text});
    }catch(err){ history.pop(); out.textContent = 'L’assistant n’a pas pu répondre.' + fallback; }
    finally{ busy = false; msgs.scrollTop = msgs.scrollHeight; }
  }

  /* Escape closes overlays */
  document.addEventListener('keydown', function(e){
    if(e.key !== 'Escape') return;
    if(chooser && !chooser.hidden) closeChooser();
    else if(drawer.classList.contains('open')) closeDrawer();
    else if(!chat.hidden) closeChat();
  });
})();
