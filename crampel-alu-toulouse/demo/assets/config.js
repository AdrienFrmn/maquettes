window.SITE = {
  name: 'Crampel Alu',
  logo: 'assets/img/logo.jpg', logoW: 400, logoH: 215,
  tel: '05 61 55 22 22',
  email: 'crampelalu31@gmail.com',
  address: '122 avenue Crampel, 31400 Toulouse',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Crampel+Alu+122+avenue+Crampel+31400+Toulouse',
  hours: [null, [[7.5,18]], [[7.5,18]], [[7.5,18]], [[7.5,18]], [[7.5,16]], null],
  hoursText: ['7h30 – 18h','7h30 – 18h','7h30 – 18h','7h30 – 18h','7h30 – 16h','Fermé','Fermé'],
  nav: [
    ['index.html','Accueil','home'],
    ['fenetres.html','Fenêtres','fenetres'],
    ['volets.html','Brise-soleil &amp; volets','volets'],
    ['realisations.html','Réalisations','realisations'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Demander un devis', short:'Devis', href:'contact.html#form'},
  footerText: 'Fenêtres, brise-soleil, volets et persiennes en alu, PVC, bois et mixte, au cœur de Toulouse depuis 1994. 100 % fabrication française, posé par nos poseurs salariés. « Action, Réaction, Efficacité ».',
  footerCols: [
    ['Nos ouvrages', [['Fenêtres bois, PVC, alu, mixte','fenetres.html'],['Brise-soleil','volets.html#brise-soleil'],['Persiennes tourangelles','volets.html#persiennes'],['Volets roulants et battants','volets.html#volets'],['Sur mesure','realisations.html']]],
    ['Crampel Alu', [['L’équipe','index.html#equipe'],['Réalisations','realisations.html'],['Le premier rendez-vous','contact.html#rdv']]]
  ],
  legal: '© Crampel Alu · SARL · SIRET 403 559 750 00027 · 122 avenue Crampel, 31400 Toulouse',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez Crampel Alu avec toutes vos réponses. L’équipe vous rappelle pour fixer le premier rendez-vous.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Ma fenêtre en 3 questions',
    target: 'contact.html',
    projetField: 'projet',
    passFields: ['logement'],
    cta: 'Demander mon devis',
    note: 'Indications générales tirées des informations publiées par Crampel Alu. Le devis se fait après le premier rendez-vous.',
    steps: [
      {k:'projet', short:'Besoin', q:'De quoi avez-vous besoin ?', o:[
        ['Fenêtres','Changer des fenêtres','Ou des portes-fenêtres'],
        ['Brise-soleil','Des brise-soleil','Orientables, contre la chaleur'],
        ['Volets ou persiennes','Des volets ou des persiennes','Roulants, battants, tourangelles'],
        ['Dépannage','Un dépannage ou une motorisation','Volet, crémone, mécanisme'],
        ['Sur mesure','Un agencement sur mesure','Dressing, terrasse, chatière']]},
      {k:'logement', short:'Logement', q:'Votre logement ?', o:[
        ['abf','Centre ancien, secteur protégé','Avis des Architectes des Bâtiments de France'],
        ['copro','Appartement en copropriété','Règlement à respecter'],
        ['maison','Maison','Rénovation ou extension']]},
      {k:'materiau', short:'Matériau', q:'Un matériau en tête ?', o:[
        ['bois','Bois','Traditionnel, idéal en centre ancien'],
        ['mixte','Mixte bois-alu','La plus isolante'],
        ['pvc','PVC','Meilleur rapport qualité-prix'],
        ['alu','Aluminium','Fin, élégant, durable'],
        ['conseil','Je ne sais pas','On vous conseille']]}
    ],
    result: function(a){
      var P = {
        'Fenêtres':['Vos nouvelles fenêtres','Fenêtres et portes-fenêtres isolantes, 100 % fabrication française, posées par nos poseurs salariés. Vos anciennes menuiseries sont reprises et emmenées au tri.','fenetres.html'],
        'Brise-soleil':['Vos brise-soleil','Brise-soleil orientables Baumann Hüppe (Noval ou Protal), en version treuil ou moteur selon le modèle.','volets.html#brise-soleil'],
        'Volets ou persiennes':['Vos volets ou persiennes','Volets roulants, volets battants bois, persiennes fer ou bois, et persiennes tourangelles qui gardent le style toulousain.','volets.html#volets'],
        'Dépannage':['Votre dépannage','Nous assurons le SAV, la motorisation de volets roulants manuels, le remplacement des lames et des crémones usagées.','volets.html#volets'],
        'Sur mesure':['Votre agencement sur mesure','Dressings et étagères en médium, terrasses en bois exotique (cumaru), chatières.','realisations.html']
      }[a.projet] || ['Votre projet','','index.html'];
      var L = {abf:' En secteur protégé, matériau et teinte doivent être validés par les ABF : les persiennes tourangelles et les fenêtres bois sont souvent la bonne réponse.', copro:' En copropriété, le nombre de vantaux, le matériau et la teinte suivent le règlement : apportez-le au rendez-vous.', maison:''}[a.logement] || '';
      var M = {bois:' Le bois, traditionnel et contemporain à la fois.', mixte:' La fenêtre mixte est la plus isolante de notre gamme.', pvc:' La fenêtre PVC Sérénité 70 offre le meilleur rapport qualité-prix.', alu:' L’aluminium, élégant et durable.', conseil:''}[a.materiau] || '';
      return {t:P[0], p:P[1] + L + M + ' <br><br><b>Au premier rendez-vous :</b> nombre de vantaux, matériau, type et épaisseur de vitrage, dimensions et teinte.', tags:[a.projet, 'Fabrication française'], projet:a.projet, link:P[2], linkLabel:'En savoir plus'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de Crampel Alu : une intelligence artificielle, pas un membre de l’équipe. Je peux vous renseigner sur nos fenêtres, brise-soleil, volets et persiennes, nos horaires et vous aider à demander un devis. Quel est votre projet ?',
    sugg: ['Je suis en secteur ABF, c’est possible ?','Vous reprenez les anciennes fenêtres ?','Vous motorisez un volet existant ?','Quels sont vos horaires ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de Crampel Alu. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- Crampel Alu, menuiseries alu, PVC, bois et mixte, 122 avenue Crampel, 31400 Toulouse. Téléphone : 05 61 55 22 22. E-mail : crampelalu31@gmail.com. Horaires : du lundi au jeudi 7h30-18h, le vendredi 7h30-16h.\n- Société créée en 1994 par Philippe Cestan (Cestan Alu), devenue Crampel Alu en novembre 2018, dirigée par Olivier Ponce. Équipe : Olivier (chef d’entreprise), Pierre (pose et SAV), Anthony (technique et commercial), Michelaire (poseur qualifié), Brandon, Théo (poseur en formation). Slogan : « Action, Réaction, Efficacité ».\n- Spécialiste du centre-ville de Toulouse (31000, 31200, 31400, 31500 : Carmes, Capitole, Jean-Jaurès, Jeanne-d’Arc, Esquirol, Busca, Côte Pavée, François-Verdier, Grand-Rond, Chalet).\n- Fenêtres et portes-fenêtres isolantes, brise-soleil (Baumann Hüppe Noval et Protal), persiennes tourangelles, volets roulants (rénovation, traditionnels, monoblocs) et battants, persiennes fer et bois, motorisation de volets existants (type Somfy), remplacement de lames et de crémones, SAV, agencements sur mesure (dressings, terrasses en cumaru, chatières).\n- 100 % fabrication française (fournisseurs dont Atlantem, FPEE, Baie Bleue, Sothoferm, Corrèze Fermeture). Poseurs salariés. Reprise des anciennes menuiseries et transport au tri. Menuiseries éligibles à MaPrimeRénov’ (démarches à faire par le client).\n- Premier rendez-vous pour le devis : nombre de vantaux, matériau (selon copropriété ou ABF), vitrage, dimensions, teinte. Le devis est offert si le projet se concrétise.\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Aucun prix publié : propose un rendez-vous (05 61 55 22 22 ou page Contact).\n- Pour les aides, reste général, précise que ce n’est pas un conseil.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
