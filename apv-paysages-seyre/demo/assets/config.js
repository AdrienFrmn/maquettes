window.SITE = {
  name: 'APV Paysages',
  logo: 'assets/img/logo.png', logoW: 360, logoH: 130,
  tel: '06 86 07 36 08',
  email: 'secretariat.apvpaysages@gmail.com',
  address: '5 lotissement Le Rival, 31560 Seyre',
  hours: null,
  hoursText: null,
  nav: [
    ['index.html','Accueil','home'],
    ['creation.html','Création de jardins','creation'],
    ['entretien.html','Entretien','entretien'],
    ['elagage.html','Élagage &amp; abattage','elagage'],
    ['simulation.html','Simulation 3D','simulation'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Demander un devis', short:'Devis', href:'contact.html#form'},
  footerText: 'Création et entretien de jardins, élagage et abattage, simulation 3D de votre futur jardin. Depuis 2002, dans le Lauragais, à Toulouse et ses environs, pour les particuliers comme pour les professionnels.',
  footerCols: [
    ['Nos activités', [['Création de jardins','creation.html'],['Entretien','entretien.html'],['Crédit d’impôt 50 %','entretien.html#credit'],['Élagage &amp; abattage','elagage.html'],['Simulation 3D','simulation.html']]],
    ['APV Paysages', [['Alexandre Lescure','index.html#gerant'],['Références','index.html#references'],['Facebook','http://www.facebook.com/apvpaysages']]]
  ],
  legal: '© APV Paysages · Alexpace Vert · SIRET 442 915 955 00011 · 31560 Seyre',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez APV Paysages avec toutes vos réponses. Alexandre Lescure vous recontacte pour en parler.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Mon jardin en 3 questions',
    target: 'contact.html',
    projetField: 'projet',
    passFields: ['client','rythme'],
    cta: 'Demander mon devis',
    note: 'Indications générales tirées des informations publiées par APV Paysages. Le devis se fait après échange sur votre projet.',
    steps: [
      {k:'projet', short:'Projet', q:'Qu’aimeriez-vous faire ?', o:[
        ['Création','Créer ou refaire mon jardin','Plantations, gazon, terrasse, massifs'],
        ['Simulation 3D','Voir mon futur jardin avant les travaux','Simulation 3D'],
        ['Entretien','Faire entretenir mon jardin','Tonte, taille, désherbage'],
        ['Élagage','Élaguer ou abattre un arbre','Broyage et évacuation compris']]},
      {k:'client', short:'Pour', q:'Vous êtes…', o:[
        ['particulier','Un particulier','Maison, jardin'],
        ['pro','Une entreprise ou une copropriété','Espaces verts de vos locaux'],
        ['collectivite','Une collectivité','Mairie, espaces publics']]},
      {k:'rythme', short:'Rythme', q:'Plutôt…', o:[
        ['ponctuel','Une intervention ponctuelle',''],
        ['annuel','Un suivi à l’année','Contrat annuel'],
        ['nsp','Je ne sais pas encore','']]}
    ],
    result: function(a){
      var P = {
        'Création':['La création de votre jardin','APV Paysages imagine et réalise des aménagements paysagers sur mesure, esthétiques et fonctionnels : plantations, gazon, terrasse, massifs.','creation.html'],
        'Simulation 3D':['Votre simulation 3D','Avant les travaux, APV Paysages vous montre votre futur jardin en simulation 3D : vous validez le projet en connaissance de cause.','simulation.html'],
        'Entretien':['L’entretien de votre jardin','Tonte, taille de haies et d’arbustes, désherbage manuel, entretien des massifs, nettoyage des allées et terrasses, ramassage de feuilles.','entretien.html'],
        'Élagage':['Votre arbre','Élagage doux, taille d’entretien, abattage d’arbres dangereux ou malades, broyage des branches et évacuation des déchets.','elagage.html']
      }[a.projet] || ['Votre projet','','index.html'];
      var C = (a.client === 'particulier' && a.projet === 'Entretien') ? ' Avec APV Services, l’entretien de votre jardin peut ouvrir droit à un crédit d’impôt de 50 % selon la législation en vigueur.' : ({pro:' Pour les entreprises, nous entretenons les espaces verts de vos locaux.', collectivite:' Les mairies de Seyre et de Nailloux nous font confiance.'}[a.client] || '');
      var R = {annuel:' Entretien ponctuel ou contrat annuel : nous nous adaptons.', ponctuel:'', nsp:''}[a.rythme] || '';
      return {t:P[0], p:P[1] + C + R + ' <br><br><b>Devis sur demande</b>, un seul interlocuteur.', tags:[a.projet, 'Depuis 2002'], projet:a.projet, link:P[2], linkLabel:'En savoir plus'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel d’APV Paysages : une intelligence artificielle, pas un membre de l’équipe. Je peux vous renseigner sur la création et l’entretien de jardins, l’élagage, la simulation 3D ou le crédit d’impôt, et vous aider à demander un devis. Quel est votre projet ?',
    sugg: ['C’est quoi la simulation 3D ?','Le crédit d’impôt de 50 %, ça marche comment ?','Vous intervenez à Toulouse ?','Il faut abattre un arbre malade'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site d’APV Paysages. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- APV Paysages (société Alexpace Vert), créée en 2002 par Alexandre Lescure, gérant, diplômé en aménagement paysager, présent sur les chantiers. Plus de 20 ans d’expérience, un seul interlocuteur, services sur mesure. Adresse : 5 lotissement Le Rival, 31560 Seyre (canton de Nailloux). Intervient dans le Lauragais, à Toulouse et ses environs, pour particuliers et professionnels. Téléphone : 06 86 07 36 08. E-mail : secretariat.apvpaysages@gmail.com. Horaires : non publiés.\n- Création de jardins et aménagement paysager sur mesure : plantations, gazon, terrasse, massifs, enrochement, arrosage intégré, conseils personnalisés.\n- Simulation 3D : APV montre le futur jardin en simulation avant les travaux.\n- Entretien : tonte, taille de haies et d’arbustes, désherbage manuel, entretien des massifs, nettoyage des allées et terrasses, ramassage de feuilles ; ponctuel ou contrat annuel. APV Services (créée en 2017, services à la personne) : crédit d’impôt de 50 % sur les prestations d’entretien éligibles selon la législation en vigueur.\n- Élagage et abattage : élagage doux, taille d’entretien, abattage d’arbres dangereux ou malades, broyage et évacuation des déchets.\n- Références citées : Bouygues Construction, Occitanie Hélicoptère, Pompes funèbres toulousaines, Panda Immobilier Labège, Aqceptance, Chausson Matériaux, La Cité Jardins, mairies de Seyre et Nailloux, Calisto Toulouse, centre commercial L’Autan à Labège.\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Aucun prix publié : propose un devis (06 86 07 36 08 ou page Contact).\n- Pour le crédit d’impôt, reste général et précise que ce n’est pas un conseil fiscal.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
