window.SITE = {
  name: 'Menuiserie Iso-Réno 46',
  logo: null, wordmark: 'Iso-Réno <i>46</i><b></b>',
  tel: '06 46 04 27 35',
  email: 'contact@menuiserie-iso-reno-46.com',
  address: 'Mas de Martel, 46500 Bio',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=595+route+du+Mas+de+Martel+46500+Bio',
  hours: [null, [[8,19]], [[8,19]], [[8,19]], [[8,19]], [[8,19]], null],
  hoursText: ['Fermé','8h – 19h','8h – 19h','8h – 19h','8h – 19h','8h – 19h','Fermé'],
  nav: [
    ['index.html','Accueil','home'],
    ['activites.html','Nos 7 métiers','activites'],
    ['avant-apres.html','Avant / après','avantapres'],
    ['aides.html','Les aides','aides'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Devis gratuit', short:'Devis', href:'contact.html#form'},
  footerText: 'Éco-artisan RGE près de Gramat : menuiseries bois, PVC et aluminium, plaques de plâtre, isolation, peinture, aménagements, traitement des bois et décoration, à Gramat, Rocamadour, Padirac, Figeac et alentours.',
  footerCols: [
    ['Nos métiers', [['Menuiserie','activites.html#menuiserie'],['Plaquisterie','activites.html#plaquisterie'],['Isolation','activites.html#isolation'],['Peinture &amp; déco','activites.html#peinture'],['Traitement des bois','activites.html#bois']]],
    ['Iso-Réno 46', [['Avant / après','avant-apres.html'],['Les aides','aides.html'],['Contact','contact.html']]]
  ],
  legal: '© Menuiserie-Iso-Réno-46 · Sébastien Duffour · SIRET 537 457 509 00041 · 595 route du Mas de Martel, 46500 Bio',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez Menuiserie Iso-Réno 46 avec toutes vos réponses, pour un rendez-vous et un devis gratuit.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Mon chantier en 3 questions',
    target: 'contact.html',
    projetField: 'projet',
    passFields: ['logement','secteur'],
    cta: 'Demander mon devis gratuit',
    note: 'Indications générales tirées des informations publiées par Menuiserie Iso-Réno 46. Le devis se fait après visite.',
    steps: [
      {k:'projet', short:'Travaux', q:'Quels travaux envisagez-vous ?', o:[
        ['Menuiserie','Portes, fenêtres, volets','Portail, garage, stores…'],
        ['Isolation','Isolation','Combles, murs, planchers bas'],
        ['Plaquisterie','Plaques de plâtre','Cloisons, plafonds, rampants'],
        ['Peinture','Peinture, sols, décoration',''],
        ['Traitement de bois','Traitement des bois','Capricornes, vrillettes, mérule…']]},
      {k:'logement', short:'Bâtiment', q:'Pour quel bâtiment ?', o:[
        ['ancien','Une maison ancienne','Pierre, grange, longère'],
        ['recent','Une maison plus récente',''],
        ['pro','Un local professionnel','Bureau, commerce, atelier']]},
      {k:'secteur', short:'Secteur', q:'Où se situe le chantier ?', o:[
        ['gramat','Gramat et alentours',''],
        ['rocamadour','Rocamadour, Padirac',''],
        ['figeac','Secteur de Figeac',''],
        ['autre','Ailleurs dans le Lot','']]}
    ],
    result: function(a){
      var P = {
        'Menuiserie':['Vos menuiseries','Bois, PVC ou aluminium, standard ou sur mesure : portes d’entrée, fenêtres, baies, volets, portes de garage, portails, stores, garde-corps. Jusqu’à 15 % d’économie d’énergie selon le site actuel.','activites.html#menuiserie'],
        'Isolation':['Votre isolation','Combles perdus ou aménagés, toitures-terrasses, murs par l’intérieur ou l’extérieur, planchers bas : des travaux réalisés dans le cadre de notre certification RGE, qui ouvre droit à des aides sous conditions.','activites.html#isolation'],
        'Plaquisterie':['Vos plaques de plâtre','Cloisons, doublages, plafonds, rampants, enduits : la plâtrerie et la plaquisterie, de la reprise après dégât des eaux à l’aménagement complet.','activites.html#plaquisterie'],
        'Peinture':['Votre peinture','Peintures, papiers peints, toiles de verre, parquets, sols vinyles : les finitions intérieures, et les extérieurs (stores, terrasses bois, bardage).','activites.html#peinture'],
        'Traitement de bois':['Vos charpentes et planchers','Diagnostic et traitement contre les insectes (capricornes, vrillettes, lyctus) et les champignons (mérule), par un artisan titulaire du Certibiocide.','activites.html#bois']
      }[a.projet] || ['Votre projet','','activites.html'];
      var Z = a.secteur === 'autre' ? ' Nous intervenons dans le Lot, autour de Gramat : appelez-nous pour en parler.' : ' Votre secteur fait partie de notre zone habituelle.';
      var B = a.logement === 'ancien' ? ' Les maisons en pierre du Causse sont notre quotidien : voyez nos avant / après.' : '';
      return {t:P[0], p:P[1] + B + Z + ' <br><br>Étude énergétique avant travaux et devis <b>gratuits</b>.', tags:[a.projet, 'Éco-artisan RGE'], projet:a.projet, link:P[2], linkLabel:'Voir le métier'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de Menuiserie Iso-Réno 46 : une intelligence artificielle, pas Sébastien ni un membre de l’équipe. Je peux vous renseigner sur nos travaux de menuiserie, d’isolation, de plâtrerie et de peinture, notre secteur et nos horaires. Que puis-je faire pour vous ?',
    sugg: ['Vous isolez les combles ?','Vous venez à Figeac ?','Vous êtes RGE ?','Quels sont vos horaires ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de Menuiserie Iso-Réno 46. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- Menuiserie-Iso-Réno-46, entreprise de Sébastien Duffour, Mas de Martel, 595 route du Mas de Martel, 46500 Bio (près de Gramat, Lot). Téléphones 06 46 04 27 35 et 06 16 03 43 52, e-mail contact@menuiserie-iso-reno-46.com. Du lundi au vendredi, 8h-19h.\n- Éco-artisan RGE, plus de 10 ans d’expérience, titulaire du Certibiocide. Étude énergétique avant travaux. Devis gratuits. Gammes de produits à découvrir dans les locaux.\n- Secteur : Gramat, Rocamadour, Padirac, Figeac et environs, dans le Lot.\n- Métiers : menuiseries bois, PVC, aluminium (portes d’entrée, fenêtres, portes-fenêtres, baies, menuiseries intérieures, verrières, garde-corps, volets, portes de garage, portails, clôtures, stores, moustiquaires) ; plâtrerie et plaques de plâtre ; isolation (combles perdus ou aménagés, toitures-terrasses, murs ITI ou ITE, planchers bas) ; peinture, papiers peints, toiles de verre, sols ; aménagements intérieurs et extérieurs (stores, marquises, bardage, terrasses bois) ; traitement des bois contre insectes et champignons ; décoration.\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Prix et montants d’aides : non publiés ; oriente vers France Rénov’ pour l’éligibilité et propose un devis gratuit.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
