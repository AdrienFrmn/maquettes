window.SITE = {
  name: 'ABC Charpente',
  logo: 'assets/img/logo.jpg', logoW: 355, logoH: 171,
  tel: '05 62 36 18 51',
  email: 'abc.charpente@orange.fr',
  address: '3 rue des Chênes, 65800 Orleix',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=ABC+Charpente+3+rue+des+Ch%C3%AAnes+65800+Orleix',
  hours: null,
  hoursText: null,
  nav: [
    ['index.html','Accueil','home'],
    ['prestations.html','Prestations','prestations'],
    ['fenetres-de-toit.html','Fenêtres de toit','velux'],
    ['entreprise.html','L’entreprise','entreprise'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Devis gratuit', short:'Devis', href:'contact.html#form'},
  footerText: 'Charpente, couverture, zinguerie, isolation, ossature bois, fenêtres de toit, démoussage et traitement des bois, en neuf et en rénovation. Artisan installé à Orleix depuis 2006, installateur-conseil VELUX.',
  footerCols: [
    ['Prestations', [['Charpente &amp; ossature','prestations.html#charpente'],['Couverture &amp; zinguerie','prestations.html#toiture'],['Isolation &amp; diagnostic','prestations.html#isolation'],['Démoussage &amp; traitements','prestations.html#entretien'],['Fenêtres de toit','fenetres-de-toit.html']]],
    ['ABC Charpente', [['L’entreprise','entreprise.html'],['Contact','contact.html']]]
  ],
  legal: '© SARL ABC Charpente · Gérant Jérôme Lestrade · SIRET 493 134 779 00039 · RCS Tarbes · 3 rue des Chênes, 65800 Orleix',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez ABC Charpente avec toutes vos réponses, pour un devis gratuit.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Mon toit en 3 questions',
    target: 'contact.html',
    projetField: 'projet',
    passFields: ['type','urgence'],
    cta: 'Demander mon devis gratuit',
    note: 'Indications générales tirées des informations publiées par ABC Charpente. Le devis se fait après visite.',
    steps: [
      {k:'projet', short:'Besoin', q:'De quoi votre toit a-t-il besoin ?', o:[
        ['Fenêtre de toit','Une fenêtre de toit','Création, remplacement, store, volet'],
        ['Démoussage','Un nettoyage','Démoussage, hydrofugation'],
        ['Couverture / zinguerie','Une réparation','Tuiles, ardoises, gouttières'],
        ['Isolation','Une meilleure isolation','Combles, rampants, diagnostic thermique'],
        ['Charpente / ossature bois','Une charpente, une extension','Charpente, garage, abri, pergola']]},
      {k:'type', short:'Projet', q:'Il s’agit…', o:[
        ['renovation','D’une rénovation, d’un entretien',''],
        ['neuf','D’une construction neuve',''],
        ['diagnostic','D’abord d’un avis, d’un diagnostic','']]},
      {k:'urgence', short:'Délai', q:'Quand ?', o:[
        ['urgent','Rapidement','Fuite, tuiles envolées…'],
        ['mois','Dans les prochains mois',''],
        ['reflexion','Je me renseigne','']]}
    ],
    result: function(a){
      var P = {
        'Fenêtre de toit':['Votre fenêtre de toit','Création, remplacement, étanchéité, puits de lumière, stores, volets roulants et motorisation, par un installateur-conseil VELUX.','fenetres-de-toit.html'],
        'Démoussage':['Votre démoussage','Mousses, algues et lichens éliminés sur la toiture (et terrasses, murs, façades), puis hydrofugation pour imperméabiliser la couverture et prolonger sa durée de vie.','prestations.html#entretien'],
        'Couverture / zinguerie':['Votre couverture','Tuile, ardoise, bac acier ou EPDM, avec film de sous-toiture ; gouttières, descentes et entourages de cheminée en zinc.','prestations.html#toiture'],
        'Isolation':['Votre isolation','Toiture, combles perdus ou aménagés, façade, par l’intérieur ou l’extérieur, en laine de roche, ouate de cellulose ou isolant mince, avec contrôle à la caméra thermique.','prestations.html#isolation'],
        'Charpente / ossature bois':['Votre charpente','Charpente traditionnelle, fermette, poutre en I, lamellé-collé, transformation ; ossature bois pour une extension, un garage, un abri ou un chalet. Projet visualisé en 3D.','prestations.html#charpente']
      }[a.projet] || ['Votre projet','','prestations.html'];
      var U = a.urgence === 'urgent' ? ' Pour une urgence, le plus simple est d’appeler le 06 26 13 41 51.' : '';
      var D = a.type === 'diagnostic' ? ' Un diagnostic à la caméra thermique infrarouge peut aussi repérer les manques d’isolation et l’humidité.' : '';
      return {t:P[0], p:P[1] + D + U + ' <br><br>Conseils personnalisés et <b>devis gratuit</b>.', tags:[a.projet, 'Orleix · 65'], projet:a.projet, link:P[2], linkLabel:'Voir la prestation'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel d’ABC Charpente : une intelligence artificielle, pas Jérôme Lestrade. Je peux vous renseigner sur la charpente, la couverture, les fenêtres de toit, l’isolation et le démoussage. Que puis-je faire pour vous ?',
    sugg: ['Vous posez des fenêtres de toit ?','Vous faites le démoussage ?','C’est quoi la caméra thermique ?','Où êtes-vous situés ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site d’ABC Charpente. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- SARL ABC Charpente, créée en 2006, gérant Jérôme Lestrade, artisan expérimenté. Siège 3 rue des Chênes, dépôt de 150 m2 au 11 bis rue des Gaydous, 65800 Orleix (Hautes-Pyrénées). Téléphones 05 62 36 18 51 et 06 26 13 41 51, e-mail abc.charpente@orange.fr. Horaires non publiés.\n- Spécialiste et installateur-conseil VELUX : création, remplacement, étanchéité, puits de lumière, stores, volets roulants, motorisation.\n- Neuf et rénovation : charpente (traditionnelle, fermette, poutre en I, lamellé-collé, transformation) ; couverture (tuile, ardoise, bac acier, EPDM, film de sous-toiture systématique) ; zinguerie (gouttières, descentes, entourages de cheminée, toit terrasse zinc, habillages alu et zinc) ; planches de rive et lambris ; isolation (toiture, façade, combles perdus ou aménagés, intérieur ou extérieur ; laine de roche, ouate de cellulose, isolant mince) ; ossature bois (maison, extension, garage, abri, chalet) ; démoussage et hydrofugation ; traitement des bois (capricorne, vrillette, lyctus, termites, mérule) ; désinsectisation (guêpes, frelons, fourmis) ; aménagements (avancée de toit, auvent, pergola, terrasse bois, solivage, plancher, cloisons) ; diagnostic thermographique avec rapport écrit.\n- Services : projets personnalisés, devis gratuit, visualisation 3D, caméra thermique infrarouge. Produits français ou certifiés (tuiles terre cuite françaises NF, bois de provenance connue).\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Prix : non publiés, propose un devis gratuit. Zone d’intervention exacte : non publiée, invite à appeler.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
