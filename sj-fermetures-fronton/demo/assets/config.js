window.SITE = {
  name: 'SJ Fermetures',
  logo: 'assets/img/logo.jpg', logoW: 270, logoH: 67,
  tel: '05 62 22 65 76',
  email: 'sjf@sjfermetures.fr',
  address: '175 chemin de Cransac, 31620 Fronton',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=SJ+Fermetures+175+chemin+de+Cransac+31620+Fronton',
  hours: {1:[[8,12],[14,18]],2:[[8,12],[14,18]],3:[[8,12],[14,18]],4:[[8,12],[14,18]],5:[[8,12],[13.5,16.5]],6:null,0:null},
  hoursText: ['8h – 12h · 14h – 18h','8h – 12h · 14h – 18h','8h – 12h · 14h – 18h','8h – 12h · 14h – 18h','8h – 12h · 13h30 – 16h30'],
  nav: [
    ['index.html','Accueil','home'],
    ['produits.html','Produits','produits'],
    ['fabrication.html','Fabrication','fabrication'],
    ['espace-pro.html','Espace pro','pro'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Demande de prix', short:'Prix', href:'contact.html#form'},
  footerText: 'Fabricant de volets roulants sur mesure à Fronton (Haute-Garonne). Fabrication et vente aux professionnels de la menuiserie et du bâtiment.',
  footerCols: [
    ['Produits', [['Volets rénovation','produits.html#renovation'],['Volets traditionnels','produits.html#traditionnel'],['Volets blocs-baies','produits.html#bloc-baie'],['Volets CRX','produits.html#crx'],['Portes de garage enroulables','produits.html#porte-garage'],['Moustiquaires','produits.html#moustiquaires'],['Lames et tabliers','produits.html#lames'],['Autres produits','produits.html#autres']]],
    ['Professionnels', [['Fabrication à Fronton','fabrication.html'],['Garanties','fabrication.html#garanties'],['Bons de commande','espace-pro.html#documents'],['Ouvrir un compte pro','espace-pro.html#compte'],['Contact','contact.html']]]
  ],
  legal: '© SARL SJ Fermetures · 175 chemin de Cransac, 31620 Fronton · SIREN 493 735 690',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez SJ Fermetures avec toutes vos réponses. Le service client vous recontacte pour le chiffrage.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis complétez votre demande.',
  tool: {
    title: 'Préparer une demande de prix',
    target: 'contact.html',
    projetField: 'produit',
    cta: 'Continuer ma demande',
    note: 'SJ Fermetures fabrique et vend aux professionnels. Aucun tarif n’est publié : le chiffrage se fait sur demande, avec vos cotes.',
    passFields: ['manoeuvre','quantite'],
    steps: [
      {k:'produit', short:'Produit', q:'Quel produit ?', o:[
        ['Volet rénovation','Volet rénovation','Coffre alu 45°, 90° ou ¼ rond'],
        ['Volet traditionnel','Volet traditionnel','Linteau, drapeau, tradi-express, demi-linteau'],
        ['Volet bloc-baie','Volet bloc-baie','Coffre PVC isolé 169, 200 ou 225 mm'],
        ['Volet CRX','Volet CRX',''],
        ['Porte de garage enroulable','Porte de garage','Coffre 250, 300 ou 360 mm'],
        ['Moustiquaire','Moustiquaire','Enroulable, plissée latérale, intégrée'],
        ['Lames et tabliers','Lames, tabliers','ALU et PVC']]},
      {k:'manoeuvre', short:'Manœuvre', q:'Quelle manœuvre ?', o:[
        ['Électrique radio','Électrique radio','RTS ou solaire'],
        ['Électrique filaire','Électrique filaire','Inverseur en applique ou encastré'],
        ['Manuelle','Manuelle','Tringle oscillante'],
        ['Sans objet','Sans objet','Moustiquaire, lames seules'],
        ['À définir','À définir','']]},
      {k:'quantite', short:'Quantité', q:'Combien d’unités environ ?', text:'Nombre d’unités', ph:'Ex. 12 volets, chantier de 4 maisons…'}
    ],
    result: function(a){
      var r = {
        'Volet rénovation':['Tablier alu double paroi isolé mousse polyuréthane. Indiquez largeur × hauteur, forme de coffre (45°, 90°, ¼ rond), coloris, pas de lame (44 ou 55) et type de coulisse.','renovation','BON%20DE%20COMMANDE%20RENOVATION%202016.pdf'],
        'Volet traditionnel':['Indiquez le type de pose (linteau, drapeau, tradi-express, demi-linteau), les cotes, le pas de lame (44 ou 55) et le coloris des sous-faces.','traditionnel','BON%20DE%20COMMANDE%20TRADI%202016.pdf'],
        'Volet bloc-baie':['Coffre PVC isolé, neuf ou rénovation. Indiquez la section de coffre (169, 200 ou 225 mm), le coloris (blanc 9010, gris approchant 7035, ou habillage alu, plaxage, laquage) et la coulisse.','bloc-baie','BON%20DE%20COMMANDE%20BLOC%20BAIE%202016.pdf'],
        'Volet CRX':['Indiquez les cotes, la manœuvre et le coloris.','crx','BON%20DE%20COMMANDE%20CRX%202016.pdf'],
        'Porte de garage enroulable':['Coffre alu pan coupé 45° (250, 300 ou 360 mm), lame 55 ou 77. Précisez les options : hublots, feu clignotant, cellules, digicode…','porte-garage','BON%20DE%20COMMANDE%20PDG%202016.pdf'],
        'Moustiquaire':['Enroulable pour fenêtre, plissée latérale pour porte ou baie, ou intégrée au volet rénovation. Indiquez les cotes et le coloris.','moustiquaires',''],
        'Lames et tabliers':['Lames ALU et PVC, pas de 37 à 77 selon la gamme. Indiquez le profil, le coloris et les dimensions du tablier.','lames','BON%20DE%20COMMANDE%20TABLIERS%202016.pdf']
      }[a.produit];
      var q = a.quantite ? ' Quantité indiquée : ' + a.quantite + '.' : '';
      var radio = a.manoeuvre === 'Électrique radio' ? ' En radio : émetteur mural ou portatif 1 canal, couplable à un portatif 5 canaux.' : '';
      return {t:a.produit + (a.manoeuvre && a.manoeuvre !== 'Sans objet' && a.manoeuvre !== 'À définir' ? ' · ' + a.manoeuvre.toLowerCase() : ''), p:r[0] + radio + q, tags:[a.produit, a.manoeuvre, a.quantite].filter(Boolean), projet:a.produit, link:'produits.html#' + r[1], linkLabel:'Voir la fiche produit'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de SJ Fermetures : une intelligence artificielle, pas un conseiller. Je peux vous renseigner sur nos volets roulants, nos garanties et la façon de passer commande. Vous êtes un professionnel ?',
    sugg: ['Quelles sections de coffre en bloc-baie ?','Quelle garantie sur les moteurs ?','La livraison est-elle gratuite ?','Comment ouvrir un compte pro ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de SJ Fermetures. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- SARL SJ Fermetures, 175 chemin de Cransac, 31620 Fronton. Tél. 05 62 22 65 76, fax 05 62 22 65 77, e-mail sjf@sjfermetures.fr. Horaires : du lundi au jeudi 8h-12h et 14h-18h, le vendredi 8h-12h et 13h30-16h30.\n- Fabricant de volets roulants sur mesure : fabrication et vente aux professionnels. Site de production de plus de 2 900 m² à Fronton : machines de coupe et d’usinage, bancs de montage, banc d’endurance mécanique. Chaque volet est fabriqué, testé et contrôlé individuellement avant expédition. Livraison gratuite (zone non précisée). SAV disponible, aide à la programmation des volets.\n- Produits : volets rénovation (tablier alu double paroi isolé mousse polyuréthane, coffre alu 0,8 mm pan coupé 45°, carré 90° ou ¼ rond, lames 44 et 55), volets traditionnels (linteau, drapeau, tradi-express en lame 44 uniquement, demi-linteau), volets blocs-baies (coffre PVC isolé 169, 200 ou 225 mm, blanc 9010 ou gris approchant 7035, ou habillage alu, plaxage, laquage 2 à 4 faces), volets CRX, portes de garage enroulables (coffre alu 45° de 250, 300 ou 360 mm, lames 55 ou 77, motorisation filaire ou radio avec manœuvre de secours et anti-chute), moustiquaires (enroulables, plissées latérales, intégrées au volet rénovation), lames et tabliers ALU et PVC, coffres tunnels et sous-faces. Autres : lambrequins alu, stores intérieurs et extérieurs, stores bannes, domotique Somfy (box TaHoma, détecteurs, capteurs, caméras, prises).\n- Manœuvres : électrique radio RTS ou solaire, électrique filaire, manuelle par tringle oscillante.\n- Garanties : moteur Somfy 5 ans, moteurs Simu 6 ans, moteur Simu solaire 5 ans, lames 10 ans contre la corrosion.\n- Tarifs, délais de fabrication, zone de livraison : non publiés.\nRègles :\n- Réponses courtes (80 mots maximum), ton professionnel, texte brut sans markdown.\n- Tu ne donnes aucun prix ni délai : propose la demande de prix en ligne ou le 05 62 22 65 76.\n- Si un particulier écrit, explique poliment que SJ Fermetures vend aux professionnels et propose de laisser ses coordonnées pour être orienté.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
