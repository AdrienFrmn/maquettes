window.SITE = {
  name: 'Savert Énergie',
  logo: 'assets/img/logo.png', logoW: 94, logoH: 94,
  wordmark: '<b>SAVERT</b><small>Dépannage · Maintenance · SAV</small>',
  tel: '05 40 80 43 00',
  email: 'contact@vertener.fr',
  address: '15 impasse Romain Rolland, 31600 Muret',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Savert+15+impasse+Romain+Rolland+31600+Muret',
  hours: null,
  social: [['Facebook','https://www.facebook.com/VertenerEnergie/'],['Instagram','https://www.instagram.com/vertenersavert_/']],
  nav: [
    ['index.html','Accueil','home'],
    ['prestations.html','Prestations','prestations'],
    ['equipements.html','Équipements','equipements'],
    ['entreprise.html','L’entreprise','entreprise'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Demander une intervention', short:'Intervention', href:'contact.html#form'},
  footerText: 'Dépannage, maintenance, mise en service et SAV de climatisations, pompes à chaleur, chauffe-eau, VMC, chaudières et panneaux solaires, depuis Muret.',
  footerCols: [
    ['Prestations', [['Dépannage','prestations.html#depannage'],['Maintenance &amp; entretien','prestations.html#maintenance'],['Mise en service','prestations.html#mise-en-service'],['SAV','prestations.html#sav'],['Station technique','prestations.html#station']]],
    ['Équipements', [['Climatisation','equipements.html#clim'],['Pompe à chaleur','equipements.html#pac'],['Eau chaude sanitaire','equipements.html#ecs'],['Ventilation','equipements.html#vmc'],['Chaudière','equipements.html#chaudiere'],['Solaire','equipements.html#solaire']]]
  ],
  legal: '© SARL Savert · 15 impasse Romain Rolland, 31600 Muret',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez Savert avec toutes vos réponses. L’équipe vous rappelle pour fixer l’intervention.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'De quoi avez-vous besoin ?',
    target: 'contact.html',
    projetField: 'equipement',
    cta: 'Continuer ma demande',
    note: 'Savert vous rappelle pour qualifier la panne et fixer le rendez-vous. Aucun prix ni délai n’est annoncé en ligne.',
    passFields: ['prestation','urgence'],
    steps: [
      {k:'equipement', short:'Équipement', q:'Sur quel équipement ?', o:[
        ['Climatisation','Climatisation','Climatisation réversible'],
        ['Pompe à chaleur','Pompe à chaleur','Chauffage par PAC'],
        ['Eau chaude sanitaire','Eau chaude','Ballon thermodynamique, chauffe-eau solaire'],
        ['Ventilation','Ventilation','VMC simple ou double flux'],
        ['Chaudière','Chaudière','Gaz ou fioul'],
        ['Solaire','Panneaux solaires','Photovoltaïque en autoconsommation']]},
      {k:'prestation', short:'Besoin', q:'Quel est votre besoin ?', o:[
        ['Dépannage','Une panne','Ça ne marche plus, un code erreur, un bruit'],
        ['Maintenance & entretien','Un entretien','Visite d’entretien, contrôle'],
        ['Mise en service','Une mise en service','Équipement neuf à mettre en route'],
        ['SAV','Le SAV','Suivi d’une installation existante'],
        ['Autre','Autre chose','Je préciserai']]},
      {k:'urgence', short:'Urgence', q:'C’est urgent ?', o:[
        ['Urgent','Oui, c’est urgent','Plus de chauffage, plus d’eau chaude…'],
        ['Cette semaine','Dans la semaine',''],
        ['Pas pressé','Pas pressé','Je planifie']]}
    ],
    result: function(a){
      var p = {
        'Dépannage':'Savert intervient en dépannage sur votre ' + a.equipement.toLowerCase() + ' : diagnostic, recherche de la panne, réparation.',
        'Maintenance & entretien':'Savert assure la maintenance et l’entretien de votre ' + a.equipement.toLowerCase() + ', pour qu’il dure et consomme moins.',
        'Mise en service':'Savert réalise la mise en service de votre ' + a.equipement.toLowerCase() + ', réglages compris.',
        'SAV':'Savert assure le service après-vente de votre ' + a.equipement.toLowerCase() + '.',
        'Autre':'Décrivez votre besoin : Savert vous rappelle pour en parler.'
      };
      return {t: (a.prestation || 'Intervention') + ' · ' + a.equipement, p: (p[a.prestation] || p.Autre) + (a.urgence === 'Urgent' ? ' Votre demande sera marquée urgente.' : ''), tags:[a.equipement, a.prestation, a.urgence].filter(Boolean), projet:a.equipement, link:'equipements.html', linkLabel:'Voir les équipements'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de Savert : une intelligence artificielle, pas un technicien. Je peux vous orienter (dépannage, entretien, mise en service) et vous aider à préparer votre demande d’intervention. Quel équipement vous pose souci ?',
    sugg: ['Ma pompe à chaleur ne chauffe plus','Vous faites l’entretien des clims ?','Comment demander une intervention urgente ?','Où êtes-vous basés ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de Savert Énergie. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- SARL Savert, 15 impasse Romain Rolland, 31600 Muret. Téléphone : 05 40 80 43 00. E-mail : contact@vertener.fr.\n- Prestations : dépannage, maintenance et entretien, mise en service, SAV, station technique.\n- Équipements : climatisations réversibles, pompes à chaleur chauffage, panneaux photovoltaïques en autoconsommation, eau chaude sanitaire (ballon thermodynamique, chauffe-eau solaire), ventilation simple ou double flux, chaudières gaz et fioul.\n- Dirigée par deux frères : William Deal (responsable technique) et James Deal (responsable relation client). Basée à Muret depuis de nombreuses années. Agréments techniques et commerciaux de très nombreux fabricants. Site spécialisé pour les installations : Vertener.\n- Horaires, zone d’intervention, délais, prix : non publiés.\nRègles :\n- Réponses courtes (80 mots maximum), ton simple et rassurant, texte brut sans markdown.\n- Tu peux donner des vérifications simples et sans danger (disjoncteur, thermostat, piles de télécommande, code erreur à noter), jamais d’intervention sur le circuit frigorifique, le gaz ou l’électricité interne.\n- Si odeur de gaz : dis de quitter les lieux et d’appeler le numéro d’urgence gaz, pas Savert.\n- Tu ne connais ni prix ni délais : propose d’appeler le 05 40 80 43 00 ou la page Demande d’intervention.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
