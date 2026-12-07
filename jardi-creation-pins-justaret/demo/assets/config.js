window.SITE = {
  name: 'Jardi Création',
  logo: 'assets/img/logo.jpg', logoW: 180, logoH: 179,
  wordmark: 'Jardi Création<small>Pépiniériste · Paysagiste</small>',
  tel: '06 09 02 41 94',
  email: 'jardi-creation@hotmail.fr',
  address: '7 impasse du Centaure, 31860 Pins-Justaret',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Jardi+Cr%C3%A9ation+7+impasse+du+Centaure+31860+Pins-Justaret',
  hours: [[[9,12],[14,18]], null, null, null, null, [[9,12],[14,18]], [[9,12],[14,18]]],
  hoursText: ['Pépinière fermée','Pépinière fermée','Pépinière fermée','Pépinière fermée','9h – 12h · 14h – 18h','9h – 12h · 14h – 18h','9h – 12h · 14h – 18h'],
  nav: [
    ['index.html','Accueil','home'],
    ['paysagiste.html','Paysagiste','paysagiste'],
    ['pepiniere.html','Pépinière &amp; produits','pepiniere'],
    ['realisations.html','Réalisations','realisations'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Demander un devis', short:'Devis', href:'contact.html#form'},
  footerText: 'Pépiniériste et paysagiste à Pins-Justaret, à côté de la gare. Pépinière et showroom ouverts du vendredi au dimanche. Particuliers, entreprises et copropriétés.',
  footerCols: [
    ['Paysagiste', [['Massifs et bords de piscine','paysagiste.html#massifs'],['Gazons et prairies','paysagiste.html#gazons'],['Arrosage et éclairage','paysagiste.html#arrosage'],['Élagage, abattage, dessouchage','paysagiste.html#arbres']]],
    ['Pépinière', [['Nos végétaux','pepiniere.html#vegetaux'],['Terre et minéraux','pepiniere.html#vrac'],['Bois et composite','pepiniere.html#bois'],['Poteries et statues','pepiniere.html#deco']]]
  ],
  legal: '© Jardi Création · SIREN 539 874 149 · 7 impasse du Centaure, 31860 Pins-Justaret',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez Jardi Création avec toutes vos réponses. Vous seriez recontacté pour en parler, ou vous pourriez passer à la pépinière le week-end.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Mon jardin en 3 questions',
    target: 'contact.html',
    projetField: 'projet',
    passFields: ['taille'],
    cta: 'Demander mon devis',
    note: 'Indications générales tirées des informations publiées par Jardi Création. Le devis se fait après échange ou visite.',
    steps: [
      {k:'projet', short:'Projet', q:'Quel est votre projet ?', o:[
        ['Bord de piscine','Un bord de piscine','Palmiers, oliviers, gravier, gazon'],
        ['Massif','Un massif ou une entrée','Méditerranéen, niwaki, minéral'],
        ['Gazon','Une pelouse','En plaques, semée, synthétique, prairie fleurie'],
        ['Arbre','Un arbre ou une haie','Taille, élagage, abattage, dessouchage'],
        ['Arrosage ou éclairage','Arrosage ou éclairage','Arrosage automatique, spots LED']]},
      {k:'taille', short:'Surface', q:'Quelle surface environ ?', o:[
        ['petit','Un petit espace','Patio, terrasse, entrée'],
        ['moyen','Un jardin de maison','Quelques centaines de m²'],
        ['grand','Un grand terrain','Parc, copropriété, entreprise']]},
      {k:'aide', short:'Aide', q:'Vous préférez…', o:[
        ['realiser','Qu’on réalise tout','Conception et travaux par l’équipe'],
        ['conseil','Faire moi-même avec conseils','Végétaux et matériaux à la pépinière'],
        ['hesite','Je ne sais pas encore','On en parle ensemble']]}
    ],
    result: function(a){
      var P = {
        'Bord de piscine': ['Votre bord de piscine', 'Aménagement de bords de piscine et de talus : palmiers et oliviers de la pépinière, gravier blanc, gazon en plaques ou synthétique autour du bassin.', 'paysagiste.html#massifs'],
        'Massif': ['Votre massif', 'Création de massifs avec des végétaux de la pépinière (oliviers, graminées, cactus et agaves…) et des minéraux livrés à la tonne ou au m³.', 'paysagiste.html#massifs'],
        'Gazon': ['Votre pelouse', 'Gazon en plaques cultivé 8 mois sur plastique pour garder toutes ses racines, gazon semé (Détente, Rustique, Prestige), synthétique « 0 entretien » ou prairie fleurie.', 'paysagiste.html#gazons'],
        'Arbre': ['Votre arbre ou votre haie', 'Taille de haies, élagage, abattage et dessouchage, et grutage pour les gros sujets.', 'paysagiste.html#arbres'],
        'Arrosage ou éclairage': ['Votre arrosage ou votre éclairage', 'Arrosage automatique Hunter (goutte-à-goutte, tuyères, turbines), installation et dépannage de pompes, spots LED BF Light blancs ou en couleur.', 'paysagiste.html#arrosage']
      }[a.projet] || ['Votre jardin', '', 'paysagiste.html'];
      var t = {petit:'Pour un petit espace, quelques beaux sujets et un paillage minéral suffisent souvent.', moyen:'Pour un jardin de maison, on regarde ensemble l’exposition, l’arrosage et l’entretien.', grand:'Grands terrains, copropriétés et entreprises font partie de nos clients.'}[a.taille] || '';
      var h = {realiser:' On conçoit et on réalise.', conseil:' Venez choisir vos végétaux et matériaux à la pépinière, du vendredi au dimanche : on vous conseille.', hesite:' Le plus simple : passer à la pépinière un week-end, ou demander un rappel.'}[a.aide] || '';
      return {t:P[0], p:P[1] + ' ' + t + h + ' <br><br><b>À préparer :</b> quelques photos du jardin et ses dimensions approximatives.', tags:[a.projet, 'Pépinière ven. → dim.'], projet:a.projet, link:P[2], linkLabel:'Voir la page'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de Jardi Création : une intelligence artificielle, pas un membre de l’équipe. Je peux vous renseigner sur la pépinière, nos horaires, nos services de paysagiste et vous aider à demander un devis. Que puis-je faire pour vous ?',
    sugg: ['La pépinière est ouverte quand ?','C’est quoi votre gazon en plaques ?','Vous livrez la terre végétale ?','Vous faites l’élagage ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de Jardi Création. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- Jardi Création, pépiniériste et paysagiste, plus de 10 ans d’expérience. Pépinière et showroom : 7 impasse du Centaure, 31860 Pins-Justaret (à côté de la gare). Ouverts du vendredi au dimanche, 9h-12h et 14h-18h. Téléphone : 06 09 02 41 94. E-mail : jardi-creation@hotmail.fr.\n- Clients : particuliers, entreprises, copropriétés. Conception, réalisation et entretien de jardins, balcons et terrasses.\n- Services : taille de haies ; élagage, abattage, dessouchage ; grutage de végétaux ; création de massifs ; aménagement de bords de piscine et de talus ; terrassement, allées, drains ; terrasses bois et composite ; gazon semé (Détente, Rustique, Prestige), gazon en plaques, gazon synthétique, prairies fleuries ; arrosage automatique Hunter ; installation et dépannage de pompes ; éclairage LED BF Light (exemple : 30 W consommés pour 200 W d’éclairage).\n- Gazon en plaques : système de fabrication présenté comme unique en France, cultivé 8 mois sur du plastique pour garder tout le système racinaire.\n- Produits : terre végétale et terre végétale enrichie, terreau, paillage bois ; minéraux (galets, sables et graviers de couleur, pierres) à la tonne ou au m³ sur commande, livraison possible ; bois et composite (abris, clôtures, jardinières, pergolas, terrasses, claustras) ; poteries, statues, Moaïs colorés ; barbecue M.FOG en exclusivité.\n- Pépinière : plus de 200 oliviers en stock de toutes tailles, en forme libre ou taillés (transport, grutage et plantation possibles) ; aussi palmiers, palmiers, arbres, fruitiers, arbustes et graminées, grimpantes, agrumes, bambous, plantes de haies, plantes d’ombre, cactus et agaves, tapissantes.\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Aucun prix publié, aucune zone de livraison précise : propose d’appeler le 06 09 02 41 94 ou la page Contact.\n- Pour la disponibilité d’une plante précise, invite à appeler ou passer à la pépinière le week-end.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
