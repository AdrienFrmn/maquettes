window.SITE = {
  name: 'DS Cheminée',
  logo: null, wordmark: 'DS <i>Cheminée</i>',
  tel: '05 63 03 45 46',
  email: 'ds-cheminee@orange.fr',
  address: '1367 RD 820, 82350 Albias',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=DS+Cheminee+1367+RD+820+82350+Albias',
  hours: [null, null, [[9.5,12],[14,18]], [[9.5,12],[14,18]], [[9.5,12],[14,18]], [[9.5,12],[14,18]], [[9.5,12]]],
  hoursText: ['Fermé','9h30 – 12h · 14h – 18h','9h30 – 12h · 14h – 18h','9h30 – 12h · 14h – 18h','9h30 – 12h · 14h – 18h','9h30 – 12h · après-midi sur RDV','Fermé'],
  nav: [
    ['index.html','Accueil','home'],
    ['appareils.html','Poêles &amp; cheminées','appareils'],
    ['conduits.html','Conduits &amp; rénovation','conduits'],
    ['showroom.html','Le showroom','showroom'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Devis gratuit', short:'Devis', href:'contact.html#form'},
  footerText: 'Poêles à bois et à granulés, poêles de masse, cheminées, foyers, inserts et cuisinières : conseil, vente et pose par nos équipes depuis le showroom d’Albias (82). Certifié RGE Qualibois.',
  footerCols: [
    ['Nos appareils', [['Poêles à bois','appareils.html#bois'],['Poêles à granulés','appareils.html#granules'],['Cheminées &amp; foyers','appareils.html#cheminees'],['Cuisinières','appareils.html#cuisinieres'],['Conduits &amp; tubage','conduits.html']]],
    ['DS Cheminée', [['Le showroom','showroom.html'],['Réalisations','index.html#realisations'],['Contact','contact.html']]]
  ],
  legal: '© DS Cheminée · SIRET 524 398 252 00048 · 1367 RD 820, 82350 Albias',
  doneText: 'Sur le site en ligne, votre demande arriverait directement au showroom d’Albias avec toutes vos réponses, pour un devis gratuit et personnalisé.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Mon appareil en 3 questions',
    target: 'contact.html',
    projetField: 'projet',
    passFields: ['combustible','logement'],
    cta: 'Demander mon devis gratuit',
    note: 'Indications générales tirées des informations publiées par DS Cheminée. Le technicien évalue sur place l’appareil le plus adapté.',
    steps: [
      {k:'projet', short:'Projet', q:'Votre projet ?', o:[
        ['Poêle','Un poêle','Bois, granulés ou poêle de masse'],
        ['Cheminée ou foyer','Une cheminée, un foyer, un insert',''],
        ['Cuisinière','Une cuisinière','Bois, granulés ou gaz'],
        ['Conduit ou tubage','Un conduit, un tubage','Création ou rénovation']]},
      {k:'combustible', short:'Combustible', q:'Plutôt…', o:[
        ['bois','Bois bûche',''],
        ['granules','Granulés (pellets)',''],
        ['nsp','Je ne sais pas encore','']]},
      {k:'logement', short:'Logement', q:'Pour…', o:[
        ['neuf','Une maison neuve',''],
        ['existant','Une maison existante',''],
        ['ancienne','Une ancienne cheminée à remplacer ou à tuber','']]}
    ],
    result: function(a){
      var P = {
        'Poêle':['Votre poêle','Poêles à bois classiques ou dernière génération, poêles à granulés, hydro, poêles de masse à accumulation de chaleur : de nombreux modèles en fonctionnement au showroom.','appareils.html'],
        'Cheminée ou foyer':['Votre cheminée','Cheminées centrales suspendues ou sur socle, foyers ouverts, foyer transformable en poêle à feu continu, inserts à bois.','appareils.html#cheminees'],
        'Cuisinière':['Votre cuisinière','Cuisinières à bois, à granulés ou à gaz.','appareils.html#cuisinieres'],
        'Conduit ou tubage':['Votre conduit','Création de conduit de fumée, conduits isolés et sorties de toit, et pour un conduit étroit ou irrégulier, chemisage thermodurcissable.','conduits.html']
      }[a.projet] || ['Votre projet','','index.html'];
      var L = {ancienne:' Une ancienne cheminée au conduit très étroit peut aujourd’hui être chemisée.', neuf:'', existant:''}[a.logement] || '';
      return {t:P[0], p:P[1] + L + ' <br><br>Installation par nos équipes, <b>RGE Qualibois</b>, garantie décennale, devis gratuit.', tags:[a.projet, 'Showroom d’Albias'], projet:a.projet, link:P[2], linkLabel:'Voir les appareils'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de DS Cheminée : une intelligence artificielle, pas un conseiller du magasin. Je peux vous renseigner sur nos poêles, cheminées, conduits et horaires du showroom. Que puis-je faire pour vous ?',
    sugg: ['Quels sont vos horaires ?','Vous avez des poêles à granulés ?','C’est quoi un poêle de masse ?','Vous faites le tubage ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de DS Cheminée. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- DS Cheminée, showroom au 1367 RD 820 (ancienne N20 Montauban-Caussade), 82350 Albias. Téléphone 05 63 03 45 46, e-mail ds-cheminee@orange.fr. Ouvert du mardi au vendredi 9h30-12h et 14h-18h, le samedi 9h30-12h et l’après-midi sur rendez-vous ; fermé dimanche et lundi. Installé depuis plus de 20 ans dans le département. Certifié RGE Qualibois, garantie décennale, SAV. Devis gratuit et personnalisé ; un technicien fait les visites à domicile, un installateur salarié réalise les travaux selon le DTU.\n- Appareils : poêles à bois (Morsø, Dovre, La Nordica, Ember, Becafire, Aduro hybride), poêles à granulés, hydro, chaudières (Extraflame, Moretti Design, Klover, Kalor), poêles de masse et poêles-cheminées (Lorflam), cheminées et foyers (Lorflam, Becafire, Double Feu, fabrication française), cuisinières à bois, granulés ou gaz (Godin, De Manincor, La Nordica, Klover).\n- Conduits : Poujoulat, Jeremias, Ten ; chemisage FuranFlex pour conduits étroits ou irréguliers. Accessoires : serviteurs, pare-feu, plaques de sol, plaques en fonte, rangements à bois.\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Prix et aides : non publiés, propose un devis gratuit (05 63 03 45 46 ou page Contact).\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
