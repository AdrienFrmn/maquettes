window.SITE = {
  name: 'Energie Clim Service',
  logo: 'assets/img/logo.png', logoW: 440, logoH: 158,
  tel: '06 75 05 54 82',
  email: 'contact@energieclimservice.fr',
  address: 'Plaisance-du-Touch (31) · Toulouse et ses environs',
  hours: null,
  hoursText: null,
  nav: [
    ['index.html','Accueil','home'],
    ['chauffage-clim.html','Chauffage &amp; clim','chauffage'],
    ['eau-chaude.html','Eau chaude','eau'],
    ['electricite.html','Électricité','electricite'],
    ['entretien.html','Entretien &amp; dépannage','entretien'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Devis gratuit', short:'Devis', href:'contact.html#form'},
  footerText: 'Installation, entretien et dépannage de climatisations, pompes à chaleur, chauffage, eau chaude et électricité, pour les particuliers et les professionnels, à Plaisance-du-Touch, Toulouse et ses environs.',
  footerCols: [
    ['Nos métiers', [['Climatisation réversible','chauffage-clim.html#clim'],['Climatisation gainable','chauffage-clim.html#gainable'],['Pompe à chaleur air/eau','chauffage-clim.html#pac'],['Ballon thermodynamique','eau-chaude.html'],['Électricité','electricite.html']]],
    ['Energie Clim Service', [['Contrat d’entretien','entretien.html#contrat'],['Dépannage','entretien.html#depannage'],['Avis clients','index.html#avis']]]
  ],
  legal: '© Energie Clim Service · SIRET 877 943 159 00013 · RCS Toulouse · Assurance Groupama',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez Energie Clim Service avec toutes vos réponses. L’équipe vous rappelle pour l’étude ou le dépannage.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Mon confort en 3 questions',
    target: 'contact.html',
    projetField: 'projet',
    passFields: ['lieu','actuel'],
    cta: 'Demander mon étude gratuite',
    note: 'Indications générales tirées des informations publiées par Energie Clim Service. Le bon équipement se choisit après l’étude thermique.',
    steps: [
      {k:'projet', short:'Besoin', q:'Votre besoin ?', o:[
        ['Climatisation','Rafraîchir l’été, chauffer l’hiver','Climatisation réversible ou gainable'],
        ['Chauffage','Changer de chauffage','PAC air/eau, chaudière, plancher chauffant'],
        ['Eau chaude','De l’eau chaude moins chère','Ballon thermodynamique'],
        ['Électricité','Des travaux électriques','Raccordement, mise aux normes'],
        ['Dépannage','Une panne ou un entretien','Diagnostic, contrat annuel']]},
      {k:'lieu', short:'Lieu', q:'C’est pour…', o:[
        ['maison','Une maison',''],
        ['appartement','Un appartement',''],
        ['pro','Un local professionnel','Bureau, commerce']]},
      {k:'actuel', short:'Aujourd’hui', q:'Vous chauffez avec…', o:[
        ['chaudiere','Une chaudière gaz ou fioul',''],
        ['electrique','Des radiateurs électriques',''],
        ['clim','Une clim ou une PAC',''],
        ['neuf','Rien : c’est du neuf',''],
        ['nsp','Je ne sais pas','']]}
    ],
    result: function(a){
      var P = {
        'Climatisation':['Votre climatisation','Climatisation réversible (PAC air/air) : chauffage l’hiver, fraîcheur l’été. Pour ne rien voir, la climatisation gainable diffuse l’air par des bouches discrètes depuis les combles ou un faux plafond.','chauffage-clim.html#clim'],
        'Chauffage':['Votre chauffage','La pompe à chaleur air/eau alimente vos radiateurs ou un plancher chauffant et peut produire l’eau chaude. Elle est éligible à des aides (MaPrimeRénov’, TVA réduite…).','chauffage-clim.html#pac'],
        'Eau chaude':['Votre eau chaude','Le ballon thermodynamique, dédié à l’eau chaude sanitaire, consomme jusqu’à 70 % de moins qu’un chauffe-eau électrique classique et peut bénéficier d’aides.','eau-chaude.html'],
        'Électricité':['Vos travaux électriques','Raccordement des équipements, vérification et mise aux normes NF C 15-100, thermostats et domotique.','electricite.html'],
        'Dépannage':['Votre dépannage','Diagnostic précis des pannes sur chaudières, pompes à chaleur, climatisations et installations électriques, et contrat d’entretien avec une visite par an.','entretien.html']
      }[a.projet] || ['Votre projet','','index.html'];
      var A = {chaudiere:' Remplacer une chaudière par une PAC air/eau se prépare avec une étude thermique : nous dimensionnons l’équipement.', electrique:' Avec des radiateurs électriques, la climatisation réversible ou la PAC peuvent réduire votre consommation.', clim:' Pour un équipement existant, pensez au contrat d’entretien.', neuf:' En neuf, le gainable et le plancher chauffant s’intègrent facilement.', nsp:''}[a.actuel] || '';
      return {t:P[0], p:P[1] + A + ' <br><br><b>Étude et devis gratuits.</b> Les aides dépendent de votre situation : ce n’est pas un conseil financier.', tags:[a.projet, 'Devis gratuit'], projet:a.projet, link:P[2], linkLabel:'En savoir plus'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel d’Energie Clim Service : une intelligence artificielle, pas un technicien de l’équipe. Je peux vous renseigner sur la climatisation, les pompes à chaleur, l’eau chaude, l’électricité et l’entretien, et vous aider à demander un devis. Que souhaitez-vous ?',
    sugg: ['C’est quoi une clim gainable ?','Une PAC air/eau, c’est pour moi ?','Vous faites des contrats d’entretien ?','Ma clim ne marche plus'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site d’Energie Clim Service. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- Energie Clim Service, à Plaisance-du-Touch (31830), intervient à Toulouse, ses environs et en Occitanie, pour particuliers et professionnels. Téléphone : 06 75 05 54 82. E-mail : contact@energieclimservice.fr. Horaires : non publiés. Assurance Groupama.\n- Installation : chaudières gaz, fioul ou biomasse ; pompes à chaleur air/eau (radiateurs, plancher chauffant, eau chaude, fonctionne jusqu’à -10/-15 °C, éligible MaPrimeRénov’ et TVA réduite) ; plancher chauffant ; radiateurs à inertie ; climatisation réversible (PAC air/air) ; climatisation gainable (unité dans les combles ou faux plafond, gaines et bouches discrètes) ; ballon thermodynamique (eau chaude, jusqu’à 70 % de consommation en moins, aides possibles). Étude thermique et dimensionnement, mise en service.\n- Électricité : raccordement des équipements, diagnostic et mise aux normes NF C 15-100, thermostats, domotique, sécurisation.\n- Entretien : contrat avec 1 visite par an (filtres, échangeurs, circuits, composants électriques, fluides frigorigènes, réglages). Dépannage : diagnostic et réparation de chaudières, PAC, climatisations, installations électriques.\n- Devis et analyse de projet gratuits.\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Aucun prix publié : propose un devis gratuit (06 75 05 54 82 ou page Contact).\n- Pour les aides, reste général et précise que ce n’est pas un conseil.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
