/* Host & Go : parcours voyageur / worker (FR/EN/AR) — formules, création de compte (liste d'attente), étapes à venir.
   Pas de mot de passe ni de paiement pour l'instant : la demande part par e-mail (route /contact du Worker). Script externe (CSP). */
(function () {
  "use strict";
  var lang = (window.SI && SI.lang) || document.documentElement.lang || "fr";
  if (["fr", "en", "es", "ar", "pt", "de", "zh"].indexOf(lang) < 0) lang = "fr";
  var ENDPOINT = "https://visa-chat.rabehfly.workers.dev/contact", TO = "hostandgo@checkmyvisa.org", SUBJECT = "Partenariat / Autre demande";
  var PRICES = { solo: 100, couple: 180 }; /* dinars par an : exemples, à confirmer */
  var SHOW_PRICES = false; /* Lancement gratuit : aucun prix ni paiement affiché. Passer à true pour les réafficher. */
  var T = {
    fr: {
      visaH:"Avant de commencer : votre visa", visaP:"Dans beaucoup de pays, rendre des services contre un logement ou des repas, même sans salaire, est considéré comme un travail. Avec un visa touriste ou sans permis de travail, cela peut être interdit et entraîner une expulsion ou une interdiction de retour.", visaChk:"Je m’engage à vérifier, avant chaque échange, que mon visa ou mon titre de séjour m’autorise à le faire dans le pays d’accueil. Je reste seul(e) responsable du respect de ces règles.", visaLink:"Vérifier si j’ai besoin d’un visa →", eVisa:"Cochez l’engagement sur le visa pour continuer.",
      next: "Continuer →", eb_pr: "VOTRE PROFIL INVITÉ", h_pr: "Présentez-vous aux hôtes", lead_pr: "Avant d’accepter, l’hôte voit cette présentation. Elle l’aide à savoir si votre séjour lui convient.",
      destL: "Pays où vous souhaitez être accueilli", dests: ["Peu importe", "Tunisie", "Maroc", "Algérie", "France", "Allemagne", "Italie", "Espagne", "Portugal", "Belgique", "Pays-Bas", "Irlande"], gpDest: "Destination", purposeL: "Objectif de votre voyage", purposes: ["Choisissez…", "Découverte culturelle et immersion locale", "Apprendre ou pratiquer une langue", "Échange de services contre hébergement", "Bénévolat et projets associatifs", "Agriculture et vie à la ferme", "Projets écologiques et environnementaux", "Vie et partage avec une famille d’accueil", "Expérience dans une auberge ou un hébergement", "Protection et soins aux animaux", "Apprentissage de nouvelles compétences", "Autre"],
      langsL: "Langues que vous parlez (au moins une)", langsList: ["Arabe", "Français", "Anglais", "Allemand", "Espagnol", "Portugais", "Italien", "Autre"],
      durL: "Durée de séjour souhaitée", durs: ["Pas encore décidé", "Quelques jours", "1 à 2 semaines", "2 semaines à 1 mois", "1 à 3 mois", "Plus de 3 mois"],
      factsL: "Pour vérifier la compatibilité avec les règles de la maison", factsList: ["Je fume", "Je voyage avec un animal", "Je travaille à distance (nomade numérique)", "Je voyage avec des enfants"],
      levels: ["Débutant", "Intermédiaire", "Avancé", "Courant"],
      lvlPh: "Niveau…",
      lvlL: "Niveau en {l}",
      eLvl: "Indiquez votre niveau pour chaque langue choisie.",
      skillsList: ["Jardinage", "Agriculture", "Cuisine", "Bricolage et rénovation", "Construction", "Garde d’enfants", "Soins aux animaux", "Ménage et entretien", "Informatique et numérique", "Photographie et vidéo", "Enseignement et langues", "Communication et réseaux sociaux", "Artisanat et savoir-faire", "Autres compétences"],
      cityL: "Région ou ville souhaitée (facultatif)",
      paxL: "Nombre de voyageurs",
      paxSolo: "Solo · 1 personne",
      paxCouple: "Couple · 2 personnes",
      paxGroup: "Groupe · {n} personnes",
      datesL: "Disponibilité",
      arrL: "Date d’arrivée souhaitée",
      depL: "Date de départ prévue (facultatif)",
      flexL: "Mes dates sont flexibles",
      skillsL: "Compétences que vous pouvez partager avec votre hôte (facultatif)",
      needsL: "Besoins particuliers à signaler (facultatif)",
      needsPh: "Régime alimentaire, accessibilité, allergies…",
      xpL: "Avez-vous déjà participé à un échange d’accueil (aide contre hébergement) ?",
      xpList: ["Non, c’est ma première expérience", "Oui"],
      confirmL: "Je confirme que les informations fournies dans mon profil sont exactes.",
      eConfirm: "Cochez la confirmation d’exactitude pour continuer.",
      eDates: "La date de départ doit être après la date d’arrivée.",
      gpPax: "Voyageurs",
      gpDates: "Dates",
      gpSkills: "Compétences",
      gpNeeds: "Besoins particuliers",
      gpXp: "Expérience d’échange d’accueil",
      gpFlex: "dates flexibles",
      leadAcc: "Dernière étape : créez votre compte. Un lien d’activation vous est envoyé par e-mail (aucun mot de passe). Votre profil y sera enregistré.",
      doneAcc: "Un lien d’activation vient d’être envoyé à votre adresse e-mail. Ouvrez-le pour activer votre compte : votre profil sera enregistré dessus.",
      aboutL: "Quelques mots sur vous (facultatif)", aboutPh: "Ce que vous aimez, ce que vous voulez découvrir, ce que vous pouvez partager…",
      prPriv: "Votre profil ne sera visible que par les hôtes à qui vous enverrez une demande. Vous pourrez le modifier.",
      ePurpose: "Choisissez l’objectif de votre voyage.", eLangs: "Indiquez au moins une langue.",
      gpSoon: "Bientôt", gpK: "APERÇU INVITÉ", gpH: "Ce que verra l’hôte avant d’accepter", gpNew: "Nouveau membre · identité à confirmer à l’ouverture",
      gpPurpose: "Objectif", gpLangs: "Langues", gpDur: "Durée souhaitée", gpRules: "Règles de la maison", gpNone: "Aucune contrainte particulière", gpPlan: "Formule",
      gpPriv: "Bientôt : à l’ouverture des comptes, ce profil accompagnera chacune de vos demandes. L’hôte pourra accepter, refuser ou vous demander des précisions. Les avis de séjours précédents s’ajouteront après vos premiers séjours.",
      backHome: "Retour à Host & Go", back: "← Retour", join: "Rejoindre →", send: "Envoyer ma demande", fPriv: "Confidentialité", fTerms: "Conditions",
      eb_pl: "VOYAGEUR / WORKER", h_pl: "Choisissez votre formule", lead_pl: "Rejoignez la communauté Host & Go pour échanger avec des hôtes du monde entier.", solo: "Solo", couple: "Couple / amis",
      soloName: "Voyageur solo", coupleName: "Couple / amis", soloFor: "Si vous voyagez seul(e).", coupleFor: "Si vous voyagez à deux.", perYear: "DT par an", featH: "Prévu à l’ouverture (pas encore disponible)",
      feats: ["Prendre contact avec des hôtes et des projets d’accueil", "Échanger avec les hôtes et les voyageurs", "Profils d’hôtes relus par notre équipe avant publication", "Pratiquer une nouvelle langue avec les autres membres", "Assistance par e-mail"],
      payLater: "Host & Go est gratuit à son lancement.",
      eb_ac: "CRÉER VOTRE COMPTE", h_ac: "Créez votre compte voyageur", lead_ac: "Les comptes ne sont pas encore ouverts : votre place est réservée sur la liste d’attente.", chosen: "Formule choisie : {p} — {n} DT par an (indicatif)", chosenFree: "Profil choisi : {p}",
      firstName: "Votre prénom", email: "Votre adresse e-mail", country: "Votre pays", city: "Votre ville",
      termsPre: "J’ai lu et j’accepte les", termsLink: "conditions générales", termsMid: "et la", privLink: "politique de confidentialité",
      noAccount: "Aucun mot de passe n’est demandé pour l’instant. Nous vous écrivons dès l’ouverture.",
      oneRole: "Un compte Hôte et un compte Voyageur sont distincts : utilisez une adresse e-mail différente pour chaque rôle.",
      eFields: "Merci de renseigner votre prénom, une adresse e-mail valide, votre pays et votre ville.", eTerms: "Vous devez accepter les conditions et la politique de confidentialité.",
      roleNotice: "Cet e-mail est déjà enregistré ici comme compte Hôte. Un compte Hôte ne peut pas servir de compte Voyageur : utilisez une autre adresse e-mail pour ce rôle. Votre demande a tout de même été envoyée.",
      doneH: "Merci !", doneOk: "Votre demande est enregistrée. Nous vous écrivons dès l’ouverture.", doneFb: "L’envoi direct n’est pas disponible : votre messagerie s’ouvre avec le message prêt, mais rien n’est envoyé tant que vous ne cliquez pas sur « Envoyer ». Sans messagerie, écrivez-nous à ",
      dashH: "Ce qui vous attend", dashLead: "Aperçu du futur espace membre : rien n’est encore actif. Voici les 5 étapes prévues pour devenir membre vérifié.", dashDone: "1 / 5 étapes", soon: "Bientôt",
      dash: [["Créer votre compte", "Votre demande est envoyée à notre équipe par e-mail."], ["Choisir votre profil", "Indiquez si vous voyagez seul(e) ou à deux, pour contacter les hôtes."], ["Compléter votre profil", "Présentez-vous : votre histoire, vos photos, vos compétences et vos projets de voyage."], ["Vérifier votre e-mail", "Confirmez votre adresse pour recevoir les messages et les alertes de sécurité."], ["Faire vérifier votre profil", "Notre équipe examine chaque profil pour garder la communauté sûre et fiable."]],
      progress: "Étape {n} sur {t}"
    },
    en: {
      visaH:"Before you start: your visa", visaP:"In many countries, helping out in exchange for accommodation or meals, even without pay, counts as work. On a tourist visa or without a work permit, it may be forbidden and lead to removal or a ban on returning.", visaChk:"I undertake to check, before each exchange, that my visa or residence permit allows it in the host country. I remain solely responsible for following these rules.", visaLink:"Check whether I need a visa →", eVisa:"Please tick the visa commitment to continue.",
      next: "Continue →", eb_pr: "YOUR GUEST PROFILE", h_pr: "Introduce yourself to hosts", lead_pr: "Before accepting, the host sees this introduction. It helps them know whether your stay suits them.",
      destL: "Country where you would like to stay", dests: ["Any country", "Tunisia", "Morocco", "Algeria", "France", "Germany", "Italy", "Spain", "Portugal", "Belgium", "Netherlands", "Ireland"], gpDest: "Destination", purposeL: "Purpose of your trip", purposes: ["Choose…", "Cultural discovery and local immersion", "Learning or practising a language", "Work exchange for accommodation", "Volunteering and community projects", "Farming and farm life", "Ecological and environmental projects", "Living with and sharing time with a host family", "Experience in a hostel or guesthouse", "Animal care and protection", "Learning new skills", "Other"],
      langsL: "Languages you speak (at least one)", langsList: ["Arabic", "French", "English", "German", "Spanish", "Portuguese", "Italian", "Other"],
      durL: "Preferred length of stay", durs: ["Not decided yet", "A few days", "1 to 2 weeks", "2 weeks to 1 month", "1 to 3 months", "More than 3 months"],
      factsL: "To check compatibility with house rules", factsList: ["I smoke", "I travel with a pet", "I work remotely (digital nomad)", "I travel with children"],
      levels: ["Beginner", "Intermediate", "Advanced", "Fluent"],
      lvlPh: "Level…",
      lvlL: "Level in {l}",
      eLvl: "Please set your level for each language you selected.",
      skillsList: ["Gardening", "Farming", "Cooking", "DIY and renovation", "Construction", "Childcare", "Animal care", "Cleaning and housekeeping", "IT and digital", "Photography and video", "Teaching and languages", "Communication and social media", "Crafts and traditional skills", "Other skills"],
      cityL: "Preferred region or city (optional)",
      paxL: "Number of travellers",
      paxSolo: "Solo · 1 person",
      paxCouple: "Couple · 2 people",
      paxGroup: "Group · {n} people",
      datesL: "Availability",
      arrL: "Desired arrival date",
      depL: "Planned departure date (optional)",
      flexL: "My dates are flexible",
      skillsL: "Skills you could share with your host (optional)",
      needsL: "Special needs to mention (optional)",
      needsPh: "Diet, accessibility, allergies…",
      xpL: "Have you already taken part in a hosting exchange (help for accommodation)?",
      xpList: ["No, this is my first experience", "Yes"],
      confirmL: "I confirm that the information in my profile is accurate.",
      eConfirm: "Please tick the accuracy confirmation to continue.",
      eDates: "The departure date must be after the arrival date.",
      gpPax: "Travellers",
      gpDates: "Dates",
      gpSkills: "Skills",
      gpNeeds: "Special needs",
      gpXp: "Hosting-exchange experience",
      gpFlex: "flexible dates",
      leadAcc: "Last step: create your account. An activation link is sent to you by e-mail (no password). Your profile will be saved on it.",
      doneAcc: "An activation link has just been sent to your e-mail address. Open it to activate your account: your profile will be saved on it.",
      aboutL: "A few words about you (optional)", aboutPh: "What you enjoy, what you want to discover, what you can share…",
      prPriv: "Your profile will only be visible to hosts you send a request to. You can change it later.",
      ePurpose: "Please choose the purpose of your trip.", eLangs: "Please select at least one language.",
      gpSoon: "Coming soon", gpK: "GUEST PREVIEW", gpH: "What the host will see before accepting", gpNew: "New member · identity to be confirmed at launch",
      gpPurpose: "Purpose", gpLangs: "Languages", gpDur: "Preferred stay", gpRules: "House rules", gpNone: "No particular constraints", gpPlan: "Plan",
      gpPriv: "Coming soon: once accounts open, this profile will go with each of your requests. The host can accept, decline or ask you for more details. Reviews from previous stays will be added after your first stays.",
      backHome: "Back to Host & Go", back: "← Back", join: "Join →", send: "Send my request", fPriv: "Privacy", fTerms: "Terms",
      eb_pl: "TRAVELLER / WORKER", h_pl: "Choose your plan", lead_pl: "Join the Host & Go community and connect with hosts around the world.", solo: "Solo", couple: "Couple / friends",
      soloName: "Solo traveller", coupleName: "Couple / friends", soloFor: "If you travel on your own.", coupleFor: "If you travel as a pair.", perYear: "TND per year", featH: "Planned for launch (not available yet)",
      feats: ["Get in touch with hosts and hosting projects", "Exchange with hosts and travellers", "Host profiles reviewed by our team before listing", "Practise a new language with other members", "Support by e-mail"],
      payLater: "Host & Go is free at launch.",
      eb_ac: "CREATE YOUR ACCOUNT", h_ac: "Create your traveller account", lead_ac: "Accounts are not open yet: your place is reserved on the waiting list.", chosenFree: "Chosen profile: {p}", chosen: "Chosen plan: {p} — {n} TND per year (indicative)",
      firstName: "Your first name", email: "Your e-mail address", country: "Your country", city: "Your city",
      termsPre: "I have read and accept the", termsLink: "terms and conditions", termsMid: "and the", privLink: "privacy policy",
      noAccount: "No password is requested for now. We will write to you as soon as it opens.",
      oneRole: "A Host account and a Traveller account are separate: use a different e-mail address for each role.",
      eFields: "Please enter your first name, a valid e-mail address, your country and your city.", eTerms: "You must accept the terms and the privacy policy.",
      roleNotice: "This e-mail is already registered here as a Host account. A Host account cannot be used as a Traveller account: please use another e-mail address for this role. Your request has still been sent.",
      doneH: "Thank you!", doneOk: "Your request is in. We will write to you when it opens.", doneFb: "Direct sending is not available: your e-mail app opens with the message ready, but nothing is sent until you press “Send”. Without an e-mail app, write to us at ",
      dashH: "What is next", dashLead: "Preview of the future member area: nothing is active yet. Here are the 5 planned steps to become a verified member.", dashDone: "1 / 5 steps", soon: "Soon",
      dash: [["Create your account", "Your request is sent to our team by e-mail."], ["Choose your profile", "Say whether you travel alone or as a pair, to contact hosts."], ["Complete your profile", "Introduce yourself: your story, photos, skills and travel plans."], ["Verify your e-mail", "Confirm your address to receive messages and security alerts."], ["Get your profile verified", "Our team reviews every profile to keep the community safe and trustworthy."]],
      progress: "Step {n} of {t}"
    },
    es: {
      visaH:"Antes de empezar: su visado", visaP:"En muchos países, ayudar a cambio de alojamiento o de comidas, aunque sea sin remuneración, se considera trabajo. Con un visado de turista o sin permiso de trabajo, puede estar prohibido y conllevar la expulsión o la prohibición de volver.", visaChk:"Me comprometo a comprobar, antes de cada intercambio, que mi visado o mi permiso de residencia lo permite en el país de acogida. Sigo siendo el único responsable de respetar estas normas.", visaLink:"Comprobar si necesito un visado →", eVisa:"Marque el compromiso sobre el visado para continuar.",
      next: "Continuar →", eb_pr: "SU PERFIL DE HUÉSPED", h_pr: "Preséntese a los anfitriones", lead_pr: "Antes de aceptar, el anfitrión ve esta presentación. Le ayuda a saber si su estancia le conviene.",
      destL: "País donde le gustaría alojarse", dests: ["Cualquier país", "Túnez", "Marruecos", "Argelia", "Francia", "Alemania", "Italia", "España", "Portugal", "Bélgica", "Países Bajos", "Irlanda"], gpDest: "Destino", purposeL: "Motivo de su viaje", purposes: ["Elija…", "Descubrimiento cultural e inmersión local", "Aprender o practicar un idioma", "Intercambio de servicios por alojamiento", "Voluntariado y proyectos asociativos", "Agricultura y vida en la granja", "Proyectos ecológicos y medioambientales", "Vida y convivencia con una familia anfitriona", "Experiencia en un albergue o alojamiento", "Protección y cuidado de animales", "Aprendizaje de nuevas competencias", "Otro"],
      langsL: "Idiomas que habla (al menos uno)", langsList: ["Árabe", "Francés", "Inglés", "Alemán", "Español", "Portugués", "Italiano", "Otro"],
      durL: "Duración de estancia preferida", durs: ["Todavía no decidido", "Unos días", "De 1 a 2 semanas", "De 2 semanas a 1 mes", "De 1 a 3 meses", "Más de 3 meses"],
      factsL: "Para comprobar la compatibilidad con las normas de la casa", factsList: ["Fumo", "Viajo con un animal", "Trabajo a distancia (nómada digital)", "Viajo con niños"],
      levels: ["Principiante", "Intermedio", "Avanzado", "Fluido"],
      lvlPh: "Nivel…",
      lvlL: "Nivel de {l}",
      eLvl: "Indique su nivel en cada idioma elegido.",
      skillsList: ["Jardinería", "Agricultura", "Cocina", "Bricolaje y reformas", "Construcción", "Cuidado de niños", "Cuidado de animales", "Limpieza y mantenimiento", "Informática y digital", "Fotografía y vídeo", "Enseñanza e idiomas", "Comunicación y redes sociales", "Artesanía y oficios tradicionales", "Otras competencias"],
      cityL: "Región o ciudad preferida (opcional)",
      paxL: "Número de viajeros",
      paxSolo: "Solo · 1 persona",
      paxCouple: "Pareja · 2 personas",
      paxGroup: "Grupo · {n} personas",
      datesL: "Disponibilidad",
      arrL: "Fecha de llegada deseada",
      depL: "Fecha de salida prevista (opcional)",
      flexL: "Mis fechas son flexibles",
      skillsL: "Competencias que podría compartir con su anfitrión (opcional)",
      needsL: "Necesidades particulares que señalar (opcional)",
      needsPh: "Dieta, accesibilidad, alergias…",
      xpL: "¿Ha participado ya en un intercambio de acogida (ayuda a cambio de alojamiento)?",
      xpList: ["No, es mi primera experiencia", "Sí"],
      confirmL: "Confirmo que la información de mi perfil es exacta.",
      eConfirm: "Marque la confirmación de exactitud para continuar.",
      eDates: "La fecha de salida debe ser posterior a la de llegada.",
      gpPax: "Viajeros",
      gpDates: "Fechas",
      gpSkills: "Competencias",
      gpNeeds: "Necesidades particulares",
      gpXp: "Experiencia de intercambio de acogida",
      gpFlex: "fechas flexibles",
      leadAcc: "Último paso: cree su cuenta. Le enviamos un enlace de activación por correo (sin contraseña). Su perfil se guardará en ella.",
      doneAcc: "Se acaba de enviar un enlace de activación a su correo electrónico. Ábralo para activar su cuenta: su perfil se guardará en ella.",
      aboutL: "Unas palabras sobre usted (opcional)", aboutPh: "Lo que le gusta, lo que quiere descubrir, lo que puede compartir…",
      prPriv: "Su perfil solo será visible para los anfitriones a los que envíe una solicitud. Podrá modificarlo más tarde.",
      ePurpose: "Elija el motivo de su viaje.", eLangs: "Seleccione al menos un idioma.",
      gpSoon: "Próximamente", gpK: "VISTA PREVIA DEL HUÉSPED", gpH: "Lo que verá el anfitrión antes de aceptar", gpNew: "Miembro nuevo · identidad por confirmar en el lanzamiento",
      gpPurpose: "Motivo", gpLangs: "Idiomas", gpDur: "Estancia preferida", gpRules: "Normas de la casa", gpNone: "Sin ninguna restricción particular", gpPlan: "Plan",
      gpPriv: "Próximamente: cuando se abran las cuentas, este perfil acompañará cada una de sus solicitudes. El anfitrión podrá aceptar, rechazar o pedirle más detalles. Las valoraciones de estancias anteriores se añadirán después de sus primeras estancias.",
      backHome: "Volver a Host & Go", back: "← Volver", join: "Unirme →", send: "Enviar mi solicitud", fPriv: "Privacidad", fTerms: "Condiciones",
      eb_pl: "VIAJERO / TRABAJADOR", h_pl: "Elija su plan", lead_pl: "Únase a la comunidad Host & Go y conecte con anfitriones de todo el mundo.", solo: "Solo", couple: "Pareja / amigos",
      soloName: "Viajero solo", coupleName: "Pareja / amigos", soloFor: "Si viaja por su cuenta.", coupleFor: "Si viaja en pareja.", perYear: "TND al año", featH: "Previsto para el lanzamiento (todavía no disponible)",
      feats: ["Contactar con anfitriones y proyectos de acogida", "Intercambiar con anfitriones y viajeros", "Perfiles de anfitriones revisados por nuestro equipo antes de publicarse", "Practicar un idioma nuevo con otros miembros", "Asistencia por correo electrónico"],
      payLater: "Host & Go es gratuito en el lanzamiento.",
      eb_ac: "CREE SU CUENTA", h_ac: "Cree su cuenta de viajero", lead_ac: "Las cuentas todavía no están abiertas: su plaza queda reservada en la lista de espera.", chosenFree: "Perfil elegido: {p}", chosen: "Plan elegido: {p} — {n} TND al año (orientativo)",
      firstName: "Su nombre", email: "Su dirección de correo electrónico", country: "Su país", city: "Su ciudad",
      termsPre: "He leído y acepto las", termsLink: "condiciones generales", termsMid: "y la", privLink: "política de privacidad",
      noAccount: "Por ahora no se pide ninguna contraseña. Le escribiremos en cuanto se abra.",
      oneRole: "Una cuenta de anfitrión y una cuenta de viajero son independientes: utilice una dirección de correo distinta para cada papel.",
      eFields: "Introduzca su nombre, una dirección de correo válida, su país y su ciudad.", eTerms: "Debe aceptar las condiciones y la política de privacidad.",
      roleNotice: "Este correo ya está registrado aquí como cuenta de anfitrión. Una cuenta de anfitrión no puede usarse como cuenta de viajero: utilice otra dirección de correo para este papel. Su solicitud se ha enviado de todos modos.",
      doneH: "¡Gracias!", doneOk: "Su solicitud ha llegado. Le escribiremos cuando se abra.", doneFb: "El envío directo no está disponible: se abre su aplicación de correo con el mensaje preparado, pero no se envía nada hasta que pulse «Enviar». Sin aplicación de correo, escríbanos a ",
      dashH: "Lo que viene", dashLead: "Vista previa de la futura área de miembros: todavía no hay nada activo. Estos son los 5 pasos previstos para convertirse en miembro verificado.", dashDone: "1 / 5 pasos", soon: "Pronto",
      dash: [["Cree su cuenta", "Su solicitud se envía a nuestro equipo por correo electrónico."], ["Elija su perfil", "Indique si viaja solo o en pareja, para contactar con anfitriones."], ["Complete su perfil", "Preséntese: su historia, fotos, competencias y planes de viaje."], ["Verifique su correo", "Confirme su dirección para recibir mensajes y alertas de seguridad."], ["Haga verificar su perfil", "Nuestro equipo revisa cada perfil para que la comunidad sea segura y fiable."]],
      progress: "Paso {n} de {t}"
    },
    pt: {
      visaH:"Antes de começar: o seu visto", visaP:"Em muitos países, prestar serviços em troca de alojamento ou refeições, mesmo sem remuneração, é considerado trabalho. Com um visto de turista ou sem autorização de trabalho, essa atividade pode ser proibida e levar à expulsão ou à proibição de regressar.", visaChk:"Comprometo-me a verificar, antes de cada intercâmbio, se o meu visto ou título de residência me permite fazê-lo no país de acolhimento. Sou o único responsável pelo cumprimento destas regras.", visaLink:"Verificar se preciso de visto →", eVisa:"Assinale o compromisso relativo ao visto para continuar.",
      next: "Continuar →", eb_pr: "O SEU PERFIL DE VISITANTE", h_pr: "Apresente-se aos anfitriões", lead_pr: "Antes de aceitar, o anfitrião vê esta apresentação. Ajuda-o a perceber se a sua estadia é adequada.",
      destL: "País onde gostaria de ficar alojado", dests: ["Qualquer país", "Tunísia", "Marrocos", "Argélia", "França", "Alemanha", "Itália", "Espanha", "Portugal", "Bélgica", "Países Baixos", "Irlanda"], gpDest: "Destino", purposeL: "Objetivo da sua viagem", purposes: ["Escolha…", "Descoberta cultural e imersão local", "Aprender ou praticar um idioma", "Intercâmbio de serviços por alojamento", "Voluntariado e projetos associativos", "Agricultura e vida na quinta", "Projetos ecológicos e ambientais", "Vida e convívio com uma família de acolhimento", "Experiência num hostel ou alojamento", "Proteção e cuidados com animais", "Aprendizagem de novas competências", "Outro"],
      langsL: "Idiomas que fala (pelo menos um)", langsList: ["Árabe", "Francês", "Inglês", "Alemão", "Espanhol", "Português", "Italiano", "Outro"],
      durL: "Duração de estadia pretendida", durs: ["Ainda não decidi", "Alguns dias", "1 a 2 semanas", "2 semanas a 1 mês", "1 a 3 meses", "Mais de 3 meses"],
      factsL: "Para verificar a compatibilidade com as regras da casa", factsList: ["Fumo", "Viajo com um animal", "Trabalho à distância (nómada digital)", "Viajo com crianças"],
      levels: ["Iniciante", "Intermédio", "Avançado", "Fluente"],
      lvlPh: "Nível…",
      lvlL: "Nível de {l}",
      eLvl: "Indique o seu nível em cada idioma escolhido.",
      skillsList: ["Jardinagem", "Agricultura", "Cozinha", "Bricolage e renovação", "Construção", "Cuidado de crianças", "Cuidado de animais", "Limpeza e manutenção", "Informática e digital", "Fotografia e vídeo", "Ensino e idiomas", "Comunicação e redes sociais", "Artesanato e ofícios tradicionais", "Outras competências"],
      cityL: "Região ou cidade pretendida (opcional)",
      paxL: "Número de viajantes",
      paxSolo: "Individual · 1 pessoa",
      paxCouple: "Casal · 2 pessoas",
      paxGroup: "Grupo · {n} pessoas",
      datesL: "Disponibilidade",
      arrL: "Data de chegada pretendida",
      depL: "Data de partida prevista (opcional)",
      flexL: "As minhas datas são flexíveis",
      skillsL: "Competências que poderia partilhar com o anfitrião (opcional)",
      needsL: "Necessidades particulares a assinalar (opcional)",
      needsPh: "Dieta, acessibilidade, alergias…",
      xpL: "Já participou num intercâmbio de acolhimento (ajuda em troca de alojamento)?",
      xpList: ["Não, é a minha primeira experiência", "Sim"],
      confirmL: "Confirmo que as informações do meu perfil são exatas.",
      eConfirm: "Assinale a confirmação de exatidão para continuar.",
      eDates: "A data de partida tem de ser posterior à de chegada.",
      gpPax: "Viajantes",
      gpDates: "Datas",
      gpSkills: "Competências",
      gpNeeds: "Necessidades particulares",
      gpXp: "Experiência de intercâmbio de acolhimento",
      gpFlex: "datas flexíveis",
      leadAcc: "Último passo: crie a sua conta. Enviamos-lhe uma ligação de ativação por e-mail (sem palavra-passe). O seu perfil ficará guardado nela.",
      doneAcc: "Foi enviada agora uma ligação de ativação para o seu e-mail. Abra-a para ativar a sua conta: o seu perfil ficará guardado nela.",
      aboutL: "Algumas palavras sobre si (opcional)", aboutPh: "O que gosta de fazer, o que gostaria de descobrir e o que pode partilhar…",
      prPriv: "O seu perfil só será visível para os anfitriões a quem enviar um pedido. Poderá alterá-lo mais tarde.",
      ePurpose: "Escolha o objetivo da sua viagem.", eLangs: "Selecione pelo menos um idioma.",
      gpSoon: "Em breve", gpK: "PRÉ-VISUALIZAÇÃO DO VISITANTE", gpH: "O que o anfitrião verá antes de aceitar", gpNew: "Novo membro · identidade a confirmar na abertura",
      gpPurpose: "Objetivo", gpLangs: "Idiomas", gpDur: "Duração pretendida", gpRules: "Regras da casa", gpNone: "Sem restrições específicas", gpPlan: "Plano",
      gpPriv: "Em breve: quando as contas abrirem, este perfil acompanhará cada um dos seus pedidos. O anfitrião poderá aceitar, recusar ou pedir-lhe mais informações. As avaliações de estadias anteriores serão adicionadas depois das suas primeiras estadias.",
      backHome: "Voltar ao Host & Go", back: "← Voltar", join: "Aderir →", send: "Enviar o meu pedido", fPriv: "Privacidade", fTerms: "Termos",
      eb_pl: "VIAJANTE / WORKER", h_pl: "Escolha o seu plano", lead_pl: "Junte-se à comunidade Host & Go e conheça anfitriões de todo o mundo.", solo: "Individual", couple: "Casal / amigos",
      soloName: "Viajante individual", coupleName: "Casal / amigos", soloFor: "Se viajar sozinho.", coupleFor: "Se viajar acompanhado.", perYear: "TND por ano", featH: "Previsto para a abertura (ainda não disponível)",
      feats: ["Contactar anfitriões e projetos de acolhimento", "Trocar experiências com anfitriões e viajantes", "Perfis dos anfitriões revistos pela nossa equipa antes da publicação", "Praticar um novo idioma com outros membros", "Apoio por e-mail"],
      payLater: "O Host & Go será gratuito no lançamento.",
      eb_ac: "CRIAR A SUA CONTA", h_ac: "Crie a sua conta de viajante", lead_ac: "As contas ainda não estão abertas: o seu lugar fica reservado na lista de espera.", chosenFree: "Perfil escolhido: {p}", chosen: "Plano escolhido: {p} — {n} TND por ano (indicativo)",
      firstName: "O seu primeiro nome", email: "O seu endereço de e-mail", country: "O seu país", city: "A sua cidade",
      termsPre: "Li e aceito os", termsLink: "termos e condições", termsMid: "e a", privLink: "política de privacidade",
      noAccount: "Por enquanto, não é necessária qualquer palavra-passe. Entraremos em contacto consigo quando abrir.",
      oneRole: "As contas de Anfitrião e de Viajante são distintas: utilize um endereço de e-mail diferente para cada perfil.",
      eFields: "Indique o seu primeiro nome, um endereço de e-mail válido, o seu país e a sua cidade.", eTerms: "Tem de aceitar os termos e a política de privacidade.",
      roleNotice: "Este e-mail já está registado como conta de Anfitrião. Uma conta de Anfitrião não pode ser utilizada como conta de Viajante: use outro endereço de e-mail para este perfil. Ainda assim, o seu pedido foi enviado.",
      doneH: "Obrigado!", doneOk: "O seu pedido foi registado. Entraremos em contacto consigo quando abrir.", doneFb: "O envio direto não está disponível: a sua aplicação de e-mail abre com a mensagem preparada, mas nada é enviado até carregar em «Enviar». Se não tiver uma aplicação de e-mail, escreva-nos para ",
      dashH: "O que se segue", dashLead: "Pré-visualização da futura área de membros: ainda não existe nenhuma funcionalidade ativa. Eis as 5 etapas previstas para se tornar um membro verificado.", dashDone: "1 / 5 etapas", soon: "Em breve",
      dash: [["Criar a sua conta", "O seu pedido é enviado à nossa equipa por e-mail."], ["Escolher o seu perfil", "Indique se viaja sozinho ou acompanhado, para poder contactar anfitriões."], ["Completar o seu perfil", "Apresente-se: a sua história, fotografias, competências e planos de viagem."], ["Verificar o seu e-mail", "Confirme o seu endereço para receber mensagens e alertas de segurança."], ["Verificar o seu perfil", "A nossa equipa analisa todos os perfis para manter a comunidade segura e fiável."]],
      progress: "Etapa {n} de {t}"
    },
    ar: {
      visaH:"قبل أن تبدأ: تأشيرتك", visaP:"في كثير من البلدان، يُعتبر تقديم خدمات مقابل السكن أو الطعام عملاً، حتى دون أجر. وبتأشيرة سياحية أو دون تصريح عمل، قد يكون ذلك ممنوعاً ويؤدي إلى الترحيل أو المنع من العودة.", visaChk:"أتعهد بالتحقق قبل كل تبادل من أن تأشيرتي أو تصريح إقامتي يسمح لي بذلك في بلد الاستقبال. وأتحمّل وحدي مسؤولية احترام هذه القواعد.", visaLink:"تحقق هل أحتاج إلى تأشيرة ←", eVisa:"ضع علامة على التعهد الخاص بالتأشيرة للمتابعة.",
      next: "← متابعة", eb_pr: "ملفك كضيف", h_pr: "قدّم نفسك للمضيفين", lead_pr: "قبل القبول، يطّلع المضيف على هذا التقديم. يساعده ذلك على معرفة إن كانت إقامتك تناسبه.",
      destL: "البلد الذي تودّ الإقامة فيه", dests: ["أي بلد", "تونس", "المغرب", "الجزائر", "فرنسا", "ألمانيا", "إيطاليا", "إسبانيا", "البرتغال", "بلجيكا", "هولندا", "إيرلندا"], gpDest: "الوجهة", purposeL: "هدف رحلتك", purposes: ["اختر…", "اكتشاف ثقافي واندماج محلي", "تعلّم لغة أو ممارستها", "تبادل خدمات مقابل السكن", "تطوّع ومشاريع جمعوية", "الزراعة والحياة في المزرعة", "مشاريع بيئية وإيكولوجية", "العيش والمشاركة مع أسرة مضيفة", "تجربة في نُزُل أو مكان إقامة", "حماية الحيوانات والعناية بها", "تعلّم مهارات جديدة", "أخرى"],
      langsL: "اللغات التي تتحدثها (لغة واحدة على الأقل)", langsList: ["العربية", "الفرنسية", "الإنجليزية", "الألمانية", "الإسبانية", "البرتغالية", "الإيطالية", "أخرى"],
      durL: "مدة الإقامة المرغوبة", durs: ["لم أقرّر بعد", "بضعة أيام", "من أسبوع إلى أسبوعين", "من أسبوعين إلى شهر", "من شهر إلى 3 أشهر", "أكثر من 3 أشهر"],
      factsL: "للتحقق من التوافق مع قواعد المنزل", factsList: ["أدخّن", "أسافر مع حيوان أليف", "أعمل عن بُعد (رحّالة رقمي)", "أسافر مع أطفال"],
      levels: ["مبتدئ", "متوسط", "متقدم", "طليق"],
      lvlPh: "المستوى…",
      lvlL: "المستوى في {l}",
      eLvl: "حدّد مستواك في كل لغة اخترتها.",
      skillsList: ["البستنة", "الزراعة", "الطبخ", "أعمال يدوية وترميم", "البناء", "رعاية الأطفال", "رعاية الحيوانات", "التنظيف والصيانة", "المعلوماتية والرقمنة", "التصوير والفيديو", "التعليم واللغات", "التواصل ووسائل التواصل الاجتماعي", "الحِرف والمهارات التقليدية", "مهارات أخرى"],
      cityL: "المنطقة أو المدينة المرغوبة (اختياري)",
      paxL: "عدد المسافرين",
      paxSolo: "فردي · شخص واحد",
      paxCouple: "زوجان · شخصان",
      paxGroup: "مجموعة · {n} أشخاص",
      datesL: "التوفر",
      arrL: "تاريخ الوصول المرغوب",
      depL: "تاريخ المغادرة المتوقع (اختياري)",
      flexL: "مواعيدي مرنة",
      skillsL: "المهارات التي يمكنك مشاركتها مع مضيفك (اختياري)",
      needsL: "احتياجات خاصة للإشارة إليها (اختياري)",
      needsPh: "نظام غذائي، سهولة الوصول، حساسية…",
      xpL: "هل سبق أن شاركت في تبادل استضافة (مساعدة مقابل السكن)؟",
      xpList: ["لا، هذه تجربتي الأولى", "نعم"],
      confirmL: "أؤكد أن المعلومات الواردة في ملفي صحيحة.",
      eConfirm: "ضع علامة على تأكيد الصحة للمتابعة.",
      eDates: "يجب أن يكون تاريخ المغادرة بعد تاريخ الوصول.",
      gpPax: "المسافرون",
      gpDates: "التواريخ",
      gpSkills: "المهارات",
      gpNeeds: "احتياجات خاصة",
      gpXp: "تجربة تبادل استضافة",
      gpFlex: "مواعيد مرنة",
      leadAcc: "الخطوة الأخيرة: أنشئ حسابك. نرسل إليك رابط تفعيل بالبريد الإلكتروني (بلا كلمة مرور) وسيُحفظ ملفك فيه.",
      doneAcc: "أُرسل للتو رابط التفعيل إلى بريدك الإلكتروني. افتحه لتفعيل حسابك: سيُحفظ ملفك فيه.",
      aboutL: "بضع كلمات عنك (اختياري)", aboutPh: "ما تحبه، وما تريد اكتشافه، وما يمكنك مشاركته…",
      prPriv: "لن يرى ملفك إلا المضيفون الذين ترسل إليهم طلباً. ويمكنك تعديله لاحقاً.",
      ePurpose: "اختر هدف رحلتك.", eLangs: "اختر لغة واحدة على الأقل.",
      gpSoon: "قريباً", gpK: "معاينة الضيف", gpH: "ما سيراه المضيف قبل القبول", gpNew: "عضو جديد · يُؤكَّد الهوية عند الافتتاح",
      gpPurpose: "الهدف", gpLangs: "اللغات", gpDur: "المدة المرغوبة", gpRules: "قواعد المنزل", gpNone: "لا قيود خاصة", gpPlan: "الاشتراك",
      gpPriv: "قريباً: عند فتح الحسابات سيرافق هذا الملف كل طلباتك. يمكن للمضيف القبول أو الرفض أو طلب توضيحات. وتُضاف تقييمات الإقامات السابقة بعد إقاماتك الأولى.",
      backHome: "العودة إلى Host & Go", back: "رجوع →", join: "← انضم", send: "أرسل طلبي", fPriv: "الخصوصية", fTerms: "الشروط",
      eb_pl: "مسافر / عامل", h_pl: "اختر نوع سفرك", lead_pl: "انضم إلى مجتمع Host & Go وتواصل مع مضيفين حول العالم.", solo: "فردي", couple: "زوجان / أصدقاء",
      soloName: "مسافر فردي", coupleName: "زوجان / أصدقاء", soloFor: "إن كنت تسافر وحدك.", coupleFor: "إن كنتما تسافران معاً.", perYear: "دينار في السنة", featH: "مخطط له عند الافتتاح (غير متاح بعد)",
      feats: ["التواصل مع المضيفين ومشاريع الاستضافة", "التبادل مع المضيفين والمسافرين", "ملفات المضيفين يراجعها فريقنا قبل النشر", "التدرّب على لغة جديدة مع الأعضاء الآخرين", "المساندة عبر البريد الإلكتروني"],
      payLater: "Host & Go مجاني عند الإطلاق.",
      eb_ac: "أنشئ حسابك", h_ac: "أنشئ حساب المسافر", lead_ac: "الحسابات لم تُفتح بعد: مكانك محجوز في قائمة الانتظار.", chosenFree: "الملف المختار: {p}", chosen: "الاشتراك المختار: {p} — {n} دينار في السنة (تقريبي)",
      firstName: "اسمك الأول", email: "بريدك الإلكتروني", country: "بلدك", city: "مدينتك",
      termsPre: "قرأت وأوافق على", termsLink: "الشروط العامة", termsMid: "و", privLink: "سياسة الخصوصية",
      noAccount: "لا نطلب كلمة مرور في الوقت الحالي. سنكتب إليك فور الافتتاح.",
      oneRole: "حساب المضيف وحساب المسافر منفصلان: استخدم بريداً إلكترونياً مختلفاً لكل دور.",
      eFields: "يرجى إدخال اسمك الأول وبريد صالح وبلدك ومدينتك.", eTerms: "يجب قبول الشروط وسياسة الخصوصية.",
      roleNotice: "هذا البريد مسجّل هنا كحساب مضيف. لا يمكن استخدام حساب المضيف كحساب مسافر: استخدم بريداً آخر لهذا الدور. وقد أُرسل طلبك مع ذلك.",
      doneH: "شكراً!", doneOk: "تم تسجيل طلبك. سنكتب إليك عند الافتتاح.", doneFb: "الإرسال المباشر غير متاح: سيُفتح تطبيق البريد والرسالة جاهزة، لكن لن يُرسل شيء حتى تضغط «إرسال». إن لم يتوفر تطبيق بريد فاكتب إلينا على ",
      dashH: "ما ينتظرك", dashLead: "معاينة لمساحة الأعضاء المستقبلية: لا شيء مفعّل بعد. هذه هي الخطوات الخمس المخططة لتصبح عضواً موثّقاً.", dashDone: "1 / 5 خطوات", soon: "قريباً",
      dash: [["أنشئ حسابك", "تم إرسال طلبك إلى فريقنا بالبريد."], ["اختر ملفك", "حدّد هل تسافر وحدك أو برفقة شخص، للتواصل مع المضيفين."], ["أكمل ملفك الشخصي", "قدّم نفسك: قصتك وصورك ومهاراتك وخطط سفرك."], ["تحقق من بريدك", "أكّد عنوانك لتتلقى الرسائل وتنبيهات الأمان."], ["وثّق ملفك", "يراجع فريقنا كل ملف للحفاظ على مجتمع آمن وموثوق."]],
      progress: "الخطوة {n} من {t}"
    }, de: {
      visaH:"Bevor Sie beginnen: Ihr Visum", visaP:"In vielen Ländern gilt das Erbringen von Dienstleistungen im Austausch gegen Unterkunft oder Mahlzeiten auch ohne Gehalt als Arbeit. Mit einem Touristenvisum oder ohne Arbeitserlaubnis kann dies verboten sein und zu einer Ausweisung oder einem Einreiseverbot führen.", visaChk:"Ich verpflichte mich, vor jedem Austausch zu prüfen, ob mein Visum oder mein Aufenthaltstitel mir diese Tätigkeit im Gastland erlaubt. Ich bin allein dafür verantwortlich, diese Vorschriften einzuhalten.", visaLink:"Prüfen, ob ich ein Visum benötige →", eVisa:"Bestätigen Sie die Verpflichtung bezüglich des Visums, um fortzufahren.",
      next: "Weiter →", eb_pr: "IHR GÄSTEPROFIL", h_pr: "Stellen Sie sich den Gastgebern vor", lead_pr: "Bevor der Gastgeber Ihre Anfrage annimmt, sieht er diese Vorstellung. Sie hilft ihm einzuschätzen, ob Ihr Aufenthalt zu ihm passt.",
      destL: "Land, in dem Sie eine Unterkunft suchen", dests: ["Egal", "Tunesien", "Marokko", "Algerien", "Frankreich", "Deutschland", "Italien", "Spanien", "Portugal", "Belgien", "Niederlande", "Irland"], gpDest: "Zielland", purposeL: "Zweck Ihrer Reise", purposes: ["Bitte wählen…", "Kulturelle Entdeckung und Eintauchen in den Alltag vor Ort", "Eine Sprache lernen oder üben", "Hilfe gegen Unterkunft", "Freiwilligenarbeit und Vereinsprojekte", "Landwirtschaft und Leben auf dem Bauernhof", "Ökologische und Umweltprojekte", "Leben und Austausch mit einer Gastfamilie", "Erfahrung in einem Hostel oder einer Unterkunft", "Tierschutz und Tierpflege", "Neue Fähigkeiten erlernen", "Sonstiges"],
      langsL: "Sprachen, die Sie sprechen (mindestens eine)", langsList: ["Arabisch", "Französisch", "Englisch", "Deutsch", "Spanisch", "Portugiesisch", "Italienisch", "Andere"],
      durL: "Gewünschte Aufenthaltsdauer", durs: ["Noch nicht entschieden", "Einige Tage", "1 bis 2 Wochen", "2 Wochen bis 1 Monat", "1 bis 3 Monate", "Mehr als 3 Monate"],
      factsL: "Zur Prüfung der Vereinbarkeit mit den Hausregeln", factsList: ["Ich rauche", "Ich reise mit einem Haustier", "Ich arbeite aus der Ferne (digitaler Nomade)", "Ich reise mit Kindern"],
      levels: ["Anfänger", "Mittelstufe", "Fortgeschritten", "Fließend"],
      lvlPh: "Niveau…",
      lvlL: "Niveau in {l}",
      eLvl: "Bitte geben Sie für jede gewählte Sprache Ihr Niveau an.",
      skillsList: ["Gartenarbeit", "Landwirtschaft", "Kochen", "Heimwerken und Renovieren", "Bauarbeiten", "Kinderbetreuung", "Tierpflege", "Reinigung und Instandhaltung", "IT und Digitales", "Fotografie und Video", "Unterricht und Sprachen", "Kommunikation und soziale Netzwerke", "Handwerk und traditionelle Fertigkeiten", "Weitere Fähigkeiten"],
      cityL: "Gewünschte Region oder Stadt (optional)",
      paxL: "Anzahl der Reisenden",
      paxSolo: "Allein · 1 Person",
      paxCouple: "Paar · 2 Personen",
      paxGroup: "Gruppe · {n} Personen",
      datesL: "Verfügbarkeit",
      arrL: "Gewünschtes Anreisedatum",
      depL: "Geplantes Abreisedatum (optional)",
      flexL: "Meine Daten sind flexibel",
      skillsL: "Fähigkeiten, die Sie mit Ihrem Gastgeber teilen können (optional)",
      needsL: "Besondere Bedürfnisse (optional)",
      needsPh: "Ernährung, Barrierefreiheit, Allergien…",
      xpL: "Haben Sie schon an einem Gastaustausch (Hilfe gegen Unterkunft) teilgenommen?",
      xpList: ["Nein, es ist meine erste Erfahrung", "Ja"],
      confirmL: "Ich bestätige, dass die Angaben in meinem Profil richtig sind.",
      eConfirm: "Bitte bestätigen Sie die Richtigkeit, um fortzufahren.",
      eDates: "Das Abreisedatum muss nach dem Anreisedatum liegen.",
      gpPax: "Reisende",
      gpDates: "Daten",
      gpSkills: "Fähigkeiten",
      gpNeeds: "Besondere Bedürfnisse",
      gpXp: "Erfahrung mit Gastaustausch",
      gpFlex: "flexible Daten",
      leadAcc: "Letzter Schritt: Erstellen Sie Ihr Konto. Ein Aktivierungslink wird Ihnen per E-Mail gesendet (kein Passwort). Ihr Profil wird darin gespeichert.",
      doneAcc: "Ein Aktivierungslink wurde soeben an Ihre E-Mail-Adresse gesendet. Öffnen Sie ihn, um Ihr Konto zu aktivieren: Ihr Profil wird darin gespeichert.",
      aboutL: "Ein paar Worte über Sie (optional)", aboutPh: "Was Sie gerne tun, was Sie entdecken möchten, was Sie teilen können…",
      prPriv: "Ihr Profil ist nur für Gastgeber sichtbar, an die Sie eine Anfrage senden. Sie können es jederzeit bearbeiten.",
      ePurpose: "Wählen Sie den Zweck Ihrer Reise aus.", eLangs: "Geben Sie mindestens eine Sprache an.",
      gpSoon: "Demnächst", gpK: "GÄSTEPROFIL – VORSCHAU", gpH: "Das sieht der Gastgeber vor der Annahme", gpNew: "Neues Mitglied · Identität wird bei der Freischaltung bestätigt",
      gpPurpose: "Zweck", gpLangs: "Sprachen", gpDur: "Gewünschte Dauer", gpRules: "Hausregeln", gpNone: "Keine besonderen Einschränkungen", gpPlan: "Tarif",
      gpPriv: "Demnächst: Sobald die Konten freigeschaltet sind, wird dieses Profil jeder Ihrer Anfragen beigefügt. Der Gastgeber kann die Anfrage annehmen, ablehnen oder um weitere Informationen bitten. Bewertungen früherer Aufenthalte werden nach Ihren ersten Aufenthalten hinzugefügt.",
      backHome: "Zurück zu Host & Go", back: "← Zurück", join: "Mitmachen →", send: "Meine Anfrage senden", fPriv: "Datenschutz", fTerms: "Bedingungen",
      eb_pl: "REISENDER / WORKER", h_pl: "Wählen Sie Ihren Tarif", lead_pl: "Werden Sie Teil der Host & Go-Community und tauschen Sie sich mit Gastgebern aus aller Welt aus.", solo: "Alleinreisende", couple: "Paar / Freunde",
      soloName: "Alleinreisender", coupleName: "Paar / Freunde", soloFor: "Wenn Sie allein reisen.", coupleFor: "Wenn Sie zu zweit reisen.", perYear: "DT pro Jahr", featH: "Für den Start vorgesehen (noch nicht verfügbar)",
      feats: ["Kontaktaufnahme mit Gastgebern und Unterkunftsprojekten", "Austausch mit Gastgebern und Reisenden", "Gastgeberprofile werden vor der Veröffentlichung von unserem Team geprüft", "Mit anderen Mitgliedern eine neue Sprache üben", "E-Mail-Support"],
      payLater: "Host & Go ist zum Start kostenlos.",
      eb_ac: "IHR KONTO ERSTELLEN", h_ac: "Erstellen Sie Ihr Reisendenkonto", lead_ac: "Die Konten sind noch nicht freigeschaltet: Ihr Platz auf der Warteliste ist reserviert.", chosen: "Gewählter Tarif: {p} — {n} DT pro Jahr (Richtwert)", chosenFree: "Gewähltes Profil: {p}",
      firstName: "Ihr Vorname", email: "Ihre E-Mail-Adresse", country: "Ihr Land", city: "Ihre Stadt",
      termsPre: "Ich habe die folgenden Dokumente gelesen und akzeptiere sie:", termsLink: "Allgemeine Geschäftsbedingungen", termsMid: "und die", privLink: "Datenschutzerklärung",
      noAccount: "Derzeit ist kein Passwort erforderlich. Wir schreiben Ihnen, sobald die Anmeldung möglich ist.",
      oneRole: "Ein Gastgeberkonto und ein Reisendenkonto sind getrennte Konten: Verwenden Sie für jede Rolle eine andere E-Mail-Adresse.",
      eFields: "Bitte geben Sie Ihren Vornamen, eine gültige E-Mail-Adresse, Ihr Land und Ihre Stadt an.", eTerms: "Sie müssen die Allgemeinen Geschäftsbedingungen und die Datenschutzrichtlinie akzeptieren.",
      roleNotice: "Diese E-Mail-Adresse ist hier bereits als Gastgeberkonto registriert. Ein Gastgeberkonto kann nicht als Reisendenkonto verwendet werden: Verwenden Sie für diese Rolle eine andere E-Mail-Adresse. Ihre Anfrage wurde dennoch gesendet.",
      doneH: "Vielen Dank!", doneOk: "Ihre Anfrage wurde registriert. Wir schreiben Ihnen, sobald die Anmeldung möglich ist.", doneFb: "Der direkte Versand ist nicht verfügbar: Ihr E-Mail-Programm wird mit der vorbereiteten Nachricht geöffnet, aber es wird nichts gesendet, bevor Sie auf „Senden“ klicken. Falls Sie kein E-Mail-Programm haben, schreiben Sie uns an ",
      dashH: "Das erwartet Sie", dashLead: "Vorschau auf den zukünftigen Mitgliederbereich: Noch ist nichts aktiv. Hier sehen Sie die 5 geplanten Schritte, um verifiziertes Mitglied zu werden.", dashDone: "1 / 5 Schritte", soon: "Demnächst",
      dash: [["Konto erstellen", "Ihre Anfrage wird per E-Mail an unser Team gesendet."], ["Profil auswählen", "Geben Sie an, ob Sie allein oder zu zweit reisen, um Gastgeber zu kontaktieren."], ["Profil vervollständigen", "Stellen Sie sich vor: Ihre Geschichte, Ihre Fotos, Ihre Fähigkeiten und Ihre Reisepläne."], ["E-Mail-Adresse bestätigen", "Bestätigen Sie Ihre Adresse, um Nachrichten und Sicherheitsbenachrichtigungen zu erhalten."], ["Profil überprüfen lassen", "Unser Team prüft jedes Profil, damit die Community sicher und vertrauenswürdig bleibt."]],
      progress: "Schritt {n} von {t}"
    }, zh: {
      visaH:"开始之前：你的签证", visaP:"在许多国家，即使没有报酬，以住宿或餐食作为交换提供帮助，也可能被视为工作。持旅游签证或没有工作许可时，这种行为可能被禁止，并导致被驱逐出境或被禁止再次入境。", visaChk:"我承诺，在每次交换开始之前，确认我的签证或居留许可允许我在接待国进行相关活动。我将独自承担遵守这些规定的全部责任。", visaLink:"检查我是否需要签证 →", eVisa:"请勾选签证承诺，以便继续。",
      next: "继续 →", eb_pr: "你的旅行者资料", h_pr: "向房东介绍自己", lead_pr: "在接受你的申请之前，房东会看到这段介绍。这有助于他们判断你的住宿安排是否适合自己。",
      destL: "你希望入住的国家", dests: ["任何国家", "突尼斯", "摩洛哥", "阿尔及利亚", "法国", "德国", "意大利", "西班牙", "葡萄牙", "比利时", "荷兰", "爱尔兰"], gpDest: "目的地", purposeL: "旅行目的", purposes: ["请选择…", "文化探索与融入当地", "学习或练习语言", "以服务换住宿", "志愿服务与公益项目", "农业与农场生活", "生态与环保项目", "与接待家庭共同生活", "在青年旅舍或住宿场所的体验", "动物保护与照料", "学习新技能", "其他"],
      langsL: "你会说的语言（至少一种）", langsList: ["阿拉伯语", "法语", "英语", "德语", "西班牙语", "葡萄牙语", "意大利语", "其他"],
      durL: "希望的住宿时长", durs: ["尚未决定", "几天", "1至2周", "2周至1个月", "1至3个月", "3个月以上"],
      factsL: "用于确认与你的家庭规则是否兼容", factsList: ["我吸烟", "我携带宠物旅行", "我远程工作（数字游民）", "我带孩子旅行"],
      levels: ["初级", "中级", "高级", "流利"],
      lvlPh: "水平…",
      lvlL: "{l}水平",
      eLvl: "请为每种所选语言选择你的水平。",
      skillsList: ["园艺", "农业", "烹饪", "手工维修与翻新", "建筑施工", "照看儿童", "照顾动物", "清洁与维护", "信息技术与数字", "摄影与视频", "教学与语言", "传播与社交媒体", "手工艺与传统技艺", "其他技能"],
      cityL: "期望的地区或城市（可选）",
      paxL: "旅行人数",
      paxSolo: "独自 · 1人",
      paxCouple: "两人 · 2人",
      paxGroup: "团体 · {n}人",
      datesL: "可入住时间",
      arrL: "期望到达日期",
      depL: "预计离开日期（可选）",
      flexL: "我的日期可以灵活调整",
      skillsL: "你可以与主人分享的技能（可选）",
      needsL: "需要说明的特殊情况（可选）",
      needsPh: "饮食、无障碍、过敏等…",
      xpL: "你是否参加过接待交换（以帮助换住宿）？",
      xpList: ["没有，这是我的第一次", "有"],
      confirmL: "我确认个人资料中填写的信息准确无误。",
      eConfirm: "请勾选信息准确的确认以继续。",
      eDates: "离开日期必须晚于到达日期。",
      gpPax: "旅行人数",
      gpDates: "日期",
      gpSkills: "技能",
      gpNeeds: "特殊情况",
      gpXp: "接待交换经历",
      gpFlex: "日期灵活",
      leadAcc: "最后一步：创建账户。我们会通过邮件发送激活链接（无需密码），你的个人资料将保存在账户中。",
      doneAcc: "激活链接刚刚已发送到你的邮箱。请打开链接激活账户，你的个人资料将保存在账户中。",
      aboutL: "简单介绍一下你自己（选填）", aboutPh: "你的兴趣、想探索的事物，以及你可以分享的内容……",
      prPriv: "你的个人资料只会对你发送申请的房东可见。你可以之后修改。",
      ePurpose: "请选择旅行目的。", eLangs: "请至少选择一种语言。",
      gpSoon: "即将推出", gpK: "旅行者预览", gpH: "房东在接受申请前会看到的内容", gpNew: "新成员 · 身份将在平台正式开放时确认",
      gpPurpose: "目的", gpLangs: "语言", gpDur: "希望的住宿时间", gpRules: "家庭规则", gpNone: "没有特别限制", gpPlan: "方案",
      gpPriv: "即将推出：账户开放后，这份资料将随每一份申请一起发送给房东。房东可以接受、拒绝，或要求你提供更多信息。你完成首次住宿后，将可以添加以往住宿的评价。",
      backHome: "返回 Host & Go", back: "← 返回", join: "加入 →", send: "发送我的请求", fPriv: "隐私政策", fTerms: "条款",
      eb_pl: "旅行者 / 交换参与者", h_pl: "选择你的方案", lead_pl: "加入 Host & Go 社区，与世界各地的房东建立联系。", solo: "单人", couple: "情侣 / 朋友",
      soloName: "独自旅行者", coupleName: "情侣 / 朋友", soloFor: "如果你独自旅行。", coupleFor: "如果你两人同行。", perYear: "每年 TND", featH: "计划在正式开放时推出（目前尚不可用）",
      feats: ["联系房东和接待项目", "与房东和旅行者交流", "所有房东资料在发布前均由我们的团队审核", "与其他成员一起练习新语言", "电子邮件支持"],
      payLater: "Host & Go 在正式开放初期免费使用。",
      eb_ac: "创建你的账户", h_ac: "创建你的旅行者账户", lead_ac: "账户尚未开放：我们已将你的位置保留在候补名单中。", chosenFree: "已选择的资料：{p}", chosen: "已选择的方案：{p} — 每年 {n} TND（参考价格）",
      firstName: "你的名字", email: "你的电子邮箱地址", country: "你的国家", city: "你的城市",
      termsPre: "我已阅读并接受", termsLink: "条款与条件", termsMid: "以及", privLink: "隐私政策",
      noAccount: "目前无需设置密码。服务开放后，我们会尽快给你发送邮件。",
      oneRole: "房东账户和旅行者账户彼此独立：每种身份请使用不同的电子邮箱地址。",
      eFields: "请输入你的名字、有效的电子邮箱地址、国家和城市。", eTerms: "你必须接受条款和隐私政策。",
      roleNotice: "此电子邮箱已在此注册为房东账户。房东账户不能用作旅行者账户：请为此身份使用另一个电子邮箱地址。你的申请仍已发送。",
      doneH: "谢谢！", doneOk: "我们已收到你的申请。开放时会与你联系。", doneFb: "暂不支持直接发送：你的电子邮件应用会打开并预先填写邮件，但必须由你按下“发送”才会真正发出。如果你没有电子邮件应用，请写信至 ",
      dashH: "接下来会发生什么", dashLead: "未来会员专区预览：目前尚未启用任何功能。以下是成为认证会员计划中的 5 个步骤。", dashDone: "共 5 个步骤中的第 1 步", soon: "即将推出",
      dash: [["创建你的账户", "你的申请将通过电子邮件发送给我们的团队。"], ["选择你的资料", "说明你是独自旅行还是结伴旅行，以便联系房东。"], ["完善你的资料", "介绍自己：你的故事、照片、技能和旅行计划。"], ["验证你的电子邮箱", "确认你的电子邮箱地址，以便接收消息和安全提醒。"], ["申请个人资料认证", "我们的团队会审核每一份个人资料，以维护社区的安全和可信度。"]],
      progress: "第 {n} 步，共 {t} 步"
    }
  }[lang];
  function $(id) { return document.getElementById(id); }
  var IDS = ["pl", "pr", "ac"], cur = 0, plan = "solo", done = $("done");
  if (!done) return;
  document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = "Host & Go — " + ({ fr: "Voyageur / Worker", en: "Traveller / Worker", es: "Viajero / trabajador", pt: "Viajante / trabalhador", ar: "مسافر / عامل", de: "Reisender / Worker", zh: "旅行者 / 交换参与者" }[lang]);
  document.querySelectorAll("[data-i]").forEach(function (el) { var k = el.getAttribute("data-i"); if (T[k] != null) el.textContent = T[k]; });
  var EBL = { pl: T.eb_pl, pr: T.eb_pr, ac: T.eb_ac };
  IDS.forEach(function (id) { var e = $(id).querySelector(".hgh-eyebrow"); e.textContent = T.progress.replace("{n}", IDS.indexOf(id) + 1).replace("{t}", IDS.length).toUpperCase() + " · " + EBL[id]; });

  var bar = $("hgh-progress"); IDS.forEach(function () { bar.appendChild(document.createElement("span")); });
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function show(n, focus) {
    cur = n; IDS.forEach(function (id, i) { $(id).hidden = i !== n; }); done.hidden = n !== IDS.length;
    [].slice.call(bar.children).forEach(function (b, i) { b.className = i <= Math.min(n, IDS.length - 1) ? "on" : ""; });
    bar.setAttribute("aria-valuemax", IDS.length); bar.setAttribute("aria-valuenow", Math.min(n, IDS.length - 1) + 1);
    bar.setAttribute("aria-label", T.progress.replace("{n}", Math.min(n, IDS.length - 1) + 1).replace("{t}", IDS.length)); bar.hidden = n === IDS.length;
    if (focus === false) return;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    var h = n === IDS.length ? done : $("h-" + IDS[n]); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }
  show(0, false);

  var feat = $("feat"); T.feats.forEach(function (f) { var li = document.createElement("li"); li.textContent = f; feat.appendChild(li); });
  function drawPlan() {
    var solo = plan === "solo";
    $("plan-name").textContent = solo ? T.soloName : T.coupleName; $("plan-price").textContent = PRICES[plan]; $("plan-for").textContent = solo ? T.soloFor : T.coupleFor;
    [].slice.call(document.querySelectorAll(".hgv-opt")).forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-plan") === plan ? "true" : "false"); });
    $("chosen").textContent = (SHOW_PRICES ? T.chosen : T.chosenFree).replace("{p}", solo ? T.soloName : T.coupleName).replace("{n}", PRICES[plan]);
    $("plan-price").parentNode.hidden = !SHOW_PRICES;
    if (!paxTouched) $("pax").value = solo ? 1 : 2;
  }
  [].slice.call(document.querySelectorAll(".hgv-opt")).forEach(function (b) { b.addEventListener("click", function () { plan = b.getAttribute("data-plan"); drawPlan(); }); });
  drawPlan();
  /* Engagement visa : première chose à cocher en entrant dans l'espace voyageur / worker (bloque la suite tant qu'il n'est pas coché). */
  var visaAt = "";
  $("visaOk").addEventListener("change", function () { visaAt = this.checked ? new Date().toISOString() : ""; if (this.checked) $("error1").textContent = ""; });
  document.querySelectorAll("[data-go]").forEach(function (b) { b.addEventListener("click", function () {
    if (b.getAttribute("data-go") === "prev") { if (cur > 0) show(cur - 1); return; }
    if (cur === 0 && !$("visaOk").checked) { $("error1").textContent = T.eVisa; $("visaOk").focus(); return; }
    if (IDS[cur] === "pr" && !checkProfile()) return;
    if (IDS[cur] === "pr" && ACC && SESS) { saveToAccount(); return; }
    if (cur < IDS.length - 1) show(cur + 1);
  }); });

  /* Profil invité (Guest Preview) : objectif, langues, durée, habitudes utiles à la compatibilité avec les règles de la maison, présentation. */
  function opts(sel, list) { list.forEach(function (t, i) { var o = document.createElement("option"); o.value = String(i); o.textContent = t; sel.appendChild(o); }); }
  opts($("purpose"), T.purposes); $("purpose").options[0].value = ""; opts($("dur"), T.durs); window.HGCountries.searchable($("dest"), lang, { placeholder: T.dests[0] });
  function checks(box, list, cls) { list.forEach(function (t, i) { var l = document.createElement("label"); if (cls) l.className = cls; var c = document.createElement("input"); c.type = "checkbox"; c.value = String(i); var sp = document.createElement("span"); sp.textContent = t; l.appendChild(c); l.appendChild(sp); box.appendChild(l); }); }
  checks($("langs"), T.langsList, "hgv-chip"); checks($("skills"), T.skillsList, "hgv-chip"); checks($("facts"), T.factsList);
  opts($("xp"), T.xpList);
  /* Un niveau par langue cochée (jamais préchoisi : le voyageur le déclare lui-même) */
  function drawLevels() {
    var box = $("lvls"), keep = {}; [].slice.call(box.querySelectorAll("select")).forEach(function (x) { keep[x.getAttribute("data-l")] = x.value; });
    box.textContent = "";
    picked($("langs")).forEach(function (i) {
      var row = document.createElement("label"), sp = document.createElement("span"), sel = document.createElement("select");
      row.className = "hgv-lvl"; sp.textContent = T.lvlL.replace("{l}", T.langsList[i]);
      sel.setAttribute("data-l", String(i)); sel.setAttribute("aria-label", sp.textContent);
      var o0 = document.createElement("option"); o0.value = ""; o0.textContent = T.lvlPh; sel.appendChild(o0);
      T.levels.forEach(function (t, k) { var o = document.createElement("option"); o.value = String(k); o.textContent = t; sel.appendChild(o); });
      if (keep[i] != null) sel.value = keep[i];
      sel.addEventListener("change", function () { $("error-pr").textContent = ""; });
      row.appendChild(sp); row.appendChild(sel); box.appendChild(row);
    });
  }
  $("langs").addEventListener("change", drawLevels);
  var paxTouched = false; $("pax").addEventListener("input", function () { paxTouched = true; });
  var today = new Date(); today = today.getFullYear() + "-" + ("0" + (today.getMonth() + 1)).slice(-2) + "-" + ("0" + today.getDate()).slice(-2);
  $("arr").min = today; $("dep").min = today;
  $("arr").addEventListener("change", function () { if ($("arr").value) $("dep").min = $("arr").value; $("error-pr").textContent = ""; });
  $("confirm").addEventListener("change", function () { $("error-pr").textContent = ""; });
  $("about").placeholder = T.aboutPh;
  function picked(box) { return [].slice.call(box.querySelectorAll("input:checked")).map(function (c) { return +c.value; }); }
  function levelsOf(langs) { return langs.map(function (i) { var x = $("lvls").querySelector('select[data-l="' + i + '"]'); return x && x.value !== "" ? +x.value : -1; }); }
  function paxN() { var n = Math.round(+$("pax").value); return n >= 1 && n <= 12 ? n : (plan === "couple" ? 2 : 1); }
  function paxText(n) { return n === 1 ? T.paxSolo : n === 2 ? T.paxCouple : T.paxGroup.replace("{n}", n); }
  var ACC = (window.HG_CONFIG || {}).accounts === true, SESS = (function () { try { var o = JSON.parse(localStorage.getItem("hg_acct") || "null"); return o && /^[0-9a-f]{48}$/.test(o.s) ? o.s : ""; } catch (e) { return ""; } })();
  function profile() { var langs = picked($("langs")); return { purpose: $("purpose").value === "" ? -1 : +$("purpose").value, langs: langs, levels: levelsOf(langs), dur: +$("dur").value, dest: window.HGCountries.valid($("dest").value) ? $("dest").value : "", dcity: $("dcity").value.trim().slice(0, 80), pax: paxN(), arr: $("arr").value, dep: $("dep").value, flex: $("flex").checked, skills: picked($("skills")), facts: picked($("facts")), needs: $("needs").value.trim().slice(0, 200), xp: +$("xp").value, about: $("about").value.trim().slice(0, 400) }; }
  function checkProfile() {
    var p = profile(), e = $("error-pr");
    if (p.purpose < 1) { e.textContent = T.ePurpose; $("purpose").focus(); return false; }
    if (!p.langs.length) { e.textContent = T.eLangs; var c = $("langs").querySelector("input"); if (c) c.focus(); return false; }
    if (p.levels.some(function (v) { return v < 0; })) { e.textContent = T.eLvl; var s0 = $("lvls").querySelector("select"); [].slice.call($("lvls").querySelectorAll("select")).some(function (x) { if (x.value === "") { s0 = x; return true; } return false; }); if (s0) s0.focus(); return false; }
    if (p.arr && p.dep && p.dep <= p.arr) { e.textContent = T.eDates; $("dep").focus(); return false; }
    if (!$("confirm").checked) { e.textContent = T.eConfirm; $("confirm").focus(); return false; }
    e.textContent = ""; return true;
  }
  ["purpose", "langs"].forEach(function (id) { $(id).addEventListener("change", function () { $("error-pr").textContent = ""; }); });
  function guestPreview(name, country) {
    var p = profile(), dl = $("gp-dl"); dl.textContent = "";
    $("gp-av").textContent = (name || "?").charAt(0).toUpperCase(); $("gp-name").textContent = name; $("gp-where").textContent = country;
    function row(k, v) { var dt = document.createElement("dt"), dd = document.createElement("dd"); dt.textContent = k; dd.textContent = v; dl.appendChild(dt); dl.appendChild(dd); }
    if (p.dest || p.dcity) row(T.gpDest, [p.dest ? window.HGCountries.name(p.dest, lang) : "", p.dcity].filter(Boolean).join(", "));
    row(T.gpPurpose, T.purposes[p.purpose] || "—");
    row(T.gpPax, paxText(p.pax));
    row(T.gpLangs, p.langs.map(function (i, k) { return T.langsList[i] + " (" + T.levels[p.levels[k]] + ")"; }).join(", "));
    row(T.gpDur, T.durs[p.dur] || T.durs[0]);
    if (p.arr || p.flex) row(T.gpDates, [p.arr ? p.arr + (p.dep ? " → " + p.dep : "") : "", p.flex ? T.gpFlex : ""].filter(Boolean).join(" · "));
    if (p.skills.length) row(T.gpSkills, p.skills.map(function (i) { return T.skillsList[i]; }).join(", "));
    row(T.gpXp, T.xpList[p.xp] || T.xpList[0]);
    if (p.needs) row(T.gpNeeds, p.needs);
    row(T.gpRules, p.facts.length ? p.facts.map(function (i) { return T.factsList[i]; }).join(" · ") : T.gpNone);
    row(T.gpPlan, plan === "solo" ? T.soloName : T.coupleName);
    $("gp-about").textContent = p.about; $("gp-about").hidden = !p.about;
  }
  /* Le texte envoyé à l'équipe reste en français (même langue que le reste de la demande). */
  var FR = { purposes: ["", "Découverte culturelle et immersion locale", "Apprendre ou pratiquer une langue", "Échange de services contre hébergement", "Bénévolat et projets associatifs", "Agriculture et vie à la ferme", "Projets écologiques et environnementaux", "Vie et partage avec une famille d’accueil", "Expérience dans une auberge ou un hébergement", "Protection et soins aux animaux", "Apprentissage de nouvelles compétences", "Autre"], langs: ["Arabe", "Français", "Anglais", "Allemand", "Espagnol", "Portugais", "Italien", "Autre"], levels: ["Débutant", "Intermédiaire", "Avancé", "Courant"], skills: ["Jardinage", "Agriculture", "Cuisine", "Bricolage et rénovation", "Construction", "Garde d’enfants", "Soins aux animaux", "Ménage et entretien", "Informatique et numérique", "Photographie et vidéo", "Enseignement et langues", "Communication et réseaux sociaux", "Artisanat et savoir-faire", "Autres compétences"], xp: ["Non, première expérience", "Oui"], durs: ["Pas encore décidé", "Quelques jours", "1 à 2 semaines", "2 semaines à 1 mois", "1 à 3 mois", "Plus de 3 mois"], facts: ["Fume", "Voyage avec un animal", "Travaille à distance", "Voyage avec des enfants"], dests: ["", "Tunisie", "Maroc", "Algérie", "France", "Allemagne", "Italie", "Espagne", "Portugal", "Belgique", "Pays-Bas", "Irlande"] };
  function profileLines() { var p = profile(); return ["PROFIL INVITÉ :", "Objectif : " + (FR.purposes[p.purpose] || "—"), "Voyageurs : " + (p.pax === 1 ? "solo (1)" : p.pax === 2 ? "couple (2)" : "groupe (" + p.pax + ")"), "Langues : " + p.langs.map(function (i, k) { return FR.langs[i] + " (" + FR.levels[p.levels[k]] + ")"; }).join(", "), "Durée souhaitée : " + FR.durs[p.dur], "Dates : " + (p.arr ? "arrivée " + p.arr + (p.dep ? ", départ " + p.dep : "") : "non précisées") + (p.flex ? " (flexibles)" : ""), "Région ou ville souhaitée : " + (p.dcity || "—"), "Compétences : " + (p.skills.length ? p.skills.map(function (i) { return FR.skills[i]; }).join(", ") : "—"), "Besoins particuliers : " + (p.needs || "—"), "Expérience d’échange d’accueil : " + FR.xp[p.xp], "Habitudes : " + (p.facts.length ? p.facts.map(function (i) { return FR.facts[i]; }).join(", ") : "aucune contrainte particulière"), "Présentation : " + (p.about || "—"), "Pays souhaité : " + (p.dest ? window.HGCountries.name(p.dest, "fr") : "peu importe"), "Code matching : " + matchCode(p)]; }
  /* HostMatch côté voyageur : le code (objectif, langues, durée, habitudes, pays souhaité ; sans nom ni e-mail) reste sur cet appareil 14 jours pour afficher la compatibilité des offres. */
  function saveMatch() { try { localStorage.setItem("hg_match", JSON.stringify({ c: matchCode(profile()), t: Date.now() })); } catch (e) { /* stockage indisponible */ } }
  function guestV2() {
    var p = profile();
    return { version: 2, purpose: p.purpose, languages: p.langs, levels: p.levels, duration: p.dur,
      destination: p.dest || "", city: p.dcity, travellers: p.pax, arrival: p.arr, departure: p.dep, flexible: !!p.flex,
      skills: p.skills, facts: p.facts, needs: p.needs, experience: p.xp, introduction: p.about.slice(0, 400) };
  }
  function saveGuestProfile() {
    try { localStorage.setItem("hg_guest_profile_v1", JSON.stringify(guestV2())); } catch (e) { /* stockage indisponible */ }
  }
  function matchCode(p) { return "hm2.p" + Math.max(0, p.purpose) + ".l" + p.langs.join(",") + ".v" + p.levels.join(",") + ".d" + p.dur + ".f" + p.facts.join(",") + ".c-" + (p.dest || ""); }

  /* Étapes à venir (aperçu du tableau de bord) */
  var dash = $("dash");
  T.dash.forEach(function (d, i) {
    var li = document.createElement("li"); li.className = i === 0 ? "ok" : i === 4 ? "lock" : "";
    li.innerHTML = '<span class="n" aria-hidden="true"></span><div><b></b><span class="d"></span></div>';
    li.querySelector(".n").textContent = i === 0 ? "✓" : String(i + 1); li.querySelector("b").textContent = (i + 1) + ". " + d[0]; li.querySelector(".d").textContent = d[1];
    if (i > 0) { var s = document.createElement("span"); s.className = "soon"; s.textContent = T.soon; li.querySelector("b").appendChild(s); }
    dash.appendChild(li);
  });
  $("dash-bar").setAttribute("aria-label", T.dashDone); $("dash-bar").firstChild.textContent = T.dashDone; $("dash-bar").firstChild.style.width = "20%";

  /* Un même e-mail ne sert pas aux deux rôles (contrôle léger sur cet appareil ; le vrai contrôle viendra avec les comptes) */
  var HG = window.HGDraft || null;
  function roleOf(mail) { try { return HG ? HG.getRole(localStorage, mail) : null; } catch (e) { return null; } }
  function saveRole(mail, role) { try { if (HG) HG.setRole(localStorage, mail, role); } catch (e) { /* stockage indisponible */ } }

  function err(msg, el) { $("error2").textContent = msg; if (el) el.focus(); return false; }
  function fallback(msg, name, mail) {
    $("doneMsg").textContent = T.doneFb + TO + "."; show(IDS.length);
    window.location.href = "mailto:" + TO + "?subject=" + encodeURIComponent("[Host & Go] Inscription voyageur") + "&body=" + encodeURIComponent(msg + "\n\n--\n" + name + "\n" + mail);
  }
  var regMail = "";
  var AM = { fr: { wait: "Vérification…", role: "Cette adresse e-mail est déjà utilisée comme compte Hôte. Utilisez une autre adresse pour le rôle Voyageur.", rate: "Trop de demandes. Patientez un peu.", net: "Connexion impossible. Réessayez.", srv: "Service momentanément indisponible. Réessayez plus tard." },
    en: { wait: "Checking…", role: "This e-mail address is already used as a Host account. Please use another address for the Traveller role.", rate: "Too many requests. Please wait a little.", net: "Connection failed. Please try again.", srv: "Service temporarily unavailable. Please try again later." },
    es: { wait: "Comprobando…", role: "Esta dirección de correo ya se utiliza como cuenta de anfitrión. Utilice otra dirección para el papel de viajero.", rate: "Demasiadas solicitudes. Espere un poco.", net: "No se ha podido conectar. Inténtelo de nuevo.", srv: "Servicio no disponible momentáneamente. Inténtelo más tarde." },
    ar: { wait: "جارٍ التحقق…", role: "هذا البريد مستخدم كحساب مضيف. استخدم بريداً آخر لدور المسافر.", rate: "طلبات كثيرة. انتظر قليلاً.", net: "تعذّر الاتصال. أعد المحاولة.", srv: "الخدمة غير متاحة مؤقتاً. حاول لاحقاً." }, de: { wait: "Überprüfung…", role: "Diese E-Mail-Adresse wird bereits für ein Gastgeberkonto verwendet. Verwenden Sie für die Rolle als Reisender eine andere Adresse.", rate: "Zu viele Anfragen. Bitte warten Sie einen Moment.", net: "Verbindung nicht möglich. Bitte versuchen Sie es erneut.", srv: "Dienst vorübergehend nicht verfügbar. Bitte versuchen Sie es später erneut." }, zh: { wait: "正在核查……", role: "此电子邮箱地址已用于房东账户。请为旅行者身份使用其他地址。", rate: "请求过于频繁。请稍等片刻。", net: "连接失败。请重试。", srv: "服务暂时不可用。请稍后重试。" } }[lang] || {};
  /* ----- Compte (HG_CONFIG.accounts) : profil enregistré sur le compte, inscription par lien e-mail ----- */
  var API = String((window.HG_CONFIG || {}).api || "https://hostgo.rabehfly.workers.dev/hg").replace(/\/$/, "");
  function accApi(path, method, body, session) {
    var h = { "Content-Type": "application/json" }; if (session) h.Authorization = "Bearer " + session;
    var ctl = typeof AbortController === "function" ? new AbortController() : null, tm = ctl ? setTimeout(function () { ctl.abort(); }, 15000) : null;
    return fetch(API + path, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined, credentials: "omit", signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { s: r.status, d: j }; }); }).catch(function () { return { s: 0, d: {} }; })
      .then(function (x) { if (tm) clearTimeout(tm); return x; });
  }
  function accErr(x) { return x.s === 409 ? AM.role : x.s === 429 ? AM.rate : x.s === 0 ? AM.net : AM.srv; }
  function setChecks(box, list) { [].slice.call(box.querySelectorAll("input")).forEach(function (c) { c.checked = list.indexOf(+c.value) >= 0; }); }
  function applyProfile(g) {
    if (!g || g.version !== 2) return;
    try {
      if (g.destination && window.HGCountries.valid(g.destination)) { var d = $("dest"); d.value = g.destination; d.dispatchEvent(new Event("change", { bubbles: true })); }
      $("dcity").value = g.city || ""; $("purpose").value = String(g.purpose); $("pax").value = String(g.travellers); paxTouched = true;
      setChecks($("langs"), g.languages || []); drawLevels();
      [].slice.call($("lvls").querySelectorAll("select")).forEach(function (x) { var k = (g.languages || []).indexOf(+x.getAttribute("data-l")); if (k >= 0) x.value = String(g.levels[k]); });
      $("dur").value = String(g.duration); $("arr").value = g.arrival || ""; $("dep").value = g.departure || ""; $("flex").checked = !!g.flexible;
      setChecks($("skills"), g.skills || []); setChecks($("facts"), g.facts || []); $("needs").value = g.needs || ""; $("xp").value = String(g.experience || 0); $("about").value = g.introduction || "";
    } catch (e) { /* profil illisible : on laisse le formulaire vide */ }
  }
  var ACC_NAME = "";
  if (ACC) {
    $("lead_ac_el") && ($("lead_ac_el").textContent = T.leadAcc);
    var leadAc = document.querySelector('[data-i="lead_ac"]'); if (leadAc) leadAc.textContent = T.leadAcc;
    ["country", "city"].forEach(function (id) { var lab = document.querySelector('label[for="' + id + '"]'); if (lab) lab.hidden = true; $(id).hidden = true; $(id).required = false; });
    [].slice.call(document.querySelectorAll('[data-i="noAccount"]')).forEach(function (n) { n.hidden = true; });
    if (SESS) accApi("/account/me", "GET", null, SESS).then(function (x) { if (x.s === 200 && x.d.account) { ACC_NAME = x.d.account.firstName || ""; if (x.d.account.profile) applyProfile(x.d.account.profile); } else if (x.s === 401) { try { localStorage.removeItem("hg_acct"); } catch (e) { /* rien */ } SESS = ""; } });
  }
  /* Connecté : le profil va directement sur le compte (pas d'étape « créer le compte »). */
  function saveToAccount() {
    var e = $("error-pr"), b = document.querySelector("#pr [data-go=next]"); e.textContent = AM.wait; b.disabled = true;
    accApi("/account/profile", "POST", { profile: guestV2() }, SESS).then(function (x) {
      b.disabled = false;
      if (x.s === 200) { saveMatch(); try { localStorage.removeItem("hg_pending_profile"); } catch (er) { /* rien */ } if (window.hgClearDraft) window.hgClearDraft(); location.href = "./hostgo-compte.html?saved=1"; }
      else if (x.s === 401) { try { localStorage.removeItem("hg_acct"); } catch (er) { /* rien */ } SESS = ""; e.textContent = ""; show(2); }
      else e.textContent = x.s === 400 ? T.eFields : accErr(x);
    });
  }
  $("finish").addEventListener("click", function () {
    if (ACC) {
      var an = $("firstName").value.trim(), am = $("email").value.trim();
      if (!an || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(am)) return err(T.eFields, !an ? $("firstName") : $("email"));
      if (!$("terms").checked) return err(T.eTerms, $("terms"));
      if (!checkProfile()) { show(1); return false; }
      if (!$("visaOk").checked) { show(0); $("error1").textContent = T.eVisa; $("visaOk").focus(); return false; }
      var ab = $("finish"); ab.disabled = true; $("error2").textContent = AM.wait;
      accApi("/account/signup", "POST", { email: am, firstName: an, role: "traveller", consent: true, lang: lang, hp: $("hp").value || "" }).then(function (x) {
        ab.disabled = false;
        if (x.s === 202) {
          try { localStorage.setItem("hg_pending_profile", JSON.stringify(guestV2())); } catch (er) { /* stockage indisponible */ }
          saveMatch(); $("error2").textContent = ""; $("doneMsg").textContent = T.doneAcc; if (window.hgClearDraft) window.hgClearDraft(); show(IDS.length);
        } else $("error2").textContent = accErr(x);
      });
      return;
    }
    var name = $("firstName").value.trim(), mail = $("email").value.trim(), country = $("country").value.trim(), city = $("city").value.trim();
    if (!name || !country || !city || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) return err(T.eFields, !name ? $("firstName") : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail) ? $("email") : !country ? $("country") : $("city"));
    if (!$("terms").checked) return err(T.eTerms, $("terms"));
    if (!checkProfile()) { show(1); return false; }
    if (!$("visaOk").checked) { show(0); $("error1").textContent = T.eVisa; $("visaOk").focus(); return false; }
    $("error2").textContent = ""; $("roleNotice").textContent = "";
    var CFG = window.HG_CONFIG || {};
    if (CFG.apiEnabled && regMail !== mail.toLowerCase()) {      /* le serveur décide : un e-mail hôte ne peut pas devenir voyageur */
      var b0 = $("finish"); b0.disabled = true; $("error2").textContent = AM.wait;
      var ctl0 = typeof AbortController === "function" ? new AbortController() : null, t0 = ctl0 ? setTimeout(function () { ctl0.abort(); }, 15000) : null;
      fetch(String(CFG.api).replace(/\/$/, "") + "/travellers", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: mail, consent: true, hp: $("hp").value || "" }), signal: ctl0 ? ctl0.signal : undefined, credentials: "omit" })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { s: r.status, e: j.error }; }); }).catch(function () { return { s: 0 }; })
        .then(function (x) {
          if (t0) clearTimeout(t0); b0.disabled = false;
          if (x.s === 200) { regMail = mail.toLowerCase(); $("error2").textContent = ""; $("finish").click(); }
          else $("error2").textContent = x.s === 409 ? AM.role : x.s === 429 ? AM.rate : x.s === 0 ? AM.net : AM.srv;
        });
      return;
    }
    var other = roleOf(mail) === "host"; if (other) $("roleNotice").textContent = T.roleNotice;
    var msg = ["[Host & Go — inscription voyageur / worker]", "Formule : " + (plan === "solo" ? "Solo" : "Couple / amis") + (SHOW_PRICES ? " (" + PRICES[plan] + " DT par an, indicatif)" : ""), "Engagement visa (vérifier que le visa ou le titre de séjour autorise chaque échange) : accepté le " + (visaAt || new Date().toISOString()), "Pays : " + country, "Ville : " + city].concat(profileLines()).concat(["Langue de la page : " + lang, other ? "Remarque : e-mail déjà utilisé comme hôte sur cet appareil" : ""]).filter(Boolean).join("\n");
    var btn = $("finish"); btn.disabled = true;
    var ctl = typeof AbortController === "function" ? new AbortController() : null, timer = ctl ? setTimeout(function () { ctl.abort(); }, 12000) : null;
    (window.CMV_TS ? window.CMV_TS.fetch : function (u, o) { return fetch(u, o); })(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: name, email: mail, subject: SUBJECT, message: msg, consent: true, hp: $("hp").value || "" }), signal: ctl ? ctl.signal : undefined, credentials: "omit" })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return r.ok && j.ok; }); })
      .catch(function () { return false; })
      .then(function (sent) {
        if (timer) clearTimeout(timer); btn.disabled = false;
        guestPreview(name, country); saveMatch();
        if (sent) { saveGuestProfile(); if (!other) saveRole(mail, "traveler"); $("doneMsg").textContent = T.doneOk; if (window.hgClearDraft) window.hgClearDraft(); show(IDS.length); } else fallback(msg, name, mail);
      });
  });

  /* Brouillon le temps de l'onglet (changement de langue = rechargement) : champs simples seulement, effacé à l'envoi */
  (function () {
    var KEY = "hg_draft_traveler", SEL = "input[id]:not([type=file]):not([type=checkbox]):not([type=radio]):not([type=hidden]), textarea[id], select[id]";
    function nodes() { return [].slice.call(document.querySelectorAll(SEL)); }
    function load() { try { return JSON.parse(sessionStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } }
    function save() { try { var o = {}; nodes().forEach(function (n) { if (n.value) o[n.id] = n.value; }); sessionStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
    var d = load();
    nodes().forEach(function (n) {
      if (d[n.id] == null) return;
      if (n.tagName === "SELECT" && ![].some.call(n.options, function (o) { return o.value === d[n.id]; })) return;
      n.value = d[n.id];
    });
    document.addEventListener("input", save); document.addEventListener("change", save);
    window.hgClearDraft = function () { try { sessionStorage.removeItem(KEY); } catch (e) {} };
  })();
})();
