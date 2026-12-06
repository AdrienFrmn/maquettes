window.SITE = {
  name: 'Charpente des 3 Vallées',
  logo: 'assets/img/logo.png', logoW: 520, logoH: 305,
  tel: '05 61 89 64 28',
  email: 'sarlpanis@orange.fr',
  address: 'ZA les Pradettes, 31440 Cierp-Gaud',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Charpente+des+3+Vall%C3%A9es+ZA+les+Pradettes+31440+Cierp-Gaud',
  hours: null,
  social: [['Facebook','https://www.facebook.com/sarlpanis.yves.7']],
  nav: [
    ['index.html','Accueil','home'],
    ['charpente.html','Charpente &amp; ossature','charpente'],
    ['couverture.html','Couverture','couverture'],
    ['realisations.html','Réalisations','realisations'],
    ['entreprise.html','L’entreprise','entreprise'],
    ['contact.html','Contact','contact']
  ],
  cta: {label:'Demander un devis', short:'Devis', href:'contact.html#form'},
  footerText: 'Charpente, couverture, zinguerie, isolation et ossature bois à Cierp-Gaud. Entreprise agréée Qualibat, labellisée Compagnons du Devoir.',
  footerCols: [
    ['Nos métiers', [['Charpente','charpente.html'],['Ossature bois','charpente.html#ossature'],['Couverture','couverture.html'],['Zinguerie','couverture.html#zinguerie'],['Isolation &amp; menuiserie','couverture.html#isolation']]],
    ['L’entreprise', [['Nos réalisations','realisations.html'],['Équipe &amp; moyens','entreprise.html'],['Labels','entreprise.html#labels'],['Demander un devis','contact.html#form']]]
  ],
  legal: '© SARL Panis · Charpente des 3 Vallées · SARL au capital de 54 000 € · SIRET 750 261 182 00026 · TVA FR20750261182',
  doneText: 'Sur le site en ligne, votre demande arriverait directement à la SARL Panis avec toutes vos réponses. L’entreprise vous recontacte pour en parler et, si besoin, fixer une visite.',
  prefillText: 'Vos réponses à « Mon projet de toiture » sont reprises : vérifiez-les et complétez.',
  tool: {
    title: 'Mon projet de toiture',
    target: 'contact.html',
    projetField: 'projet',
    cta: 'Demander mon devis',
    note: 'Une orientation générale : la solution, le délai et le prix se décident après échange avec l’entreprise, et souvent une visite sur place.',
    passFields: ['toit','urgence'],
    steps: [
      {k:'projet', short:'Projet', q:'Quel est votre projet ?', o:[
        ['fuite','Une fuite, une réparation','Tuiles cassées, infiltration, dégâts après un orage'],
        ['couverture','Refaire ma couverture','Tuiles, ardoise, joint debout'],
        ['charpente','Une charpente','Neuve, à rénover, un auvent, une lucarne…'],
        ['ossature','Construire en ossature bois','Maison ou extension'],
        ['zinguerie','Gouttières, zinguerie','Descentes, étanchéité, entourage de cheminée'],
        ['isolation','Isoler mes combles','Isolation, fenêtres de toit']]},
      {k:'toit', short:'Toit', q:'Votre toit aujourd’hui ?', o:[
        ['Tuiles','En tuiles','Canal ou mécaniques'],
        ['Ardoise','En ardoise',''],
        ['Zinc / joint debout','Zinc ou joint debout',''],
        ['Pas encore de toit','Pas encore de toit','Construction neuve'],
        ['Je ne sais pas','Je ne sais pas','Pas de souci, on regardera ensemble']]},
      {k:'urgence', short:'Délai', q:'C’est pour quand ?', o:[
        ['Urgent','C’est urgent','Infiltration, toiture abîmée'],
        ['Dans les 3 mois','Dans les 3 mois',''],
        ['Dans l’année','Dans l’année',''],
        ['Je me renseigne','Je me renseigne','Pour préparer un budget']]}
    ],
    result: function(a){
      var R = {
        fuite:{t:'Réparation de toiture', p:'Nos couvreurs, dont un chef d’équipe compagnon couvreur zingueur, interviennent sur tous types de tuiles, l’ardoise et le joint debout. Décrivez le problème : l’entreprise vous rappelle.', img:'assets/img/couverture-16.jpg', tags:['Tuiles','Ardoise','Joint debout'], projet:'Réparation / fuite', link:'couverture.html', linkLabel:'Voir la couverture'},
        couverture:{t:'Une couverture neuve ou rénovée', p:'Ardoise, tuiles canal ou mécaniques, joint debout et cuivre, avec les tuiles Terreal, notre fournisseur officiel.', img:'assets/img/couverture-08.jpg', tags:['Ardoise','Tuiles Terreal','Joint debout','Cuivre'], projet:'Couverture', link:'realisations.html#couverture', linkLabel:'Voir nos couvertures'},
        charpente:{t:'Votre charpente, taillée à l’atelier', p:'Charpente traditionnelle, à fermette ou en lamellé-collé, rénovation, auvents, lucarnes, colombages : les bois sont préparés et façonnés dans notre atelier de 300 m².', img:'assets/img/charpente-18.jpg', tags:['Traditionnelle','Fermette','Lamellé-collé','Rénovation'], projet:'Charpente', link:'realisations.html#charpente', linkLabel:'Voir nos charpentes'},
        ossature:{t:'Une construction en ossature bois', p:'L’entreprise vous accompagne et vous conseille dans votre projet de maison ou d’extension en ossature bois.', img:'assets/img/ossature-04.jpg', tags:['Maison','Extension'], projet:'Ossature bois', link:'realisations.html#ossature', linkLabel:'Voir nos chantiers'},
        zinguerie:{t:'Zinguerie et étanchéité', p:'Étanchéité, gouttières et descentes en zinc ou en PVC, entourages de cheminées.', img:'assets/img/zinguerie-02.jpg', tags:['Zinc','PVC','Cheminées'], projet:'Zinguerie', link:'couverture.html#zinguerie', linkLabel:'Voir la zinguerie'},
        isolation:{t:'Isolation des combles et fenêtres de toit', p:'Isolation des combles et de la toiture, y compris avec des matériaux écologiques, et pose de fenêtres de toit. Certaines aides peuvent vous être attribuées selon votre situation.', img:'assets/img/couverture-09.jpg', tags:['Combles','Matériaux écologiques','Fenêtres de toit'], projet:'Isolation', link:'couverture.html#isolation', linkLabel:'En savoir plus'}
      };
      return R[a.projet] || R.couverture;
    }
  },
  chat: {
    greeting: 'Bonjour ! Je suis l’assistant virtuel de Charpente des 3 Vallées : une intelligence artificielle, pas un membre de l’équipe. Je peux vous présenter nos métiers et vous aider à préparer une demande de devis. Quel est votre projet ?',
    sugg: ['Vous faites l’ardoise ?','Comment demander un devis ?','Vous construisez en ossature bois ?','Où êtes-vous situés ?'],
    prompt: 'Tu es l’assistant virtuel (une IA, pas un humain) du site de Charpente des 3 Vallées (SARL Panis). Réponds en français, sauf si le visiteur écrit dans une autre langue.\nFaits connus, n’invente rien d’autre :\n- SARL Panis, Charpente des 3 Vallées, ZA les Pradettes, 31440 Cierp-Gaud. Gérant : Yves Panis. Téléphones : 05 61 89 64 28 et 06 32 91 97 58. E-mail : sarlpanis@orange.fr. Facebook : sarlpanis.yves.7.\n- Charpente : traditionnelle (taillée artisanalement en atelier), à fermette, lamellé-collé assemblé ou non, rénovation ; bardage bois, solivage, terrasse bois, auvent, colombage, lucarnes. Ossature bois : accompagnement et conseil pour les maisons.\n- Couverture : tous types de tuiles (canal, mécaniques), ardoise, joint debout, cuivre, fenêtres de toit. Terreal est le fournisseur officiel des tuiles.\n- Zinguerie : étanchéité, gouttières et descentes zinc, gouttières PVC, entourage de cheminées.\n- Isolation des combles et toiture, y compris avec des matériaux écologiques ; pose de parquet, de fenêtres de toit, de menuiseries bois et PVC.\n- Entreprise agréée Qualibat, certification RGE, labellisée par les Compagnons du Devoir et du Tour de France (2014). Atelier de 300 m² et bureaux de 100 m². Bois traités par trempage dans un bac agréé. Manuscopic de 18 m, grue sapinette de 15 m, monte-matériaux. Équipes avec compagnons charpentiers et couvreurs. 80 % de particuliers, le reste pour des communes.\n- Horaires, prix, délais : non publiés.\nRègles :\n- Réponses courtes (80 mots maximum), ton simple et chaleureux, texte brut sans markdown.\n- Tu ne connais ni les prix, ni les délais, ni les montants d’aides : dis-le et propose d’appeler le 05 61 89 64 28 ou la page Contact pour un devis.\n- Pas de conseil de bricolage en hauteur ni d’intervention à faire soi-même sur un toit.\n- Si on te demande si tu es humain, dis clairement que tu es une IA.'
  }
};
