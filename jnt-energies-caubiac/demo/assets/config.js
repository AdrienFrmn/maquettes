window.SITE = {
  name: 'JNT Énergies',
  logo: 'assets/img/logo.png', logoW: 189, logoH: 240,
  tel: '06 23 96 92 30',
  email: 'contact@jntenergies.fr',
  address: '97 chemin des Crêtes, 31480 Caubiac',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=97+chemin+des+Cr%C3%AAtes+31480+Caubiac',
  hours: [null, [[8,17]], [[8,17]], [[8,17]], [[8,17]], [[8,17]], null],
  hoursText: ['8h – 17h','8h – 17h','8h – 17h','8h – 17h','8h – 17h','Fermé','Fermé'],
  nav: [
    ['index.html','Accueil','home'],
    ['climatisation.html','Climatisation','clim'],
    ['chauffage.html','Chauffage','chauffage'],
    ['plomberie.html','Plomberie-sanitaire','plomberie'],
    ['energies.html','Énergies renouvelables','enr'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Demander un devis', short:'Devis', href:'contact.html#form'},
  footerText: 'Artisan qualifié RGE QualiPAC et Qualibois : climatisation, chauffage, plomberie-sanitaire et énergies renouvelables, depuis Caubiac.',
  footerCols: [
    ['Mes services', [['Climatisation','climatisation.html'],['Chauffage','chauffage.html'],['Plomberie-sanitaire','plomberie.html'],['Énergies renouvelables','energies.html']]],
    ['JNT Énergies', [['Qualifications RGE','index.html#rge'],['Réalisations','index.html#galerie'],['Contact','contact.html']]]
  ],
  legal: '© JNT Énergies · SIRET 912 675 410 00019 · 97 chemin des Crêtes, 31480 Caubiac',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez JNT Énergies avec toutes vos réponses, pour un rappel rapide.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Mon projet en 3 questions',
    target: 'contact.html',
    projetField: 'projet',
    passFields: ['logement','besoin'],
    cta: 'Demander mon devis',
    note: 'Indications générales tirées des informations publiées par JNT Énergies. L’étude se fait sur place.',
    steps: [
      {k:'projet', short:'Élément', q:'Votre projet concerne…', o:[
        ['Climatisation','Le froid','Climatisation, réversible'],
        ['Chauffage','Le chaud','PAC, chaudière, radiateurs'],
        ['Plomberie-sanitaire','L’eau','Chauffe-eau, salle de bain'],
        ['Énergies renouvelables','La nature','PAC, solaire, bois']]},
      {k:'besoin', short:'Besoin', q:'Il s’agit de…', o:[
        ['installation','Une installation neuve',''],
        ['remplacement','Remplacer un équipement',''],
        ['entretien','Un entretien',''],
        ['panne','Une panne ou une réparation','']]},
      {k:'logement', short:'Logement', q:'Pour…', o:[
        ['maison','Une maison',''],
        ['appartement','Un appartement',''],
        ['local','Un local professionnel','']]}
    ],
    result: function(a){
      var P = {
        'Climatisation':['La climatisation','Étude, installation, mise en service et entretien de votre climatisation.','climatisation.html'],
        'Chauffage':['Le chauffage','Pompe à chaleur, gainable, climatisation réversible, chaudière gaz à condensation, réseaux de chauffage, radiateurs, plancher chauffant, sèche-serviettes.','chauffage.html'],
        'Plomberie-sanitaire':['La plomberie-sanitaire','Chauffe-eau électrique, thermodynamique ou solaire, canalisations d’eau sanitaire, robinetterie, WC, baignoires, lavabos, douches, meubles, réseaux d’eaux usées.','plomberie.html'],
        'Énergies renouvelables':['Les énergies renouvelables','Pompe à chaleur, solaire, bois (granulés, bûches, poêle) et leur entretien.','energies.html']
      }[a.projet] || ['Votre projet','','index.html'];
      var A = (a.projet==='Chauffage'||a.projet==='Énergies renouvelables') ? ' <br><br>Les qualifications <b>RGE QualiPAC et Qualibois</b> de JNT Énergies vous permettent de bénéficier des aides de l’État si vous y êtes éligible.' : '';
      return {t:P[0], p:P[1] + A, tags:[a.projet, 'Étude sur place'], projet:a.projet, link:P[2], linkLabel:'En savoir plus'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de JNT Énergies : une intelligence artificielle, pas l’artisan lui-même. Je peux vous renseigner sur la climatisation, le chauffage, la plomberie, les énergies renouvelables et les horaires. Que puis-je faire pour vous ?',
    sugg: ['Vous installez des pompes à chaleur ?','C’est quoi QualiPAC ?','Vous faites l’entretien des clims ?','Quels sont vos horaires ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de JNT Énergies. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- JNT Énergies, artisan qualifié en installation d’équipements de confort climatique, 97 chemin des Crêtes, 31480 Caubiac. Téléphone 06 23 96 92 30, e-mail contact@jntenergies.fr. Du lundi au vendredi de 8h à 17h.\n- Qualifications RGE QualiPAC et Qualibois : travail dans le respect des normes, et possibilité de bénéficier des aides de l’État si le client y est éligible.\n- Climatisation : étude, installation, mise en service, entretien.\n- Chauffage : pompe à chaleur, gainable, climatisation réversible, chaudière gaz à condensation, réseaux de chauffage (installation, modification, réparation), radiateurs, plancher chauffant, sèche-serviettes.\n- Plomberie-sanitaire : chauffe-eau électrique, thermodynamique, solaire ; circuits d’eau sanitaire ; robinetterie, WC, baignoires, lavabos, douches, meubles ; réseaux d’eaux usées.\n- Énergies renouvelables : pompe à chaleur, solaire, bois (granulés, bûches, poêle), entretien.\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Zone d’intervention, prix et montants d’aides : non publiés, propose un devis (06 23 96 92 30 ou page Contact).\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
