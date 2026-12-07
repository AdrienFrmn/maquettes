window.SITE = {
  name: 'DGFB-ALU',
  logo: 'assets/img/logo.jpg', logoW: 400, logoH: 241,
  tel: '05 34 49 59 97',
  email: 'contact@dgfb-alu.fr',
  address: '79 bis avenue de Fronton, 31140 Saint-Alban',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=DGFB-ALU+79+bis+avenue+de+Fronton+31140+Saint-Alban',
  hours: [null, [[8,12],[14,17.5]], [[8,12],[14,17.5]], [[8,12],[14,17.5]], [[8,12],[14,17.5]], [[8,12],[14,17.5]], null],
  hoursText: ['8h – 12h · 14h – 17h30','8h – 12h · 14h – 17h30','8h – 12h · 14h – 17h30','8h – 12h · 14h – 17h30','8h – 12h · 14h – 17h30','Sur rendez-vous','Fermé'],
  nav: [
    ['index.html','Accueil','home'],
    ['terrasse.html','Côté terrasse','terrasse'],
    ['maison.html','Côté maison','maison'],
    ['realisations.html','Réalisations','realisations'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Devis gratuit', short:'Devis', href:'contact.html#form'},
  footerText: 'Menuiseries aluminium extérieures sur mesure : devis, vente et pose. Showroom au 79 bis avenue de Fronton à Saint-Alban. Particuliers et professionnels, partout en Occitanie.',
  footerCols: [
    ['Nos produits', [['Pergolas et carports','terrasse.html#pergolas'],['Fenêtres et baies','maison.html#fenetres'],['Portes d’entrée','maison.html#portes'],['Volets','maison.html#volets'],['Portails et clôtures','index.html#jardin']]],
    ['DGFB-ALU', [['Réalisations','realisations.html'],['Le showroom','contact.html'],['Avis clients','index.html#avis']]]
  ],
  legal: '© DGFB-ALU · SIREN 888 006 905 · 79 bis avenue de Fronton, 31140 Saint-Alban',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez DGFB-ALU avec toutes vos réponses. L’équipe vous recontacte pour fixer une visite et établir votre devis.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Mon projet en 3 questions',
    target: 'contact.html',
    projetField: 'projet',
    passFields: ['chantier'],
    cta: 'Demander mon devis',
    note: 'Indications générales tirées des informations publiées par DGFB-ALU. Le devis se fait après visite.',
    steps: [
      {k:'projet', short:'Produit', q:'Quel est votre projet ?', o:[
        ['Pergola','Une pergola ou un carport','Côté terrasse'],['Store','Un store ou une véranda','Côté terrasse'],['Garde-corps','Un garde-corps','Balcon, terrasse, escalier'],
        ['Fenêtres et baies','Des fenêtres ou une baie','Côté maison'],['Porte d’entrée','Une porte d’entrée','Côté maison'],['Volets','Des volets','Roulants ou battants'],['Porte de garage','Une porte de garage','Côté maison'],
        ['Portail','Un portail ou une clôture','Côté jardin']]},
      {k:'chantier', short:'Chantier', q:'C’est pour…', o:[
        ['renovation','Une rénovation','Remplacer l’existant'],
        ['neuf','Une construction neuve','Ou une extension'],
        ['pro','Un local professionnel','Vitrine, bureaux, bâtiment']]},
      {k:'quand', short:'Délai', q:'Pour quand ?', o:[
        ['Dès que possible','Dès que possible',''],['Dans les 6 mois','Dans les 6 mois',''],['Je me renseigne','Je me renseigne','']]}
    ],
    result: function(a){
      var P = {
        'Pergola':['Votre pergola ou votre carport','Pergola ou carport aluminium sur mesure : un configurateur en ligne permet déjà de visualiser votre pergola.','terrasse.html#pergolas'],
        'Carport':['Votre carport','Un abri voiture en aluminium sur mesure, assorti à vos menuiseries.','terrasse.html#carports'],
        'Store':['Votre store ou votre véranda','Store ou véranda sur mesure, conçus avec vous de l’étude à la pose.','terrasse.html#stores'],
        'Véranda':['Votre véranda','Une véranda sur mesure, conçue avec vous de l’étude à la pose.','terrasse.html#verandas'],
        'Garde-corps':['Votre garde-corps','Garde-corps aluminium sur mesure pour balcon, terrasse ou escalier ; configurable en ligne.','terrasse.html#garde-corps'],
        'Fenêtres et baies':['Vos fenêtres','Fenêtres et baies aluminium sur mesure : moins de consommation d’énergie, plus de confort et un bien valorisé.','maison.html#fenetres'],
        'Porte d’entrée':['Votre porte d’entrée','Porte d’entrée aluminium sur mesure, à configurer en ligne avant le rendez-vous.','maison.html#portes'],
        'Volets':['Vos volets','Volets roulants (motorisation Somfy possible) ou battants, sur mesure.','maison.html#volets'],
        'Porte de garage':['Votre porte de garage','Porte de garage sur mesure, posée par l’équipe.','maison.html#garage'],
        'Portail':['Votre portail et votre clôture','Portail et clôture aluminium sur mesure, configurables en ligne.','index.html#jardin'],
        'Clôture':['Votre clôture','Clôture aluminium assortie au portail, configurable en ligne.','index.html#jardin']
      }[a.projet] || ['Votre projet','','index.html'];
      var c = {renovation:'En rénovation, Dominique Galopin vient voir l’existant et prendre les mesures.', neuf:'En construction neuve, prévoyez les plans ou les dimensions des ouvertures.', pro:'Pour un local professionnel (vitrine, bureaux), précisez les contraintes d’accès et de délai.'}[a.chantier] || '';
      return {t:P[0], p:P[1] + ' ' + c + ' <br><br><b>Showroom :</b> 79 bis avenue de Fronton à Saint-Alban, du lundi au vendredi, le samedi sur rendez-vous.', tags:[a.projet, a.quand, 'Devis gratuit'], projet:a.projet, link:P[2], linkLabel:'Voir la page'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de DGFB-ALU : une intelligence artificielle, pas un membre de l’équipe. Je peux vous parler de nos pergolas, fenêtres, portes, volets et portails, de nos horaires, et vous aider à demander un devis. Quel est votre projet ?',
    sugg: ['Le showroom est ouvert le samedi ?','Vous posez des pergolas bioclimatiques ?','Vous intervenez à Castelginest ?','Comment se passe un devis ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de DGFB-ALU. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- DGFB-ALU, menuiseries aluminium extérieures, créée par Dominique Galopin après 20 ans d’expérience dans la menuiserie extérieure. Showroom et bureaux : 79 bis avenue de Fronton, 31140 Saint-Alban. Du lundi au vendredi 8h-12h et 14h-17h30, le samedi sur rendez-vous. Téléphone : 05 34 49 59 97. E-mail : contact@dgfb-alu.fr.\n- Devis, vente et pose sur mesure : fenêtres, volets roulants, volets battants, portes d’entrée, portes de garage, pergolas, carports, portails, stores, vérandas, garde-corps, clôtures.\n- Particuliers et professionnels, interventions dans toute l’Occitanie (par exemple Aucamville, Fenouillet, Castelginest).\n- Partenaires visibles sur le site : Profils Systèmes, Somfy Expert. Configurateurs en ligne pour portail, pergola, garde-corps, clôture et porte d’entrée.\n- Accompagnement de l’étude à la réalisation, neuf ou rénovation.\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Aucun prix publié : propose un devis gratuit (05 34 49 59 97 ou page Contact).\n- Ne cite pas de gamme, de garantie ni de certification qui ne figure pas ci-dessus : propose d’en parler avec l’équipe.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
