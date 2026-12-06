window.SITE = {
  name: 'Story Volet',
  logo: 'assets/img/logo.png', logoW: 500, logoH: 156,
  tel: '07 78 54 52 93',
  email: 'contact@storyvolet.com',
  address: '18 rue de la Quillane, 31490 Léguevin',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Story+Volet+18+rue+de+la+Quillane+31490+L%C3%A9guevin',
  hours: {1:[[13.5,17.5]],2:[[9,12.5],[13.5,17.5]],3:[[9,12.5],[13.5,17.5]],4:[[13.5,17.5]],5:[[9,12.5],[13.5,17.5]],6:null,0:null},
  hoursText: ['13h30 – 17h30','9h – 12h30 · 13h30 – 17h30','9h – 12h30 · 13h30 – 17h30','13h30 – 17h30','9h – 12h30 · 13h30 – 17h30'],
  nav: [
    ['index.html','Accueil','home'],
    ['reparation.html','Réparation','reparation'],
    ['motorisation.html','Motorisation &amp; pose','motorisation'],
    ['entreprise.html','L’entreprise','entreprise'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Décrire ma panne', short:'Ma panne', href:'contact.html#form'},
  footerText: 'Réparation, motorisation et pose de volets roulants et stores, toutes marques, dans l’ouest toulousain. Diagnostic gratuit, prix publiés.',
  footerCols: [
    ['Services', [['Réparation','reparation.html'],['Motorisation','motorisation.html#motorisation'],['Pose de volets','motorisation.html#pose'],['Domotique','motorisation.html#domotique']]],
    ['Story Volet', [['L’entreprise','entreprise.html'],['Zone d’intervention','entreprise.html#zone'],['Partenaires','entreprise.html#partenaires'],['Contact','contact.html']]]
  ],
  legal: '© Story Volet · SARL Thierry Larrieu · 18 rue de la Quillane, 31490 Léguevin',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez Story Volet avec la description de la panne. Le secrétariat vous rappelle pour fixer le rendez-vous.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Que fait votre volet ?',
    target: 'contact.html',
    projetField: 'panne',
    cta: 'Demander une intervention',
    note: 'Diagnostic gratuit. Les prix « à partir de » sont ceux publiés par Story Volet (pièces, main-d’œuvre et déplacement compris) ; le prix exact est confirmé après diagnostic.',
    passFields: ['type','nombre'],
    steps: [
      {k:'panne', short:'Panne', q:'Que fait votre volet ?', o:[
        ['Bloqué','Il est bloqué','Ne monte plus, ne descend plus'],
        ['Décroché / de travers','Il est de travers, décroché','Le tablier pend ou force'],
        ['Sangle ou manivelle','Sangle ou manivelle cassée','Coupée, tombée, fragile'],
        ['Moteur','Le moteur fatigue','Bruit, tourne dans le vide, ne réagit plus'],
        ['Télécommande','La télécommande ne répond plus','Ou la centralisation'],
        ['Lames abîmées','Des lames sont abîmées','Usure, grêle, choc'],
        ['Store banne','Toile de store usée','Déchirée ou décolorée']]},
      {k:'type', short:'Volet', q:'C’est quel type de volet ?', o:[
        ['Manuel à sangle','Manuel, à sangle',''],
        ['Manuel à manivelle','Manuel, à manivelle',''],
        ['Électrique (interrupteur)','Électrique, à interrupteur',''],
        ['Électrique (télécommande)','Électrique, à télécommande',''],
        ['Je ne sais pas','Je ne sais pas','']]},
      {k:'nombre', short:'Nombre', q:'Combien de volets ?', o:[
        ['1','Un seul',''],['2 ou 3','2 ou 3',''],['4 et plus','4 et plus','']]}
    ],
    result: function(a){
      var r = {
        'Bloqué':['Déblocage du volet','Ouverture du coffre et déblocage du mécanisme ou du tablier.','77 €','Intervention de moins d’une heure'],
        'Décroché / de travers':['Ré-agrafage du tablier','Remise en place du tablier et remplacement des attaches si besoin.','77 €','Intervention de moins d’une heure'],
        'Sangle ou manivelle':['Changement de sangle ou de manivelle','Remplacement de l’enrouleur à sangle, de la manivelle, du treuil ou de la sortie de caisson.','77 €','Intervention de moins d’une heure'],
        'Moteur':['Changement de moteur','Remplacement du moteur filaire ou radio, toutes marques (Somfy, Simu, Nice, Bubendorff…). Moteurs garantis 2 à 5 ans selon la marque.','240 €','Changement d’un moteur'],
        'Télécommande':['Reprogrammation','Reprogrammation de la télécommande ou du système centralisé.','77 €','Intervention de moins d’une heure'],
        'Lames abîmées':['Remplacement de lames','Remplacement des lames usées ou du tablier complet (alu, PVC ou bois).','77 €','Intervention de moins d’une heure'],
        'Store banne':['Changement de toile de store','Remplacement de la toile de votre store banne.','','']
      }[a.panne];
      var manuel = /Manuel/.test(a.type || '');
      var p = r[1] + (r[2] ? ' Forfait publié : ' + r[3].toLowerCase() + ' à partir de ' + r[2] + '.' : ' Prix sur devis gratuit.') + (manuel ? ' Vous pouvez aussi en profiter pour motoriser ce volet (modernisation à partir de 310 €).' : '');
      return {t:r[0], p:p, img:'assets/img/intervention.jpg', tags:[a.panne, a.type, a.nombre ? a.nombre + ' volet(s)' : ''].filter(Boolean), projet:a.panne, link:'reparation.html', linkLabel:'Toutes les réparations'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de Story Volet : une intelligence artificielle, pas un technicien. Décrivez-moi ce que fait votre volet : je vous explique l’intervention possible et vous aide à demander un rendez-vous.',
    sugg: ['Mon volet est bloqué à mi-hauteur','Combien coûte un changement de moteur ?','Vous intervenez à Tournefeuille ?','Peut-on motoriser un volet à sangle ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de Story Volet (SARL Thierry Larrieu). Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- Story Volet, SARL Thierry Larrieu, 18 rue de la Quillane, 31490 Léguevin. Portable : 07 78 54 52 93. Secrétariat et prise de rendez-vous : 05 61 06 45 95 (lundi 13h30-17h30, mardi et mercredi 9h-12h30 et 13h30-17h30, jeudi 13h30-17h30, vendredi 9h-12h30 et 13h30-17h30). E-mail : contact@storyvolet.com.\n- Réparation de volets roulants manuels et électriques, alu, bois, PVC, toutes marques (Somfy, Simu, Nice, Bubendorff, Profalux) : déblocage, ré-agrafage du tablier, attaches, genouillère, manivelle, sangle, treuil, sortie de caisson, tablier, lames, moteur, toile de store banne, programmation de la centralisation. Aussi portes de garage et portails. Travaux en hauteur possibles (échafaudage, nacelle, harnais).\n- Modernisation : passage du manuel au motorisé (filaire, radio ou solaire), pose de volets roulants monobloc, tabliers alu ou PVC (marron, marron chêne, blanc, gris, faux bois), volets de porte de garage. Domotique Somfy : pilotage au smartphone, capteurs, horloges, simulation de présence.\n- Prix publiés, pièces, main-d’œuvre et déplacement compris : intervention de moins d’une heure à partir de 77 €, changement de moteur à partir de 240 €, modernisation à partir de 310 €. Diagnostic gratuit, devis gratuit. Moteurs garantis 2 à 5 ans selon la marque. Garantie décennale. 30 ans d’expérience dans la fermeture. Entreprise familiale.\n- Zone : Toulouse, Lardenne, Tournefeuille, Saint-Martin-du-Touch, Plaisance-du-Touch, Cugnaux, Frouzins, Seysses, Fonsorbes, Saint-Lys, Sainte-Foy-de-Peyrolières, Fontenilles, La Salvetat-Saint-Gilles, Léguevin, Brax, Lasserre, Pibrac, L’Isle-Jourdain, Blagnac et environs.\nRègles :\n- Réponses courtes (80 mots maximum), ton simple et rassurant, texte brut sans markdown.\n- Tu ne cites que les prix « à partir de » ci-dessus, en précisant que le prix exact est confirmé après le diagnostic gratuit.\n- Tu peux conseiller des vérifications sans danger (disjoncteur, piles de télécommande, ne pas forcer sur un volet bloqué) ; jamais d’ouverture de coffre ni d’intervention électrique.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
