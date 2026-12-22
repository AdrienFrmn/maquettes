window.SITE = {
  name: 'Les Arts Verts',
  logo: 'assets/img/logo.png', logoW: 279, logoH: 136,
  tel: '05 61 01 50 55',
  email: 'les.arts.verts@wanadoo.fr',
  address: '3 Borde d’Abail, 09600 Laroque-d’Olmes',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Les+Arts+Verts+Laroque+d%27Olmes',
  hours: null,
  nav: [
    ['index.html','Accueil','home'],
    ['jardins.html','Jardins','jardins'],
    ['terrasses-clotures.html','Terrasses &amp; clôtures','terrasses'],
    ['eau.html','Bassins &amp; piscines','eau'],
    ['collectivites.html','Collectivités','publics'],
    ['realisations.html','Réalisations','realisations'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Demander une étude', short:'Devis', href:'contact.html#form'},
  footerText: 'Paysagiste et créateur de jardins depuis plus de 25 ans, membre du réseau Alliance Paysage. Jardins, terrasses, clôtures, bassins, piscines et aménagements publics en Ariège, dans l’Aude et en Haute-Garonne.',
  footerCols: [
    ['Nos savoir-faire', [['Jardins','jardins.html'],['Terrasses &amp; allées','terrasses-clotures.html'],['Clôtures &amp; portails','terrasses-clotures.html#clotures'],['Bassins','eau.html'],['Piscines &amp; spas','eau.html#piscines'],['Collectivités','collectivites.html']]],
    ['Les Arts Verts', [['Réalisations','realisations.html'],['Zone d’intervention','index.html#zone'],['Contact','contact.html']]]
  ],
  legal: '© Les Arts Verts · SIRET 377 743 455 00034 · 3 Borde d’Abail, 09600 Laroque-d’Olmes',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez Les Arts Verts avec toutes vos réponses. L’équipe vous recontacte pour organiser l’étude.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Mon jardin en 3 questions',
    target: 'contact.html',
    projetField: 'projet',
    passFields: ['terrain','envie'],
    cta: 'Demander mon étude',
    note: 'Indications générales tirées des informations publiées par Les Arts Verts. Toutes les réalisations sont faites après étude et devis.',
    steps: [
      {k:'projet', short:'Projet', q:'Votre projet ?', o:[
        ['Jardin','Créer ou transformer un jardin','Plantations, potager, éclairage'],
        ['Terrasse et allées','Terrasse, allées','Pierre, bois, graviers'],
        ['Clôture et portail','Clôture, portail, portillon','Bois, métal, PVC'],
        ['Bassin','Bassin, fontaine, cascade',''],
        ['Piscine et spa','Piscine, spa, protection',''],
        ['Aménagement public','Collectivité ou entreprise','Aire de jeux, cheminement']]},
      {k:'terrain', short:'Terrain', q:'Votre terrain est…', o:[
        ['plat','Plutôt plat',''],
        ['pente','En pente',''],
        ['petit','Un petit espace',''],
        ['grand','Un grand espace','']]},
      {k:'envie', short:'Envie', q:'Plutôt…', o:[
        ['vegetal','Végétal','Massifs, arbustes, potager'],
        ['mineral','Minéral','Pierre, dallage, muret'],
        ['bois','Bois','Terrasse, claustras, abri'],
        ['eau','Eau','Bassin, fontaine'],
        ['tout','Un peu de tout','L’harmonie des matières']]}
    ],
    result: function(a){
      var P = {
        'Jardin':['Votre jardin','Conception et réalisation de A à Z : maçonnerie paysagée, arrosage automatique, éclairage, plantations, carrés de potager, aménagements bois, mobilier de jardin, pergolas et gloriettes.','jardins.html'],
        'Terrasse et allées':['Votre terrasse','Terrasses et allées en pierre, en bois et graviers, ombragées ; allées et accès en dallage, entrées paysagées.','terrasses-clotures.html'],
        'Clôture et portail':['Votre clôture','Clôtures, portails et portillons en bois, métal ou PVC, adaptés à votre usage.','terrasses-clotures.html#clotures'],
        'Bassin':['Votre bassin','Plan d’eau, bassin, fontaine ou cascade : volumes, rocailles, plantes à floraison échelonnée et éclairages, selon votre terrain.','eau.html'],
        'Piscine et spa':['Votre piscine','Piscine traditionnelle ou naturelle, entourée de bois ou de pierre, spa, maison de jardin, clôtures de protection et éclairages.','eau.html#piscines'],
        'Aménagement public':['Votre aménagement','Étude, conception, création et entretien : équipements publics, décor urbain, aires de jeux, clôtures et glissières bois, cheminement béton balayé.','collectivites.html']
      }[a.projet] || ['Votre projet','','index.html'];
      var T = {pente:' Terrain en pente : l’équipe étudie l’aménagement réalisable selon sa configuration.', petit:'', plat:'', grand:''}[a.terrain] || '';
      return {t:P[0], p:P[1] + T + ' <br><br>Intervention en <b>Ariège, Aude et Haute-Garonne</b>, après étude et devis.', tags:[a.projet, 'Étude sur place'], projet:a.projet, link:P[2], linkLabel:'Voir le savoir-faire'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel des Arts Verts : une intelligence artificielle, pas un paysagiste de l’équipe. Je peux vous renseigner sur nos jardins, terrasses, clôtures, bassins, piscines et aménagements publics. Que puis-je faire pour vous ?',
    sugg: ['Vous intervenez à Foix ?','Vous faites les bassins ?','Vous travaillez pour les mairies ?','Comment obtenir un devis ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site des Arts Verts. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- Les Arts Verts, paysagiste et créateur de jardins depuis plus de 25 ans, 3 Borde d’Abail, 09600 Laroque-d’Olmes. Téléphone 05 61 01 50 55, e-mail les.arts.verts@wanadoo.fr. Membre du réseau national Alliance Paysage. Intervient en Ariège, dans l’Aude et en Haute-Garonne. Toutes les réalisations sont faites après étude et devis.\n- Prestations : étude, plan, réalisation ; maçonnerie paysagée ; arrosage automatique ; éclairage de jardin ; bassins, piscine bois ; clôtures et portails (bois, métal, PVC) ; protection de piscines ; allées et accès en dallage ; terrasses (pierre, bois et graviers) ; entrées paysagées ; aménagements bois ; mobilier de jardin ; pergolas, gloriettes ; carrés de potager ; spas.\n- Collectivités et entreprises : équipements publics, décor urbain, aires de jeux, clôture bois, glissière de sécurité bois, cheminement béton balayé, entretien. Références citées : aire de repos des Satrous à Lavelanet, labyrinthe à Mirepoix, jardin médiéval (conception Architecture & Paysage).\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Horaires et prix : non publiés, propose de contacter l’équipe (05 61 01 50 55 ou page Contact).\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
