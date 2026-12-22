window.SITE = {
  name: 'Bonnet Charpente',
  logo: 'assets/img/logo.png', logoW: 399, logoH: 200,
  tel: '06 64 23 13 27',
  email: 'bonnet.charpente@hotmail.com',
  address: '2010 chemin du Mas, 32420 Gaujan',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=2010+chemin+du+Mas+32420+Gaujan',
  hours: null,
  nav: [
    ['index.html','Accueil','home'],
    ['charpente.html','Charpente &amp; couverture','charpente'],
    ['escaliers.html','Escaliers','escaliers'],
    ['menuiserie.html','Menuiserie','menuiserie'],
    ['atelier.html','L’atelier','atelier'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Parler de mon projet', short:'Projet', href:'contact.html#form'},
  footerText: 'Charpentier, couvreur et menuisier à Gaujan (Gers) : charpentes traditionnelles, couvertures, escaliers, menuiseries et meubles en bois locaux, étude et plans 3D. Bilingual: English spoken.',
  footerCols: [
    ['Savoir-faire', [['Charpente &amp; couverture','charpente.html'],['Escaliers','escaliers.html'],['Menuiserie &amp; meubles','menuiserie.html'],['Construction écologique','atelier.html#ecologie']]],
    ['Bonnet Charpente', [['L’atelier de Gaujan','atelier.html'],['In English','atelier.html#english'],['Contact','contact.html']]]
  ],
  legal: '© Bonnet Charpente · SIRET 851 239 459 00015 · 2010 chemin du Mas, 32420 Gaujan',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez Bonnet Charpente avec toutes vos réponses, pour un premier échange sur votre projet.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Mon projet bois en 3 questions',
    target: 'contact.html',
    projetField: 'projet',
    passFields: ['chantier','essence'],
    cta: 'Parler de mon projet',
    note: 'Indications générales tirées des informations publiées par Bonnet Charpente. Chaque projet est étudié avec vous.',
    steps: [
      {k:'projet', short:'Ouvrage', q:'Votre projet ?', o:[
        ['Charpente','Charpente','Neuve ou rénovation'],
        ['Couverture','Couverture, zinguerie','Tuiles canal, mécaniques, ardoise, zinc'],
        ['Escalier','Escalier','Droit, quart tournant, débillardé…'],
        ['Menuiserie','Porte, persiennes, plafond','Intérieur ou extérieur'],
        ['Meuble ou aménagement','Meuble, cuisine, dressing','Bois massif']]},
      {k:'chantier', short:'Chantier', q:'Il s’agit…', o:[
        ['neuf','D’une construction neuve',''],
        ['renovation','D’une rénovation',''],
        ['ancien','De reproduire un ouvrage ancien','']]},
      {k:'essence', short:'Essence', q:'Une essence en tête ?', o:[
        ['chene','Chêne',''],
        ['frene','Frêne',''],
        ['douglas','Douglas',''],
        ['chataignier','Châtaignier',''],
        ['nsp','À voir ensemble','']]}
    ],
    result: function(a){
      var P = {
        'Charpente':['Votre charpente','Charpentes traditionnelles de petite et moyenne ampleur, essentiellement en douglas mais aussi en chêne : conception, taille et levage. Réemploi possible d’anciennes pièces en rénovation.','charpente.html'],
        'Couverture':['Votre couverture','Toutes les couvertures courantes de la région, tuiles canal ou mécaniques, ardoise, zinc et zinguerie, jusqu’à la mise hors d’eau.','charpente.html#couverture'],
        'Escalier':['Votre escalier','Tous types d’escaliers en bois, du plus simple au plus élaboré, fabriqués à l’atelier de Gaujan en essences locales : frêne, chêne, hêtre, sapin.','escaliers.html'],
        'Menuiserie':['Votre menuiserie','Portes d’entrée neuves ou en rénovation, reproduction d’anciens modèles, portes intérieures, persiennes, plafonds à l’ancienne.','menuiserie.html'],
        'Meuble ou aménagement':['Votre meuble','Meubles, cuisines, dressings, tables : bois massif autant que possible, conception et plans 3D avec vous.','menuiserie.html#meubles']
      }[a.projet] || ['Votre projet','','index.html'];
      var C = {ancien:' La reproduction d’anciens modèles fait partie du métier.', renovation:'', neuf:''}[a.chantier] || '';
      return {t:P[0], p:P[1] + C + ' <br><br>Étude du projet et <b>plans 3D</b> pour être au plus proche de vos envies.', tags:[a.projet, 'Atelier à Gaujan'], projet:a.projet, link:P[2], linkLabel:'Voir des réalisations'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de Bonnet Charpente : une intelligence artificielle, pas le charpentier lui-même. Je peux vous renseigner sur la charpente, la couverture, les escaliers et la menuiserie. Hello! I can also answer in English.',
    sugg: ['Vous faites des escaliers sur mesure ?','Quels bois utilisez-vous ?','Do you speak English?','Vous intervenez où ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de Bonnet Charpente. Réponds dans la langue du visiteur (français ou anglais).\nFaits connus, n’invente rien d’autre :\n- Bonnet Charpente, 2010 chemin du Mas, 32420 Gaujan (Gers). Téléphone 06 64 23 13 27, e-mail bonnet.charpente@hotmail.com. Implanté depuis 15 ans dans le secteur. Le charpentier est bilingue en anglais.\n- Charpente : conception, taille et levage de charpentes traditionnelles de petite et moyenne ampleur, essentiellement en douglas, aussi en chêne ; réemploi d’anciennes pièces en rénovation. Couverture : tuiles canal ou mécaniques, ardoise, zinc, zinguerie ; travaux de construction bois jusqu’à la mise hors d’eau.\n- Atelier à Gaujan : escaliers bois de tous types (droits, quart tournant, palier, débillardés), menuiseries intérieures et extérieures, portes d’entrée, reproduction d’anciens modèles, persiennes, plafonds à l’ancienne, meubles, cuisines, dressings, tables. Bois massif autant que possible ; pour les caissons de cuisines et dressings, sous-traitance.\n- Plans 3D, étude du projet. Essences locales : chêne, frêne, hêtre, peuplier, sapin, pin, douglas, châtaignier ; scieries locales ; matériaux sains et biosourcés ; expérience des maisons bois écologiques (paille, terre).\n- Réalisations citées : couverture en ardoise de la chapelle de Saint-Cérats à Simorre ; trois escaliers en chêne dans un pigeonnier près de Simorre ; plafond à l’ancienne à Masseube.\n- Zone : un rayon raisonnablement proche de l’atelier de Gaujan, selon les projets. Réseau d’artisans locaux de confiance.\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Horaires et prix : non publiés, propose un échange (06 64 23 13 27 ou page Contact).\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
