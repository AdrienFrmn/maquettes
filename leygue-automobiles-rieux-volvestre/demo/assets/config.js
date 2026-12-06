window.SITE = {
  name: 'Leygue Automobiles',
  wordmark: '<b>Leygue</b><small>Automobiles</small>',
  tel: '05 61 98 24 81',
  email: 'leyguepatrick@free.fr',
  address: 'Lieu-dit La Tuilerie, 31310 Rieux-Volvestre',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Leygue+Automobiles+La+Tuilerie+31310+Rieux-Volvestre',
  hours: null,
  nav: [
    ['index.html','Accueil','home'],
    ['mecanique.html','Mécanique','mecanique'],
    ['gpl.html','Passer au GPL','gpl'],
    ['amenagement.html','Véhicules aménagés','amenagement'],
    ['le-garage.html','Le garage','garage'],
    ['rendez-vous.html','Rendez-vous','rdv']
  ],
  cta: {label:'Prendre rendez-vous', short:'Rendez-vous', href:'rendez-vous.html#form'},
  footerText: 'Garage toutes marques à Rieux-Volvestre : mécanique générale, spécialiste de la bi-carburation essence / GPL et aménagement de véhicules pour personnes handicapées.',
  footerCols: [
    ['L’atelier', [['Entretien &amp; réparation','mecanique.html'],['Diagnostic électronique','mecanique.html#diagnostic'],['Montage essence / GPL','gpl.html'],['Aménagement de véhicules','amenagement.html']]],
    ['Aménagement', [['Aide à la conduite','amenagement.html#conduite'],['Aide au transfert','amenagement.html#transfert'],['Transport','amenagement.html#transport']]]
  ],
  legal: '© Leygue Automobiles SARL · SIRET 439 470 055 00013',
  doneText: 'Sur le site en ligne, votre demande arriverait directement au garage avec toutes vos réponses. Le garage vous rappelle pour confirmer le jour et l’heure du rendez-vous.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Préparer mon rendez-vous',
    target: 'rendez-vous.html',
    projetField: 'prestation',
    cta: 'Continuer ma demande',
    note: 'Le garage confirme toujours le rendez-vous et le travail à faire par téléphone. Aucun prix n’est donné en ligne.',
    passFields: ['vehicule'],
    steps: [
      {k:'besoin', short:'Besoin', q:'De quoi votre véhicule a-t-il besoin ?', o:[
        ['entretien','Un entretien','Révision périodique selon le constructeur'],
        ['panne','Une panne, un voyant allumé','Recherche de panne et diagnostic électronique'],
        ['gpl','Passer au GPL','Montage d’un système bi-carburation essence / GPL'],
        ['amenagement','Adapter un véhicule','Aide à la conduite, au transfert ou au transport'],
        ['autre','Autre réparation','Décrivez-la à l’étape suivante']]},
      {k:'vehicule', short:'Véhicule', q:'Quel est votre véhicule ?', text:'Marque et modèle', ph:'Ex. : Renault Clio 4, essence', hint:'Facultatif, mais cela aide le garage à préparer les pièces et la documentation technique.'},
      {k:'quand', short:'Quand', q:'Quand souhaitez-vous venir ?', o:[
        ['vite','Dès que possible','Le véhicule est immobilisé ou c’est urgent'],
        ['semaine','Dans la semaine',''],
        ['mois','Dans le mois',''],
        ['souple','Je suis flexible','Le garage me propose une date']]}
    ],
    result: function(a){
      var R = {
        entretien:{t:'Entretien périodique', p:'Le garage suit la périodicité définie par le constructeur pour vos consommables et vérifie les points de contrôle importants, puis vous conseille sur les prochains entretiens.', tags:['Toutes marques','Documentation constructeur','Pièces de qualité'], projet:'Entretien périodique', link:'mecanique.html', linkLabel:'Voir l’atelier mécanique'},
        panne:{t:'Diagnostic et recherche de panne', p:'Lecture des codes d’erreur de l’ordinateur de bord, banc de recherche de panne numérique et électrique, vérification ABS et airbag : on trouve la cause avant de réparer.', tags:['Diagnostic électronique','ABS / airbag','Mise au point moteur'], projet:'Panne / diagnostic', link:'mecanique.html#diagnostic', linkLabel:'Voir les équipements'},
        gpl:{t:'Montage bi-carburation essence / GPL', p:'Le garage est spécialiste de la bi-carburation : votre voiture essence roule au GPL, et vous passez d’un carburant à l’autre avec un simple commutateur.', tags:['Spécialiste ESS / GPL','Réservoir à la place de la roue de secours'], projet:'Montage GPL', link:'gpl.html', linkLabel:'Comprendre le GPL'},
        amenagement:{t:'Aménagement de votre véhicule', p:'Accélérateur au volant, embrayage automatique, embase pivotante, rampe ou hayon : le garage aménage les véhicules pour les personnes handicapées, conducteurs ou passagers.', tags:['Conduite','Transfert','Transport'], projet:'Aménagement de véhicule', link:'amenagement.html', linkLabel:'Voir les équipements'},
        autre:{t:'Une réparation en atelier', p:'Le garage assure l’entretien et la réparation toutes marques. Décrivez le problème dans la demande : il vous rappelle pour en parler.', tags:['Toutes marques'], projet:'Autre réparation', link:'mecanique.html', linkLabel:'Voir l’atelier'}
      };
      return R[a.besoin] || R.autre;
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de Leygue Automobiles : une intelligence artificielle, pas un membre du garage. Je peux vous expliquer nos trois métiers (mécanique, GPL, véhicules aménagés) et vous aider à préparer un rendez-vous. Que puis-je faire pour vous ?',
    sugg: ['Ma voiture peut-elle passer au GPL ?','Vous aménagez les véhicules pour handicapés ?','Comment prendre rendez-vous ?','Où se trouve le garage ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site du garage Leygue Automobiles. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- Leygue Automobiles SARL, lieu-dit La Tuilerie, 31310 Rieux-Volvestre. Téléphone : 05 61 98 24 81. E-mail : leyguepatrick@free.fr.\n- Trois métiers : mécanique générale, entretien et réparation toutes marques ; spécialiste de la bi-carburation essence / GPL (montage) ; aménagement de véhicules pour personnes handicapées.\n- Atelier : banc de mise au point moteur avec diagnostic, banc de recherche de panne numérique et électrique, dialogue avec l’ordinateur de bord (codes d’erreur, réglage ABS, vérification airbag, paramètres moteur), analyseur de gaz et opacimètre, plans mécaniques et schémas électriques des moteurs. Entretien périodique selon la périodicité du constructeur, avec des pièces de qualité.\n- GPL : mélange propane-butane ; commutateur GPL/essence ; réservoir torique à la place de la roue de secours (kit anti-crevaison fourni) ; le site indique une perte de puissance de moins de 3 % et une surconsommation d’environ 20 % par rapport à l’essence.\n- Aménagement, aide à la conduite : accélérateur par secteur et frein de service à main, accélérateur par cercle sur le volant FR33, mini télécommande, embrayage automatique à système électrique, embrayage manuel piloté Quickshift, inversion de pédale d’accélérateur amovible. Transfert : embase 6 positions Six Away, embase de transfert Turny, embase pivotante Turnout. Transport : hayons, rampe.\n- Horaires : non publiés. Prix : non publiés.\nRègles :\n- Réponses courtes (80 mots maximum), ton simple et rassurant, texte brut sans markdown.\n- Tu ne connais ni les prix, ni les délais, ni les horaires, ni la compatibilité GPL d’un modèle précis, ni les aides financières : dis-le et propose d’appeler le 05 61 98 24 81 ou la page Rendez-vous.\n- Ne parle pas de crédit d’impôt ni d’aides.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
