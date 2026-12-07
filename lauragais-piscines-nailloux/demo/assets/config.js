window.SITE = {
  name: 'Lauragais Piscines',
  logo: 'assets/img/logo.png', logoW: 440, logoH: 242,
  tel: '06 37 77 19 84',
  email: 'lauragais.piscines@gmail.com',
  address: '31560 Nailloux · le Lauragais',
  hours: null,
  hoursText: null,
  nav: [
    ['index.html','Accueil','home'],
    ['liner.html','Liner &amp; rénovation','liner'],
    ['fuites.html','Recherche de fuites','fuites'],
    ['entretien.html','Entretien &amp; saison','entretien'],
    ['projets.html','Nos projets','projets'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Demander un devis', short:'Devis', href:'contact.html#form'},
  footerText: 'Entretien, rénovation et liner : pose de liner, recherche de fuites, ouverture et fermeture de bassin, analyse de l’eau et équipements de piscine, depuis Nailloux, dans tout le Lauragais.',
  footerCols: [
    ['Nos services', [['Pose de liner','liner.html'],['Rénovation de filtration','liner.html#filtration'],['Recherche de fuites','fuites.html'],['Ouverture et fermeture','entretien.html#saison'],['Équipements','entretien.html#equipements']]],
    ['Lauragais Piscines', [['Le visage de Lauragais Piscines','index.html#visage'],['Nos projets','projets.html'],['Facebook','https://www.facebook.com/Lauragais.piscines']]]
  ],
  legal: '© Lauragais Piscines · SIRET 917 911 257 00017 · 31560 Nailloux',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez Lauragais Piscines avec toutes vos réponses. Sylvain vous rappelle pour en parler et fixer un passage.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Ma piscine en 3 questions',
    target: 'contact.html',
    projetField: 'projet',
    passFields: ['bassin','quand'],
    cta: 'Demander mon devis',
    note: 'Indications générales tirées des informations publiées par Lauragais Piscines. Le diagnostic se fait sur place.',
    steps: [
      {k:'projet', short:'Besoin', q:'De quoi votre piscine a-t-elle besoin ?', o:[
        ['Liner','Un liner neuf','Pose ou remplacement'],
        ['Fuite','Je perds de l’eau','Recherche de fuite'],
        ['Saison','Ouvrir ou fermer le bassin','Analyse et traitement de l’eau'],
        ['Réparation','Une panne, une réparation','Filtration, local technique, électricité'],
        ['Équipement','Un nouvel équipement','Volet, couverture, PAC, régulation']]},
      {k:'bassin', short:'Bassin', q:'Votre bassin est…', o:[
        ['liner','Une piscine à liner',''],
        ['autre','Une coque ou du béton',''],
        ['neuf','Un projet de création',''],
        ['nsp','Je ne sais pas','']]},
      {k:'quand', short:'Quand', q:'C’est pour…', o:[
        ['vite','Dès que possible','Le bassin pose problème'],
        ['saison','Avant la saison','Être prêt pour l’été'],
        ['projet','Je me renseigne','Pas d’urgence']]}
    ],
    result: function(a){
      var P = {
        'Liner':['Votre liner','Pose de liner sur du neuf comme sur de l’ancien, avec si besoin le changement des skimmers et la mise en route du bassin.','liner.html'],
        'Fuite':['Votre fuite','Recherche de fuites sur le liner et les tuyaux par système acoustique haute précision, et réparation de fuite dans le local technique.','fuites.html'],
        'Saison':['La saison de votre bassin','Ouverture du bassin au printemps, fermeture et hivernage à l’automne, avec l’analyse et le traitement de l’eau.','entretien.html#saison'],
        'Réparation':['Votre réparation','Entretien et réparation générale, rénovation d’une filtration ancienne, changement du matériel défectueux et dépannage électrique.','entretien.html'],
        'Équipement':['Votre équipement','Volet roulant, couverture d’hivernage, pompe à chaleur adaptée à votre piscine, régulation de pH ou système au sel.','entretien.html#equipements']
      }[a.projet] || ['Votre projet','','index.html'];
      var Q = {vite:' Indiquez la situation dans votre demande : Sylvain vous rappelle.', saison:' Pour être prêt à l’ouverture, mieux vaut s’y prendre tôt.', projet:''}[a.quand] || '';
      return {t:P[0], p:P[1] + Q + ' <br><br><b>Devis sur demande</b>, par téléphone, e-mail ou formulaire.', tags:[a.projet, 'Lauragais'], projet:a.projet, link:P[2], linkLabel:'En savoir plus'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de Lauragais Piscines : une intelligence artificielle, pas Sylvain. Je peux vous renseigner sur la pose de liner, la recherche de fuites, l’ouverture et la fermeture du bassin ou les équipements, et vous aider à demander un devis. Que puis-je faire pour vous ?',
    sugg: ['Mon liner est à changer','Ma piscine perd de l’eau','Vous ouvrez les bassins au printemps ?','Vous venez jusqu’à Revel ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de Lauragais Piscines. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- Lauragais Piscines (entretien, rénovation, liner), à 31560 Nailloux, dirigée par Sylvain Beringuie, plusieurs années d’expérience dans la piscine. Intervient toute l’année à travers le Lauragais, sur du neuf comme sur de l’ancien. Projets publiés à Revel et Nailloux. Téléphone : 06 37 77 19 84. E-mail : lauragais.piscines@gmail.com. Horaires : non publiés. Partenaires cités : SCP France, APE (Aqua Product Europe), Warmpac, Purissimeau.\n- Services : pose de liner ; rénovation technique (changement des skimmers, des liners, modification intégrale de la filtration) ; recherche de fuites sur liner et tuyaux par système acoustique haute précision ; réparation de fuite dans le local ; ouverture et fermeture du bassin, analyse et traitement de l’eau ; entretien et réparation générale ; régulation pH ou système au sel ; dépannage électrique ; rénovation de filtration ancienne et changement de matériel défectueux ; volet roulant et couverture d’hivernage ; pompe à chaleur adaptée à la piscine ; création de piscine (exemple : Revel, création, moquette, liner et mise en route).\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Aucun prix publié : propose un devis (06 37 77 19 84 ou page Contact).\n- Ne donne pas de délai d’intervention : Sylvain confirme lui-même.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
