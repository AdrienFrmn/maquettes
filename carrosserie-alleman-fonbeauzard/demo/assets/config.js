window.SITE = {
  name: 'Carrosserie Alleman',
  wordmark: '<b>ALLEMAN</b><small>Carrosserie · Peinture</small>',
  tel: '05 61 70 98 99',
  email: 'jc.alleman@orange.fr',
  address: '11 rue Georges Brassens, ZA des 4 Saisons, 31140 Fonbeauzard',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Carrosserie+Alleman+11+rue+Georges+Brassens+31140+Fonbeauzard',
  hours: {1:[[8,12],[14,18.5]],2:[[8,12],[14,18.5]],3:[[8,12],[14,18.5]],4:[[8,12],[14,18.5]],5:[[8,12],[14,18.5]],6:null,0:null},
  hoursText: ['8h – 12h · 14h – 18h30','8h – 12h · 14h – 18h30','8h – 12h · 14h – 18h30','8h – 12h · 14h – 18h30','8h – 12h · 14h – 18h30','Sur rendez-vous'],
  nav: [
    ['index.html','Accueil','home'],
    ['carrosserie.html','Prestations','carrosserie'],
    ['realisations.html','L’atelier en photos','realisations'],
    ['garage.html','Le garage','garage'],
    ['rendez-vous.html','Rendez-vous','rdv']
  ],
  cta: {label:'Demander un rendez-vous', short:'Rendez-vous', href:'rendez-vous.html#form'},
  footerText: 'Carrosserie, peinture, pare-brise et restauration toutes marques, à Fonbeauzard depuis 1996. Partenaire de toutes assurances, véhicule de prêt gratuit.',
  footerCols: [
    ['Prestations', [['Carrosserie','carrosserie.html#carrosserie'],['Vitrage','carrosserie.html#vitrage'],['Peinture','carrosserie.html#peinture'],['Autres services','carrosserie.html#services']]],
    ['Le garage', [['Nos engagements','garage.html#engagements'],['Assurances','garage.html#assurances'],['Paiement','garage.html#paiement'],['Accès &amp; horaires','garage.html#acces']]]
  ],
  legal: '© Carrosserie Alleman · 11 rue Georges Brassens, 31140 Fonbeauzard',
  doneText: 'Sur le site en ligne, votre demande arriverait directement à la carrosserie avec toutes vos réponses. L’équipe vous rappelle pour fixer le rendez-vous et le devis.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Qu’est-il arrivé à votre voiture ?',
    target: 'rendez-vous.html',
    projetField: 'degat',
    cta: 'Demander mon devis gratuit',
    note: 'Le devis est gratuit. Aucun prix n’est annoncé en ligne : la carrosserie vous rappelle après avoir vu le véhicule (ou des photos).',
    passFields: ['assurance','vehicule'],
    steps: [
      {k:'degat', short:'Dégât', q:'Quel type de dégât ?', o:[
        ['Choc / accrochage','Un choc, un accrochage','Pare-chocs, aile, portière…'],
        ['Rayure / peinture','Une rayure, la peinture','Rayure, éclat, retouche, teinte'],
        ['Bosse sans peinture','Une petite bosse','Grêle, coup de portière'],
        ['Pare-brise / vitrage','Le pare-brise, une vitre','Impact, fissure, bris de glace'],
        ['Optiques de phares','Les phares','Optiques ternies ou jaunies'],
        ['Restauration','Une voiture ancienne','Restauration, rénovation'],
        ['Climatisation','La climatisation','Recharge de clim']]},
      {k:'assurance', short:'Assurance', q:'Passez-vous par votre assurance ?', o:[
        ['Oui, via mon assurance','Oui','Un sinistre déclaré ou à déclarer'],
        ['Non, à mes frais','Non','Je paie la réparation moi-même'],
        ['Je ne sais pas encore','Je ne sais pas','On vous conseille']]},
      {k:'vehicule', short:'Véhicule', q:'Quel véhicule ?', text:true, ph:'Ex. : Peugeot 208, 2019', hint:'Marque, modèle, année si possible. Vous pouvez passer.'}
    ],
    result: function(a){
      var p = {
        'Choc / accrochage':'Réparation ou remplacement des pièces, réparation plastique, passage au marbre si besoin, puis peinture à la teinte.',
        'Rayure / peinture':'Préparation, recherche de teinte sur place au spectrophotomètre, peinture en cabine.',
        'Bosse sans peinture':'Débosselage sans peinture quand c’est possible : la peinture d’origine est conservée.',
        'Pare-brise / vitrage':'Pose de pare-brise et réparation des bris de glace sur l’ensemble du véhicule.',
        'Optiques de phares':'Rénovation des optiques de phares, pour retrouver un bon éclairage.',
        'Restauration':'Restauration de voitures anciennes : carrosserie et peinture.',
        'Climatisation':'Recharge de climatisation avec produits antibactériens.'
      };
      var ins = a.assurance === 'Oui, via mon assurance' ? ' Partenaire de toutes assurances, avec expertise à distance sans rendez-vous.' : '';
      return {t: a.degat + (a.vehicule ? ' · ' + a.vehicule : ''), p: (p[a.degat] || '') + ins + ' Véhicule de prêt gratuit pendant l’immobilisation.', img:'assets/img/atelier.jpg', tags:[a.degat, a.assurance].filter(Boolean), projet:a.degat, link:'carrosserie.html', linkLabel:'Voir les prestations'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de la Carrosserie Alleman : une intelligence artificielle, pas un carrossier. Je peux vous expliquer les prestations, les démarches avec votre assurance et vous aider à demander un rendez-vous. Qu’est-il arrivé à votre voiture ?',
    sugg: ['J’ai eu un accrochage, que faire ?','Vous prêtez une voiture ?','Vous travaillez avec mon assurance ?','Quels sont vos horaires ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de la Carrosserie Alleman. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- Carrosserie Alleman, 11 rue Georges Brassens, ZA des 4 Saisons, 31140 Fonbeauzard (entrée rue Jean Mermoz, près du Super U). Téléphone : 05 61 70 98 99. Installée à Fonbeauzard depuis 1996.\n- Horaires : lundi à vendredi 8h-12h et 14h-18h30, samedi sur rendez-vous.\n- Carrosserie toutes marques : réparation, remplacement de pièces, réparation plastique, passage au marbre, débosselage avec ou sans peinture, ponçage, réparation d’optiques de phares. Pose de pare-brise. Peinture toutes marques, personnalisation, recherche de teinte sur place. Restauration de voitures anciennes. Nettoyage. Recharge de climatisation. Plaques d’immatriculation sans rendez-vous.\n- Engagements : prêt de véhicule gratuit pendant l’immobilisation, respect des délais convenus, devis gratuit, voiturage, lavage intérieur et extérieur gratuit, contrôle qualité (phares, pneus), pré-contrôle de sécurité gratuit et voiturage pour le contrôle technique.\n- Particuliers et professionnels. Partenaire de toutes assurances (dont Groupama, Gan, AGPM, Assu 2000, Maxance, Euro Assurance, Crédit Mutuel, Allianz, BPCE). Expertise à distance sans rendez-vous.\n- Paiement : chèque, espèces, virement, traites ; paiement en plusieurs fois possible.\n- Parking, accès facilité aux personnes à mobilité réduite.\nRègles :\n- Réponses courtes (80 mots maximum), ton simple et rassurant, texte brut sans markdown.\n- Tu ne connais ni prix ni délais : propose le devis gratuit, le 05 61 70 98 99 ou la page Rendez-vous.\n- Ne donne pas d’avis juridique sur la responsabilité dans un accident ; conseille de remplir le constat amiable et de contacter son assureur.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
