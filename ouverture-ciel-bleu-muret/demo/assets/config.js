window.SITE = {
  name: 'Ouverture Ciel Bleu',
  wordmark: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="2" y="2" width="36" height="36" rx="9" fill="#1e7fcc"/><rect x="6" y="6" width="13" height="28" rx="3" fill="#8cc8f5"/><rect x="21" y="6" width="13" height="28" rx="3" fill="#bfe0fa"/><circle cx="29" cy="13" r="4" fill="#ea5a1c"/></svg>Ouverture Ciel Bleu',
  tel: '05 61 16 08 51',
  email: 'ouverturecielbleu2010@gmail.com',
  address: '76 rue de la Pique d’Estats, 31600 Muret',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Ouverture+Ciel+Bleu+76+rue+de+la+Pique+d%27Estats+31600+Muret',
  hours: null,
  hoursText: ['Ouvert · heures à préciser','Ouvert · heures à préciser','Ouvert · heures à préciser','Ouvert · heures à préciser','Ouvert · heures à préciser','',''],
  nav: [
    ['index.html','Accueil','home'],
    ['verandas.html','Vérandas &amp; pergolas','verandas'],
    ['menuiseries.html','Fenêtres, portes, volets','menuiseries'],
    ['realisations.html','Réalisations','realisations'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Devis gratuit', short:'Devis', href:'contact.html#form'},
  footerText: 'Menuiserie aluminium et PVC à Muret depuis plus de 15 ans : vérandas, pergolas, fenêtres, portes, volets. Fabriqué en France, posé par nos poseurs salariés. RGE et QUALIBAT.',
  footerCols: [
    ['Nos produits', [['Vérandas','verandas.html'],['Pergolas','verandas.html#pergolas'],['Fenêtres et baies','menuiseries.html#fenetres'],['Volets roulants','menuiseries.html#volets'],['Portails','menuiseries.html#portails']]],
    ['Ouverture Ciel Bleu', [['Réalisations','realisations.html'],['Notre atelier','verandas.html#atelier'],['Aides RGE','index.html#aides'],['Zone d’intervention','contact.html#zone']]]
  ],
  legal: '© Ouverture Ciel Bleu · SIREN 524 259 272 · 76 rue de la Pique d’Estats, 31600 Muret',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez Ouverture Ciel Bleu avec toutes vos réponses. L’équipe vous recontacte pour fixer un rendez-vous et établir votre devis personnalisé.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Mon projet en 3 questions',
    target: 'contact.html',
    projetField: 'projet',
    cta: 'Demander mon devis',
    note: 'Indications générales tirées des informations publiées par Ouverture Ciel Bleu. Le devis personnalisé se fait après visite.',
    steps: [
      {k:'projet', short:'Projet', q:'Quel est votre projet ?', o:[
        ['Véranda','Une véranda','Une pièce en plus, baignée de lumière'],
        ['Pergola','Une pergola','De l’ombre sur la terrasse'],
        ['Fenêtres et baies','Des fenêtres ou une baie','Isolation renforcée, alu ou PVC'],
        ['Volets roulants','Des volets roulants','Solaires ou électriques, avec moustiquaire'],
        ['Porte ou portail','Une porte ou un portail','Porte d’entrée, portail de clôture']]},
      {k:'usage', short:'Usage', q:'Vous l’imaginez plutôt…', o:[
        ['vivre','Pour vivre toute l’année','Confort été comme hiver'],
        ['ete','Pour la belle saison','Repas, détente, terrasse'],
        ['isoler','Pour mieux isoler','Moins de pertes de chaleur, moins de factures'],
        ['securite','Pour la sécurité et le confort','Fermeture, motorisation']]},
      {k:'quand', short:'Délai', q:'Pour quand ?', o:[
        ['Dès que possible','Dès que possible',''],
        ['Dans les 6 mois','Dans les 6 mois',''],
        ['Je me renseigne','Je me renseigne','']]}
    ],
    result: function(a){
      var P = {
        'Véranda': ['Votre véranda sur mesure', 'Toiture fabriquée et prémontée dans notre atelier de Muret, posée par nos poseurs salariés, sans sous-traitance.', 'verandas.html'],
        'Pergola': ['Votre pergola', 'Une pergola personnalisée pour profiter de la terrasse, posée par nos poseurs salariés.', 'verandas.html#pergolas'],
        'Fenêtres et baies': ['Vos fenêtres à isolation renforcée', 'Fenêtres et baies vitrées en aluminium ou PVC fabriquées en France, pour limiter les pertes de chaleur.', 'menuiseries.html#fenetres'],
        'Volets roulants': ['Vos volets roulants', 'Volets roulants solaires ou électriques, avec moustiquaire si vous le souhaitez.', 'menuiseries.html#volets'],
        'Porte ou portail': ['Votre porte ou votre portail', 'Portes d’entrée et portails posés par nos poseurs maison.', 'menuiseries.html#portails']
      }[a.projet] || ['Votre projet', '', 'index.html'];
      var u = {vivre:'Pour une pièce à vivre toute l’année, on parlera isolation de la toiture et des vitrages dès le premier rendez-vous.', ete:'Pour la belle saison, pensez à l’orientation et à la protection solaire : on en parle sur place.', isoler:'Nos certifications RGE et QUALIBAT ouvrent droit à des aides financières de l’État, sous conditions.', securite:'Motorisation, fermeture, moustiquaire : précisez vos attentes dans la demande.'}[a.usage] || '';
      return {t:P[0], p:P[1] + ' ' + u + ' <br><br><b>À préparer :</b> quelques photos de l’existant et, si possible, les dimensions approximatives. Intervention dans un rayon de 100 km autour de Muret.', tags:[a.projet, a.quand, 'RGE · QUALIBAT'], projet:a.projet, link:P[2], linkLabel:'Voir la page'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel d’Ouverture Ciel Bleu : une intelligence artificielle, pas un membre de l’équipe. Je peux vous parler de nos vérandas, pergolas, fenêtres et volets, de notre zone d’intervention et vous aider à demander un devis. Quel est votre projet ?',
    sugg: ['Vous fabriquez vos vérandas ?','Vous intervenez à Saint-Gaudens ?','Avez-vous des volets solaires ?','Ai-je droit à des aides ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site d’Ouverture Ciel Bleu. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- Ouverture Ciel Bleu, menuiserie aluminium et PVC, implantée à Muret depuis plus de 15 ans. Adresse : 76 rue de la Pique d’Estats, 31600 Muret. Téléphone : 05 61 16 08 51. E-mail : ouverturecielbleu2010@gmail.com.\n- Produits fabriqués en France, conformes aux normes. Pose uniquement par des poseurs maison salariés, sans sous-traitance. Atelier sur place pour fabriquer et prémonter les toitures de vérandas.\n- Certifications RGE et QUALIBAT, qui ouvrent droit à des aides financières de l’État pour les clients (sous conditions).\n- Services : fabrication sur mesure, fenêtres à isolation thermique renforcée, portes d’entrée et fenêtres, baies vitrées, vérandas sur mesure, pergolas personnalisées, volets roulants solaires et électriques avec moustiquaire, portails.\n- Zone : rayon de 100 km autour de Muret. Ouvert du lundi au vendredi (heures non précisées), fermé pendant les congés d’été, d’hiver et les fêtes.\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Aucun prix publié : propose un devis personnalisé (05 61 16 08 51 ou page Contact).\n- Pour les aides, reste général et précise que ce n’est pas un conseil ; l’équipe vérifiera l’éligibilité.\n- Pour savoir si une commune est dans la zone, rappelle le rayon de 100 km autour de Muret et propose d’appeler en cas de doute.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
