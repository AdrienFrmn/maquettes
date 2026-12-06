window.SITE = {
  name: 'Jérôme Jardins',
  wordmark: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 3C10 3 4 8 4 15c0 2 .6 3.8 1.6 5.2C7 14 11 10 16 8c-4 3-7 7-8.4 12.6.9.3 1.9.4 2.9.4C17 21 21 15 20 3z"/></svg>Jérôme Jardins',
  tel: '06 24 50 47 36',
  email: 'contact@jerome-jardins.eu',
  address: '9 bis route de Bessières, 31180 Saint-Geniès-Bellevue',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=J%C3%A9r%C3%B4me+Jardins+9+bis+route+de+Bessi%C3%A8res+31180+Saint-Geni%C3%A8s-Bellevue',
  hours: null,
  nav: [
    ['index.html','Accueil','home'],
    ['prestations.html','Prestations &amp; tarifs','prestations'],
    ['realisations.html','Avant / après','realisations'],
    ['jerome.html','Qui suis-je ?','jerome'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Devis gratuit', short:'Devis', href:'contact.html#form'},
  footerText: 'Entretien de jardins et d’espaces verts à Toulouse et dans le nord-est toulousain, par un ouvrier paysagiste diplômé. Services à la personne.',
  footerCols: [
    ['Prestations', [['Entretien à la carte','prestations.html#carte'],['Forfaits Fréquence','prestations.html#frequence'],['Forfaits Liberté','prestations.html#liberte'],['Avant / après','realisations.html']]],
    ['Jérôme Jardins', [['Qui suis-je ?','jerome.html'],['Zone d’intervention','jerome.html#zone'],['Réduction d’impôt','jerome.html#impot'],['Devis gratuit','contact.html']]]
  ],
  legal: '© Jérôme Jardins · SARL au capital de 2 000 € · RCS Toulouse 829 518 224',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez Jérôme avec toutes vos réponses. Il vous rappelle pour fixer le devis gratuit à domicile.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Quel entretien pour votre jardin ?',
    target: 'contact.html',
    projetField: 'formule',
    cta: 'Demander mon devis gratuit',
    note: 'Tarifs publiés sur le site actuel. Le prix « après réduction d’impôt » suppose l’avantage fiscal des services à la personne (50 %) ; conditions à vérifier selon votre situation.',
    passFields: ['taille'],
    steps: [
      {k:'type', short:'Besoin', q:'Vous cherchez plutôt…', o:[
        ['carte','Un coup de main ponctuel','Remise en état, désherbage, taille, une fois'],
        ['frequence','Un entretien régulier','Des passages programmés toute l’année'],
        ['liberte','Des heures à utiliser librement','Des demi-journées quand vous voulez']]},
      {k:'taille', short:'Jardin', q:'Votre jardin est…', o:[
        ['Petit','Petit','Une pelouse, quelques massifs'],
        ['Moyen','Moyen','Pelouse, haies, massifs'],
        ['Grand','Grand','Beaucoup de haies, un grand terrain']]},
      {k:'rythme', short:'Rythme', q:'Quel rythme d’entretien ?', o:[
        ['leger','Léger','Le minimum pour qu’il reste propre'],
        ['normal','Normal','Un jardin bien tenu'],
        ['soutenu','Soutenu','Impeccable toute l’année']]}
    ],
    result: function(a){
      var big = a.taille !== 'Petit', r;
      if(a.type === 'carte') r = ['Entretien à la carte','52,00 € / heure','26,00 € / heure','Facturé à l’heure, minimum 2 heures (1 h 30 sur place et 30 min de transport et traitement des déchets verts). Taille d’arbre de plus de 3,5 m : 62,45 € / heure (31,23 € après réduction).'];
      else if(a.type === 'frequence'){
        var passion = a.rythme !== 'leger';
        if(!big) r = passion ? ['Forfait Passion 2h','125,85 € / mois','62,93 € / mois','2 passages par mois d’avril à octobre (sauf août), 1 passage les autres mois. Un passage = 2 heures.'] : ['Forfait Envie 2h','85,00 € / mois','42,50 € / mois','1 passage par mois. Un passage = 2 heures.'];
        else r = passion ? ['Forfait Passion 3h','184,28 € / mois','92,14 € / mois','2 passages par mois d’avril à octobre (sauf août), 1 passage les autres mois. Un passage = 3 heures.'] : ['Forfait Envie 3h','124,35 € / mois','62,18 € / mois','1 passage par mois. Un passage = 3 heures.'];
      } else {
        var k = {leger:0, normal:1, soutenu:2}[a.rythme] + (a.taille === 'Grand' ? 1 : 0);
        r = [['Forfait Bronze','83,80 € / mois','41,90 € / mois','6 demi-journées à répartir sur un an.'],['Forfait Argent','121,05 € / mois','60,53 € / mois','9 demi-journées à répartir sur un an.'],['Forfait Or','154,80 € / mois','77,40 € / mois','12 demi-journées à répartir sur un an.'],['Forfait Platine','296,00 € / mois','148,00 € / mois','24 demi-journées à répartir sur un an.']][Math.min(k,3)];
      }
      return {t:r[0], p:'<b style="font-size:1.4em">' + r[2] + '</b> après réduction d’impôt (au lieu de ' + r[1] + '). ' + r[3], tags:[r[0], 'Jardin ' + (a.taille||'').toLowerCase()], projet:r[0], link:'prestations.html', linkLabel:'Comparer tous les tarifs'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de Jérôme Jardins : une intelligence artificielle, pas Jérôme. Je peux vous expliquer les prestations, les forfaits et la réduction d’impôt, et vous aider à demander un devis gratuit. Que faut-il faire dans votre jardin ?',
    sugg: ['Combien coûte une heure d’entretien ?','Quelle différence entre Fréquence et Liberté ?','Vous venez à L’Union ?','Comment marche la réduction d’impôt ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de Jérôme Jardins. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- Jérôme Jardins, SARL, 9 bis route de Bessières, 31180 Saint-Geniès-Bellevue. Téléphone : 06 24 50 47 36. E-mail : contact@jerome-jardins.eu. Créée en mai 2017 par Jérôme, ouvrier paysagiste diplômé (CAP).\n- Services : tonte, désherbage, débroussaillage, entretien de massifs et balcons, taille de haies, d’arbustes et d’arbres, ramassage de feuilles, plantations, entretien de potagers, remise en état de jardins, entretien des cheminements. Devis gratuit à domicile.\n- Tarifs publiés : entretien courant 52 €/h (26 €/h après réduction d’impôt) ; taille d’arbre de plus de 3,5 m 62,45 €/h (31,23 €). Minimum 2 heures par intervention (1 h 30 sur place + 30 min de transport et traitement des déchets verts).\n- Forfaits annuels Fréquence (passages programmés du lundi au vendredi) : Envie 2h 85 €/mois (42,50 €), Passion 2h 125,85 € (62,93 €), Envie 3h 124,35 € (62,18 €), Passion 3h 184,28 € (92,14 €). Forfaits Liberté (demi-journées de 4 h à utiliser sur un an) : Bronze 6 demi-journées 83,80 €/mois (41,90 €), Argent 9 : 121,05 € (60,53 €), Or 12 : 154,80 € (77,40 €), Platine 24 : 296 € (148 €). Un forfait court sur 12 mois.\n- Réduction ou crédit d’impôt des services à la personne pour le petit jardinage ; sommes réglées par chèque, virement ou prélèvement.\n- Zone : Toulouse, Aucamville, Balma, Blagnac, Bruguières, Castelmaurou, Fenouillet, Fonbeauzard, Garidech, Gragnague, Gratentour, L’Union, Lapeyrouse-Fossat, Launaguet, Lespinasse, Mons, Montberon, Pechbonnieu, Pin-Balma, Quint-Fonsegrives, Rouffiac-Tolosan, Saint-Alban, Saint-Geniès-Bellevue, Saint-Jean, Saint-Loup-Cammas, Saint-Orens-de-Gameville.\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Pour la fiscalité, reste général (50 % des sommes, sous conditions) et précise que ce n’est pas un conseil fiscal.\n- Pour un devis précis, propose le 06 24 50 47 36 ou la page Contact.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
