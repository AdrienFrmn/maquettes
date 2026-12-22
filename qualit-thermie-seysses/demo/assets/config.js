window.SITE = {
  name: 'Qualit-Thermie',
  logo: 'assets/img/logo.png', logoW: 357, logoH: 67,
  tel: '05 61 56 45 09',
  email: 'contact@qualit-thermie.fr',
  address: '180 chemin de la Commune, 31600 Seysses',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Qualit-Thermie+180+chemin+de+la+Commune+31600+Seysses',
  hours: [null, [[9,12],[14,18]], [[9,12],[14,18]], [[9,12],[14,18]], [[9,12],[14,18]], [[9,12],[14,18]], [[9,12]]],
  hoursText: ['9h – 12h · 14h – 18h','9h – 12h · 14h – 18h','9h – 12h · 14h – 18h','9h – 12h · 14h – 18h','9h – 12h · 14h – 18h','9h – 12h','Fermé'],
  nav: [
    ['index.html','Accueil','home'],
    ['chauffage.html','Chauffage &amp; désembouage','chauffage'],
    ['plomberie.html','Plomberie &amp; fuites','plomberie'],
    ['salle-de-bain.html','Salle de bain','sdb'],
    ['energies.html','Énergies renouvelables','enr'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Demander une intervention', short:'Devis', href:'contact.html#form'},
  footerText: 'Plombier chauffagiste depuis 1996, qualifié Maître Artisan : installation, entretien et dépannage de chauffage, désembouage, plomberie, salles de bain et énergies renouvelables à Seysses, Muret, Frouzins, Villeneuve-Tolosane et Cugnaux.',
  footerCols: [
    ['Nos métiers', [['Entretien de chaudière','chauffage.html'],['Désembouage','chauffage.html#desembouage'],['Dépannage plomberie','plomberie.html'],['Recherche de fuite','plomberie.html#fuites'],['Salle de bain','salle-de-bain.html'],['Énergies renouvelables','energies.html']]],
    ['Qualit-Thermie', [['Maître Artisan','index.html#qualite'],['Zone d’intervention','index.html#zone'],['Horaires','contact.html']]]
  ],
  legal: '© Qualit-Thermie · SIRET 429 398 662 00016 · 180 chemin de la Commune, 31600 Seysses',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez Qualit-Thermie avec toutes vos réponses. L’équipe vous rappelle pour fixer l’intervention.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Mon intervention en 3 questions',
    target: 'contact.html',
    projetField: 'projet',
    passFields: ['energie','urgence'],
    cta: 'Demander mon intervention',
    note: 'Indications générales tirées des informations publiées par Qualit-Thermie. Le diagnostic se fait sur place.',
    steps: [
      {k:'projet', short:'Besoin', q:'Votre besoin ?', o:[
        ['Chauffage','Chaudière, radiateurs','Entretien, dépannage, installation'],
        ['Désembouage','Plancher chauffant ou radiateurs','Chauffe mal ou de façon inégale'],
        ['Plomberie','Fuite, canalisation bouchée','Ballon, robinetterie'],
        ['Salle de bain','Refaire ma salle de bain','Douche à l’italienne, sanitaires'],
        ['Énergies renouvelables','PAC, solaire, granulés','Chauffe-eau thermodynamique']]},
      {k:'energie', short:'Énergie', q:'Vous chauffez avec…', o:[
        ['gaz','Le gaz',''],
        ['fioul','Le fioul',''],
        ['elec','L’électricité',''],
        ['autre','Autre (PAC, bois, solaire)',''],
        ['nsp','Je ne sais pas','']]},
      {k:'urgence', short:'Délai', q:'C’est…', o:[
        ['urgent','Urgent','Panne ou fuite en cours'],
        ['bientot','Dans les prochaines semaines',''],
        ['projet','Un projet','Je me renseigne']]}
    ],
    result: function(a){
      var P = {
        'Chauffage':['Votre chauffage','Entretien de chaudières à gaz toutes marques, installation de chaudière et chauffe-bain, pose de radiateurs, sèche-serviettes et régulations, purge du chauffage, pour toutes les énergies (fioul, gaz, électricité, solaire).','chauffage.html'],
        'Désembouage':['Le désembouage','Qualit-Thermie est spécialiste du désembouage de circuit de chauffage central et de plancher chauffant : l’installation est rincée par le procédé ROPULS pour retrouver un fonctionnement homogène.','chauffage.html#desembouage'],
        'Plomberie':['Votre plomberie','Recherche et réparation de fuite, débouchage, détection et inspection vidéo des canalisations, installation et détartrage de ballon électrique, robinets, mitigeurs et thermostats.','plomberie.html'],
        'Salle de bain':['Votre salle de bain','Baignoire, bac à douche, douche à l’italienne, robinetterie, toilettes, meubles et revêtements murs et sols, avec les plus grandes marques.','salle-de-bain.html'],
        'Énergies renouvelables':['Les énergies renouvelables','Chauffe-eau thermodynamique, chauffe-eau solaire, chaudières à granulés (biomasse), pompes à chaleur air/air, air/eau et eau/eau.','energies.html']
      }[a.projet] || ['Votre besoin','','index.html'];
      var U = {urgent:' Pour une urgence, appelez directement le 05 61 56 45 09 ou le 06 11 32 14 66.', bientot:'', projet:''}[a.urgence] || '';
      return {t:P[0], p:P[1] + U + ' <br><br><b>Maître Artisan</b>, plombier chauffagiste depuis 1996.', tags:[a.projet, 'Seysses & alentours'], projet:a.projet, link:P[2], linkLabel:'En savoir plus'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de Qualit-Thermie : une intelligence artificielle, pas un technicien de l’équipe. Je peux vous renseigner sur le chauffage, le désembouage, la plomberie, les salles de bain, les énergies renouvelables et nos horaires. Que puis-je faire pour vous ?',
    sugg: ['C’est quoi le désembouage ?','Vous entretenez les chaudières gaz ?','Vous venez à Cugnaux ?','Quels sont vos horaires ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de Qualit-Thermie. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- Qualit-Thermie, plombier chauffagiste professionnel depuis 1996, qualifié Maître Artisan. 180 chemin de la Commune, 31600 Seysses. Téléphone 05 61 56 45 09, mobile 06 11 32 14 66, e-mail contact@qualit-thermie.fr. Horaires : du lundi au vendredi 9h-12h et 14h-18h, le samedi 9h-12h. Intervient principalement à Muret, Seysses, Frouzins, Villeneuve-Tolosane, Cugnaux.\n- Chauffage (fioul, gaz, électricité, solaire) : entretien de chaudières à gaz toutes marques, installation de chaudière et chauffe-bain, pose de radiateurs ou sèche-serviettes, régulations, purge. Spécialiste du désembouage de circuit de chauffage central et de plancher chauffant (procédé ROPULS).\n- Plomberie : recherche et réparation de fuite, débouchage, détection et inspection vidéo des canalisations, détection des réseaux par l’extérieur, installation et détartrage de ballon électrique, robinets, thermostats, mitigeurs, appareils sanitaires.\n- Salle de bain : baignoire, bac à douche, douche à l’italienne, robinetterie, évier, toilettes, meubles, revêtements murs et sols.\n- Énergies renouvelables : chauffe-eau thermodynamique, chauffe-eau solaire, chaudières à pellets et granulés, pompes à chaleur air/air, air/eau, eau/eau.\n- Marques citées : Frisquet, Chaffoteaux, ELM Leblanc, Saunier Duval, Viessmann.\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Aucun prix publié : propose un devis (05 61 56 45 09 ou page Contact).\n- En cas d’urgence (fuite, panne), invite à appeler directement.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
