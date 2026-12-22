window.SITE = {
  name: 'Menuisis',
  logo: null, wordmark: 'MENUISIS<i></i>',
  tel: '05 61 27 68 40',
  email: 'contact@menuisis.com',
  address: 'ZI la Lotge 2, 31450 Montgiscard',
  hours: null,
  hoursText: null,
  nav: [
    ['index.html','Accueil','home'],
    ['exterieur.html','Menuiserie extérieure','exterieur'],
    ['interieur.html','Intérieur &amp; agencement','interieur'],
    ['magasin.html','Agencement magasin','magasin'],
    ['realisations.html','Réalisations','realisations'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Demander un devis', short:'Devis', href:'contact.html#form'},
  footerText: 'Menuiserie extérieure, menuiserie intérieure, agencement de magasin, fermetures et protection solaire. Fabrication sur mesure dans notre atelier de Montgiscard, en Lauragais, près de Toulouse. Pose par nos salariés.',
  footerCols: [
    ['Prestations', [['Fenêtres et portes d’entrée','exterieur.html'],['Terrasses et abris bois','exterieur.html#terrasse'],['Fermetures et protection solaire','exterieur.html#fermetures'],['Dressings, escaliers, parquets','interieur.html'],['Agencement de magasin','magasin.html']]],
    ['Menuisis', [['L’atelier','index.html#atelier'],['Réalisations','realisations.html'],['Recrutement','contact.html#recrutement']]]
  ],
  legal: '© Menuisis · SIRET 752 465 534 00028 · ZI la Lotge 2, 31450 Montgiscard',
  doneText: 'Sur le site en ligne, votre demande arriverait directement chez Menuisis avec toutes vos réponses. L’équipe vous recontacte pour en parler.',
  prefillText: 'Vos réponses sont reprises : vérifiez-les, puis indiquez vos coordonnées.',
  tool: {
    title: 'Mon projet en 3 questions',
    target: 'contact.html',
    projetField: 'projet',
    passFields: ['lieu','matiere'],
    cta: 'Demander mon devis',
    note: 'Indications générales tirées des informations publiées par Menuisis. Le devis se fait après échange sur votre projet.',
    steps: [
      {k:'projet', short:'Projet', q:'Votre projet ?', o:[
        ['Menuiserie extérieure','Fenêtres, porte d’entrée','Alu, PVC, bois, mixte'],
        ['Fermetures','Volets, portail, porte de garage','Et protection solaire'],
        ['Terrasse bois','Terrasse ou abri de jardin','Bois exotique, ossature bois'],
        ['Intérieur','Dressing, escalier, parquet…','Fabriqué sur mesure'],
        ['Agencement magasin','Comptoir, cabines, caisse','Pour un commerce']]},
      {k:'lieu', short:'Lieu', q:'C’est pour…', o:[
        ['maison','Une maison ou un appartement',''],
        ['commerce','Un commerce',''],
        ['tertiaire','Des bureaux, un bâtiment tertiaire','']]},
      {k:'matiere', short:'Matière', q:'Une matière en tête ?', o:[
        ['bois','Le bois',''],
        ['alu','L’aluminium',''],
        ['pvc','Le PVC',''],
        ['nsp','Je ne sais pas encore','On vous conseille']]}
    ],
    result: function(a){
      var P = {
        'Menuiserie extérieure':['Vos menuiseries extérieures','Fenêtres, portes-fenêtres, coulissants et portes d’entrée en aluminium, PVC, bois ou hybride, pour l’habitation et les bâtiments tertiaires, conformes aux normes en vigueur.','exterieur.html'],
        'Fermetures':['Vos fermetures','Volets roulants, volets et persiennes bois, portails et garde-corps extérieurs, portes de garage et protection solaire.','exterieur.html#fermetures'],
        'Terrasse bois':['Votre terrasse','Terrasse en bois exotique (lames IPE, cumaru), abris de jardin en bois, ossature et bardage bois.','exterieur.html#terrasse'],
        'Intérieur':['Votre aménagement intérieur','Dressings, placards, bibliothèques, plans de travail, escaliers, portes intérieures et parquets fabriqués sur mesure dans notre atelier de plus de 400 m².','interieur.html'],
        'Agencement magasin':['L’agencement de votre commerce','Comptoirs, cabines, caisses, meubles muraux et menuiseries, conçus et fabriqués pour votre magasin.','magasin.html']
      }[a.projet] || ['Votre projet','','index.html'];
      var M = {bois:' Le bois est travaillé dans notre atelier, équipé de machines performantes pour l’usinage.', alu:'', pvc:'', nsp:' Nous vous accompagnons dans le choix des matériaux.'}[a.matiere] || '';
      return {t:P[0], p:P[1] + M + ' <br><br><b>Fabrication française, pose par nos salariés.</b> Entreprise certifiée RGE et Qualibat, assurance décennale.', tags:[a.projet, 'Sur mesure'], projet:a.projet, link:P[2], linkLabel:'En savoir plus'};
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de Menuisis : une intelligence artificielle, pas un menuisier de l’équipe. Je peux vous renseigner sur nos menuiseries, fermetures, aménagements intérieurs et agencements de magasin, et vous aider à demander un devis. Quel est votre projet ?',
    sugg: ['Vous fabriquez des dressings sur mesure ?','Fenêtres alu ou PVC ?','Vous êtes certifiés RGE ?','Vous agencez des magasins ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de Menuisis. Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- Menuisis, créée en 2012 par Jérôme Duran après 15 ans d’expérience en menuiserie. ZI la Lotge 2, 31450 Montgiscard (Lauragais, près de Toulouse). Atelier de production de plus de 400 m² équipé de machines performantes pour l’usinage du bois. Téléphone : 05 61 27 68 40. E-mail : contact@menuisis.com. Horaires : non publiés.\n- Produits de fabrication française, conformes aux normes en vigueur ; pose par les salariés de l’entreprise, équipes qualifiées et formées. Certifiée RGE et Qualibat, assurance décennale.\n- Menuiserie extérieure : aluminium, PVC, bois, mixte/hybride (portes d’entrée, portes-fenêtres, fenêtres, coulissants), pour l’habitation et le tertiaire. Terrasses en bois exotique (lames IPE, cumaru), abris de jardin en bois, ossature et bardage bois.\n- Fermeture et protection solaire : volets roulants, volets et persiennes bois, portails et garde-corps extérieurs, portes de garage, protection solaire.\n- Intérieur et agencement : dressings, placards, bibliothèques, plans de travail, salles de bain et cuisines, escaliers, portes intérieures, parquets.\n- Agencement de magasin (retail) : comptoirs, cabines, caisses, meubles muraux.\n- Recrute un menuisier poseur.\nRègles :\n- Réponses courtes (80 mots maximum), ton chaleureux, texte brut sans markdown.\n- Aucun prix publié : propose un devis (05 61 27 68 40 ou page Contact).\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
