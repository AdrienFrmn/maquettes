window.SITE = {
  name: 'Branches de Vie',
  logo: 'assets/img/logo.png', logoW: 306, logoH: 148,
  tel: '06 15 12 39 58',
  email: 'contact@branchesdevie.com',
  address: '147 chemin des Bousquets, 31620 Bouloc · 160 chemin des Bertoulots, 31600 Eaunes',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=160+chemin+des+Bertoulots+31600+Eaunes',
  hours: null,
  hoursText: null,
  nav: [
    ['index.html','Accueil','home'],
    ['elagage.html','Élagage &amp; abattage','elagage'],
    ['entretien.html','Haies &amp; jardins','entretien'],
    ['arboriste.html','L’arboriste','arboriste'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Devis gratuit', short:'Devis', href:'contact.html#form'},
  footerText: 'Patrice Darré, arboriste grimpeur élagueur à Bouloc et Eaunes (31). Élagage, taille, démontage, abattage, dessouchage, entretien de haies et de jardins, contrat annuel. Intervention dans le Sud-Ouest.',
  footerCols: [
    ['Prestations', [['Élagage et taille','elagage.html#elagage'],['Démontage et abattage','elagage.html#abattage'],['Dessouchage et rognage','elagage.html#dessouchage'],['Haies et jardins','entretien.html'],['Contrat annuel','entretien.html#contrat']]],
    ['Branches de Vie', [['L’arboriste','arboriste.html'],['Réalisations','arboriste.html#photos'],['Devis gratuit','contact.html#form']]]
  ],
  legal: '© Branches de Vie · Patrice Darré · SIRET 822 364 485 00026 · Bouloc et Eaunes (31)',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez Branches de Vie avec toutes vos réponses. Patrice vous rappelle pour convenir d’un passage et établir votre devis gratuit.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Mon arbre en 3 questions',
    target: 'contact.html',
    projetField: 'projet',
    passFields: ['hauteur'],
    cta: 'Demander mon devis gratuit',
    note: 'Indications générales tirées des informations publiées par Branches de Vie. Le devis se fait après passage sur place.',
    steps: [
      {k:'projet', short:'Besoin', q:'De quoi avez-vous besoin ?', o:[
        ['Élagage ou taille','Élaguer ou tailler un arbre','Réduire, alléger, remettre en forme'],
        ['Démontage ou abattage','Abattre un arbre','Malade, dangereux ou mal placé'],
        ['Dessouchage','Retirer une souche','Dessouchage ou rognage'],
        ['Haies et jardin','Haies, arbustes, jardin','Taille, tonte, débroussaillage'],
        ['Contrat annuel','Un entretien à l’année','Contrat annuel sur mesure']]},
      {k:'hauteur', short:'Hauteur', q:'Quelle hauteur environ ?', o:[
        ['moins de 5 m','Moins de 5 m','Haie, arbuste, petit arbre'],
        ['5 à 15 m','De 5 à 15 m','Arbre adulte de jardin'],
        ['plus de 15 m','Plus de 15 m','Grand arbre, chantier d’envergure'],
        ['je ne sais pas','Je ne sais pas','On évaluera sur place']]},
      {k:'contrainte', short:'Contrainte', q:'Une contrainte particulière ?', o:[
        ['maison','Près de la maison','Toiture, façade, terrasse'],
        ['voisin','Branches chez le voisin','Ou le long d’une clôture'],
        ['reseaux','Câbles, route ou passage','Accès délicat'],
        ['aucune','Aucune en particulier','Terrain dégagé']]}
    ],
    result: function(a){
      var P = {
        'Élagage ou taille': ['Un élagage raisonné', 'Patrice monte dans l’arbre, encordé, pour couper les branches gênantes en respectant la croissance naturelle de la couronne. L’élagage ornemental se fait en général au repos végétatif ou en mi-saison ; les conifères peuvent être taillés toute l’année.', 'elagage.html#elagage'],
        'Démontage ou abattage': ['Un démontage en sécurité', 'Quand un arbre ne peut pas être sauvé ou devient dangereux, il est démonté morceau par morceau, depuis l’arbre, sans risque pour ce qui l’entoure.', 'elagage.html#abattage'],
        'Dessouchage': ['Dessouchage ou rognage', 'La souche est retirée ou rognée pour libérer la place.', 'elagage.html#dessouchage'],
        'Haies et jardin': ['L’entretien de vos haies et de votre jardin', 'Taille de haies de toutes hauteurs, arbustes, tonte avec ramassage ou mulching, bordures, désherbage, débroussaillage, feuilles, fruitiers.', 'entretien.html'],
        'Contrat annuel': ['Un contrat annuel', 'Un entretien adapté à chacun de vos végétaux, selon vos souhaits, avec des dépenses lissées sur l’année.', 'entretien.html#contrat']
      }[a.projet] || ['Votre arbre', '', 'elagage.html'];
      var h = {'plus de 15 m':' Pour les grands arbres, Patrice travaille en réseau avec des arboristes grimpeurs de la région.', 'je ne sais pas':' Pas de souci : la hauteur sera évaluée lors du passage.'}[a.hauteur] || '';
      var c = {maison:' Près d’une maison, le démontage par petites sections, retenues par cordes et poulies, évite les chutes de branches.', voisin:' Branches qui dépassent chez le voisin : c’est une des raisons les plus courantes de faire appel à un élagueur.', reseaux:' Précisez l’accès (câbles, route, passage) dans votre demande.'}[a.contrainte] || '';
      return {t:P[0], p:P[1] + h + c + ' <br><br><b>Les branches ?</b> Broyées sur place en paillage pour vos massifs, ou évacuées en filière de valorisation.', tags:[a.projet, a.hauteur, 'Devis gratuit'], projet:a.projet, link:P[2], linkLabel:'En savoir plus'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de Branches de Vie : une intelligence artificielle, pas Patrice. Je peux vous expliquer nos prestations d’élagage, d’abattage et d’entretien, et vous aider à demander un devis gratuit. Quel est votre besoin ?',
    sugg: ['Quand faut-il élaguer ?','Vous broyez les branches ?','Vous intervenez à Muret ?','C’est quoi un contrat annuel ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de Branches de Vie. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- Branches de Vie, entreprise d’élagage et d’abattage dirigée par Patrice Darré, arboriste grimpeur indépendant, diplômé du Certificat de Spécialisation Taille et soins aux arbres (aujourd’hui « Arboriste - Élagueur Grimpeur »). Adresses : 147 chemin des Bousquets, 31620 Bouloc et 160 chemin des Bertoulots, 31600 Eaunes. Intervient dans la région Sud-Ouest (Toulouse, Muret et alentours). Téléphone : 06 15 12 39 58. E-mail : contact@branchesdevie.com.\n- Propose un diagnostic global de l’arbre et de son environnement ; se déplace sur simple appel. Devis gratuit.\n- Travaille en réseau avec des arboristes grimpeurs de la région respectueux des bonnes pratiques : chantiers d’envergure possibles.\n- Clients : particuliers, entreprises, syndics, collectivités.\n- Prestations : élagage (ornemental, sylvicole, fruitier), taille, démontage, abattage, dessouchage, rognage ; entretien de haies de toutes hauteurs, taille d’arbustes, tonte avec ramassage ou mulching, bordures au rotofil, désherbage manuel ou mécanique, débroussaillage, ramassage ou broyage des feuilles, taille d’arbres fruitiers ; contrat annuel.\n- Broyage des branches sur place de préférence (le broyat garde l’humidité au pied des végétaux) ; sinon évacuation des déchets verts en filière de valorisation.\n- Élagage ornemental : en général au repos végétatif ou en mi-saison ; conifères toute l’année.\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Aucun prix publié : propose le devis gratuit (06 15 12 39 58 ou page Contact).\n- Pas de diagnostic à distance sur la santé d’un arbre : propose un passage de Patrice.\n- Pour les questions juridiques (voisinage), reste général, précise que ce n’est pas un conseil juridique.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
