window.SITE = {
  name: 'Version Cuisines',
  logo: 'assets/img/logo.jpg', logoW: 240, logoH: 240, wordmark: 'Version Cuisines',
  tel: '06 08 63 22 43',
  email: 'version-cuisines@orange.fr',
  address: 'Fijaguet, 12330 Valady',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Fijaguet+12330+Valady',
  hours: null,
  hoursText: ['Sur rendez-vous','Sur rendez-vous','Sur rendez-vous','Sur rendez-vous','Sur rendez-vous','Sur rendez-vous','Sur rendez-vous'],
  nav: [
    ['index.html','Accueil','home'],
    ['cuisines.html','Cuisines','cuisines'],
    ['realisations.html','Réalisations','realisations'],
    ['salles-de-bains.html','Salles de bains','bains'],
    ['contact.html','Rendez-vous','contact']
  ],
  cta: {label:'Étude gratuite', short:'Étude', href:'contact.html#form'},
  footerText: 'Cuisines et salles de bains sur mesure, conçues en Aveyron par Xavier Rey : vente directe sans magasin ni stock, études 3D gratuites sur rendez-vous, suivi de A à Z, à Fijaguet (Valady), à 12 km de Rodez.',
  footerCols: [
    ['Cuisines', [['Cuisine avec îlot','cuisines.html#ilot'],['Cuisine en L ou en U','cuisines.html#lu'],['Péninsule','cuisines.html#pen'],['Linéaire','cuisines.html#lin'],['Rangements &amp; accessoires','cuisines.html#rangements']]],
    ['Version Cuisines', [['Réalisations','realisations.html'],['Salles de bains','salles-de-bains.html'],['Rendez-vous','contact.html'],['Facebook','https://www.facebook.com/version.cuisines/'],['Instagram','https://www.instagram.com/version_cuisines/']]]
  ],
  legal: '© Version Cuisines · SIRET 823 720 941 00017 · Fijaguet, 4 rue du Presbytère, 12330 Valady',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez Xavier Rey avec toutes vos réponses, pour fixer le rendez-vous de votre étude gratuite.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Ma cuisine en 3 questions',
    target: 'contact.html',
    projetField: 'projet',
    passFields: ['piece','style'],
    cta: 'Prendre rendez-vous pour l’étude',
    note: 'Indications générales tirées des informations publiées par Version Cuisines. L’étude 3D est gratuite et sans engagement.',
    steps: [
      {k:'projet', short:'Implantation', q:'Quelle implantation vous fait envie ?', o:[
        ['Cuisine avec îlot','Avec un îlot','Ou un îlot-table, un bar'],
        ['Cuisine en L ou en U','En L ou en U','Sur deux ou trois murs'],
        ['Péninsule','Avec une péninsule','Ouverte sur le séjour'],
        ['Linéaire','Linéaire','Sur un seul mur'],
        ['Salle de bains','Plutôt une salle de bains','']]},
      {k:'piece', short:'Pièce', q:'Votre pièce est…', o:[
        ['ouverte','Ouverte sur le séjour',''],
        ['fermee','Fermée',''],
        ['neuf','Dans une maison en construction',''],
        ['sais-pas','Je ne sais pas encore','']]},
      {k:'style', short:'Style', q:'Et côté style ?', o:[
        ['contemporain','Contemporain','Laque, lignes épurées'],
        ['bois','Bois et chaleur','Placage, bois massif'],
        ['classique','Classique, traditionnel',''],
        ['conseil','Je veux des idées','']]}
    ],
    result: function(a){
      var P = {
        'Cuisine avec îlot':['Votre cuisine avec îlot','L’îlot se transforme : il accueille l’espace repas, un bar, du rangement. Idéal pour une cuisine ouverte, du studio à la maison familiale.','cuisines.html#ilot'],
        'Cuisine en L ou en U':['Votre cuisine en L ou en U','Les meubles et les équipements sur deux murs contigus (ou trois) : une implantation qui convient aux cuisines ouvertes comme fermées.','cuisines.html#lu'],
        'Péninsule':['Votre cuisine avec péninsule','Un retour de plan de travail qui ouvre la cuisine sur le séjour, avec un coin repas ou un bar.','cuisines.html#pen'],
        'Linéaire':['Votre cuisine linéaire','Tout sur un même mur : la solution des pièces étroites, ou des grandes cuisines épurées, avec des rangements XXL.','cuisines.html#lin'],
        'Salle de bains':['Votre salle de bains','Meubles de salle de bains sur mesure, crédences et habillages originaux en verre de synthèse, carrelage et sanitaire avec nos partenaires.','salles-de-bains.html']
      }[a.projet] || ['Votre projet','','cuisines.html'];
      return {t:P[0], p:P[1] + ' <br><br>Prochaine étape : une <b>étude gratuite</b> en 3D, au plus près de la réalité, avec un même interlocuteur du projet à la pose.', tags:[a.projet, 'Étude 3D gratuite'], projet:a.projet, link:P[2], linkLabel:'Voir des exemples'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de Version Cuisines : une intelligence artificielle, pas Xavier Rey. Je peux vous expliquer la vente directe, les implantations, les matières et la prise de rendez-vous pour une étude gratuite. Que puis-je faire pour vous ?',
    sugg: ['C’est quoi la vente directe ?','L’étude 3D est gratuite ?','Vous faites les salles de bains ?','Où êtes-vous situés ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de Version Cuisines. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- Version Cuisines, Xavier Rey, concepteur de meubles de cuisines et bains sur mesure, professionnel de l’ameublement depuis 47 ans (selon le site). Fijaguet, 12330 Valady, à 12 km de Rodez (Aveyron). Portable 06 08 63 22 43, e-mail version-cuisines@orange.fr. Études et devis sur rendez-vous. Facebook et Instagram.\n- Vente directe : pas de magasin, pas de stock, donc des prix plus attractifs ; pas de remise ni de promotion ni de vente forcée, un prix juste toute l’année. Un même interlocuteur de A à Z, étude gratuite et personnalisée avec logiciels 3D, suivi des travaux. Respect des délais de livraison et de pose.\n- Modèles de fabrication italienne ou française. Électroménager en vente directe grossiste, garantie 2 ans (pièce, main d’œuvre, déplacement).\n- Implantations : linéaire, en L, en U, îlot, péninsule. Matières : bois massif, placage, laque brillante ou mate, stratifié, verre laqué, inox ; plans en quartz, granit, céramique, Dekton, pierre, stratifié, béton ciré… Rangements : tiroirs à l’anglaise, casseroliers, ouverture Tip-On ou Servo-Drive.\n- Salles de bains, tables et chaises, accessoires. Partenaires cités : Armony cuisine, Stratagem, Volume Dressing, Luisina, Franke, Bradano, MSA, Adria Art, Ver’Art, Rouchy, Arbi Bathroom, CBU.\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Prix : non publiés, propose l’étude gratuite sur rendez-vous.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
