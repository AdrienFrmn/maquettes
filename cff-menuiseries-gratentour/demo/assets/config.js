window.SITE = {
  name: 'CFF Menuiseries',
  wordmark: '<i>CFF</i>Menuiseries',
  tel: '05 62 22 85 06',
  email: 'contact@cff-menuiseries.com',
  address: '28 rue de la Gravette, 31150 Gratentour',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=CFF+Menuiseries+28+rue+de+la+Gravette+31150+Gratentour',
  /* index = getDay() : 0 dimanche … 6 samedi ; null = non publié */
  hours: [null, [[9,12.5],[13.5,18]], [[9,12.5],[13.5,18]], [[9,12.5],[13.5,18]], [[9,12.5],[13.5,18]], [[9,12.5],[13.5,17]], null],
  hoursText: ['9h – 12h30 · 13h30 – 18h','9h – 12h30 · 13h30 – 18h','9h – 12h30 · 13h30 – 18h','9h – 12h30 · 13h30 – 18h','9h – 12h30 · 13h30 – 17h','',''],
  nav: [
    ['index.html','Accueil','home'],
    ['realisations.html','Avant / après','realisations'],
    ['produits.html','Produits','produits'],
    ['guide.html','Guide matériaux','guide'],
    ['contact.html','Showroom &amp; contact','contact']
  ],
  cta: {label:'Devis gratuit', short:'Devis', href:'contact.html#form'},
  footerText: 'Menuiserie et fermeture du bâtiment depuis 2004, neuf et rénovation, poseurs qualifiés RGE. Showroom à Gratentour, nord toulousain. 100 % Occitan.',
  footerCols: [
    ['Produits', [['Fenêtres','produits.html#fenetres'],['Portes d’entrée','produits.html#portes'],['Volets','produits.html#volets'],['Portails et clôtures','produits.html#portails'],['Vérandas et pergolas','produits.html#verandas']]],
    ['CFF Menuiseries', [['Avant / après','realisations.html'],['Guide matériaux','guide.html'],['Aides à la rénovation','guide.html#aides'],['Showroom','contact.html#showroom']]]
  ],
  legal: '© CFF Menuiseries · SIREN 451 447 023 · 28 rue de la Gravette, 31150 Gratentour',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez CFF Menuiseries avec le produit, les dimensions et vos coordonnées. L’équipe vous rappelle pour fixer un rendez-vous au showroom ou chez vous.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis complétez.',
  tool: {
    title: 'Quel matériau pour vos menuiseries ?',
    target: 'contact.html',
    projetField: 'produit',
    cta: 'Demander mon devis',
    note: 'Conseils tirés du guide matériaux de CFF Menuiseries. Le bon choix dépend aussi de votre maison et de votre budget : l’équipe vous conseille au showroom.',
    steps: [
      {k:'produit', short:'Produit', q:'Vous voulez changer…', o:[
        ['Fenêtres','Des fenêtres','Frappe, oscillo-battant, soufflet'],
        ['Baie coulissante','Une baie coulissante','Coulissant, galandage, grandes dimensions'],
        ['Porte d’entrée','Une porte d’entrée','Neuf ou rénovation'],
        ['Volets','Des volets','Roulants, battants, coulissants']]},
      {k:'prio', short:'Priorité', q:'Ce qui compte le plus pour vous ?', o:[
        ['budget','Le budget','La solution la plus économique'],
        ['vitrage','La lumière','De grandes surfaces vitrées, un style moderne'],
        ['bois','La chaleur du bois','Un aspect traditionnel, naturel'],
        ['tout','Le meilleur des deux','Bois dedans, résistance dehors']]},
      {k:'entretien', short:'Entretien', q:'Et l’entretien ?', o:[
        ['aucun','Le moins possible','Un coup d’éponge et c’est tout'],
        ['ok','Ça ne me dérange pas','Un traitement de temps en temps']]}
    ],
    result: function(a){
      var M = {
        PVC: ['Le PVC', ['Le moins cher des matériaux : 60 % du marché français en volume', 'Bonne isolation thermique et acoustique (plusieurs chambres, joints de frappe)', 'Résiste bien aux intempéries, ne rouille pas'], ['Moins adapté aux grands formats', 'Gamme de coloris plus réduite (plaxage ou laquage possibles)']],
        Aluminium: ['L’aluminium', ['Parfait pour les grandes surfaces vitrées et l’architecture moderne', 'Large choix de couleurs, entretien très facile, recyclable', 'Rupture de pont thermique pour l’isolation'], ['Prix équivalent au bois', 'Conduit davantage le chaud et le froid que les autres matériaux']],
        Bois: ['Le bois', ['Esthétique chaleureuse, s’intègre à la plupart des logements', 'Bon isolant, recyclable, issu de forêts gérées durablement', 'Plusieurs essences et couleurs'], ['Au moins 40 % plus cher qu’un modèle PVC', 'Traitement contre l’eau et les insectes environ tous les 5 ans']],
        Mixte: ['Le mixte bois / aluminium', ['Bois à l’intérieur, aluminium à l’extérieur : la chaleur du bois sans son entretien', 'Performance thermique, résistance aux intempéries, large choix de coloris'], ['Le tarif reste l’inconvénient']]
      };
      var k;
      if(a.prio === 'budget') k = 'PVC';
      else if(a.prio === 'vitrage') k = 'Aluminium';
      else if(a.prio === 'bois') k = a.entretien === 'aucun' ? 'Mixte' : 'Bois';
      else k = 'Mixte';
      if(a.produit === 'Baie coulissante' && k === 'PVC') k = 'Aluminium';
      var m = M[k], li = function(x){ return '<li>'+x+'</li>'; };
      var note = (a.produit === 'Baie coulissante' && a.prio === 'budget') ? ' Pour une baie coulissante, le guide de CFF rappelle que le PVC s’adapte mal aux grands formats : l’aluminium est souvent plus indiqué.' : '';
      var pour = {'Fenêtres':'vos fenêtres','Baie coulissante':'votre baie coulissante','Porte d’entrée':'votre porte d’entrée','Volets':'vos volets'}[a.produit] || 'vos menuiseries';
      return {t:m[0] + ' pour ' + pour,
        p:'<span class="res-pc"><b>Les plus</b><ul style="margin:0;padding-left:1.1rem">'+m[1].map(li).join('')+'</ul><b>À savoir</b><ul style="margin:0;padding-left:1.1rem">'+m[2].map(li).join('')+'</ul></span>'+note,
        tags:[a.produit, k], projet:a.produit, link:'guide.html', linkLabel:'Comparer les 4 matériaux'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de CFF Menuiseries : une intelligence artificielle, pas un membre de l’équipe. Je peux vous renseigner sur les produits, les matériaux, le showroom de Gratentour et vous aider à demander un devis. Quel est votre projet ?',
    sugg: ['PVC ou aluminium pour mes fenêtres ?','Le showroom est ouvert le samedi ?','Vous posez des vérandas ?','Êtes-vous RGE ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de CFF Menuiseries. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- CFF Menuiseries, spécialiste de la menuiserie et de la fermeture du bâtiment depuis 2004, neuf et rénovation. Équipe de poseurs qualifiée RGE. 100 % Occitan. Showroom : 28 rue de la Gravette, 31150 Gratentour (nord toulousain). Téléphone : 05 62 22 85 06. E-mail : contact@cff-menuiseries.com.\n- Horaires publiés : du lundi au jeudi 9h-12h30 et 13h30-18h, le vendredi 9h-12h30 et 13h30-17h. Samedi et dimanche : non précisé, invite à appeler.\n- Accompagnement : devis, fourniture, pose, conseils techniques, service satisfaction client. Solutions pour tous les budgets, sur mesure.\n- Produits : fenêtres (aluminium, PVC, bois, mixte ; frappe, oscillo-battant, soufflet, coulissant, galandage, oscillo-coulissant), portes d’entrée (aluminium, PVC, acier, bois, mixte), volets (roulants, battants, coulissants, persiennes ; alu, PVC, bois ; manuels ou motorisés), portes de garage (sectionnelles, basculantes, latérales, enroulables ; alu, acier, PVC), aménagements intérieurs (portes intérieures, placards, séparations de pièce, verrières d’atelier), portails, clôtures, garde-corps et grilles de défense (alu, acier, PVC, ferronnerie), stores intérieurs et extérieurs, brise-soleil orientables, moustiquaires, vérandas et loggias (toiture Thermotop ou vitrée à contrôle solaire), pergolas, domotique (alarmes et caméras connectées, TaHoma switch).\n- Guide matériaux : PVC le moins cher (60 % du marché en volume), bonne isolation, moins adapté aux grands formats ; bois chaleureux et isolant mais au moins 40 % plus cher que le PVC, traitement tous les 5 ans environ ; aluminium idéal pour grandes surfaces vitrées, entretien facile, prix équivalent au bois, conduit plus le chaud et le froid ; mixte bois intérieur / alu extérieur, cumule les avantages, tarif plus élevé.\nRègles :\n- Réponses courtes (80 mots maximum), ton accueillant, texte brut sans markdown.\n- Aucun prix publié : pour un tarif, propose un devis (05 62 22 85 06, page Contact, ou visite au showroom).\n- Pour les aides financières, reste général et renvoie vers l’équipe : ce n’est pas un conseil.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
