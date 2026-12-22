window.SITE = {
  name: 'PFE Génie Climatique',
  logo: 'assets/img/logo.jpg', logoW: 250, logoH: 63,
  tel: '05 63 91 26 30',
  email: 'florian@pfe-gc.fr',
  address: '56 route de Molières, 82000 Montauban',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=56+route+de+Moli%C3%A8res+82000+Montauban',
  hours: null,
  nav: [
    ['index.html','Accueil','home'],
    ['installation.html','Installation','installation'],
    ['depannage.html','Dépannage &amp; maintenance','depannage'],
    ['entreprise.html','L’entreprise','entreprise'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Demander un devis', short:'Devis', href:'contact.html#form'},
  footerText: 'Climatisation, pompes à chaleur, chauffage, chauffe-eau thermodynamiques, ventilation et chambres froides : installation, entretien et dépannage à Montauban et dans tout le Tarn-et-Garonne, pour les particuliers et les professionnels.',
  footerCols: [
    ['Installation', [['Climatisation','installation.html#climatisation'],['Pompes à chaleur','installation.html#pac'],['Chauffage','installation.html#chauffage'],['Chauffe-eau thermodynamique','installation.html#cet'],['Ventilation','installation.html#ventilation'],['Chambres froides','installation.html#froid']]],
    ['PFE Génie Climatique', [['Dépannage &amp; maintenance','depannage.html'],['L’entreprise','entreprise.html'],['Contact','contact.html']]]
  ],
  legal: '© PFE Génie Climatique · SIRET 813 932 159 00029 · 56 route de Molières, 82000 Montauban',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez PFE Génie Climatique avec toutes vos réponses, pour un premier échange et un devis.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Mon besoin en 3 questions',
    target: 'contact.html',
    projetField: 'projet',
    passFields: ['client','nature'],
    cta: 'Envoyer ma demande',
    note: 'Indications générales tirées des informations publiées par PFE Génie Climatique. Chaque installation est précédée d’une étude.',
    steps: [
      {k:'projet', short:'Équipement', q:'Votre équipement ?', o:[
        ['Climatisation','Climatisation','Réversible, murale, mobile'],
        ['Pompe à chaleur','Pompe à chaleur',''],
        ['Chauffage','Chauffage','Chaudière, radiateurs, plancher chauffant'],
        ['Chauffe-eau thermodynamique','Chauffe-eau thermodynamique',''],
        ['Ventilation','Ventilation, VMC',''],
        ['Chambre froide','Chambre froide','']]},
      {k:'nature', short:'Besoin', q:'Il s’agit…', o:[
        ['installation','D’une installation',''],
        ['entretien','D’un entretien',''],
        ['depannage','D’un dépannage','']]},
      {k:'client', short:'Pour', q:'Pour…', o:[
        ['particulier','Mon logement',''],
        ['pro','Mon entreprise, commerce, bureaux',''],
        ['autre','Une collectivité, un syndic, une exploitation agricole','']]}
    ],
    result: function(a){
      var P = {
        'Climatisation':['Votre climatisation','Climatisation réversible, murale ou mobile, après une étude des apports solaires, des déperditions, de l’isolation et de l’implantation des unités.','installation.html#climatisation'],
        'Pompe à chaleur':['Votre pompe à chaleur','Une pompe à chaleur peut remplacer une chaudière fioul ou gaz, avec radiateurs ou plancher chauffant. Conseil sur le dimensionnement et les aides possibles.','installation.html#pac'],
        'Chauffage':['Votre chauffage','Chauffage central, radiateur supplémentaire, remplacement ou déplacement de chaudière, plancher chauffant, régulation.','installation.html#chauffage'],
        'Chauffe-eau thermodynamique':['Votre chauffe-eau','Sur air ambiant, air extrait, air extérieur ou hybride : la solution adaptée à vos besoins en eau chaude.','installation.html#cet'],
        'Ventilation':['Votre ventilation','VMC auto ou hygro-réglable, simple ou double flux, ventilation thermodynamique, puits canadien.','installation.html#ventilation'],
        'Chambre froide':['Votre chambre froide','Étude, installation, entretien et diagnostic pour réduire la consommation d’une chambre froide existante.','installation.html#froid']
      }[a.projet] || ['Votre besoin','','installation.html'];
      var N = a.nature === 'depannage' ? ' <br><br>Panne urgente : appelez directement le <b>05 63 91 26 30</b>.' : ' <br><br>Artisan <b>RGE</b>, garantie décennale, intervention dans tout le Tarn-et-Garonne.';
      return {t:P[0], p:P[1] + N, tags:[a.projet, a.client === 'particulier' ? 'Particulier' : 'Professionnel'], projet:a.projet, link:P[2], linkLabel:'En savoir plus'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de PFE Génie Climatique : une intelligence artificielle, pas Florian lui-même. Je peux vous renseigner sur la climatisation, les pompes à chaleur, le chauffage et nos dépannages. Que puis-je faire pour vous ?',
    sugg: ['Vous installez des pompes à chaleur ?','Ma clim ne marche plus','Vous êtes RGE ?','Vous travaillez pour les pros ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de PFE Génie Climatique. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- PFE Génie Climatique, dirigée par Florian Pefourque, plombier climaticien de formation, diplômé en climatisation et en installation de pompes à chaleur. Adresse : 56 route de Molières, 82000 Montauban. Téléphone bureau 05 63 91 26 30, portable 06 07 99 99 14, e-mail florian@pfe-gc.fr.\n- Label RGE (QualiPAC), garantie décennale. Intervient dans tout le Tarn-et-Garonne (Montauban, Moissac, Castelsarrasin, Caussade…).\n- Installation, entretien et dépannage : climatisation (réversible, murale, mobile), pompes à chaleur, chauffage (chauffage central, radiateurs, chaudière, plancher chauffant, régulation), chauffe-eau thermodynamiques (air ambiant, air extrait, air extérieur, hybride), ventilation (VMC auto ou hygro-réglable, simple ou double flux, ventilation thermodynamique, puits canadien), chambres froides.\n- Clients : particuliers et professionnels (entreprises, commerces, commerces alimentaires, bureaux, industries, collectivités, syndics, exploitations agricoles). Dépannage urgent : 05 63 91 26 30.\n- Informe sur les aides possibles (ANAH, crédit d’impôt) selon la réglementation en vigueur.\n- Marques citées sur le site : Atlantic, Carrier, Daikin, Mitsubishi, Toshiba, Embraco, Innotech.\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Horaires, prix et montants d’aides : non publiés, propose un devis (05 63 91 26 30 ou page Contact).\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
