window.SITE = {
  name: 'LS Fermeture',
  logo: 'assets/img/logo.png', logoW: 440, logoH: 193,
  tel: '06 58 76 70 61',
  email: 'lsfermeture.31@gmail.com',
  address: 'Saint-Sauveur (31) · région toulousaine et Montauban',
  hours: null,
  hoursText: null,
  nav: [
    ['index.html','Accueil','home'],
    ['depannage.html','Dépannage','depannage'],
    ['installation.html','Installation','installation'],
    ['pergola.html','Pergolas &amp; stores','pergola'],
    ['realisations.html','Réalisations','realisations'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Devis gratuit', short:'Devis', href:'contact.html#form'},
  footerText: 'Stéphane Laborie, spécialiste de l’automatisme : portails, portes de garage, volets roulants, stores, pergolas bioclimatiques, domotique et alarmes. Dépannage toutes marques, modernisation et installation neuve, sur la région toulousaine et Montauban.',
  footerCols: [
    ['Prestations', [['Dépannage toutes marques','depannage.html'],['Portails et clôtures','installation.html#portails'],['Portes de garage','installation.html#garage'],['Volets roulants','installation.html#volets'],['Pergola bioclimatique','pergola.html']]],
    ['LS Fermeture', [['Réalisations','realisations.html'],['Qui sommes-nous','index.html#stephane'],['Devis gratuit','contact.html#form']]]
  ],
  legal: '© LS Fermeture · SIRET 827 876 764 00016 · Saint-Sauveur (31)',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez LS Fermeture avec toutes vos réponses. Stéphane vous rappelle pour le diagnostic ou le devis.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Diagnostic express',
    target: 'contact.html',
    projetField: 'projet',
    passFields: ['besoin','marque'],
    cta: 'Demander une intervention',
    note: 'Indications générales tirées des informations publiées par LS Fermeture. Le diagnostic réel se fait sur place.',
    steps: [
      {k:'projet', short:'Équipement', q:'Quel équipement ?', o:[
        ['Portail','Un portail','Battant ou coulissant'],
        ['Porte de garage','Une porte de garage','Sectionnelle, basculante, enroulable'],
        ['Volet roulant','Un volet roulant','Ou un store vertical'],
        ['Pergola','Une pergola ou un store','Pergola bioclimatique, store de terrasse'],
        ['Domotique','Télécommandes, domotique, alarme','Centralisation, smartphone']]},
      {k:'besoin', short:'Situation', q:'Que se passe-t-il ?', o:[
        ['panne','Il ne fonctionne plus','Bloqué ouvert ou fermé'],
        ['fermeture','Il s’ouvre mais ne se ferme plus','Ou s’arrête en route'],
        ['aleatoire','Il fonctionne au hasard','Le matin non, l’après-midi oui…'],
        ['telecommande','Problème de télécommande','Perdue, HS, ou commande un autre appareil'],
        ['motoriser','Je veux le motoriser ou le moderniser','Manuel aujourd’hui'],
        ['neuf','C’est un projet neuf','Installation ou remplacement']]},
      {k:'marque', short:'Marque', q:'La marque du moteur ?', o:[
        ['Somfy','Somfy',''],['Nice','Nice',''],['FAAC','FAAC',''],['CAME','CAME',''],['BFT','BFT',''],['Autre','Une autre marque','Becker, Simu, DEA, Sommer, M-House…'],['Je ne sais pas','Je ne sais pas','Pas grave : toutes marques']]}
    ],
    result: function(a){
      var E = {
        'Portail':['portail','installation.html#portails'],
        'Porte de garage':['porte de garage','installation.html#garage'],
        'Volet roulant':['volet roulant','installation.html#volets'],
        'Pergola':['pergola ou store','pergola.html'],
        'Domotique':['système de commande','installation.html#domotique']
      }[a.projet] || ['équipement','index.html'];
      var B = {
        panne:['Votre '+E[0]+' ne fonctionne plus','Diagnostic sur place et recherche de panne, puis un devis de réparation. Interventions courantes : moteur HS, carte électronique défectueuse, photocellules, fins de course, axe d’enroulement ou lames cassées selon l’équipement.','depannage.html'],
        fermeture:['Votre '+E[0]+' ne se ferme plus','Piste générale : une fermeture qui ne se fait plus peut venir des photocellules (sécurités), des fins de course ou de l’électronique. Le diagnostic sur place le confirme avant toute réparation.','depannage.html'],
        aleatoire:['Votre '+E[0]+' fonctionne au hasard','Un fonctionnement aléatoire demande une vraie recherche de panne : électronique, alimentation, accessoires, programmation. Diagnostic toutes marques et devis de réparation.','depannage.html'],
        telecommande:['Vos télécommandes','Ajout ou remplacement de télécommandes sur l’installation existante, reprogrammation, et centralisation de plusieurs automatismes sur une seule télécommande.','installation.html#domotique'],
        motoriser:['Motoriser votre '+E[0],'Motorisation d’un équipement manuel, centralisation, kit solaire, batterie de secours, clavier à code, gestion par smartphone (type TaHoma).','installation.html'],
        neuf:['Votre nouveau '+E[0],'Conseil, pose et programmation selon votre usage, en neuf comme en rénovation. Portails aluminium sur mesure et de fabrication française.',E[1]]
      }[a.besoin] || ['Votre '+E[0],'',E[1]];
      var m = (a.marque && a.marque !== 'Je ne sais pas' && a.marque !== 'Autre') ? ' Moteur '+a.marque+' : LS Fermeture intervient sur toutes les marques.' : ' Toutes marques.';
      return {t:B[0], p:B[1] + m + ' <br><br><b>Pour aller vite :</b> une photo du moteur et de sa plaque, et une courte vidéo du problème.', tags:[a.projet, 'Toutes marques', 'Devis gratuit'], projet:a.projet, link:B[2], linkLabel:'En savoir plus'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de LS Fermeture : une intelligence artificielle, pas Stéphane ni un membre de l’équipe. Je peux vous renseigner sur le dépannage de portails, portes de garage et volets roulants, nos installations, et vous aider à demander une intervention. Que se passe-t-il ?',
    sugg: ['Mon portail ne se ferme plus','Vous intervenez sur un moteur Nice ?','Vous venez à Montauban ?','Je voudrais une pergola bioclimatique'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de LS Fermeture. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- LS Fermeture, spécialiste de l’automatisme, dirigé par Stéphane Laborie, plus de 20 ans d’expérience (15 ans auprès de professionnels, puis LS Fermeture depuis 2017). Basé à Saint-Sauveur (31), intervient sur toute la région toulousaine et Montauban. Téléphone : 06 58 76 70 61. E-mail : lsfermeture.31@gmail.com. Horaires : non publiés.\n- Dépannage toutes marques (Somfy, Nice, FAAC, CAME, BFT, Becker, Simu, Cherubini, DEA, Cardin, Sommer, M-House, La Toulousaine…) : portails, portes de garage, volets roulants, stores verticaux. Diagnostic, recherche de panne, devis de réparation, forfaits, forfait mise en service, contrat d’entretien annuel, gestion assurance.\n- Modernisation : motorisation d’équipements manuels, ajout et remplacement de télécommandes, centralisation, clavier à code, lampe de courtoisie, kit solaire, batterie de secours, déverrouillage extérieur, domotique et gestion smartphone (type TaHoma, Delta Dore).\n- Installation neuve et rénovation : portails aluminium certifiés CE, 100 % fabrication française, sur mesure, ensembles portail et clôture ; portes de garage sectionnelles et enroulables motorisées ; volets roulants (neuf coffre linteau, rénovation, lames orientables), volets battants alu ; stores verticaux intérieurs et extérieurs ; pergolas bioclimatiques à lames orientables (pose libre ou murale, un ou plusieurs modules, options LED et chauffage) ; alarmes avec caméra, détecteurs compatibles animaux, gestion smartphone, télésurveillance en option ; moustiquaires.\n- Devis gratuit.\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Aucun prix publié : propose d’appeler le 06 58 76 70 61 ou la page Contact.\n- Ne pose pas de diagnostic certain à distance : donne des pistes générales et propose une intervention.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
