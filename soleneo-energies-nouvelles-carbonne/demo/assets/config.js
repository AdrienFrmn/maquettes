window.SITE = {
  name: 'ENSEM Énergies & Confort',
  logo: 'assets/img/logo.png', logoW: 854, logoH: 375,
  tel: '05 61 97 62 12',
  email: 'contact@soleneo.fr',
  address: '72 chemin de l’Industrie, 31390 Carbonne',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Soleneo+72+chemin+de+l%27Industrie+31390+Carbonne',
  hours: null,
  nav: [
    ['index.html','Accueil','home'],
    ['installer.html','Installer','installer'],
    ['entretenir.html','Ramonage &amp; entretien','entretenir'],
    ['ensem.html','Qui sommes-nous','ensem'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Mon projet', short:'Projet', href:'contact.html#form'},
  footerText: 'Chauffage bois, photovoltaïque, climatisation, ventilation, ramonage et maintenance en Volvestre, Comminges et Ariège. Soleneo (Carbonne) et RSG Drigo (Lézat-sur-Lèze).',
  footerCols: [
    ['Installer', [['Chauffage bois','installer.html#bois'],['Photovoltaïque','installer.html#pv'],['Pompe à chaleur','installer.html#pac'],['Ventilation &amp; confort','installer.html#confort']]],
    ['Entretenir', [['Ramonage','entretenir.html#ramonage'],['Entretien chaudière','entretenir.html#chaudiere'],['Conduits','entretenir.html#conduits'],['Réserver','contact.html?besoin=Entretenir#form']]]
  ],
  legal: '© ENSEM · Soleneo, 72 chemin de l’Industrie, 31390 Carbonne · RSG Drigo, 100 route de la Barthète, 09210 Lézat-sur-Lèze',
  doneText: 'Sur le site en ligne, votre demande arriverait directement à la bonne agence (Soleneo ou RSG Drigo) avec toutes vos réponses. L’équipe vous rappelle pour fixer l’étude ou le passage.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Votre projet',
    target: 'contact.html',
    projetField: 'equipement',
    cta: 'Continuer ma demande',
    note: 'Étude gratuite pour les installations. Aucun prix n’est annoncé en ligne.',
    passFields: ['besoin','delai'],
    steps: [
      {k:'besoin', short:'Besoin', q:'Vous voulez…', o:[
        ['Installer','Installer un équipement','Poêle, insert, panneaux solaires, clim, PAC…'],
        ['Entretenir','Faire ramoner ou entretenir','Ramonage, entretien de chaudière ou de poêle']]},
      {k:'equipement', short:'Équipement', q:'Quel équipement ?', o:[
        ['Poêle ou insert à bois','Poêle ou insert à bois',''],
        ['Poêle ou chaudière à granulés','Granulés','Poêle ou chaudière'],
        ['Cheminée','Cheminée, conduit',''],
        ['Photovoltaïque','Panneaux photovoltaïques',''],
        ['Climatisation + photovoltaïque','Clim + photovoltaïque','L’offre du moment'],
        ['Pompe à chaleur','Pompe à chaleur air/eau',''],
        ['Ventilation / puits de lumière','Ventilation, puits de lumière','']]},
      {k:'delai', short:'Quand', q:'Pour quand ?', o:[
        ['Dès que possible','Dès que possible',''],
        ['Avant l’hiver','Avant l’hiver',''],
        ['Je me renseigne','Je me renseigne','']]}
    ],
    result: function(a){
      var ent = a.besoin === 'Entretenir';
      var t = ent ? 'RSG Drigo · Lézat-sur-Lèze' : 'Soleneo · Carbonne';
      var p = ent ? 'Votre demande va à l’agence de Lézat-sur-Lèze, spécialiste du ramonage et de la maintenance (05 61 69 21 14). Indiquez vos disponibilités : l’équipe vous propose un passage.' : 'Votre demande va à l’agence de Carbonne et son show-room, pour l’étude gratuite et l’installation (05 61 97 62 12).';
      return {t:t, p:p, img: ent ? 'assets/img/conduit.jpg' : (/photo|Clim/i.test(a.equipement) ? 'assets/img/solaire-chantier.jpg' : 'assets/img/insert-bois.jpg'), tags:[a.besoin, a.equipement, a.delai].filter(Boolean), projet:a.equipement, link: ent ? 'entretenir.html' : 'installer.html', linkLabel: ent ? 'Ramonage et entretien' : 'Nos installations'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel d’ENSEM : une intelligence artificielle, pas un technicien. Je peux vous orienter vers la bonne agence (installation à Carbonne, ramonage et entretien à Lézat) et vous aider à préparer votre demande. Quel est votre projet ?',
    sugg: ['Je veux faire ramoner ma cheminée','Un poêle à bois pour 100 m² ?','Votre offre clim + photovoltaïque ?','Intervenez-vous en Ariège ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site d’ENSEM Énergies & Confort. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- ENSEM regroupe deux entreprises artisanales : Soleneo, agence et show-room de Carbonne (72 chemin de l’Industrie, 31390 Carbonne, 05 61 97 62 12), pour les installations solaires, bois et ventilation ; RSG Drigo, agence de Lézat-sur-Lèze (100 route de la Barthète, 09210 Lézat-sur-Lèze, 05 61 69 21 14), pour le ramonage et la maintenance. Près de 20 ans d’activité. Depuis le 4 juin 2026, RSG Drigo est dirigée par David Bouffartigues, après Bruno Drigo.\n- Installations : chauffage bois (poêles, inserts, chaudières bois et granulés), photovoltaïque, climatisation, pompe à chaleur air/eau Easypell, chauffe-eau solaire, ventilation, puits de lumière, ventilateurs de plafond. Offre du moment : climatisation + photovoltaïque, étude gratuite.\n- Entretien : ramonage, entretien de chaudières et poêles à bois et à granulés, conduits de fumée.\n- Zone : Volvestre, Comminges, Ariège.\n- Horaires, prix, délais, aides financières : non publiés.\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Conseils généraux seulement (par exemple : des bûches bien sèches, un conduit adapté) ; pour un dimensionnement, propose l’étude gratuite.\n- Oriente vers Carbonne pour une installation, vers Lézat pour le ramonage et l’entretien.\n- Ne donne pas d’obligation réglementaire précise sur le ramonage : conseille de vérifier auprès de la mairie ou de son assureur.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
