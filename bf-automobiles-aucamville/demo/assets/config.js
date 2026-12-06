window.SITE = {
  name: 'BF Automobiles',
  logo: 'assets/img/logo-web.png', logoW: 320, logoH: 59,
  tel: '05 61 34 15 04',
  email: 'contact@bf-automobiles.com',
  address: '51 route de Paris, 31140 Aucamville',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=BF+Automobiles+51+route+de+Paris+31140+Aucamville',
  hours: {1:[[8,12],[14,19]],2:[[8,12],[14,19]],3:[[8,12],[14,19]],4:[[8,12],[14,19]],5:[[8,12],[14,19]],6:[[9,12],[14,18]],0:null},
  hoursText: ['8h – 12h · 14h – 19h','8h – 12h · 14h – 19h','8h – 12h · 14h – 19h','8h – 12h · 14h – 19h','8h – 12h · 14h – 19h','9h – 12h · 14h – 18h'],
  social: [['Facebook','https://www.facebook.com/BF-Automobiles-1048605505183326/']],
  nav: [
    ['index.html','Accueil','home'],
    ['vehicules.html','Acheter','vehicules'],
    ['vendre.html','Vendre','vendre'],
    ['atelier.html','Atelier','atelier'],
    ['faq.html','FAQ','faq'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Nous contacter', short:'Contact', href:'contact.html#form'},
  footerText: 'Centre automobile multimarques à Aucamville, au nord de Toulouse : vente de véhicules d’occasion, dépôt-vente, rachat direct et atelier mécanique.',
  footerCols: [
    ['Acheter &amp; vendre', [['Nos véhicules','vehicules.html'],['Dépôt-vente','vendre.html#formules'],['Rachat direct','vendre.html#formules'],['Questions fréquentes','faq.html']]],
    ['Atelier', [['Mécanique multimarques','atelier.html'],['Rendez-vous atelier','contact.html?objet=Rendez-vous%20atelier#form']]]
  ],
  legal: '© BF Automobiles · SARL · 51 route de Paris, 31140 Aucamville',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez BF Automobiles avec toutes vos réponses. L’équipe vous rappelle rapidement.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis complétez.',
  tool: {
    title: 'Quelle formule pour vendre votre voiture ?',
    target: 'contact.html',
    projetField: 'formule',
    fixed: {objet:'Vendre mon véhicule'},
    cta: 'Demander l’expertise gratuite',
    note: 'L’expertise de votre voiture est gratuite. Le prix se fixe ensemble après l’expertise : aucun montant n’est annoncé en ligne.',
    passFields: ['modele'],
    steps: [
      {k:'priorite', short:'Priorité', q:'Qu’est-ce qui compte le plus pour vous ?', o:[
        ['vite','Vendre vite','Je veux être payé rapidement'],
        ['garder','Garder ma voiture','Je continue à rouler pendant la vente'],
        ['tranquille','Ne m’occuper de rien','Visites, essais, papiers : vous gérez tout']]},
      {k:'etat', short:'Véhicule', q:'Votre voiture, c’est plutôt…', o:[
        ['recent','Récente, bien entretenue','Carnet suivi, peu de kilomètres'],
        ['moyen','Dans la moyenne','Quelques années, des kilomètres'],
        ['ancien','Ancienne ou à réparer','Beaucoup de kilomètres, des frais à prévoir']]},
      {k:'modele', short:'Modèle', q:'Quel modèle ?', text:true, ph:'Ex. : Renault Clio IV, 2017, 90 000 km', hint:'Marque, modèle, année, kilométrage. Vous pouvez passer.'}
    ],
    result: function(a){
      var f;
      if(a.priorite === 'vite' || a.etat === 'ancien') f = ['Rachat direct','Si votre véhicule correspond à notre politique commerciale, le rachat direct vous apporte rapidité et sécurité : vous repartez avec votre chèque.'];
      else if(a.priorite === 'garder') f = ['Dépôt-vente virtuel','La formule la plus économique : on photographie votre voiture, on diffuse l’annonce (Le Bon Coin, La Centrale, L’Argus…) et on gère appels, essais et paiement. Vous continuez à rouler.'];
      else f = ['Dépôt-vente physique','La formule la plus efficace : vous déposez la voiture sur notre parc, on assure sa préparation esthétique, on reçoit les acheteurs et on vend à votre place.'];
      return {t: f[0], p: f[1] + ' Frais de mise en dépôt offerts, commission seulement une fois vendue.', tags:[f[0], a.modele].filter(Boolean), projet:f[0], link:'vendre.html#formules', linkLabel:'Comparer les 3 formules'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de BF Automobiles : une intelligence artificielle, pas un vendeur. Je peux vous parler de nos véhicules, du dépôt-vente, du rachat direct ou de l’atelier, et vous aider à nous contacter. Vous cherchez à acheter, vendre ou réparer ?',
    sugg: ['Comment marche le dépôt-vente ?','Vous reprenez ma voiture ?','Quelles garanties sur vos occasions ?','Vous êtes ouverts le samedi ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de BF Automobiles. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- BF Automobiles, centre automobile multimarques, 51 route de Paris, 31140 Aucamville (nord de Toulouse). Téléphone : 05 61 34 15 04. E-mail : contact@bf-automobiles.com.\n- Horaires : lundi à vendredi 8h-12h et 14h-19h, samedi 9h-12h et 14h-18h.\n- Achat : véhicules d’occasion multimarques contrôlés et préparés par les mécaniciens. Garanties de 3 à 60 mois. Reprise et financement possibles. Le stock change souvent : renvoie vers la page Acheter ou le téléphone, ne cite pas de véhicule précis.\n- Vente : dépôt-vente virtuel (vous gardez la voiture, annonce diffusée sur Le Bon Coin, La Centrale, L’Argus, AutoScout24, Autoreflex), dépôt-vente physique sur le parc (préparation esthétique, vente à votre place), rachat direct si le véhicule correspond à la politique commerciale. Frais de mise en dépôt offerts, commission uniquement à la vente, selon le prix. Mandat de 4 mois renouvelable, sans exclusivité. Expertise gratuite. Paiement sécurisé, formalités administratives gérées. Possible même si le propriétaire quitte la région.\n- Atelier : mécanique automobile multimarques.\nRègles :\n- Réponses courtes (80 mots maximum), ton commerçant et rassurant, texte brut sans markdown.\n- Tu ne connais ni cote ni prix de rachat ni montant de commission ni tarif atelier : propose l’expertise gratuite, le 05 61 34 15 04 ou la page Contact.\n- Ne donne pas de conseil de crédit personnalisé.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
