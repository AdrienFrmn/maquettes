window.SITE = {
  name: 'J2M Ouvertures',
  logo: 'assets/img/logo.png', logoW: 240, logoH: 226,
  tel: '05 62 03 14 19',
  email: 'contacts@j2m-ouvertures.fr',
  address: '102 rue de l’Adour, 32160 Plaisance',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=J2M+Ouvertures+102+rue+de+l%27Adour+32160+Plaisance',
  hours: [null, [[9,12.5],[13.75,17]], [[9,12.5],[13.75,17]], [[9,12.5],[13.75,17]], [[9,12.5],[13.75,17]], [[9,12.5],[13.75,17]], null],
  hoursText: ['Fermé','9h – 12h30 · 13h45 – 17h','9h – 12h30 · 13h45 – 17h','9h – 12h30 · 13h45 – 17h','9h – 12h30 · 13h45 – 17h','9h – 12h30 · 13h45 – 17h','Fermé'],
  nav: [
    ['index.html','Accueil','home'],
    ['prestations.html','Nos 9 prestations','prestations'],
    ['realisations.html','Réalisations','realisations'],
    ['entreprise.html','L’entreprise','entreprise'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Devis gratuit', short:'Devis', href:'contact.html#form'},
  footerText: 'Portes, fenêtres, portes-fenêtres, verrières, portes de garage, portails, pergolas, volets, stores et moustiquaires : produits fabriqués en France et posés par notre propre équipe, sans sous-traitance, dans le Gers, les Hautes-Pyrénées, les Pyrénées-Atlantiques et les Landes.',
  footerCols: [
    ['Prestations', [['Portes d’entrée','prestations.html#portes'],['Fenêtres &amp; portes-fenêtres','prestations.html#fenetres'],['Portails &amp; portes de garage','prestations.html#portails'],['Pergolas','prestations.html#pergolas'],['Volets &amp; stores','prestations.html#volets']]],
    ['J2M Ouvertures', [['Réalisations','realisations.html'],['L’entreprise','entreprise.html'],['Contact','contact.html']]]
  ],
  legal: '© J2M Ouvertures · SIRET 890 555 907 00033 · 102 rue de l’Adour, 32160 Plaisance',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez J2M Ouvertures avec toutes vos réponses, pour un devis gratuit et personnalisé.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Mon projet en 3 questions',
    target: 'contact.html',
    projetField: 'projet',
    passFields: ['logement','dept'],
    cta: 'Demander mon devis gratuit',
    note: 'Indications générales tirées des informations publiées par J2M Ouvertures. Le devis se fait après visite.',
    steps: [
      {k:'projet', short:'Projet', q:'Que souhaitez-vous changer ?', o:[
        ['Portes','Porte d’entrée ou intérieure',''],
        ['Fenêtres','Fenêtres, portes-fenêtres','Ou une verrière'],
        ['Portails et portillons','Portail, portillon','Ou une porte de garage'],
        ['Pergolas','Une pergola',''],
        ['Volets battants/ roulants','Volets, stores, moustiquaires','']]},
      {k:'logement', short:'Logement', q:'Pour…', o:[
        ['maison','Une maison',''],
        ['appartement','Un appartement',''],
        ['autre','Un garage, une dépendance','']]},
      {k:'dept', short:'Secteur', q:'Où se situe le chantier ?', o:[
        ['32','Gers (32)',''],
        ['65','Hautes-Pyrénées (65)',''],
        ['64','Pyrénées-Atlantiques (64)','Côte basque comprise'],
        ['40','Landes (40)',''],
        ['autre','Ailleurs','']]}
    ],
    result: function(a){
      var P = {
        'Portes':['Votre porte','Porte d’entrée simple, protectrice ou originale, portes intérieures pour l’isolation ou la déco : plusieurs modèles fabriqués en France, posés par notre équipe.','prestations.html#portes'],
        'Fenêtres':['Vos fenêtres','Oscillo-battantes, baies coulissantes, double vitrage à carreaux, portes-fenêtres alu, PVC ou bois, verrières atelier : sur mesure ou standard.','prestations.html#fenetres'],
        'Portails et portillons':['Votre portail','Portail électrique ou manuel et portillon assorti ; portes de garage basculantes, sectionnelles ou à enroulement, ouverture électrique ou domotique.','prestations.html#portails'],
        'Pergolas':['Votre pergola','Pergola aluminium adossée ou indépendante, à lames orientables ou à store : une pièce de plus dans le jardin.','prestations.html#pergolas'],
        'Volets battants/ roulants':['Vos volets','Volets battants style campagne ou aluminium, volets roulants manuels ou électriques, stores et moustiquaires sur mesure.','prestations.html#volets']
      }[a.projet] || ['Votre projet','','prestations.html'];
      var Z = a.dept === 'autre' ? ' Notre secteur : Gers, Hautes-Pyrénées, Pyrénées-Atlantiques, Landes et côte basque : appelez-nous pour en parler.' : ' Votre secteur fait partie de notre zone d’intervention.';
      return {t:P[0], p:P[1] + Z + ' <br><br>Pose par notre propre équipe, <b>sans sous-traitance</b>, conseil sur les aides et le financement, devis gratuit.', tags:[a.projet === 'Volets battants/ roulants' ? 'Volets' : a.projet, 'Fabriqué en France'], projet:a.projet, link:P[2], linkLabel:'Voir la prestation'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de J2M Ouvertures : une intelligence artificielle, pas un membre de l’équipe. Je peux vous renseigner sur nos portes, fenêtres, portails, pergolas et volets, notre zone et nos horaires. Que puis-je faire pour vous ?',
    sugg: ['Vous intervenez dans les Landes ?','Vous posez des pergolas ?','Quels sont vos horaires ?','Vous sous-traitez la pose ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de J2M Ouvertures. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- J2M Ouvertures, 102 rue de l’Adour, 32160 Plaisance (Gers). Téléphone 05 62 03 14 19, e-mail contacts@j2m-ouvertures.fr. Horaires : du lundi au vendredi, 9h-12h30 et 13h45-17h.\n- Collaborateurs avec plus de 20 ans d’expérience. Pose par notre propre équipe, sans sous-traitance, un interlocuteur privilégié par dossier. Produits fabriqués en France, sur mesure, sous garantie ; suivi de la première visite au nettoyage final. Conseil, pose et financement ; possibilité d’aides à l’isolation ou à l’installation. Devis gratuit et personnalisé.\n- Zone : particuliers des départements 65 (Hautes-Pyrénées), 64 (Pyrénées-Atlantiques), 40 (Landes) et 32 (Gers), et côte basque ; tout type de logement.\n- 9 prestations : portes (entrée, intérieures), fenêtres, portes-fenêtres (alu, PVC, bois, coulissantes, repliables), verrières (métal ou bois), portes de garage (basculante, coulissante, sectionnelle, pliante, enroulement, électrique ou domotique), portails et portillons (électriques ou manuels), pergolas (aluminium, lames orientables ou store), volets battants ou roulants (manuels ou électriques), stores et moustiquaires.\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Prix et montants d’aides : non publiés, propose un devis gratuit (05 62 03 14 19 ou page Contact).\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
