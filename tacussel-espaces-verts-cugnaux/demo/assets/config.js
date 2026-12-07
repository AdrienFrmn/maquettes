window.SITE = {
  name: 'Tacussel Espaces Verts',
  logo: 'assets/img/logo.png', logoW: 450, logoH: 101,
  tel: '06 18 37 24 57',
  email: 'tacusselespacesverts@gmail.com',
  address: '5 rue du Languedoc, 31270 Cugnaux',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Tacussel+Espaces+Verts+5+rue+du+Languedoc+31270+Cugnaux',
  hours: null,
  nav: [
    ['index.html','Accueil','home'],
    ['creation.html','Création','creation'],
    ['entretien.html','Entretien &amp; élagage','entretien'],
    ['realisations.html','Réalisations','realisations'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Devis gratuit', short:'Devis', href:'contact.html#form'},
  footerText: 'Jardinier paysagiste à Cugnaux : création, entretien et élagage de jardins à Toulouse Métropole, sans produits phytosanitaires.',
  footerCols: [
    ['Prestations', [['Création de jardins','creation.html'],['Entretien à l’année','entretien.html'],['Élagage sur cordes','entretien.html#elagage'],['Conseil et coaching','creation.html#coaching']]],
    ['Tacussel Espaces Verts', [['Réalisations','realisations.html'],['Zéro phyto','entretien.html#zero-phyto'],['Saisons au jardin','entretien.html#saisons'],['Devis gratuit','contact.html']]]
  ],
  legal: '© Tacussel Espaces Verts · SARL unipersonnelle au capital de 5 000 € · RCS Toulouse 818 763 740 · Assurance RC pro et décennale Allianz',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez Tacussel Espaces Verts avec toutes vos réponses, sans passer par un formulaire externe. Mathieu vous recontacte pour fixer un rendez-vous et établir le devis.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Mon programme jardin',
    target: 'contact.html',
    projetField: 'projet',
    cta: 'Demander mon devis gratuit',
    note: 'Programme indicatif, établi à partir des prestations publiées par Tacussel Espaces Verts. Le calendrier exact et le devis se décident avec vous, sur place.',
    passFields: ['taille'],
    steps: [
      {k:'besoin', short:'Projet', q:'Votre projet, c’est plutôt…', o:[
        ['creation','Créer ou transformer','Terrasse, clôture, massifs, gazon, arrosage'],
        ['entretien','Entretenir toute l’année','Tonte, taille, gazon, massifs, terrasse bois'],
        ['elagage','Un arbre à élaguer ou abattre','Soin, taille, abattage, accès difficile sur cordes'],
        ['coaching','Le faire moi-même, bien conseillé','Conception et coaching pendant les travaux']]},
      {k:'jardin', short:'Jardin', q:'Qu’y a-t-il surtout dans votre jardin ?', o:[
        ['pelouse','Surtout de la pelouse','Gazon, quelques arbustes'],
        ['haies','Des haies et des massifs','Haies, vivaces, arbustes'],
        ['arbres','De grands arbres','Pins, chênes, fruitiers…'],
        ['tout','Un peu de tout','Pelouse, haies, arbres, terrasse']]},
      {k:'taille', short:'Taille', q:'Et sa taille ?', o:[
        ['Petit jardin','Petit','Jardin de ville, cour, balcon'],
        ['Jardin moyen','Moyen','Jardin de maison individuelle'],
        ['Grand terrain','Grand','Grand terrain, parc, copropriété']]}
    ],
    result: function(a){
      var S = {
        creation: ['Votre projet de création', 'Création', 'creation.html', [
          ['Visite','Rendez-vous sur place, écoute de vos envies et de votre budget, devis personnalisé.'],
          ['Saison','Terrassement, maçonnerie paysagère, terrasse et clôture se font toute l’année hors grosses pluies ; les plantations se placent de préférence à l’automne.'],
          ['Végétaux','Plantes de pépinières locales, adaptées au climat toulousain.'],
          ['Après','L’entretien de la réalisation peut être assuré par la même équipe.']]],
        entretien: ['Votre contrat d’entretien à l’année', 'Entretien', 'entretien.html', [
          ['Printemps','Reprise des tontes, scarification et amendement du gazon, désherbage manuel ou thermique, saturateur sur la terrasse bois.'],
          ['Été','Tontes (en mulching si vous le souhaitez), arrosage intégré vérifié, taille des haies.'],
          ['Automne','Taille des haies et massifs, ramassage, amendements organiques, plantations.'],
          ['Hiver','Taille des arbres et arbustes, débroussaillage, remise en état.']]],
        elagage: ['Votre intervention d’élagage', 'Élagage', 'entretien.html#elagage', [
          ['Diagnostic','Visite pour voir l’arbre, son état et l’accès.'],
          ['Méthode','Taille de formation, soin, réduction ou abattage, en grimpe sur cordes quand l’accès est difficile.'],
          ['Saison','La plupart des tailles se font hors période de pousse ; à voir selon l’essence.'],
          ['Déchets','Évacuation et recyclage des déchets verts à préciser au devis.']]],
        coaching: ['Votre coaching jardin', 'Conseil et coaching', 'creation.html#coaching', [
          ['Conception','On dessine ensemble votre projet : implantation, végétaux, matériaux.'],
          ['Technique','Conseils de pose et d’entretien, au moment où vous en avez besoin.'],
          ['Suivi','Passages pendant vos travaux, selon vos besoins.'],
          ['Tarif','En fonction de vos besoins et attentes, sur devis.']]]
      }[a.besoin || 'entretien'];
      var extra = {pelouse:'Gazon : tonte, scarification, regarnissage ou gazon en plaques.', haies:'Haies et massifs : taille à la cisaille sur demande, paillage, bâchage.', arbres:'Grands arbres : élagage et taille de formation, accès sur cordes.', tout:'Un peu de tout : un seul interlocuteur pour la pelouse, les haies, les arbres et la terrasse.'}[a.jardin] || '';
      var rows = S[3].map(function(r){ return '<span class="r"><b>'+r[0]+'</b><span>'+r[1]+'</span></span>'; }).join('');
      return {t:S[0], p:'<span class="res-season">'+rows+'</span>'+extra+' Sans produits phytosanitaires ni engrais chimiques, et devis modulable selon ce que vous voulez faire vous-même.', tags:[S[1], a.taille || '', 'Zéro phyto'], projet:S[1], link:S[2], linkLabel:'Voir la prestation'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de Tacussel Espaces Verts : une intelligence artificielle, pas Mathieu. Je peux vous présenter les prestations (création, entretien, élagage, coaching) et vous aider à demander un devis gratuit. Que souhaitez-vous faire dans votre jardin ?',
    sugg: ['Vous intervenez à Tournefeuille ?','Faites-vous l’élagage de grands pins ?','Vous utilisez des produits chimiques ?','Comment obtenir un devis ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de Tacussel Espaces Verts. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- Tacussel Espaces Verts, SARL unipersonnelle, jardinier paysagiste, 5 rue du Languedoc, 31270 Cugnaux. Fondateur : Mathieu Tacussel (formé dans de grandes entreprises d’espaces verts de la région, passionné de botanique). Téléphone : 06 18 37 24 57. E-mail : tacusselespacesverts@gmail.com.\n- Zone : secteur de Cugnaux et Toulouse Métropole, et plus loin sur demande.\n- Création : terrassement, engazonnement (semis, gazon en plaques, prairie fleurie), massifs paysagers, plantations (arbres, haies, vivaces), arrosage intégré, bâchage, paillage, clôtures (souple, rigide, bois), maçonnerie paysagère (murets en pierre sèche, soutènement), revêtements de sol (pavage, dallage, béton brossé), structures bois (terrasse, treille, jardinière), aménagement de terrasse et balcon, mur végétalisé, paysagisme d’intérieur, conseil et coaching (tarif selon les besoins).\n- Entretien : contrat à l’année sur mesure, tonte (avec ramassage ou mulching), taille (cisaille sur demande), débroussaillage, élagage (soin aux arbres, taille de formation, abattage, travaux d’accès difficile sur cordes), entretien des gazons et massifs, remise en état de jardins et d’arrosages intégrés, entretien de terrasses bois, peintures extérieures (clôture, portail, muret).\n- Engagements : aucun produit phytosanitaire ni engrais chimique (désherbage thermique ou manuel, amendements organiques), matériaux en majorité produits en France, végétaux de pépinières locales, recyclage des déchets, règles professionnelles de l’Unep, assurance décennale pour les ouvrages maçonnés ou bois. Devis modulables selon ce que le client veut faire lui-même. Devis gratuit.\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Aucun prix n’est publié : pour un tarif, propose un devis gratuit (06 18 37 24 57 ou page Contact).\n- Ne parle pas de crédit d’impôt : ce point est à vérifier avec l’entreprise.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
