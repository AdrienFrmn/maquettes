window.SITE = {
  name: 'Propose Menuiseries',
  logo: 'assets/img/logo.png', logoW: 270, logoH: 104,
  tel: '07 60 10 66 63',
  address: 'ZA du Girou, 36 rue du Girou, 31380 Gragnague',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Propose+Menuiseries+36+rue+du+Girou+31380+Gragnague',
  hours: null,
  social: [['Facebook','https://fr-fr.facebook.com/proposemenuiseries/']],
  nav: [
    ['index.html','Accueil','home'],
    ['produits.html','Produits','produits'],
    ['realisations.html','Réalisations','realisations'],
    ['showroom.html','Showroom','showroom'],
    ['devis.html','Devis','devis']
  ],
  cta: {label:'Demander un devis', short:'Devis', href:'devis.html#form'},
  footerText: 'Fenêtres, baies coulissantes, portes d’entrée, volets, portes de garage, portails, stores et pergolas. Showroom de 140 m² à Gragnague, sur rendez-vous.',
  footerCols: [
    ['Produits', [['Fenêtres','produits.html#fenetre'],['Baies coulissantes','produits.html#baie'],['Portes d’entrée','produits.html#porte'],['Volets','produits.html#volet'],['Portes de garage','produits.html#garage'],['Portails, stores &amp; pergolas','produits.html#portail']]],
    ['Propose', [['Réalisations','realisations.html'],['Showroom','showroom.html'],['Demande de devis','devis.html']]]
  ],
  legal: '© Propose Menuiseries · ZA du Girou, 36 rue du Girou, 31380 Gragnague',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez Propose Menuiseries avec toutes vos réponses. L’équipe vous rappelle pour fixer la visite ou le métré.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Votre projet en 4 questions',
    target: 'devis.html',
    projetField: 'produit',
    cta: 'Continuer ma demande',
    note: 'Aucun prix n’est annoncé en ligne : chaque menuiserie est chiffrée sur mesure, après prise de cotes.',
    passFields: ['materiau','quantite','contexte'],
    steps: [
      {k:'produit', short:'Produit', q:'Quel produit ?', o:[
        ['Fenêtre','Fenêtres','PVC, bois, alu, Textural'],
        ['Baie coulissante','Baie coulissante','2 rails, 3 rails, galandage'],
        ['Porte d’entrée','Porte d’entrée','PVC, alu, bois, mixte'],
        ['Volet','Volets','Roulants ou battants'],
        ['Porte de garage','Porte de garage','Enroulable ou sectionnelle'],
        ['Portail de clôture','Portail','Aluminium'],
        ['Store & pergola','Store &amp; pergola','Pour la terrasse']]},
      {k:'materiau', short:'Matériau', q:'Un matériau en tête ?', o:[
        ['PVC','PVC','Bon rapport qualité-prix, facile à entretenir'],
        ['Aluminium','Aluminium','Profils fins, grandes surfaces vitrées'],
        ['Bois','Bois','Chaleureux, sur mesure'],
        ['Mixte bois-alu','Mixte bois-alu','Le bois dedans, l’alu dehors'],
        ['Conseil','Je ne sais pas','Conseillez-moi']]},
      {k:'quantite', short:'Quantité', q:'Combien d’éléments ?', o:[
        ['1','Un seul',''],['2 à 5','De 2 à 5',''],['Toute la maison','Toute la maison','']]},
      {k:'contexte', short:'Chantier', q:'Rénovation ou construction ?', o:[
        ['Rénovation','Rénovation','Je remplace l’existant'],
        ['Construction neuve','Construction neuve','Maison ou extension'],
        ['Extension','Extension, véranda','J’agrandis']]}
    ],
    result: function(a){
      var m = a.materiau === 'Conseil' ? 'Au showroom, vous comparez le PVC, l’alu et le Textural en situation.' : 'Au showroom, vous voyez les menuiseries ' + (a.materiau === 'Aluminium' ? 'alu' : a.materiau) + ' en situation, avec les couleurs et les types d’ouverture.';
      return {t: a.produit + (a.materiau && a.materiau !== 'Conseil' ? ' · ' + a.materiau : ''), p: m + ' Ensuite, prise de cotes et devis pour ' + (a.quantite === '1' ? 'votre menuiserie.' : 'vos menuiseries.') + ' Un café vous attend.', img:'assets/img/real-36-baies.jpg', tags:[a.produit, a.materiau === 'Conseil' ? 'Conseil matériau' : a.materiau, a.contexte].filter(Boolean), projet:a.produit, link:'showroom.html', linkLabel:'Voir le showroom'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de Propose Menuiseries : une intelligence artificielle, pas un conseiller. Je peux vous présenter nos produits, le showroom de Gragnague et vous aider à préparer votre demande de devis. Quel est votre projet ?',
    sugg: ['PVC ou alu pour mes fenêtres ?','Comment visiter le showroom ?','Vous posez des baies à galandage ?','Faites-vous les portes de garage ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de Propose Menuiseries. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- Propose Menuiseries, ZA du Girou, 36 rue du Girou, 31380 Gragnague. Téléphone : 07 60 10 66 63 ou 06 63 01 66 63.\n- Showroom de 140 m² : menuiseries PVC, alu et Textural en situation, avec différentes couleurs et types d’ouverture. Visite sur rendez-vous du lundi au vendredi au 07 60 10 66 63. Un café est offert.\n- Produits : fenêtres (PVC, bois, alu, Textural) ; baies coulissantes (2 rails, 3 rails, à galandage) ; portes d’entrée (PVC gamme 70, alu monobloc, bois sur mesure en méranti, chêne ou pin sylvestre, Textural avec grilles de défense, mixte bois-alu) ; volets (roulant alu, battants alu, PVC ou bois) ; portes de garage (enroulable, sectionnelle) ; portails de clôture alu ; stores et pergolas.\n- Horaires, prix, délais, zone d’intervention, aides financières : non publiés.\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Tu peux expliquer en termes généraux les différences entre PVC, alu et bois, sans chiffres de performance.\n- Tu ne connais ni prix, ni délais, ni éligibilité aux aides : propose la visite du showroom, le 07 60 10 66 63 ou la page Devis.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
