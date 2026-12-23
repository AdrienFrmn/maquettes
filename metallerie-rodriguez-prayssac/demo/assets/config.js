window.SITE = {
  name: 'Métallerie Rodriguez',
  logo: 'assets/img/logo.jpg', logoW: 705, logoH: 304,
  tel: '05 65 30 85 39',
  email: 'ferronnerierodriguez@orange.fr',
  address: '2 rue de la Thèze, ZA Rivière de Meymes, 46220 Prayssac',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=M%C3%A9tallerie+Rodriguez+2+rue+de+la+Th%C3%A8ze+46220+Prayssac',
  hours: null,
  hoursText: null,
  nav: [
    ['index.html','Accueil','home'],
    ['ouvrages.html','Nos ouvrages','ouvrages'],
    ['chaudronnerie.html','Chaudronnerie','chaudro'],
    ['atelier.html','L’atelier','atelier'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Votre projet', short:'Projet', href:'contact.html#form'},
  footerText: 'Entreprise familiale de ferronnerie, métallerie et chaudronnerie à Prayssac (Lot) : ouvrages sur mesure en acier, aluminium et inox pour les particuliers, les entreprises et les collectivités. Un savoir-faire transmis de père en fils depuis trois générations.',
  footerCols: [
    ['Ouvrages', [['Portails &amp; clôtures','ouvrages.html#portails'],['Garde-corps &amp; grilles','ouvrages.html#garde-corps'],['Escaliers &amp; mezzanines','ouvrages.html#escaliers'],['Verrières &amp; menuiseries','ouvrages.html#menuiseries'],['Pergolas &amp; terrasses','ouvrages.html#pergolas']]],
    ['Rodriguez', [['Chaudronnerie','chaudronnerie.html'],['L’atelier','atelier.html'],['Contact','contact.html'],['Facebook','https://www.facebook.com/p/Metallerie-Rodriguez-100057638162064/']]]
  ],
  legal: '© Métallerie Rodriguez · SIRET 889 047 403 00015 · 2 rue de la Thèze, ZA Rivière de Meymes, 46220 Prayssac',
  doneText: 'Sur le site en ligne, votre demande arriverait directement à l’atelier Rodriguez avec toutes vos réponses et vos photos, pour une étude et un devis.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Mon ouvrage en 3 questions',
    target: 'contact.html',
    projetField: 'projet',
    passFields: ['matiere','style'],
    cta: 'Décrire mon projet',
    note: 'Indications générales tirées des informations publiées par Métallerie Rodriguez. Chaque ouvrage est étudié et chiffré sur mesure.',
    steps: [
      {k:'projet', short:'Ouvrage', q:'Quel ouvrage imaginez-vous ?', o:[
        ['Portail / clôture','Un portail, une clôture','Portillon, grilles de défense'],
        ['Garde-corps / rampe','Un garde-corps, une rampe','Balcon, mezzanine, escalier'],
        ['Escalier / mezzanine','Un escalier, une mezzanine','Droit, quart tournant, hélicoïdal'],
        ['Verrière / menuiserie','Une verrière, une baie acier','Vérandas, menuiseries métalliques'],
        ['Pergola / terrasse','Une pergola, une terrasse','Marquise, carport, terrasse métallique'],
        ['Chaudronnerie','De la chaudronnerie','Inox, pliage, chais, industrie']]},
      {k:'matiere', short:'Matière', q:'Plutôt quelle matière ?', o:[
        ['acier','L’acier','Brut, thermolaqué ou galvanisé'],
        ['alu','L’aluminium','Léger, sans entretien'],
        ['inox','L’inox','Brillant, en bord de piscine'],
        ['conseil','Je ne sais pas encore','On vous conseille']]},
      {k:'style', short:'Style', q:'Et quel style ?', o:[
        ['contemporain','Contemporain','Lignes droites, sobres'],
        ['forge','Traditionnel, à la forge','Volutes, courbes, pointes'],
        ['mixte','Associé au bois ou au verre',''],
        ['libre','Création libre','Un motif à vous']]}
    ],
    result: function(a){
      var P = {
        'Portail / clôture':['Votre portail','Portails, portillons, clôtures et grilles de défense, du modèle contemporain plein aux volutes forgées, fabriqués sur mesure à l’atelier et posés par l’équipe.','ouvrages.html#portails'],
        'Garde-corps / rampe':['Votre garde-corps','Garde-corps de balcon, de terrasse ou de mezzanine, rampes d’escalier, grilles : acier, alu ou inox, droits ou à motifs.','ouvrages.html#garde-corps'],
        'Escalier / mezzanine':['Votre escalier','Escaliers droits, quart tournant ou hélicoïdaux, marches métal ou bois, mezzanines métalliques : dessinés en DAO/CAO puis fabriqués à l’atelier.','ouvrages.html#escaliers'],
        'Verrière / menuiserie':['Votre verrière','Verrières d’atelier, baies et menuiseries métalliques, vérandas : l’acier associé au verre, pour les maisons en pierre comme pour le neuf.','ouvrages.html#menuiseries'],
        'Pergola / terrasse':['Votre pergola','Pergolas, marquises, carports et terrasses métalliques, avec leurs garde-corps : fabrication et pose.','ouvrages.html#pergolas'],
        'Chaudronnerie':['Votre chaudronnerie','Pliage acier, alu, inox ; plans de travail et cuves inox ; passerelles et aménagements de chais ; pièces sur mesure pour l’agroalimentaire, l’industrie et les collectivités.','chaudronnerie.html']
      }[a.projet] || ['Votre projet','','ouvrages.html'];
      var S = a.style === 'forge' ? ' Les volutes et les courbes sont travaillées à la forge, à l’atelier.' : (a.style === 'mixte' ? ' Nous associons volontiers le métal au bois ou au verre.' : '');
      return {t:P[0], p:P[1] + S + ' <br><br>Conception graphique du projet en <b>DAO/CAO</b> pour le visualiser avant fabrication, finition thermolaquage ou galvanisation par des partenaires professionnels.', tags:[a.projet, 'Sur mesure'], projet:a.projet, link:P[2], linkLabel:'Voir des réalisations'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de Métallerie Rodriguez : une intelligence artificielle, pas un membre de la famille Rodriguez. Je peux vous renseigner sur nos portails, garde-corps, escaliers, verrières, pergolas et travaux de chaudronnerie. Que puis-je faire pour vous ?',
    sugg: ['Vous faites des portails sur mesure ?','Vous travaillez l’inox ?','Vous posez vous-mêmes ?','Où est l’atelier ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de Métallerie Rodriguez. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- Métallerie Rodriguez, entreprise familiale, savoir-faire transmis de père en fils depuis 3 générations. Atelier 2 rue de la Thèze, ZA Rivière de Meymes, 46220 Prayssac (Lot). Téléphones 05 65 30 85 39 et 06 88 74 39 58, e-mail ferronnerierodriguez@orange.fr. Horaires non publiés. Page Facebook avec les dernières réalisations.\n- Réalisations sur mesure en fer, aluminium ou inox pour les particuliers, les entreprises et les collectivités publiques et privées ; pose et finition des ouvrages ; métal associé au bois ou au verre.\n- Ouvrages : menuiseries métalliques, vérandas, verrières, garde-corps, portails, portillons, grilles de défense, escaliers et rampes, appuis de fenêtres, mezzanines, terrasses métalliques, pergolas, marquises, carports, structures métalliques, inox, clôtures.\n- Forge pour volutes et courbes ; conception graphique en DAO/CAO ; finition à l’atelier pour l’intérieur, thermolaquage ou galvanisation par des partenaires.\n- Chaudronnerie : pliage acier, alu, inox ; soudure alu, inox galvanisé, fer ; plans de travail et cuves inox ; aménagements de chais (passerelles, travaux viticoles) ; maintenance ; agroalimentaire, collectivités, industrie.\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Prix et délais : non publiés, propose de décrire le projet (page Contact) ou d’appeler.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
