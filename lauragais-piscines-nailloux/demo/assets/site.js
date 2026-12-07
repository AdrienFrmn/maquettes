/* Shared demo engine. Each demo sets window.SITE in assets/config.js (loaded first).
   Builds header, drawer, footer, mobile bar, chat; runs reveal, slideshow, live hours,
   filters, lightbox, the sector tool (wizard) and the multi-step quote/booking flow. */
(function(){
  'use strict';
  var S = window.SITE || {};
  var PAGE = document.body.dataset.page || '';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.remove('no-js');
  function esc(t){ return String(t == null ? '' : t).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  var ico = {
    tel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>',
    cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
    check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
    arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };
  window.ICO = ico;
  document.querySelectorAll('[data-ico]').forEach(function(el){ el.insertAdjacentHTML('afterbegin', ico[el.dataset.ico] || ''); });
  function cur(k){ return k === PAGE ? ' aria-current="page"' : ''; }
  var TEL_HREF = S.tel ? 'tel:+33' + S.tel.replace(/\D/g,'').replace(/^0/,'') : '';
  var brandHTML = S.logo
    ? '<img src="'+S.logo+'" alt="'+esc(S.name)+'"'+(S.logoW?' width="'+S.logoW+'" height="'+S.logoH+'"':'')+'>' + (S.wordmark ? '<span class="wordmark">'+S.wordmark+'</span>' : '')
    : '<span class="wordmark">'+(S.wordmark || esc(S.name))+'</span>';

  /* ---------- header, drawer, footer, mobile bar ---------- */
  var header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = '<div class="wrap">'
    + '<a class="brand" href="index.html" aria-label="'+esc(S.name)+', accueil">'+brandHTML+'</a>'
    + '<nav class="nav" aria-label="Navigation principale">' + S.nav.slice(1).map(function(n){ return '<a href="'+n[0]+'"'+cur(n[2])+'>'+n[1]+'</a>'; }).join('') + '</nav>'
    + (S.tel ? '<a class="h-tel" href="'+TEL_HREF+'">'+ico.tel+'<span>'+S.tel+'</span></a>' : '')
    + '<a class="btn btn-main h-cta" href="'+S.cta.href+'">'+S.cta.label+'</a>'
    + '<button class="burger" type="button" aria-expanded="false" aria-controls="drawer"><span aria-hidden="true"><i></i><i></i><i></i></span><b>Menu</b></button>'
    + '</div>';
  var strip = document.querySelector('.demo');
  if(strip) strip.after(header); else document.body.prepend(header);

  var drawer = document.createElement('div');
  drawer.className = 'drawer'; drawer.id = 'drawer';
  drawer.setAttribute('role','dialog'); drawer.setAttribute('aria-modal','true'); drawer.setAttribute('aria-label','Menu');
  drawer.innerHTML = '<div class="drawer-top"><span class="brand">'+brandHTML+'</span><button class="x drawer-close" type="button" aria-label="Fermer le menu">×</button></div>'
    + '<nav aria-label="Menu mobile">' + S.nav.map(function(n,i){ return '<a href="'+n[0]+'"'+cur(n[2])+'><span>'+n[1]+'</span><small>'+String(i+1).padStart(2,'0')+'</small></a>'; }).join('') + '</nav>'
    + '<div class="drawer-ctas"><a class="btn btn-main" href="'+S.cta.href+'">'+ico.doc+S.cta.label+'</a>'
    + (S.tel ? '<a class="btn btn-line" href="'+TEL_HREF+'">'+ico.tel+'Appeler le '+S.tel+'</a>' : '') + '</div>'
    + '<p class="drawer-meta">'+esc(S.address || '')+(S.hours ? ' · <span data-status-text></span>' : '')+'</p>';
  document.body.appendChild(drawer);

  var footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = '<div class="wrap"><div class="f-top">'
    + '<div class="f-id"><span class="brand">'+brandHTML+'</span><p>'+(S.footerText||'')+'</p></div>'
    + (S.footerCols||[]).map(function(c){ return '<div><h4>'+c[0]+'</h4><ul>'+c[1].map(function(l){ return '<li>'+(l[1] ? '<a href="'+l[1]+'">'+l[0]+'</a>' : l[0])+'</li>'; }).join('')+'</ul></div>'; }).join('')
    + '<div><h4>Contact</h4><ul>'+(S.address?'<li>'+esc(S.address)+'</li>':'')+(S.tel?'<li><a href="'+TEL_HREF+'">'+S.tel+'</a></li>':'')+(S.email?'<li><a href="mailto:'+S.email+'">'+S.email+'</a></li>':'')
    + (S.social||[]).map(function(s){ return '<li><a href="'+s[1]+'" target="_blank" rel="noopener">'+s[0]+'</a></li>'; }).join('') + '</ul></div>'
    + '</div><div class="f-bot"><span>'+(S.legal||'')+'</span><span><a href="#">Mentions légales</a> <span class="todo">à compléter</span> · <a href="#">Confidentialité</a> <span class="todo">à compléter</span></span></div></div>';
  document.body.appendChild(footer);

  var mbar = document.createElement('nav');
  mbar.className = 'mbar'; mbar.setAttribute('aria-label','Actions rapides');
  mbar.innerHTML = (S.tel ? '<a href="'+TEL_HREF+'">'+ico.tel+'Appeler</a>' : '')
    + '<a class="main" href="'+S.cta.href+'">'+ico.doc+(S.cta.short||'Devis')+'</a>'
    + (S.mapUrl ? '<a href="'+S.mapUrl+'" target="_blank" rel="noopener">'+ico.pin+'Itinéraire</a>' : '');
  document.body.appendChild(mbar);

  /* reviews placeholder: empty grey outlines, never a rating */
  var star = '<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>';
  document.querySelectorAll('[data-reviews]').forEach(function(box){
    box.classList.add('reviews-ph');
    box.innerHTML = [1,2,3].map(function(){ return '<div class="review-card"><div class="stars" aria-hidden="true">'+star+star+star+star+star+'</div><div class="line"></div><div class="line s"></div><small>Avis Google · à intégrer</small></div>'; }).join('');
  });
  /* hours table from S.hoursText = [lun, mar, mer, jeu, ven, sam, dim]; missing → à compléter */
  document.querySelectorAll('[data-hours-table]').forEach(function(tb){
    var names = ['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'], d = [1,2,3,4,5,6,0], H = S.hoursText || [];
    tb.classList.add('hours');
    tb.innerHTML = '<tbody>' + names.map(function(n,i){ return '<tr data-d="'+d[i]+'"><td>'+n+'</td><td>'+(H[i] || '<span class="todo">à compléter</span>')+'</td></tr>'; }).join('') + '</tbody>';
  });

  document.querySelectorAll('[data-tel]').forEach(function(a){ a.href = TEL_HREF; if(!a.textContent.trim()) a.textContent = S.tel; });
  document.querySelectorAll('[data-map]').forEach(function(a){ a.href = S.mapUrl; a.target = '_blank'; a.rel = 'noopener'; });

  var onScroll = function(){ header.classList.toggle('small', window.scrollY > 40); };
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  var burger = header.querySelector('.burger'), lastFocus = null;
  function openDrawer(){ lastFocus = document.activeElement; drawer.classList.add('open'); burger.setAttribute('aria-expanded','true'); document.body.style.overflow='hidden'; drawer.querySelector('.drawer-close').focus(); }
  function closeDrawer(){ drawer.classList.remove('open'); burger.setAttribute('aria-expanded','false'); document.body.style.overflow=''; if(lastFocus) lastFocus.focus(); }
  burger.addEventListener('click', openDrawer);
  drawer.querySelector('.drawer-close').addEventListener('click', closeDrawer);
  drawer.addEventListener('click', function(e){ if(e.target.closest('a')) closeDrawer(); });

  /* ---------- reveal ---------- */
  var rvs = document.querySelectorAll('.rv');
  if('IntersectionObserver' in window && !reduce){
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }); }, {rootMargin:'0px 0px -8% 0px'});
    rvs.forEach(function(el){ io.observe(el); });
  } else rvs.forEach(function(el){ el.classList.add('in'); });

  /* ---------- slideshow ---------- */
  document.querySelectorAll('[data-slides]').forEach(function(box){
    var slides = box.querySelectorAll('.slide'); if(slides.length < 2) return;
    var si = 0, dots = box.querySelector('.dots'), timer;
    if(dots) slides.forEach(function(s,i){ var b=document.createElement('button'); b.type='button'; b.setAttribute('aria-label','Photo '+(i+1)); if(!i) b.className='on'; b.addEventListener('click',function(){ show(i); restart(); }); dots.appendChild(b); });
    function show(i){ slides[si].classList.remove('on'); if(dots) dots.children[si].classList.remove('on'); si=i; slides[si].classList.add('on'); if(dots) dots.children[si].classList.add('on'); }
    function restart(){ clearInterval(timer); if(!reduce) timer = setInterval(function(){ show((si+1)%slides.length); }, 6000); }
    restart();
  });

  /* ---------- live hours, only from known hours ---------- */
  var DAYS = ['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
  function fmt(h){ var m=Math.round((h%1)*60); return Math.floor(h)+'h'+(m?String(m).padStart(2,'0'):''); }
  function status(H){
    var now = new Date(), d = now.getDay(), t = now.getHours()+now.getMinutes()/60, today = H[d];
    if(Array.isArray(today)) for(var i=0;i<today.length;i++){ if(t>=today[i][0] && t<today[i][1]) return {cls:'open', txt:'Ouvert maintenant · jusqu’à '+fmt(today[i][1])}; }
    var unknown = today === null;
    for(var k=0;k<8;k++){
      var dd=(d+k)%7, h=H[dd];
      if(k>0 && h===null) unknown = true;
      if(Array.isArray(h)){
        var start = h.find(function(r){ return k>0 || r[0]>t; });
        if(start){ var when = (k===0?'aujourd’hui':k===1?'demain':DAYS[dd])+' à '+fmt(start[0]); return {cls:'', txt:(unknown?'Prochaine ouverture connue : ':'Fermé · ouvre ')+when}; }
      }
    }
    return {cls:'', txt:'Horaires à confirmer'};
  }
  if(S.hours){
    var st = status(S.hours);
    document.querySelectorAll('[data-status]').forEach(function(el){ el.className = 'status ' + st.cls; el.innerHTML = '<i></i>' + st.txt; });
    document.querySelectorAll('[data-status-text]').forEach(function(el){ el.textContent = st.txt; });
  } else document.querySelectorAll('[data-status]').forEach(function(el){ el.remove(); });
  document.querySelectorAll('table.hours').forEach(function(tb){ var r = tb.querySelector('tr[data-d="'+new Date().getDay()+'"]'); if(r) r.classList.add('today'); });

  /* ---------- filters ---------- */
  document.querySelectorAll('[data-filter]').forEach(function(box){
    var items = Array.prototype.slice.call(box.querySelectorAll('[data-cat]')), chips = box.querySelectorAll('.chip'), count = box.querySelector('.count');
    function apply(v){
      var n = 0;
      chips.forEach(function(c){ c.setAttribute('aria-pressed', c.dataset.v === v ? 'true' : 'false'); });
      items.forEach(function(it){ var ok = v === 'all' || it.dataset.cat.split(' ').indexOf(v) > -1; it.classList.toggle('hidden', !ok); if(ok) n++; });
      if(count) count.textContent = n + ' ' + (box.dataset.unit || 'photo') + (n>1?'s':'');
    }
    box.addEventListener('click', function(e){ var c = e.target.closest('.chip'); if(c) apply(c.dataset.v); });
    var h = location.hash.replace('#',''); apply(h && box.querySelector('.chip[data-v="'+h+'"]') ? h : 'all');
  });

  /* ---------- before / after sliders: <div data-ba><img (avant)><img (après)></div> ---------- */
  document.querySelectorAll('[data-ba]').forEach(function(box){
    var imgs = box.querySelectorAll('img'); if(imgs.length < 2) return;
    var top = document.createElement('div'); top.className = 'ba-top'; imgs[1].parentNode.insertBefore(top, imgs[1]); top.appendChild(imgs[1]);
    var r = document.createElement('input'); r.type = 'range'; r.min = 0; r.max = 100; r.value = 50; r.className = 'ba-range'; r.setAttribute('aria-label', 'Comparer avant et après');
    var h = document.createElement('span'); h.className = 'ba-handle'; h.setAttribute('aria-hidden','true');
    var la = document.createElement('span'); la.className = 'ba-lab ba-l'; la.textContent = 'Avant';
    var lb = document.createElement('span'); lb.className = 'ba-lab ba-r'; lb.textContent = 'Après';
    box.appendChild(h); box.appendChild(la); box.appendChild(lb); box.appendChild(r);
    function set(v){ top.style.clipPath = 'inset(0 0 0 ' + v + '%)'; h.style.left = v + '%'; }
    r.addEventListener('input', function(){ set(r.value); }); set(50);
  });

  /* ---------- lightbox ---------- */
  var lbItems = Array.prototype.slice.call(document.querySelectorAll('[data-lb]'));
  var lb = null, li = 0;
  if(lbItems.length){
    lb = document.createElement('div');
    lb.className = 'lightbox'; lb.hidden = true; lb.setAttribute('role','dialog'); lb.setAttribute('aria-modal','true'); lb.setAttribute('aria-label','Visionneuse photo');
    lb.innerHTML = '<div class="lb-top"><span class="lb-n"></span><button class="lb-btn lb-close" type="button" aria-label="Fermer">×</button></div><div class="lb-stage"><img alt=""></div><p class="lb-cap"></p><button class="lb-btn lb-prev" type="button" aria-label="Photo précédente">‹</button><button class="lb-btn lb-next" type="button" aria-label="Photo suivante">›</button>';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector('img');
    var visible = function(){ return lbItems.filter(function(x){ return !x.classList.contains('hidden') && !(x.closest('.hidden')); }); };
    var lbShow = function(i){ var v = visible(); li = (i+v.length)%v.length; var it = v[li], im = it.querySelector('img'); lbImg.src = im.currentSrc || im.src; lbImg.alt = im.alt; lb.querySelector('.lb-cap').textContent = it.dataset.title || im.alt; lb.querySelector('.lb-n').textContent = (li+1)+' / '+v.length; };
    var lbOpen = function(it){ lbShow(visible().indexOf(it)); lb.hidden = false; document.body.style.overflow='hidden'; lb.querySelector('.lb-close').focus(); };
    window.lbClose = function(){ lb.hidden = true; document.body.style.overflow=''; };
    lbItems.forEach(function(it){ it.setAttribute('tabindex','0'); it.setAttribute('role','button'); it.addEventListener('click', function(){ lbOpen(it); }); it.addEventListener('keydown', function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); lbOpen(it); } }); });
    lb.querySelector('.lb-close').addEventListener('click', window.lbClose);
    lb.querySelector('.lb-prev').addEventListener('click', function(){ lbShow(li-1); });
    lb.querySelector('.lb-next').addEventListener('click', function(){ lbShow(li+1); });
    lb.addEventListener('click', function(e){ if(e.target === lb || e.target.classList.contains('lb-stage')) window.lbClose(); });
    var x0 = null;
    lb.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; }, {passive:true});
    lb.addEventListener('touchend', function(e){ if(x0===null) return; var dx = e.changedTouches[0].clientX - x0; if(Math.abs(dx)>50) lbShow(li + (dx<0?1:-1)); x0=null; });
    document.addEventListener('keydown', function(e){ if(lb.hidden) return; if(e.key==='ArrowRight') lbShow(li+1); if(e.key==='ArrowLeft') lbShow(li-1); });
  }

  /* ---------- sector tool (wizard) ---------- */
  var T = S.tool, tool = null, ans = {}, ts = 0;
  function buildTool(){
    tool = document.createElement('div');
    tool.className = 'tool'; tool.hidden = true; tool.setAttribute('role','dialog'); tool.setAttribute('aria-modal','true'); tool.setAttribute('aria-label', T.title);
    var h = '<div class="tool-top"><b>'+T.title+'</b><button class="x tool-close" type="button" aria-label="Fermer">×</button></div><div class="tool-prog"><i></i></div><div class="tool-body">';
    T.steps.forEach(function(q,i){
      h += '<div class="tool-step" data-i="'+i+'"><p class="kick">Étape '+(i+1)+' sur '+T.steps.length+'</p><h2>'+q.q+'</h2>'+(q.hint?'<p class="hint">'+q.hint+'</p>':'')
        + (q.text ? '<label class="field"><span>'+q.text+'</span><input type="text" data-k="'+q.k+'" placeholder="'+(q.ph||'')+'"></label>' : '')
        + (q.o ? '<div class="tool-opts" data-k="'+q.k+'">' + q.o.map(function(o){ return '<button class="tool-opt" type="button" aria-pressed="false" data-v="'+esc(o[0])+'"><b>'+o[1]+'</b>'+(o[2]?'<span>'+o[2]+'</span>':'')+'</button>'; }).join('') + '</div>' : '')
        + '<div class="tool-nav">'+(i?'<button class="btn btn-line t-back" type="button">Retour</button>':'<span></span>')+'<button class="btn btn-main t-next" type="button"'+(q.optional||q.text?'':' disabled')+'>'+(i===T.steps.length-1?'Voir ma suggestion':'Continuer')+'</button></div></div>';
    });
    h += '<div class="tool-step" data-i="'+T.steps.length+'"><p class="kick">Notre suggestion</p><div class="tool-result"></div></div></div>';
    tool.innerHTML = h;
    document.body.appendChild(tool);
    tool.querySelector('.tool-close').addEventListener('click', closeTool);
    tool.addEventListener('click', function(e){
      var o = e.target.closest('.tool-opt');
      if(o){
        var grp = o.parentElement, k = grp.dataset.k;
        grp.querySelectorAll('.tool-opt').forEach(function(b){ b.setAttribute('aria-pressed','false'); });
        o.setAttribute('aria-pressed','true'); ans[k] = o.dataset.v;
        o.closest('.tool-step').querySelector('.t-next').disabled = false;
        setTimeout(function(){ go(ts+1); }, reduce?0:240);
        return;
      }
      if(e.target.closest('.t-next')){ tool.querySelectorAll('.tool-step.on input[data-k]').forEach(function(inp){ ans[inp.dataset.k] = inp.value.trim(); }); go(ts+1); }
      if(e.target.closest('.t-back')) go(ts-1);
      if(e.target.closest('.t-restart')){ ans = {}; tool.querySelectorAll('[aria-pressed=true]').forEach(function(b){ b.setAttribute('aria-pressed','false'); }); tool.querySelectorAll('.t-next').forEach(function(b, i){ var q = T.steps[i]; b.disabled = !(q.optional||q.text); }); go(0); }
    });
  }
  function go(i){
    ts = Math.max(0, Math.min(i, T.steps.length));
    tool.querySelectorAll('.tool-step').forEach(function(s){ s.classList.toggle('on', +s.dataset.i === ts); });
    tool.querySelector('.tool-prog i').style.width = (ts/T.steps.length*100)+'%';
    tool.querySelector('.tool-body').scrollTop = 0;
    if(ts === T.steps.length) showResult();
    var f = tool.querySelector('.tool-step.on input, .tool-step.on .tool-opt, .tool-step.on a'); if(f) f.focus({preventScroll:true});
  }
  function label(k, v){ var q = T.steps.find(function(s){ return s.k === k; }); if(!q || !q.o) return v; var o = q.o.find(function(x){ return x[0] === v; }); return o ? o[1].replace(/<[^>]+>/g,'') : v; }
  function showResult(){
    var r = T.result(ans), p = new URLSearchParams({from:'outil'});
    var lines = T.steps.filter(function(q){ return ans[q.k]; }).map(function(q){ return (q.short||q.k)+' : '+label(q.k, ans[q.k]); });
    if(r.projet) p.set(T.projetField || 'projet', r.projet);
    p.set('details', lines.join(' · '));
    (T.passFields||[]).forEach(function(k){ if(ans[k]) p.set(k, ans[k]); });
    if(T.fixed) Object.keys(T.fixed).forEach(function(k){ p.set(k, T.fixed[k]); });
    tool.querySelector('.tool-result').innerHTML =
      (r.img ? '<div class="res-photo"><img src="'+r.img+'" alt=""></div>' : '')
      + '<div class="res-text"><h3>'+r.t+'</h3><p>'+r.p+'</p>'
      + (r.tags ? '<div class="res-tags">'+r.tags.map(function(t){ return '<span>'+t+'</span>'; }).join('')+'</div>' : '')
      + '<p class="res-recap">Vos réponses : '+esc(lines.join(' · '))+'</p>'
      + '<p class="note">'+T.note+'</p>'
      + '<div class="tool-nav start"><a class="btn btn-main" href="'+T.target+'?'+p.toString()+'#form">'+T.cta+'</a>'+(r.link?'<a class="btn btn-line" href="'+r.link+'">'+(r.linkLabel||'En savoir plus')+'</a>':'')+'</div>'
      + '<button class="t-restart linkish" type="button">Recommencer</button></div>';
  }
  function openTool(){ if(!tool) buildTool(); tool.hidden = false; document.body.style.overflow = 'hidden'; go(0); }
  function closeTool(){ tool.hidden = true; document.body.style.overflow = ''; }
  if(T) document.addEventListener('click', function(e){
    var t = e.target.closest('[data-tool]'); if(!t) return; e.preventDefault(); if(drawer.classList.contains('open')) closeDrawer(); openTool();
    if(t.dataset.tool && t.dataset.tool.indexOf('=') > 0){   /* data-tool="key=value[&key2=value2]" preselects answers in order */
      t.dataset.tool.split('&').forEach(function(pair){
        var kv = pair.split('='), b = tool.querySelector('.tool-opts[data-k="'+kv[0]+'"] [data-v="'+kv[1]+'"]');
        if(b) b.click();
      });
    }
  });

  /* ---------- multi-step quote / booking flow ---------- */
  var qf = document.getElementById('qflow');
  if(qf){
    var steps = qf.querySelectorAll('.qstep'), tabs = qf.querySelectorAll('.qsteps li'), qi = 0, form = qf.querySelector('form');
    var params = new URLSearchParams(location.search);
    params.forEach(function(v, k){
      var els = form.querySelectorAll('[name="'+k+'"]'); if(!els.length) return;
      if(els[0].type === 'radio' || els[0].type === 'checkbox'){ els.forEach(function(r){ if(r.value === v) r.checked = true; }); }
      else if(els[0].tagName === 'SELECT'){ Array.prototype.forEach.call(els[0].options, function(o){ if(o.value === v || o.text === v) els[0].value = o.value; }); }
      else els[0].value = v;
    });
    if(params.get('from')){ var pf = qf.querySelector('.prefill'); if(pf){ pf.textContent = (S.prefillText || 'Vos réponses sont reprises ci-dessous. Vérifiez-les et complétez.'); pf.hidden = false; } }
    function val(n){ var els = form.querySelectorAll('[name="'+n+'"]'); if(!els.length) return ''; if(els[0].type==='radio'){ var c = form.querySelector('[name="'+n+'"]:checked'); return c ? c.value : ''; } if(els[0].type==='checkbox'){ return Array.prototype.filter.call(els, function(c){ return c.checked; }).map(function(c){ return c.value; }).join(', '); } return (els[0].value||'').trim(); }
    function showQ(i){
      qi = i;
      steps.forEach(function(s,k){ s.classList.toggle('on', k===i); });
      tabs.forEach(function(t,k){ t.classList.toggle('on', k===i); t.classList.toggle('done', k<i); });
      var pr = qf.querySelector('.qprog i'); if(pr) pr.style.width = ((i+1)/steps.length*100)+'%';
      if(steps[i].hasAttribute('data-recap')) recap();
    }
    function validate(i){
      var s = steps[i], ok = true, err = s.querySelector('.err'); if(err) err.textContent = '';
      s.querySelectorAll('.bad').forEach(function(f){ f.classList.remove('bad'); });
      s.querySelectorAll('[data-req]').forEach(function(f){
        var n = f.dataset.req; if(!val(n)){ f.classList.add('bad'); ok = false; }
      });
      if(s.hasAttribute('data-contact')){
        var tel = val('tel'), mail = val('email');
        var tf = form.querySelector('[name=tel]').closest('.field'), mf = form.querySelector('[name=email]').closest('.field');
        if(!tel && !mail){ tf.classList.add('bad'); mf.classList.add('bad'); ok = false; }
        if(tel && !/^[0-9 +.()-]{10,}$/.test(tel)){ tf.classList.add('bad'); ok = false; }
        if(mail && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)){ mf.classList.add('bad'); ok = false; }
      }
      if(!ok && err) err.textContent = s.dataset.err || 'Merci de compléter les champs indiqués.';
      if(!ok){ var b = s.querySelector('.bad input, .bad select, .bad textarea, .bad'); if(b && b.focus) b.focus(); }
      return ok;
    }
    function recap(){
      var seen = {}, rows = [];
      form.querySelectorAll('[name]').forEach(function(el){
        var n = el.name; if(seen[n]) return; seen[n] = 1;
        var v = val(n); if(!v) return;
        var lab = el.dataset.label || (el.closest('[data-label]') && el.closest('[data-label]').dataset.label) || n;
        rows.push([lab, v]);
      });
      qf.querySelector('.recap').innerHTML = rows.map(function(r){ return '<div><dt>'+esc(r[0])+'</dt><dd>'+esc(r[1])+'</dd></div>'; }).join('');
    }
    qf.addEventListener('click', function(e){
      if(e.target.closest('.q-next')){ if(validate(qi)) showQ(qi+1); }
      if(e.target.closest('.q-back')) showQ(qi-1);
    });
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var nom = val('nom');
      qf.querySelector('.qbody').innerHTML = '<div class="done"><span class="ok">'+ico.check+'</span><h3>Merci '+esc(nom)+', votre demande est prête.</h3><p>'+S.doneText+'</p><p class="privacy"><b>Démonstration :</b> rien n’a été envoyé.</p><a class="btn btn-main" href="index.html">Retour à l’accueil</a></div>';
      var pr = qf.querySelector('.qprog i'); if(pr) pr.style.width = '100%';
      tabs.forEach(function(t){ t.classList.remove('on'); t.classList.add('done'); });
    });
    showQ(0);
  }
  document.querySelectorAll('[data-pre]').forEach(function(a){
    var p = new URLSearchParams(a.dataset.pre); a.href = (a.getAttribute('href') || S.cta.href.split('#')[0]).split('?')[0].split('#')[0] + '?' + p.toString() + '#form';
  });

  /* ---------- AI chat: says it is an AI first (EU AI Act, art. 50) ---------- */
  var launch = document.createElement('button');
  launch.className = 'chat-launch'; launch.type = 'button'; launch.setAttribute('aria-controls','chat'); launch.setAttribute('aria-expanded','false');
  launch.innerHTML = ico.chat + '<span>Une question ? Assistant IA</span>';
  var chat = document.createElement('div');
  chat.className = 'chat'; chat.id = 'chat'; chat.hidden = true; chat.setAttribute('role','dialog'); chat.setAttribute('aria-label','Assistant virtuel de '+S.name);
  chat.innerHTML = '<div class="chat-head"><div><b>Assistant de '+esc(S.name)+'</b><small>Assistant virtuel (IA), pas un conseiller humain</small></div><button type="button" class="x chat-x" aria-label="Fermer l’assistant">×</button></div><div class="msgs" aria-live="polite"></div><div class="sugg">'+(S.chat.sugg||[]).map(function(s){ return '<button type="button">'+s+'</button>'; }).join('')+'</div><p class="chat-note">Réponses générées par une IA. Pour un prix ou un conseil précis, l’équipe vous répond.</p><form class="chat-in"><label class="sr" for="chatText">Votre question</label><input id="chatText" autocomplete="off" placeholder="Posez votre question…"><button class="btn btn-main" type="submit">Envoyer</button></form>';
  document.body.appendChild(launch); document.body.appendChild(chat);
  var heroEl = document.querySelector('.hero h1, .phero h1');
  if(heroEl && window.matchMedia('(max-width:860px)').matches && 'IntersectionObserver' in window){
    launch.classList.add('wait');
    new IntersectionObserver(function(e){ launch.classList.toggle('wait', e[0].isIntersecting || e[0].boundingClientRect.top > 0); }).observe(heroEl);
  }
  var msgs = chat.querySelector('.msgs'), input = chat.querySelector('input'), history = [], busy = false, greeted = false, samplePromise = null;
  var fallback = S.tel ? ' Appelez le ' + S.tel + ' ou utilisez le formulaire.' : ' Utilisez le formulaire de contact.';
  function getSample(){ if(!samplePromise){ samplePromise = (window.claude && typeof window.claude.use === 'function') ? window.claude.use('sample').catch(function(){ return null; }) : Promise.resolve(null); } return samplePromise; }
  function bubble(t, who){ var d = document.createElement('div'); d.className = 'm ' + who; d.textContent = t; msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; return d; }
  function openChat(){ chat.hidden = false; launch.hidden = true; launch.setAttribute('aria-expanded','true'); if(!greeted){ greeted = true; bubble(S.chat.greeting, 'bot'); } input.focus(); }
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
    var messages = history.map(function(m, i){ return i === 0 ? {role:'user', content: S.chat.prompt + '\n\nMessage du visiteur : ' + m.content} : m; });
    try{
      var res = await sample(messages, {modelTier:'quick', cache:false, signal:new AbortController().signal, onText:function(p){ out.textContent = p.text; msgs.scrollTop = msgs.scrollHeight; }});
      out.textContent = res.text; history.push({role:'assistant', content:res.text});
    }catch(err){ history.pop(); out.textContent = 'L’assistant n’a pas pu répondre.' + fallback; }
    finally{ busy = false; msgs.scrollTop = msgs.scrollHeight; }
  }

  document.addEventListener('keydown', function(e){
    if(e.key !== 'Escape') return;
    if(lb && !lb.hidden) window.lbClose();
    else if(tool && !tool.hidden) closeTool();
    else if(drawer.classList.contains('open')) closeDrawer();
    else if(!chat.hidden) closeChat();
  });
})();
