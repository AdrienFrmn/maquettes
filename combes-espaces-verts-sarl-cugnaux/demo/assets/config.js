window.SITE = {
  name: 'Combes Espaces Verts',
  logo: 'assets/img/logo.png', logoW: 480, logoH: 182,
  tel: '05 61 55 00 50',
  email: 'contact@combes-espaces-verts.fr',
  address: '19 chemin Gaylar, 31270 Cugnaux',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Combes+Espaces+Verts+19+chemin+Gaylar+31270+Cugnaux',
  hours: [null, [[9,12],[14,18]], [[9,12],[14,18]], [[9,12],[14,18]], [[9,12],[14,18]], [[9,12],[14,18]], [[9,12]]],
  hoursText: ['9h – 12h · 14h – 18h','9h – 12h · 14h – 18h','9h – 12h · 14h – 18h','9h – 12h · 14h – 18h','9h – 12h · 14h – 18h','9h – 12h','Fermé'],
  nav: [
    ['index.html','Accueil','home'],
    ['amenagement.html','Création de jardins','amenagement'],
    ['entretien.html','Entretien','entretien'],
    ['elagage.html','Élagage','elagage'],
    ['realisations.html','Avant / après','realisations'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Devis gratuit', short:'Devis', href:'contact.html#form'},
  footerText: 'Jardiniers paysagistes à Cugnaux depuis 1980 : création et entretien de jardins, élagage, abattage et dessouchage, sur Toulouse et sa grande banlieue. Entreprise familiale, membre de l’UNEP.',
  footerCols: [
    ['Nos métiers', [['Création de jardins','amenagement.html'],['Gazon et abords de piscine','amenagement.html#gazon'],['Entretien et contrats','entretien.html'],['Élagage et abattage','elagage.html'],['Dessouchage','elagage.html#dessouchage']]],
    ['Combes', [['La famille Combes','index.html#famille'],['Avant / après','realisations.html'],['Comment ça se passe','amenagement.html#etapes']]]
  ],
  legal: '© Combes Espaces Verts SARL · RCS Toulouse 399 213 529 · 19 chemin Gaylar, 31270 Cugnaux',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez Combes Espaces Verts avec toutes vos réponses. Mathieu Combes vous rappelle pour fixer une visite et établir votre devis gratuit.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Mon jardin en 3 questions',
    target: 'contact.html',
    projetField: 'projet',
    passFields: ['client','jardin'],
    cta: 'Demander mon devis gratuit',
    note: 'Indications générales tirées des informations publiées par Combes Espaces Verts. Le devis se fait après la visite.',
    steps: [
      {k:'projet', short:'Projet', q:'Qu’aimeriez-vous faire ?', o:[
        ['Création','Créer ou refaire mon jardin','Plan, massifs, plantations'],
        ['Gazon','Du gazon','Semis, plaques ou synthétique'],
        ['Piscine','Aménager les abords de la piscine','Plantes, gazon, minéral'],
        ['Entretien','Faire entretenir mon jardin','Ponctuel ou à l’année'],
        ['Élagage','Élaguer ou abattre un arbre','Ou enlever une souche']]},
      {k:'client', short:'Pour', q:'C’est pour…', o:[
        ['particulier','Ma maison','Particulier'],
        ['copro','Une copropriété','Syndic, résidence'],
        ['pro','Une entreprise','Bâtiment industriel, bureaux']]},
      {k:'jardin', short:'Jardin', q:'Votre jardin ?', o:[
        ['ville','Un jardin de ville','Petit ou difficile d’accès'],
        ['moyen','Un jardin de maison','Quelques centaines de m²'],
        ['grand','Un grand terrain','Ou des espaces verts collectifs']]}
    ],
    result: function(a){
      var P = {
        'Création':['La création de votre jardin','Mathieu vient voir le terrain (sol, exposition, pentes, réseaux), puis dessine votre jardin à la main pour que vous voyiez le résultat avant les travaux : massifs, arbustes, haies, murets en pierre sèche, bassins, allées.','amenagement.html'],
        'Gazon':['Votre gazon','Nivellement du terrain, puis semis, gazon en plaques ou gazon synthétique selon l’usage et l’entretien que vous souhaitez.','amenagement.html#gazon'],
        'Piscine':['Les abords de votre piscine','Décoration paysagère autour du bassin : plantes méditerranéennes ou exotiques, gazon, graviers, pas japonais.','amenagement.html#gazon'],
        'Entretien':['L’entretien de votre jardin','Tonte, taille des haies et arbustes selon leur floraison, taille des fruitiers, désherbage, entretien des massifs et enlèvement des déchets verts.','entretien.html'],
        'Élagage':['Votre arbre','Élagage ou remise en forme, abattage et démontage, dessouchage ou rognage de souche, par des grimpeurs confirmés ou avec nacelle.','elagage.html']
      }[a.projet] || ['Votre projet','','index.html'];
      var C = {particulier:'', copro:' Pour une copropriété, nous établissons un contrat d’entretien à l’année avec le syndic.', pro:' Pour une entreprise, contrat d’entretien régulier des espaces verts de vos bâtiments.'}[a.client] || '';
      var J = {ville:' Les jardins de ville et difficiles d’accès font partie de notre quotidien.', moyen:'', grand:''}[a.jardin] || '';
      return {t:P[0], p:P[1] + C + J + ' <br><br><b>Devis gratuit</b> après la visite, et des délais scrupuleusement respectés.', tags:[a.projet, 'Devis gratuit', 'Depuis 1980'], projet:a.projet, link:P[2], linkLabel:'En savoir plus'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de Combes Espaces Verts : une intelligence artificielle, pas un jardinier de l’équipe. Je peux vous renseigner sur la création et l’entretien de jardins, l’élagage, nos horaires, et vous aider à demander un devis gratuit. Quel est votre projet ?',
    sugg: ['Vous faites du gazon en plaques ?','Vous intervenez à Tournefeuille ?','Un contrat d’entretien pour une copro ?','Quels sont vos horaires ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de Combes Espaces Verts. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- Combes Espaces Verts SARL, entreprise familiale de jardiniers paysagistes fondée en 1980 par Adrien Combes ; interlocuteur : Mathieu Combes (directeur de la publication du site). Siège : 19 chemin Gaylar, 31270 Cugnaux. Téléphones : 05 61 55 00 50 (bureau) et 06 60 66 58 55 (Mathieu Combes). E-mail : contact@combes-espaces-verts.fr. Horaires : du lundi au vendredi 9h-12h et 14h-18h, le samedi 9h-12h, fermé le dimanche.\n- 5 jardiniers paysagistes diplômés. Membre de l’UNEP (Les Entreprises du Paysage). Intervient sur Toulouse et sa grande banlieue (Colomiers, Blagnac, Tournefeuille, Cugnaux, Seilh, Brax, Pibrac, Muret, Frouzins, Lacroix-Falgarde, Rouffiac-Tolosan…).\n- Création : conception sur plan dessiné à la main, massifs, plantation d’arbres, arbustes et haies, plantes méditerranéennes et exotiques, bambous, abords de piscines, nivellement, semis de gazon, gazon en plaques, gazon synthétique, murets et bassins en pierre sèche, bordures, graviers, pas japonais, remise en état de jardins.\n- Entretien : ponctuel chez les particuliers ou contrat à l’année (copropriétés, bâtiments industriels, parcs) ; tonte, débroussaillage, taille de haies et arbustes, taille des arbres d’ornement et fruitiers, désherbage, entretien des massifs, enlèvement des déchets verts, jardins de centre-ville ou difficiles d’accès.\n- Élagage, remise en forme, abattage, démontage, dessouchage, rognage de souche, transplantation ; grimpeurs confirmés et travail avec nacelles.\n- Démarche : demande, visite du terrain, devis précis gratuit envoyé par e-mail, plan dessiné, travaux. Délais respectés, propreté des finitions, un seul interlocuteur.\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Aucun prix publié : propose un devis gratuit (05 61 55 00 50 ou page Contact).\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
