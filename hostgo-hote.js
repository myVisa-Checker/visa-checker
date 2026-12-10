/* Host & Go : demande d'inscription hôte, en deux étapes (FR/EN/AR).
   Pas de compte ni de mot de passe : la demande part par e-mail (route /contact du Worker) et rejoint la liste d'attente. Script externe (CSP). */
(function () {
  "use strict";
  var lang = (window.SI && SI.lang) || document.documentElement.lang || "fr";
  if (["fr", "en", "es", "ar", "pt", "de", "zh"].indexOf(lang) < 0) lang = "fr";
  var ENDPOINT = "https://visa-chat.rabehfly.workers.dev/contact", TO = "hostandgo@checkmyvisa.org", SUBJECT = "Partenariat / Autre demande";
  var T = {
    fr: {
      backHome: "Retour à Host & Go", eyebrow: "DEVENEZ HÔTE HOST & GO", h1a: "Ouvrez votre porte.", h1b: "Partagez votre monde.",
      lead: "Accueillez des voyageurs, partagez votre culture et créez des rencontres enrichissantes.",
      countryQ: "Dans quel pays souhaitez-vous accueillir ?", pickCountry: "Choisissez votre pays", before: "AVANT DE CONTINUER", verify: "Vérifiez vos informations",
      accType: "Type de compte", accHost: "Hôte", yourCountry: "Votre pays", none: "Non sélectionné", allAgree: "Je confirme avoir lu et j’accepte tous les points ci-dessus.", confirm: "Je confirme que :",
      noAccount: "Les comptes ne sont pas encore ouverts : votre demande rejoint la liste d’attente et nous vous écrivons dès l’ouverture.",
      back: "← Retour", next: "Continuer →", eyebrow2: "VOS COORDONNÉES", h2: "Vos coordonnées",
      privacyLead: "Seul votre prénom pourra être affiché sur votre futur profil public. Vos coordonnées ne seront jamais affichées.",
      firstName: "Votre prénom", email: "Votre adresse e-mail", city: "Votre ville", about: "Parlez-nous de votre lieu d’accueil (facultatif)",
      termsPre: "J’ai lu et j’accepte les", termsLink: "conditions générales", termsMid: "et la", privLink: "politique de confidentialité",
      marketing: "J’accepte de recevoir des e-mails sur les nouveautés de Host & Go (facultatif).", send: "Envoyer ma demande",
      fPriv: "Confidentialité", fTerms: "Conditions", doneH: "Merci !",
      doneOk: "Votre demande est enregistrée. Nous vous écrivons dès l’ouverture.",
      doneFb: "L’envoi direct n’est pas disponible : votre messagerie s’ouvre avec le message prêt, mais rien n’est envoyé tant que vous ne cliquez pas sur « Envoyer ». Sans messagerie, écrivez-nous à ",
      roleNotice: "Cet e-mail est déjà enregistré ici comme compte Voyageur. Un compte Voyageur ne peut pas servir de compte Hôte : utilisez une autre adresse e-mail pour ce rôle. Votre demande a tout de même été envoyée.",
      progress: "Étape {n} sur {t}",
      eCountry: "Veuillez choisir votre pays.", eChecks: "Veuillez cocher la case de confirmation pour continuer.",
      eFields: "Merci de renseigner votre prénom, une adresse e-mail valide et votre ville.", eTerms: "Vous devez accepter les conditions et la politique de confidentialité.",
      tipsT: "Quelques conseils :", min: "Écrivez au moins 20 caractères pour que les voyageurs puissent vous connaître.", chars: "caractères",
      eb_st2: "VOTRE LIEU", h_st2: "Décrivez votre lieu d’accueil", eb_st3: "L’AIDE SOUHAITÉE", h_st3: "Décrivez l’aide que vous souhaitez", eb_st4: "VOUS", h_st4: "Présentez-vous",
      tips: { st2: ["Décrivez le logement et l’espace proposé : chambre, environnement, ce qui est inclus.", "Dites ce que vous aimez dans votre région et pourquoi les voyageurs l’aimeront aussi.", "Précisez ce que vous offrez : repas, connexion, autres."], st3: ["Expliquez ce que le voyageur fera : tâches, heures par jour, jours par semaine.", "Dites si vous ferez les tâches ensemble et quelles compétences vous aimeriez partager ou apprendre.", "Soyez clair sur ce qui n’est pas attendu."], st4: ["Parlez de vous, de votre famille ou des personnes impliquées.", "Indiquez les langues que vous parlez.", "Écrivez avec vos propres mots : soyez vous-même."] },
      stepOf: "ÉTAPE {n} SUR {t}", eb_ty: "TYPES D’AIDE", h_ty: "Quelle aide souhaitez-vous ?", ty_lead: "Choisissez une ou plusieurs activités.", eTy: "Choisissez au moins un type d’aide.",
      eb_pl: "PLANNING", h_pl: "Précisez le planning", pl_hours: "Heures d’aide", pl_days: "Jours d’aide", pl_stay: "Séjour minimum",
      pl_tip: "Un échange équilibré : au maximum 4 à 5 heures par jour et 5 jours par semaine, avec 2 jours de repos.",
      types: ["Jardinage léger", "Aide à la ferme", "Soin des animaux", "Cuisine en famille", "Aide à la maison", "Enseignement et langues", "Accueil et tourisme", "Petits travaux et bricolage", "Informatique et internet", "Garde d’enfants et jeux", "Compagnie aux personnes âgées", "Garde de maison et d’animaux", "Artisanat et savoir-faire", "Récoltes et travaux de saison", "Rénovation et chantier", "Randonnée et étapes chez l’habitant", "Communication et réseaux sociaux", "Écologie et environnement"],
      hours: ["Jusqu’à 2 h par jour", "3 à 4 h par jour", "Maximum 4 à 5 h par jour"], days: ["3 jours par semaine", "4 jours par semaine", "5 jours par semaine"],
      stays: ["Aucun minimum", "1 semaine ou moins", "Au moins 1 semaine", "Au moins 2 semaines", "Au moins 3 semaines", "Au moins 1 mois"],
      decls: ["Je suis intéressé(e) par l’échange culturel et je propose des possibilités d’apprentissage.", "Je peux fournir gratuitement un hébergement et, si proposé, des repas, sans frais pour le voyageur.", "Je respecte les lois et obligations applicables dans mon pays.", "Je ne suis pas une agence.", "Je ne me suis pas déjà inscrit(e) comme hôte sur Host & Go.", "Je rédigerai mon profil avec mes propres mots."]
    },
    en: {
      backHome: "Back to Host & Go", eyebrow: "BECOME A HOST & GO HOST", h1a: "Open your door.", h1b: "Share your world.",
      lead: "Welcome travellers, share your culture and create meaningful encounters.",
      countryQ: "In which country would you like to host?", pickCountry: "Choose your country", before: "BEFORE YOU CONTINUE", verify: "Check your details",
      accType: "Account type", accHost: "Host", yourCountry: "Your country", none: "Not selected", allAgree: "I confirm that I have read and accept all the points above.", confirm: "I confirm that:",
      noAccount: "Accounts are not open yet: your request joins the waiting list and we will write to you as soon as it opens.",
      back: "← Back", next: "Continue →", eyebrow2: "YOUR DETAILS", h2: "Your contact details",
      privacyLead: "Only your first name may be shown on your future public profile. Your contact details will never be displayed.",
      firstName: "Your first name", email: "Your e-mail address", city: "Your city", about: "Tell us about your place (optional)",
      termsPre: "I have read and accept the", termsLink: "terms and conditions", termsMid: "and the", privLink: "privacy policy",
      marketing: "I agree to receive e-mails about Host & Go news (optional).", send: "Send my request",
      fPriv: "Privacy", fTerms: "Terms", doneH: "Thank you!",
      doneOk: "Your request is in. We will write to you when it opens.",
      doneFb: "Direct sending is not available: your e-mail app opens with the message ready, but nothing is sent until you press “Send”. Without an e-mail app, write to us at ",
      roleNotice: "This e-mail is already registered here as a Traveller account. A Traveller account cannot be used as a Host account: please use another e-mail address for this role. Your request has still been sent.",
      progress: "Step {n} of {t}",
      eCountry: "Please choose your country.", eChecks: "Please tick the confirmation box to continue.",
      eFields: "Please enter your first name, a valid e-mail address and your city.", eTerms: "You must accept the terms and the privacy policy.",
      tipsT: "Some tips:", min: "Please write at least 20 characters so travellers can get to know you.", chars: "characters",
      eb_st2: "YOUR PLACE", h_st2: "Describe your place", eb_st3: "THE HELP YOU’D LIKE", h_st3: "Describe the kind of help you’d like", eb_st4: "YOU", h_st4: "Introduce yourself",
      tips: { st2: ["Describe the accommodation and the space offered: room, surroundings, what is included.", "Say what you love about your area and why travellers will love it too.", "Be clear about what you offer: meals, internet, anything else."], st3: ["Explain what the traveller will do: tasks, hours per day, days per week.", "Say whether you will work side by side and which skills you would like to share or learn.", "Be clear about what is not expected."], st4: ["Tell us about yourself, your family or the people involved.", "Mention the languages you speak.", "Write in your own words: be yourself."] },
      stepOf: "STEP {n} OF {t}", eb_ty: "TYPES OF HELP", h_ty: "What kind of help would you like?", ty_lead: "Choose one or more activities.", eTy: "Please choose at least one type of help.",
      eb_pl: "SCHEDULE", h_pl: "Set the schedule", pl_hours: "Hours of help", pl_days: "Days of help", pl_stay: "Minimum stay",
      pl_tip: "A balanced exchange: at most 4–5 hours a day and 5 days a week, with 2 days off.",
      types: ["Light gardening", "Farm help", "Animal care", "Cooking family meals", "Help around the house", "Teaching and languages", "Hospitality and tourism", "Light DIY and repairs", "Computers and internet", "Childcare and play", "Companionship for the elderly", "House and pet sitting", "Crafts and traditional skills", "Harvests and seasonal work", "Renovation and building work", "Hiking and stopovers with locals", "Communication and social media", "Ecology and environment"],
      hours: ["Up to 2 hours a day", "3–4 hours a day", "Maximum 4–5 hours a day"], days: ["3 days a week", "4 days a week", "5 days a week"],
      stays: ["No minimum", "1 week or less", "At least 1 week", "At least 2 weeks", "At least 3 weeks", "At least 1 month"],
      decls: ["I am interested in cultural exchange and I offer learning opportunities.", "I can provide accommodation free of charge and, if offered, meals, at no cost to the traveller.", "I comply with the laws and obligations that apply in my country.", "I am not an agency.", "I have not already registered as a host on Host & Go.", "I will write my profile in my own words."]
    },
    es: {
      backHome: "Volver a Host & Go", eyebrow: "CONVIÉRTASE EN ANFITRIÓN DE HOST & GO", h1a: "Abra su puerta.", h1b: "Comparta su mundo.",
      lead: "Acoja a viajeros, comparta su cultura y cree encuentros que importan.",
      countryQ: "En qué país le gustaría acoger?", pickCountry: "Elija su país", before: "ANTES DE CONTINUAR", verify: "Compruebe sus datos",
      accType: "Tipo de cuenta", accHost: "Anfitrión", yourCountry: "Su país", none: "Sin seleccionar", allAgree: "Confirmo que he leído y acepto todos los puntos anteriores.", confirm: "Confirmo que:",
      noAccount: "Las cuentas todavía no están abiertas: su solicitud entra en la lista de espera y le escribiremos en cuanto se abran.",
      back: "← Volver", next: "Continuar →", eyebrow2: "SUS DATOS", h2: "Sus datos de contacto",
      privacyLead: "Solo su nombre podrá mostrarse en su futuro perfil público. Sus datos de contacto no se mostrarán nunca.",
      firstName: "Su nombre", email: "Su dirección de correo electrónico", city: "Su ciudad", about: "Cuéntenos sobre su lugar (opcional)",
      termsPre: "He leído y acepto las", termsLink: "condiciones generales", termsMid: "y la", privLink: "política de privacidad",
      marketing: "Acepto recibir correos sobre las novedades de Host & Go (opcional).", send: "Enviar mi solicitud",
      fPriv: "Privacidad", fTerms: "Condiciones", doneH: "¡Gracias!",
      doneOk: "Su solicitud ha llegado. Le escribiremos cuando se abra.",
      doneFb: "El envío directo no está disponible: se abre su aplicación de correo con el mensaje preparado, pero no se envía nada hasta que pulse «Enviar». Sin aplicación de correo, escríbanos a ",
      roleNotice: "Este correo ya está registrado aquí como cuenta de viajero. Una cuenta de viajero no puede usarse como cuenta de anfitrión: utilice otra dirección de correo para este papel. Su solicitud se ha enviado de todos modos.",
      progress: "Paso {n} de {t}",
      eCountry: "Elija su país.", eChecks: "Marque la casilla de confirmación para continuar.",
      eFields: "Introduzca su nombre, una dirección de correo válida y su ciudad.", eTerms: "Debe aceptar las condiciones y la política de privacidad.",
      tipsT: "Algunos consejos:", min: "Escriba al menos 20 caracteres para que los viajeros puedan conocerle.", chars: "caracteres",
      eb_st2: "SU LUGAR", h_st2: "Describa su lugar", eb_st3: "LA AYUDA QUE LE GUSTARÍA", h_st3: "Describa el tipo de ayuda que le gustaría", eb_st4: "USTED", h_st4: "Preséntese",
      tips: { st2: ["Describa el alojamiento y el espacio que ofrece: habitación, entorno, lo que está incluido.", "Diga qué le gusta de su zona y por qué a los viajeros también les gustará.", "Sea claro sobre lo que ofrece: comidas, internet, cualquier otra cosa."], st3: ["Explique lo que hará el viajero: tareas, horas al día, días a la semana.", "Diga si trabajarán codo con codo y qué competencias le gustaría compartir o aprender.", "Sea claro sobre lo que no se espera."], st4: ["Cuéntenos sobre usted, su familia o las personas implicadas.", "Mencione los idiomas que habla.", "Escriba con sus propias palabras: sea usted mismo."] },
      stepOf: "PASO {n} DE {t}", eb_ty: "TIPOS DE AYUDA", h_ty: "Qué tipo de ayuda le gustaría?", ty_lead: "Elija una o varias actividades.", eTy: "Elija al menos un tipo de ayuda.",
      eb_pl: "HORARIO", h_pl: "Defina el horario", pl_hours: "Horas de ayuda", pl_days: "Días de ayuda", pl_stay: "Estancia mínima",
      pl_tip: "Un intercambio equilibrado: como máximo 4–5 horas al día y 5 días a la semana, con 2 días libres.",
      types: ["Jardinería ligera", "Ayuda en la granja", "Cuidado de animales", "Cocinar para la familia", "Ayuda en la casa", "Enseñanza e idiomas", "Hostelería y turismo", "Bricolaje y reparaciones ligeras", "Informática e internet", "Cuidado y juegos con niños", "Compañía a personas mayores", "Cuidado de la casa y de mascotas", "Artesanía y oficios tradicionales", "Cosechas y trabajos de temporada", "Reformas y obras", "Senderismo y etapas con la gente local", "Comunicación y redes sociales", "Ecología y medio ambiente"],
      hours: ["Hasta 2 horas al día", "3–4 horas al día", "Máximo 4–5 horas al día"], days: ["3 días a la semana", "4 días a la semana", "5 días a la semana"],
      stays: ["Sin mínimo", "1 semana o menos", "Al menos 1 semana", "Al menos 2 semanas", "Al menos 3 semanas", "Al menos 1 mes"],
      decls: ["Me interesa el intercambio cultural y ofrezco oportunidades de aprendizaje.", "Puedo ofrecer alojamiento gratuito y, si se ofrecen, comidas, sin coste para el viajero.", "Cumplo las leyes y obligaciones que se aplican en mi país.", "No soy una agencia.", "No me he registrado ya como anfitrión en Host & Go.", "Escribiré mi perfil con mis propias palabras."],
      countries: ["Túnez", "Marruecos", "Argelia", "Francia", "Alemania", "Italia", "España", "Portugal", "Bélgica", "Países Bajos", "Irlanda", "Otro"]
    },
    pt: {
      backHome: "Voltar ao Host & Go", eyebrow: "TORNE-SE ANFITRIÃO HOST & GO", h1a: "Abra a sua porta.", h1b: "Partilhe o seu mundo.",
      lead: "Receba viajantes, partilhe a sua cultura e crie encontros enriquecedores.",
      countryQ: "Em que país gostaria de receber viajantes?", pickCountry: "Escolha o seu país", before: "ANTES DE CONTINUAR", verify: "Verifique os seus dados",
      accType: "Tipo de conta", accHost: "Anfitrião", yourCountry: "O seu país", none: "Não selecionado", allAgree: "Confirmo que li e aceito todos os pontos acima.", confirm: "Confirmo que:",
      noAccount: "As contas ainda não estão abertas: o seu pedido será incluído na lista de espera e entraremos em contacto consigo quando abrirem.",
      back: "← Voltar", next: "Continuar →", eyebrow2: "OS SEUS CONTACTOS", h2: "Os seus contactos",
      privacyLead: "Apenas o seu primeiro nome poderá aparecer no seu futuro perfil público. Os seus dados de contacto nunca serão apresentados.",
      firstName: "O seu primeiro nome", email: "O seu endereço de e-mail", city: "A sua cidade", about: "Fale-nos sobre o espaço que disponibiliza (opcional)",
      termsPre: "Li e aceito os", termsLink: "termos e condições", termsMid: "e a", privLink: "política de privacidade",
      marketing: "Aceito receber e-mails sobre as novidades do Host & Go (opcional).", send: "Enviar o meu pedido",
      fPriv: "Privacidade", fTerms: "Termos", doneH: "Obrigado!",
      doneOk: "O seu pedido foi registado. Entraremos em contacto consigo quando o serviço abrir.",
      doneFb: "O envio direto não está disponível: a sua aplicação de e-mail abre com a mensagem preparada, mas nada é enviado até carregar em «Enviar». Se não tiver uma aplicação de e-mail, escreva-nos para ",
      roleNotice: "Este e-mail já está registado como conta de Viajante. Uma conta de Viajante não pode ser utilizada como conta de Anfitrião: use outro endereço de e-mail para este perfil. Ainda assim, o seu pedido foi enviado.",
      progress: "Etapa {n} de {t}",
      eCountry: "Selecione o seu país.", eChecks: "Assinale a caixa de confirmação para continuar.",
      eFields: "Indique o seu primeiro nome, um endereço de e-mail válido e a sua cidade.", eTerms: "Tem de aceitar os termos e a política de privacidade.",
      tipsT: "Algumas sugestões:", min: "Escreva pelo menos 20 caracteres para que os viajantes o possam conhecer.", chars: "caracteres",
      eb_st2: "O SEU ESPAÇO", h_st2: "Descreva o espaço que disponibiliza", eb_st3: "A AJUDA PRETENDIDA", h_st3: "Descreva a ajuda de que necessita", eb_st4: "SOBRE SI", h_st4: "Apresente-se",
      tips: { st2: ["Descreva o alojamento e o espaço disponibilizado: quarto, envolvente e o que está incluído.", "Diga o que mais gosta na sua região e porque é que os viajantes também irão gostar.", "Especifique o que oferece: refeições, acesso à internet ou outros elementos."], st3: ["Explique o que o viajante irá fazer: tarefas, horas por dia e dias por semana.", "Diga se irão realizar as tarefas em conjunto e que competências gostaria de partilhar ou aprender.", "Seja claro sobre aquilo que não é esperado."], st4: ["Fale de si, da sua família ou das pessoas envolvidas.", "Indique os idiomas que fala.", "Escreva pelas suas próprias palavras: seja autêntico."] },
      stepOf: "ETAPA {n} DE {t}", eb_ty: "TIPOS DE AJUDA", h_ty: "Que tipo de ajuda pretende?", ty_lead: "Escolha uma ou várias atividades.", eTy: "Escolha pelo menos um tipo de ajuda.",
      eb_pl: "HORÁRIO", h_pl: "Defina o horário", pl_hours: "Horas de ajuda", pl_days: "Dias de ajuda", pl_stay: "Estadia mínima",
      pl_tip: "Uma troca equilibrada: no máximo 4 a 5 horas por dia e 5 dias por semana, com 2 dias de descanso.",
      types: ["Jardinagem ligeira", "Ajuda na quinta", "Cuidados com animais", "Preparação das refeições da família", "Ajuda nas tarefas domésticas", "Ensino e idiomas", "Acolhimento e turismo", "Pequenas reparações e bricolage", "Informática e internet", "Cuidados e atividades com crianças", "Companhia a pessoas idosas", "Vigilância da casa e cuidados com animais", "Artesanato e ofícios tradicionais", "Colheitas e trabalhos sazonais", "Renovação e obras", "Caminhadas e etapas em casa de locais", "Comunicação e redes sociais", "Ecologia e ambiente"],
      hours: ["Até 2 horas por dia", "3 a 4 horas por dia", "Máximo de 4 a 5 horas por dia"], days: ["3 dias por semana", "4 dias por semana", "5 dias por semana"],
      stays: ["Sem duração mínima", "1 semana ou menos", "Pelo menos 1 semana", "Pelo menos 2 semanas", "Pelo menos 3 semanas", "Pelo menos 1 mês"],
      decls: ["Tenho interesse no intercâmbio cultural e ofereço oportunidades de aprendizagem.", "Posso disponibilizar alojamento gratuito e, se aplicável, refeições, sem custos para o viajante.", "Cumpro as leis e obrigações aplicáveis no meu país.", "Não sou uma agência.", "Ainda não me registei como anfitrião no Host & Go.", "Vou escrever o meu perfil pelas minhas próprias palavras."],
      countries: ["Tunísia", "Marrocos", "Argélia", "França", "Alemanha", "Itália", "Espanha", "Portugal", "Bélgica", "Países Baixos", "Irlanda", "Outro"]
    },
    ar: {
      backHome: "العودة إلى Host & Go", eyebrow: "كن مضيفاً في Host & Go", h1a: "افتح بابك.", h1b: "شارك عالمك.",
      lead: "استقبل المسافرين وشاركهم ثقافتك وابنِ لقاءات غنية بالمعنى.",
      countryQ: "في أي بلد تودّ الاستضافة؟", pickCountry: "اختر بلدك", before: "قبل المتابعة", verify: "راجع معلوماتك",
      accType: "نوع الحساب", accHost: "مضيف", yourCountry: "بلدك", none: "لم يتم الاختيار", allAgree: "أؤكد أنني قرأت جميع النقاط أعلاه وأوافق عليها.", confirm: "أؤكد أنّ:",
      noAccount: "الحسابات لم تُفتح بعد: يُضاف طلبك إلى قائمة الانتظار وسنكتب إليك فور الافتتاح.",
      back: "رجوع →", next: "متابعة ←", eyebrow2: "بيانات التواصل", h2: "بيانات التواصل",
      privacyLead: "يمكن عرض اسمك الأول فقط في ملفك العام مستقبلاً. لن تُعرض بيانات التواصل أبداً.",
      firstName: "اسمك الأول", email: "بريدك الإلكتروني", city: "مدينتك", about: "حدّثنا عن مكان الاستضافة (اختياري)",
      termsPre: "قرأت وأوافق على", termsLink: "الشروط العامة", termsMid: "و", privLink: "سياسة الخصوصية",
      marketing: "أوافق على تلقي رسائل بريدية عن مستجدات Host & Go (اختياري).", send: "أرسل طلبي",
      fPriv: "الخصوصية", fTerms: "الشروط", doneH: "شكراً!",
      doneOk: "تم تسجيل طلبك. سنكتب إليك عند الافتتاح.",
      doneFb: "الإرسال المباشر غير متاح: سيُفتح تطبيق البريد والرسالة جاهزة، لكن لن يُرسل شيء حتى تضغط «إرسال». إن لم يتوفر تطبيق بريد فاكتب إلينا على ",
      roleNotice: "هذا البريد مسجّل هنا كحساب مسافر. لا يمكن استخدام حساب المسافر كحساب مضيف: استخدم بريداً آخر لهذا الدور. وقد أُرسل طلبك مع ذلك.",
      progress: "الخطوة {n} من {t}",
      eCountry: "يرجى اختيار بلدك.", eChecks: "يرجى تحديد خانة التأكيد للمتابعة.",
      eFields: "يرجى إدخال اسمك الأول وبريد إلكتروني صالح ومدينتك.", eTerms: "يجب قبول الشروط وسياسة الخصوصية.",
      tipsT: "بعض النصائح:", min: "اكتب 20 حرفاً على الأقل ليتعرّف عليك المسافرون.", chars: "حرفاً",
      eb_st2: "مكانك", h_st2: "صِف مكان الاستضافة", eb_st3: "المساعدة المطلوبة", h_st3: "صِف المساعدة التي تريدها", eb_st4: "أنت", h_st4: "قدّم نفسك",
      tips: { st2: ["صِف السكن والمساحة المعروضة: الغرفة والمحيط وما هو مشمول.", "قل ما تحبه في منطقتك ولماذا سيحبها المسافرون أيضاً.", "وضّح ما تقدّمه: وجبات أو إنترنت أو غير ذلك."], st3: ["اشرح ما سيقوم به المسافر: المهام وساعات العمل يومياً وأيامه أسبوعياً.", "قل إن كنتما ستعملان معاً وما المهارات التي تودّ تبادلها أو تعلّمها.", "وضّح ما لا يُنتظر من المسافر."], st4: ["حدّثنا عن نفسك وعن عائلتك أو الأشخاص المعنيين.", "اذكر اللغات التي تتحدثها.", "اكتب بكلماتك الخاصة: كن على طبيعتك."] },
      stepOf: "الخطوة {n} من {t}", eb_ty: "أنواع المساعدة", h_ty: "ما نوع المساعدة التي تريدها؟", ty_lead: "اختر نشاطاً واحداً أو أكثر.", eTy: "يرجى اختيار نوع واحد على الأقل.",
      eb_pl: "الجدول", h_pl: "حدّد الجدول", pl_hours: "ساعات المساعدة", pl_days: "أيام المساعدة", pl_stay: "الحد الأدنى للإقامة",
      pl_tip: "تبادل متوازن: بحدّ أقصى 4 إلى 5 ساعات يومياً و5 أيام أسبوعياً، مع يومين للراحة.",
      types: ["بستنة خفيفة", "مساعدة في المزرعة", "العناية بالحيوانات", "إعداد وجبات العائلة", "مساعدة في المنزل", "التعليم واللغات", "الضيافة والسياحة", "أعمال صيانة وإصلاح خفيفة", "الحاسوب والإنترنت", "رعاية الأطفال واللعب", "مرافقة كبار السن", "حراسة المنزل والحيوانات", "الحِرف والمهارات التقليدية", "الحصاد والأعمال الموسمية", "الترميم وأعمال البناء", "المشي لمسافات طويلة والإقامة عند السكان", "التواصل ووسائل التواصل الاجتماعي", "البيئة والإيكولوجيا"],
      hours: ["حتى ساعتين يومياً", "من 3 إلى 4 ساعات يومياً", "بحد أقصى 4 إلى 5 ساعات يومياً"], days: ["3 أيام أسبوعياً", "4 أيام أسبوعياً", "5 أيام أسبوعياً"],
      stays: ["بلا حد أدنى", "أسبوع أو أقل", "أسبوع على الأقل", "أسبوعان على الأقل", "3 أسابيع على الأقل", "شهر على الأقل"],
      decls: ["أهتم بالتبادل الثقافي وأوفّر فرصاً للتعلّم.", "يمكنني توفير الإقامة مجاناً، والوجبات إن عُرضت، دون أي تكلفة على المسافر.", "ألتزم بالقوانين والالتزامات المعمول بها في بلدي.", "لست وكالة.", "لم أسجّل سابقاً كمضيف على Host & Go.", "سأكتب ملفي الشخصي بكلماتي الخاصة."]
    }, de: {
      backHome: "Zurück zu Host & Go", eyebrow: "WERDEN SIE HOST & GO-GASTGEBER", h1a: "Öffnen Sie Ihre Tür.", h1b: "Teilen Sie Ihre Welt.",
      lead: "Nehmen Sie Reisende auf, teilen Sie Ihre Kultur und schaffen Sie bereichernde Begegnungen.",
      countryQ: "In welchem Land möchten Sie Gäste aufnehmen?", pickCountry: "Wählen Sie Ihr Land", before: "BEVOR SIE FORTFAHREN", verify: "Überprüfen Sie Ihre Angaben",
      accType: "Kontotyp", accHost: "Gastgeber", yourCountry: "Ihr Land", none: "Nicht ausgewählt", allAgree: "Ich bestätige, dass ich alle oben genannten Punkte gelesen habe und akzeptiere.", confirm: "Ich bestätige, dass:",
      noAccount: "Die Konten sind noch nicht freigeschaltet: Ihre Anfrage wird in die Warteliste aufgenommen. Wir schreiben Ihnen, sobald die Anmeldung möglich ist.",
      back: "← Zurück", next: "Weiter →", eyebrow2: "IHRE KONTAKTDATEN", h2: "Ihre Kontaktdaten",
      privacyLead: "Nur Ihr Vorname kann in Ihrem zukünftigen öffentlichen Profil angezeigt werden. Ihre Kontaktdaten werden niemals veröffentlicht.",
      firstName: "Ihr Vorname", email: "Ihre E-Mail-Adresse", city: "Ihre Stadt", about: "Erzählen Sie uns von Ihrer Unterkunft (optional)",
      termsPre: "Ich habe die folgenden Dokumente gelesen und akzeptiere sie:", termsLink: "Allgemeine Geschäftsbedingungen", termsMid: "und die", privLink: "Datenschutzerklärung",
      marketing: "Ich möchte E-Mails über Neuigkeiten von Host & Go erhalten (optional).", send: "Meine Anfrage senden",
      fPriv: "Datenschutz", fTerms: "Bedingungen", doneH: "Vielen Dank!",
      doneOk: "Ihre Anfrage wurde registriert. Wir schreiben Ihnen, sobald die Anmeldung möglich ist.",
      doneFb: "Der direkte Versand ist nicht verfügbar: Ihr E-Mail-Programm wird mit der vorbereiteten Nachricht geöffnet, aber es wird nichts gesendet, bevor Sie auf „Senden“ klicken. Falls Sie kein E-Mail-Programm haben, schreiben Sie uns an ",
      roleNotice: "Diese E-Mail-Adresse ist hier bereits als Reisendenkonto registriert. Ein Reisendenkonto kann nicht als Gastgeberkonto verwendet werden: Bitte verwenden Sie für diese Rolle eine andere E-Mail-Adresse. Ihre Anfrage wurde dennoch gesendet.",
      progress: "Schritt {n} von {t}",
      eCountry: "Bitte wählen Sie Ihr Land aus.", eChecks: "Bitte aktivieren Sie das Bestätigungsfeld, um fortzufahren.",
      eFields: "Bitte geben Sie Ihren Vornamen, eine gültige E-Mail-Adresse und Ihre Stadt an.", eTerms: "Sie müssen die Allgemeinen Geschäftsbedingungen und die Datenschutzrichtlinie akzeptieren.",
      tipsT: "Einige Tipps:", min: "Schreiben Sie mindestens 20 Zeichen, damit die Reisenden Sie kennenlernen können.", chars: "Zeichen",
      eb_st2: "IHR AUFENTHALTSORT", h_st2: "Beschreiben Sie Ihre Unterkunft", eb_st3: "GEWÜNSCHTE UNTERSTÜTZUNG", h_st3: "Beschreiben Sie, welche Unterstützung Sie benötigen", eb_st4: "ÜBER SIE", h_st4: "Stellen Sie sich vor",
      tips: { st2: ["Beschreiben Sie die Unterkunft und den angebotenen Bereich: Zimmer, Umgebung und enthaltene Leistungen.", "Erzählen Sie, was Ihnen an Ihrer Region gefällt und warum sie auch den Reisenden gefallen wird.", "Geben Sie an, was Sie anbieten: Mahlzeiten, Internetzugang und Sonstiges."], st3: ["Erklären Sie, welche Aufgaben der Reisende übernehmen soll: Tätigkeiten, Stunden pro Tag und Tage pro Woche.", "Geben Sie an, ob Sie die Aufgaben gemeinsam erledigen und welche Fähigkeiten Sie vermitteln oder erlernen möchten.", "Machen Sie deutlich, was nicht erwartet wird."], st4: ["Erzählen Sie von sich, Ihrer Familie oder den beteiligten Personen.", "Geben Sie an, welche Sprachen Sie sprechen.", "Schreiben Sie mit Ihren eigenen Worten: Bleiben Sie authentisch."] },
      stepOf: "SCHRITT {n} VON {t}", eb_ty: "ARTEN DER UNTERSTÜTZUNG", h_ty: "Welche Unterstützung wünschen Sie?", ty_lead: "Wählen Sie eine oder mehrere Tätigkeiten aus.", eTy: "Wählen Sie mindestens eine Art der Unterstützung aus.",
      eb_pl: "ZEITPLAN", h_pl: "Geben Sie den Zeitplan an", pl_hours: "Stunden für die Mithilfe", pl_days: "Tage für die Mithilfe", pl_stay: "Mindestaufenthaltsdauer",
      pl_tip: "Ein ausgewogener Austausch: höchstens 4 bis 5 Stunden pro Tag und 5 Tage pro Woche, mit 2 Ruhetagen.",
      types: ["Leichte Gartenarbeit", "Mithilfe auf dem Bauernhof", "Betreuung von Tieren", "Gemeinsames Kochen in der Familie", "Hilfe im Haushalt", "Unterricht und Sprachen", "Empfang und Tourismus", "Kleinere Reparaturen und Heimwerken", "Informatik und Internet", "Kinderbetreuung und Spiele", "Gesellschaft für ältere Menschen", "Haus- und Tierbetreuung", "Handwerk und traditionelle Fertigkeiten", "Ernte und Saisonarbeit", "Renovierung und Bauarbeiten", "Wandern und Zwischenstopps bei Einheimischen", "Kommunikation und soziale Netzwerke", "Ökologie und Umwelt"],
      hours: ["Bis zu 2 Stunden pro Tag", "3 bis 4 Stunden pro Tag", "Höchstens 4 bis 5 Stunden pro Tag"], days: ["3 Tage pro Woche", "4 Tage pro Woche", "5 Tage pro Woche"],
      stays: ["Keine Mindestdauer", "1 Woche oder weniger", "Mindestens 1 Woche", "Mindestens 2 Wochen", "Mindestens 3 Wochen", "Mindestens 1 Monat"],
      decls: ["Ich interessiere mich für den kulturellen Austausch und biete Lernmöglichkeiten an.", "Ich kann kostenlos eine Unterkunft und, sofern angeboten, Mahlzeiten bereitstellen, ohne dem Reisenden Kosten zu berechnen.", "Ich halte mich an die in meinem Land geltenden Gesetze und Verpflichtungen.", "Ich bin keine Agentur.", "Ich habe mich noch nicht als Gastgeber bei Host & Go registriert.", "Ich werde mein Profil mit meinen eigenen Worten verfassen."]
    }, zh: {
      backHome: "返回 Host & Go", eyebrow: "成为 Host & Go 房东", h1a: "敞开家门。", h1b: "分享你的世界。",
      lead: "接待旅行者，分享你的文化，创造有意义的相遇。",
      countryQ: "你希望在哪个国家接待旅行者？", pickCountry: "选择您的国家", before: "继续之前", verify: "检查你的信息",
      accType: "账户类型", accHost: "房东", yourCountry: "你的国家", none: "尚未选择", allAgree: "我确认已阅读并接受以上所有条款。", confirm: "我确认：",
      noAccount: "账户尚未开放：你的申请将加入候补名单，开放后我们会尽快联系你。",
      back: "← 返回", next: "继续 →", eyebrow2: "你的信息", h2: "你的联系方式",
      privacyLead: "未来公开个人资料中可能只显示你的名字。你的联系方式绝不会公开显示。",
      firstName: "你的名字", email: "你的电子邮箱地址", city: "你的城市", about: "介绍一下你的住所（选填）",
      termsPre: "我已阅读并接受", termsLink: "条款与条件", termsMid: "以及", privLink: "隐私政策",
      marketing: "我同意接收有关 Host & Go 最新动态的电子邮件（选填）。", send: "发送我的请求",
      fPriv: "隐私政策", fTerms: "条款", doneH: "谢谢！",
      doneOk: "我们已收到你的申请。开放时会与你联系。",
      doneFb: "暂不支持直接发送：你的电子邮件应用会打开并预先填写邮件，但必须由你按下“发送”才会真正发出。如果你没有电子邮件应用，请写信至 ",
      roleNotice: "此电子邮箱已在此注册为旅行者账户。旅行者账户不能用作房东账户：请使用另一个电子邮箱申请此角色。你的申请仍已发送。",
      progress: "第 {n} 步，共 {t} 步",
      eCountry: "请选择你的国家。", eChecks: "请勾选确认框以继续。",
      eFields: "请输入你的名字、有效的电子邮箱地址和城市。", eTerms: "你必须接受条款和隐私政策。",
      tipsT: "一些建议：", min: "请至少填写 20 个字符，让旅行者更好地了解你。", chars: "个字符",
      eb_st2: "你的住所", h_st2: "介绍你的住所", eb_st3: "你希望获得的帮助", h_st3: "描述你希望获得的帮助类型", eb_st4: "关于你", h_st4: "介绍一下自己",
      tips: { st2: ["描述你提供的住宿和空间：房间、周边环境以及包含的设施。", "介绍你所在地区的特色，以及旅行者为什么也会喜欢这里。", "明确说明你提供什么：餐食、互联网或其他服务。"], st3: ["说明旅行者需要做什么：任务内容、每天工作几小时、每周工作几天。", "说明你是否会与旅行者一起工作，以及你希望分享或学习哪些技能。", "明确说明哪些事情不在要求范围内。"], st4: ["介绍你自己、你的家人或参与接待的人员。", "说明你会说哪些语言。", "用自己的语言表达：展现真实的自己。"] },
      stepOf: "第 {n} 步，共 {t} 步", eb_ty: "帮助类型", h_ty: "你希望获得哪种帮助？", ty_lead: "选择一项或多项活动。", eTy: "请至少选择一种帮助类型。",
      eb_pl: "时间安排", h_pl: "设置时间安排", pl_hours: "每天帮助时长", pl_days: "每周帮助天数", pl_stay: "最短住宿时间",
      pl_tip: "保持合理的交换安排：每天最多 4–5 小时，每周最多 5 天，并安排 2 天休息。",
      types: ["轻度园艺工作", "农场帮工", "动物照料", "准备家庭餐食", "家务帮忙", "教学与语言交流", "接待与旅游服务", "简单 DIY 和维修", "电脑与互联网", "儿童照看与陪伴", "陪伴老年人", "看管房屋和宠物", "手工艺与传统技艺", "收获与季节性工作", "翻新与施工", "徒步与住在当地人家的驿站", "传播与社交媒体", "生态与环保"],
      hours: ["每天最多 2 小时", "每天 3–4 小时", "每天最多 4–5 小时"], days: ["每周 3 天", "每周 4 天", "每周 5 天"],
      stays: ["无最低要求", "不超过 1 周", "至少 1 周", "至少 2 周", "至少 3 周", "至少 1 个月"],
      decls: ["我对文化交流感兴趣，并愿意提供学习机会。", "我可以免费提供住宿；如果提供餐食，也将免费提供给旅行者。", "我遵守所在国家适用的法律和义务。", "我不是中介机构。", "我尚未在 Host & Go 注册为房东。", "我会用自己的语言撰写个人资料。"]
    }
  }[lang];

  var X = {
    fr: {
      eb_ph: "PHOTOS", h_ph: "Ajoutez au minimum 3 photos", phDrop: "Glissez-déposez des photos ou…", phAdd: "Ajouter des photos…", phCount: "{n} photo(s) ajoutée(s) · 3 conseillées, 6 au maximum", phCat: "Catégorie", phRemove: "Retirer cette photo",
      phNotice: "Pour l’instant, vos photos restent sur votre appareil : l’envoi n’est pas encore ouvert. Nous vous les demanderons par e-mail à l’ouverture.", phErr: "Seules les images JPG, PNG ou WebP sont acceptées : 15 Mo par photo, 6 photos au plus. Vos photos sont réduites automatiquement.",
      phCats: ["Choisir une catégorie", "La photo nous montre", "Espace de couchage", "Espace de vie", "Tâches / projets", "Échange culturel / loisirs", "Animaux", "Extérieur / jardin", "Nourriture", "Paysage", "Autre"],
      eb_ac: "VOTRE HÉBERGEMENT", h_ac: "Décrivez l’hébergement que vous proposez", eb_cx: "ÉCHANGE CULTUREL", h_cx: "Décrivez l’échange culturel possible chez vous", eb_oi: "INFORMATIONS UTILES", h_oi: "Ajoutez toute autre information utile aux voyageurs (facultatif)",
      tips: { ph: ["Ajoutez uniquement des images qui ne sont pas déjà en ligne ailleurs (comme votre site).", "Une photo de vous et de votre famille ou équipe aide à créer la confiance.", "Nous conseillons des photos de l’hébergement pour montrer clairement ce que vous offrez."], ac: ["Assurez-vous de proposer un endroit propre et sûr pour dormir.", "Si c’est du camping, prévoyez la tente et la literie.", "C’est le bon endroit pour expliquer comment les repas fonctionnent."], cx: ["Des activités où les voyageurs rencontrent votre famille, votre équipe et les habitants.", "Les compétences et connaissances que vous pouvez partager.", "Ce que vous espérez apprendre en accueillant des personnes d’autres cultures."], oi: ["Idées de sorties pendant le temps libre et transports autour de chez vous.", "Ce qu’ils doivent savoir sur votre mode de vie ou les règles de la maison.", "N’ajoutez PAS de site web, d’e-mail ni de numéro de téléphone ici."] },
      eb_av: "DISPONIBILITÉS", h_av: "Indiquez vos disponibilités", lead_av: "Touchez un mois pour changer son état. Ce champ est facultatif.", prevYear: "Année précédente", nextYear: "Année suivante", calHelp: "Mois de l’année",
      months: ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"],
      states: ["Non précisé", "Voyageurs recherchés : demandes très bienvenues", "Disponibilité partielle", "Pas de disponibilité"],
      eb_lg: "LANGUES", h_lg: "Parlez des langues que vous parlez ou apprenez", lead_lg: "Facultatif.", addLang: "+ Ajouter une langue", lxOn: "Oui, je souhaite être présenté(e) comme hôte intéressé(e) par l’échange linguistique.", lxNote: "Autre chose à dire sur l’échange linguistique ? (facultatif)", langLbl: "Langue", levelLbl: "Niveau", rmLang: "Retirer cette langue",
      langs: ["Arabe", "Français", "Anglais", "Allemand", "Italien", "Espagnol", "Portugais", "Turc", "Russe", "Autre"], levels: ["Débutant", "Intermédiaire", "Courant", "Langue maternelle"],
      eb_am: "ÉQUIPEMENTS", h_am: "Cochez ce qui s’applique à vous et à votre lieu", lead_am: "Facultatif.", amH: "Votre lieu", trH: "Pouvez-vous accueillir ces types de voyageurs ?",
      amen: ["Accès à internet", "Animaux à la maison", "Fumeurs", "Internet limité"], trav: ["Nomades numériques", "Familles", "Campeurs / camping-cars", "Voyageurs avec animaux"],
      eb_ad: "ADRESSE", h_ad: "Indiquez l’adresse où vous accueillerez", addrL: "Adresse (rue et numéro)", zipL: "Code postal (facultatif)", ad_tip: "Votre adresse exacte ne sera jamais affichée en ligne : seule notre équipe la voit pour vérifier votre demande.", eAddr: "Merci d’indiquer l’adresse où vous accueillerez.",
      pvL: "Message privé pour l’équipe (facultatif)"
    },
    en: {
      eb_ph: "PHOTOS", h_ph: "Add a minimum of 3 photos", phDrop: "Drag and drop photos or…", phAdd: "Add photos…", phCount: "{n} photo(s) added · 3 recommended, 6 at most", phCat: "Category", phRemove: "Remove this photo",
      phNotice: "For now your photos stay on your device: uploading is not open yet. We will ask you to send them by e-mail when we open.", phErr: "Only JPG, PNG or WebP images are accepted: 15 MB per photo, 6 photos at most. Your photos are reduced automatically.",
      phCats: ["Choose a category", "Photo shows us/me", "Sleeping area", "Living space", "Tasks/projects", "Cultural exchange/free time", "Pets", "Outdoor space/garden", "Food", "Scenery", "Other"],
      eb_ac: "YOUR ACCOMMODATION", h_ac: "Describe the accommodation you offer", eb_cx: "CULTURAL EXCHANGE", h_cx: "Describe the cultural exchange available at your place", eb_oi: "USEFUL INFORMATION", h_oi: "Add any other relevant information for travellers (optional)",
      tips: { ph: ["Please only add images that are not already online elsewhere (like your website).", "A photo of you and your family or team helps build trust.", "We recommend accommodation photos, so it is clear what you offer."], ac: ["Make sure you can provide a clean and secure place to sleep.", "If camping, you will need to provide tents and bedding.", "This is a good place to explain how meals will work."], cx: ["Social activities where travellers can meet your family, your team and the local community.", "The skills and knowledge you can share.", "What you hope to learn by hosting people from different cultures."], oi: ["Ideas for what they can do in their time off and transport around your area.", "Anything they should know about how you live or your house rules.", "Please do NOT add a website, e-mail or phone number here."] },
      eb_av: "AVAILABILITY", h_av: "Set your availability", lead_av: "Tap a month to change its status. This is optional.", prevYear: "Previous year", nextYear: "Next year", calHelp: "Months of the year",
      months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      states: ["Not specified", "Travellers needed: enquiries very welcome", "Partial availability", "No availability"],
      eb_lg: "LANGUAGES", h_lg: "Tell us about the languages you speak or are learning", lead_lg: "Optional.", addLang: "+ Add a language", lxOn: "Yes, please show me as a host interested in language exchange.", lxNote: "More to say about the language exchange? (optional)", langLbl: "Language", levelLbl: "Level", rmLang: "Remove this language",
      langs: ["Arabic", "French", "English", "German", "Italian", "Spanish", "Portuguese", "Turkish", "Russian", "Other"], levels: ["Beginner", "Intermediate", "Fluent", "Native"],
      eb_am: "FACILITIES", h_am: "Select those that apply to you and your place", lead_am: "Optional.", amH: "Your place", trH: "Are you able to accept these types of traveller?",
      amen: ["Internet access", "Pets/animals at home", "Smokers", "Limited internet"], trav: ["Digital nomads", "Families", "Campers/motorhomes", "Travelling with pets"],
      eb_ad: "ADDRESS", h_ad: "Enter the address where you’ll be hosting", addrL: "Address (street and house/flat number)", zipL: "Postal code (optional)", ad_tip: "Your exact address will never be shown online: only our team sees it to check your request.", eAddr: "Please enter the address where you will host.",
      pvL: "Private message for the team (optional)"
    },
    es: {
      eb_ph: "FOTOS", h_ph: "Añada un mínimo de 3 fotos", phDrop: "Arrastre y suelte fotos o…", phAdd: "Añadir fotos…", phCount: "{n} foto(s) añadida(s) · 3 recomendadas, 6 como máximo", phCat: "Categoría", phRemove: "Quitar esta foto",
      phNotice: "Por ahora sus fotos se quedan en su dispositivo: la subida todavía no está abierta. Le pediremos que las envíe por correo cuando se abra.", phErr: "Solo se aceptan imágenes JPG, PNG o WebP: 15 MB por foto, 6 fotos como máximo. Sus fotos se reducen automáticamente.",
      phCats: ["Elija una categoría", "La foto nos muestra a nosotros/a mí", "Zona de dormir", "Espacio de vida", "Tareas/proyectos", "Intercambio cultural/tiempo libre", "Animales", "Espacio exterior/jardín", "Comida", "Paisaje", "Otro"],
      eb_ac: "SU ALOJAMIENTO", h_ac: "Describa el alojamiento que ofrece", eb_cx: "INTERCAMBIO CULTURAL", h_cx: "Describa el intercambio cultural que ofrece su lugar", eb_oi: "INFORMACIÓN ÚTIL", h_oi: "Añada cualquier otra información relevante para los viajeros (opcional)",
      tips: { ph: ["Añada solo imágenes que no estén ya en línea en otro sitio (como su página web).", "Una foto suya con su familia o su equipo ayuda a generar confianza.", "Recomendamos fotos del alojamiento, para que quede claro lo que ofrece."], ac: ["Asegúrese de poder ofrecer un lugar limpio y seguro donde dormir.", "Si es camping, deberá proporcionar tiendas y ropa de cama.", "Es un buen sitio para explicar cómo funcionarán las comidas."], cx: ["Actividades sociales en las que los viajeros puedan conocer a su familia, a su equipo y a la comunidad local.", "Las competencias y conocimientos que puede compartir.", "Lo que espera aprender al acoger a personas de culturas distintas."], oi: ["Ideas de lo que pueden hacer en su tiempo libre y transporte por su zona.", "Cualquier cosa que deban saber sobre su forma de vida o las normas de su casa.", "NO añada aquí una página web, un correo ni un teléfono."] },
      eb_av: "DISPONIBILIDAD", h_av: "Indique su disponibilidad", lead_av: "Toque un mes para cambiar su estado. Es opcional.", prevYear: "Año anterior", nextYear: "Año siguiente", calHelp: "Meses del año",
      months: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"],
      states: ["Sin especificar", "Se buscan viajeros: consultas muy bienvenidas", "Disponibilidad parcial", "Sin disponibilidad"],
      eb_lg: "IDIOMAS", h_lg: "Cuéntenos qué idiomas habla o está aprendiendo", lead_lg: "Opcional.", addLang: "+ Añadir un idioma", lxOn: "Sí, muéstrenme como anfitrión interesado en el intercambio de idiomas.", lxNote: "Algo más que decir sobre el intercambio de idiomas? (opcional)", langLbl: "Idioma", levelLbl: "Nivel", rmLang: "Quitar este idioma",
      langs: ["Árabe", "Francés", "Inglés", "Alemán", "Italiano", "Español", "Portugués", "Turco", "Ruso", "Otro"], levels: ["Principiante", "Intermedio", "Fluido", "Nativo"],
      eb_am: "INSTALACIONES", h_am: "Seleccione lo que se aplica a usted y a su lugar", lead_am: "Opcional.", amH: "Su lugar", trH: "Puede aceptar estos tipos de viajeros?",
      amen: ["Acceso a internet", "Animales en casa", "Fumadores", "Internet limitado"], trav: ["Nómadas digitales", "Familias", "Campistas/autocaravanas", "Viajan con animales"],
      eb_ad: "DIRECCIÓN", h_ad: "Introduzca la dirección donde acogerá", addrL: "Dirección (calle y número de casa/piso)", zipL: "Código postal (opcional)", ad_tip: "Su dirección exacta no se mostrará nunca en línea: solo nuestro equipo la ve para comprobar su solicitud.", eAddr: "Introduzca la dirección donde acogerá.",
      pvL: "Mensaje privado para el equipo (opcional)"
    },
    pt: {
      eb_ph: "FOTOGRAFIAS", h_ph: "Adicione pelo menos 3 fotografias", phDrop: "Arraste e largue fotografias ou…", phAdd: "Adicionar fotografias…", phCount: "{n} fotografia(s) adicionada(s) · 3 recomendadas, 6 no máximo", phCat: "Categoria", phRemove: "Remover esta fotografia",
      phNotice: "Por enquanto, as suas fotografias permanecem no seu dispositivo: o envio ainda não está disponível. Quando abrirmos, pediremos que as envie por e-mail.", phErr: "Só são aceites imagens JPG, PNG ou WebP: 15 MB por fotografia e um máximo de 6 fotografias. As suas fotografias são reduzidas automaticamente.",
      phCats: ["Escolha uma categoria", "O que mostra a fotografia", "Zona de dormir", "Espaço de convívio", "Tarefas / projetos", "Intercâmbio cultural / tempos livres", "Animais", "Exterior / jardim", "Comida", "Paisagem", "Outro"],
      eb_ac: "O SEU ALOJAMENTO", h_ac: "Descreva o alojamento que oferece", eb_cx: "INTERCÂMBIO CULTURAL", h_cx: "Descreva o intercâmbio cultural possível no seu espaço", eb_oi: "INFORMAÇÕES ÚTEIS", h_oi: "Acrescente outras informações úteis para os viajantes (opcional)",
      tips: { ph: ["Adicione apenas imagens que não estejam já publicadas noutro local (por exemplo, no seu site).", "Uma fotografia sua com a família ou a equipa ajuda a criar confiança.", "Recomendamos fotografias do alojamento para mostrar claramente o que oferece."], ac: ["Certifique-se de que disponibiliza um espaço limpo e seguro para dormir.", "Se for campismo, deverá disponibilizar a tenda e a roupa de cama.", "Este é o local indicado para explicar como serão organizadas as refeições."], cx: ["Atividades sociais que permitam aos viajantes conhecer a sua família, a sua equipa e a comunidade local.", "As competências e os conhecimentos que pode partilhar.", "O que espera aprender ao receber pessoas de outras culturas."], oi: ["Sugestões de atividades para os tempos livres e informações sobre os transportes na sua zona.", "O que devem saber sobre o seu modo de vida ou as regras da casa.", "NÃO adicione aqui um site, endereço de e-mail ou número de telefone."] },
      eb_av: "DISPONIBILIDADE", h_av: "Indique a sua disponibilidade", lead_av: "Toque num mês para alterar o respetivo estado. Este campo é opcional.", prevYear: "Ano anterior", nextYear: "Ano seguinte", calHelp: "Meses do ano",
      months: ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"],
      states: ["Não especificado", "Procura-se viajantes: os pedidos são bem-vindos", "Disponibilidade parcial", "Sem disponibilidade"],
      eb_lg: "IDIOMAS", h_lg: "Indique os idiomas que fala ou está a aprender", lead_lg: "Opcional.", addLang: "+ Adicionar um idioma", lxOn: "Sim, quero ser apresentado como anfitrião interessado no intercâmbio linguístico.", lxNote: "Há mais alguma coisa a dizer sobre o intercâmbio linguístico? (opcional)", langLbl: "Idioma", levelLbl: "Nível", rmLang: "Remover este idioma",
      langs: ["Árabe", "Francês", "Inglês", "Alemão", "Italiano", "Espanhol", "Português", "Turco", "Russo", "Outro"], levels: ["Iniciante", "Intermédio", "Fluente", "Língua materna"],
      eb_am: "EQUIPAMENTOS", h_am: "Assinale o que se aplica a si e ao seu espaço", lead_am: "Opcional.", amH: "O seu espaço", trH: "Pode receber estes tipos de viajantes?",
      amen: ["Acesso à internet", "Animais em casa", "Fumadores", "Internet limitada"], trav: ["Nómadas digitais", "Famílias", "Campistas / autocaravanas", "Viajantes com animais"],
      eb_ad: "MORADA", h_ad: "Indique a morada onde irá receber os viajantes", addrL: "Morada (rua e número)", zipL: "Código postal (opcional)", ad_tip: "A sua morada exata nunca será apresentada online: apenas a nossa equipa a verá para verificar o seu pedido.", eAddr: "Indique a morada onde irá receber os viajantes.",
      pvL: "Mensagem privada para a equipa (opcional)"
    },
    ar: {
      eb_ph: "الصور", h_ph: "أضف 3 صور على الأقل", phDrop: "اسحب الصور وأفلتها أو…", phAdd: "إضافة صور…", phCount: "تمت إضافة {n} صورة · يُنصح بـ 3 وبحد أقصى 6", phCat: "الفئة", phRemove: "إزالة هذه الصورة",
      phNotice: "في الوقت الحالي تبقى صورك على جهازك: الرفع غير متاح بعد. سنطلب منك إرسالها بالبريد عند الافتتاح.", phErr: "تُقبل فقط صور JPG أو PNG أو WebP: 15 ميغابايت للصورة، و6 صور كحد أقصى. يتم تصغير صورك تلقائيًا.",
      phCats: ["اختر فئة", "الصورة تُظهرنا", "مكان النوم", "مكان المعيشة", "المهام / المشاريع", "التبادل الثقافي / وقت الفراغ", "الحيوانات", "الخارج / الحديقة", "الطعام", "المناظر", "أخرى"],
      eb_ac: "مكان الإقامة", h_ac: "صِف مكان الإقامة الذي تعرضه", eb_cx: "التبادل الثقافي", h_cx: "صِف التبادل الثقافي المتاح عندك", eb_oi: "معلومات مفيدة", h_oi: "أضف أي معلومات أخرى مفيدة للمسافرين (اختياري)",
      tips: { ph: ["أضف فقط صوراً غير منشورة في مكان آخر (مثل موقعك).", "صورة لك ولعائلتك أو فريقك تساعد على بناء الثقة.", "نوصي بإضافة صور مكان الإقامة ليتضح ما تعرضه."], ac: ["تأكد من توفير مكان نظيف وآمن للنوم.", "إن كان التخييم فعليك توفير الخيمة والفراش.", "هذا مكان مناسب لشرح كيفية تدبير الوجبات."], cx: ["أنشطة اجتماعية يلتقي فيها المسافرون بعائلتك وفريقك وأهل المنطقة.", "المهارات والمعارف التي يمكنك مشاركتها.", "ما تأمل تعلّمه باستضافة أشخاص من ثقافات مختلفة."], oi: ["أفكار لما يمكنهم فعله في وقت فراغهم ووسائل النقل حول منطقتك.", "ما ينبغي أن يعرفوه عن أسلوب حياتك أو قواعد المنزل.", "لا تضف موقعاً إلكترونياً أو بريداً أو رقم هاتف هنا."] },
      eb_av: "التوفر", h_av: "حدّد أوقات توفرك", lead_av: "المس شهراً لتغيير حالته. هذا الحقل اختياري.", prevYear: "السنة السابقة", nextYear: "السنة التالية", calHelp: "أشهر السنة",
      months: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"],
      states: ["غير محدد", "المسافرون مطلوبون: الطلبات مرحَّب بها جداً", "توفر جزئي", "لا يوجد توفر"],
      eb_lg: "اللغات", h_lg: "حدّثنا عن اللغات التي تتحدثها أو تتعلمها", lead_lg: "اختياري.", addLang: "+ إضافة لغة", lxOn: "نعم، أودّ الظهور كمضيف مهتم بتبادل اللغات.", lxNote: "هل من شيء آخر عن تبادل اللغات؟ (اختياري)", langLbl: "اللغة", levelLbl: "المستوى", rmLang: "إزالة هذه اللغة",
      langs: ["العربية", "الفرنسية", "الإنجليزية", "الألمانية", "الإيطالية", "الإسبانية", "البرتغالية", "التركية", "الروسية", "أخرى"], levels: ["مبتدئ", "متوسط", "طليق", "لغة أم"],
      eb_am: "المرافق", h_am: "حدّد ما ينطبق عليك وعلى مكانك", lead_am: "اختياري.", amH: "مكانك", trH: "هل يمكنك استقبال هذه الفئات من المسافرين؟",
      amen: ["الإنترنت", "حيوانات في المنزل", "مدخّنون", "إنترنت محدود"], trav: ["الرحّالة الرقميون", "العائلات", "المخيّمون / المنازل المتنقلة", "مسافرون مع حيواناتهم"],
      eb_ad: "العنوان", h_ad: "أدخل العنوان الذي ستستضيف فيه", addrL: "العنوان (الشارع والرقم)", zipL: "الرمز البريدي (اختياري)", ad_tip: "لن يُعرض عنوانك الدقيق على الإنترنت أبداً: فريقنا وحده يراه للتحقق من طلبك.", eAddr: "يرجى إدخال العنوان الذي ستستضيف فيه.",
      pvL: "رسالة خاصة للفريق (اختياري)"
    }, de: {
      eb_ph: "FOTOS", h_ph: "Fügen Sie mindestens 3 Fotos hinzu", phDrop: "Ziehen Sie Fotos per Drag-and-drop hierher oder…", phAdd: "Fotos hinzufügen…", phCount: "{n} Foto(s) hinzugefügt · 3 empfohlen, höchstens 6", phCat: "Kategorie", phRemove: "Dieses Foto entfernen",
      phNotice: "Vorerst bleiben Ihre Fotos auf Ihrem Gerät: Der Upload ist noch nicht freigeschaltet. Wir werden Sie nach dem Start per E-Mail darum bitten.", phErr: "Es werden nur JPG-, PNG- oder WebP-Bilder akzeptiert: maximal 15 MB pro Foto und höchstens 6 Fotos. Ihre Fotos werden automatisch verkleinert.",
      phCats: ["Kategorie auswählen", "Das Foto zeigt", "Schlafbereich", "Wohnbereich", "Aufgaben / Projekte", "Kultureller Austausch / Freizeit", "Tiere", "Außenbereich / Garten", "Essen", "Landschaft", "Andere"],
      eb_ac: "IHRE UNTERKUNFT", h_ac: "Beschreiben Sie die von Ihnen angebotene Unterkunft", eb_cx: "KULTURELLER AUSTAUSCH", h_cx: "Beschreiben Sie die Möglichkeiten für kulturellen Austausch bei Ihnen", eb_oi: "NÜTZLICHE INFORMATIONEN", h_oi: "Fügen Sie weitere nützliche Informationen für Reisende hinzu (optional)",
      tips: { ph: ["Fügen Sie nur Bilder hinzu, die nicht bereits an anderer Stelle online verfügbar sind (z. B. auf Ihrer Website).", "Ein Foto von Ihnen und Ihrer Familie oder Ihrem Team trägt dazu bei, Vertrauen aufzubauen.", "Wir empfehlen Fotos der Unterkunft, damit klar ersichtlich ist, was Sie anbieten."], ac: ["Stellen Sie sicher, dass Sie einen sauberen und sicheren Schlafplatz anbieten.", "Wenn Sie Camping anbieten, stellen Sie Zelt und Bettzeug bereit.", "Hier können Sie erklären, wie die Verpflegung geregelt ist."], cx: ["Aktivitäten, bei denen Reisende Ihre Familie, Ihr Team und die Einheimischen kennenlernen.", "Fähigkeiten und Kenntnisse, die Sie weitergeben können.", "Was Sie sich davon erhoffen, Menschen aus anderen Kulturen aufzunehmen."], oi: ["Ideen für Ausflüge in der Freizeit und Verkehrsmittel in Ihrer Umgebung.", "Was Reisende über Ihre Lebensweise oder die Hausregeln wissen sollten.", "Fügen Sie hier KEINE Website, E-Mail-Adresse oder Telefonnummer hinzu."] },
      eb_av: "VERFÜGBARKEITEN", h_av: "Geben Sie Ihre Verfügbarkeiten an", lead_av: "Tippen Sie auf einen Monat, um seinen Status zu ändern. Diese Angabe ist optional.", prevYear: "Vorheriges Jahr", nextYear: "Nächstes Jahr", calHelp: "Monat des Jahres",
      months: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
      states: ["Nicht angegeben", "Reisende gesucht: Anfragen sind sehr willkommen", "Teilweise verfügbar", "Nicht verfügbar"],
      eb_lg: "SPRACHEN", h_lg: "Geben Sie an, welche Sprachen Sie sprechen oder lernen", lead_lg: "Optional.", addLang: "+ Sprache hinzufügen", lxOn: "Ja, ich möchte als Gastgeber vorgestellt werden, der am Sprachaustausch interessiert ist.", lxNote: "Möchten Sie noch etwas zum Sprachaustausch sagen? (optional)", langLbl: "Sprache", levelLbl: "Sprachniveau", rmLang: "Diese Sprache entfernen",
      langs: ["Arabisch", "Französisch", "Englisch", "Deutsch", "Italienisch", "Spanisch", "Portugiesisch", "Türkisch", "Russisch", "Andere"], levels: ["Anfänger", "Mittelstufe", "Fließend", "Muttersprache"],
      eb_am: "AUSSTATTUNG", h_am: "Kreuzen Sie an, was auf Sie und Ihre Unterkunft zutrifft", lead_am: "Optional.", amH: "Ihre Unterkunft", trH: "Können Sie folgende Arten von Reisenden aufnehmen?",
      amen: ["Internetzugang", "Haustiere im Haushalt", "Raucher", "Eingeschränkter Internetzugang"], trav: ["Digitale Nomaden", "Familien", "Camper / Wohnmobile", "Reisende mit Haustieren"],
      eb_ad: "ADRESSE", h_ad: "Geben Sie die Adresse an, unter der Sie Gäste aufnehmen", addrL: "Adresse (Straße und Hausnummer)", zipL: "Postleitzahl (optional)", ad_tip: "Ihre genaue Adresse wird niemals online angezeigt: Nur unser Team kann sie zur Überprüfung Ihrer Anfrage einsehen.", eAddr: "Bitte geben Sie die Adresse an, unter der Sie Gäste aufnehmen.",
      pvL: "Private Nachricht an das Team (optional)"
    }, zh: {
      eb_ph: "照片", h_ph: "至少添加 3 张照片", phDrop: "拖放照片到此处，或…", phAdd: "添加照片…", phCount: "已添加 {n} 张照片 · 建议 3 张，最多 6 张", phCat: "类别", phRemove: "删除此照片",
      phNotice: "目前，照片仅保存在你的设备上：上传功能尚未开放。开放后，我们会通过电子邮件请你发送照片。", phErr: "仅接受 JPG、PNG 或 WebP 图片：每张最多 15 MB，最多 6 张照片。您的照片会自动缩小。",
      phCats: ["选择类别", "展示我/我们的照片", "睡眠区域", "生活空间", "任务/项目", "文化交流/休闲时间", "宠物", "户外空间/花园", "食物", "风景", "其他"],
      eb_ac: "你的住宿", h_ac: "描述你提供的住宿", eb_cx: "文化交流", h_cx: "描述你这里可以开展的文化交流活动", eb_oi: "实用信息", h_oi: "补充其他对旅行者有帮助的信息（选填）",
      tips: { ph: ["请只添加尚未在其他地方（例如你的网站）发布过的图片。", "提供你和家人或团队的照片，有助于建立信任。", "建议添加住宿照片，以便清楚展示你所提供的条件。"], ac: ["请确保你能提供干净、安全的睡眠场所。", "如果提供露营住宿，你需要准备帐篷和床上用品。", "你可以在这里说明餐食安排。"], cx: ["让旅行者有机会与你的家人、团队和当地社区交流的社交活动。", "你可以分享的技能和知识。", "你希望通过接待不同文化背景的人学到什么。"], oi: ["旅行者休息时间可以参加的活动，以及你所在地区的交通方式。", "关于你的生活方式或家庭规则，他们需要了解的任何事项。", "请勿在此添加网站、电子邮箱或电话号码。"] },
      eb_av: "接待时间", h_av: "设置你的接待时间", lead_av: "点击月份即可更改其状态。此项为选填。", prevYear: "上一年", nextYear: "下一年", calHelp: "一年中的月份",
      months: ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"],
      states: ["未指定", "需要旅行者：非常欢迎咨询", "部分时间可接待", "暂不接待"],
      eb_lg: "语言", h_lg: "介绍你会说或正在学习的语言", lead_lg: "选填。", addLang: "+ 添加语言", lxOn: "是的，请将我显示为对语言交流感兴趣的房东。", lxNote: "关于语言交流，还有什么想补充的吗？（选填）", langLbl: "语言", levelLbl: "水平", rmLang: "删除此语言",
      langs: ["阿拉伯语", "法语", "英语", "德语", "意大利语", "西班牙语", "葡萄牙语", "土耳其语", "俄语", "其他"], levels: ["初级", "中级", "流利", "母语"],
      eb_am: "设施与条件", h_am: "选择适用于你和住所的项目", lead_am: "选填。", amH: "你的住所", trH: "你是否能够接待以下类型的旅行者？",
      amen: ["互联网接入", "家中有宠物/动物", "吸烟者", "网络条件有限"], trav: ["数字游民", "家庭", "露营者/房车旅行者", "携带宠物旅行的人"],
      eb_ad: "地址", h_ad: "填写你接待旅行者的地址", addrL: "地址（街道及房屋/公寓号码）", zipL: "邮政编码（选填）", ad_tip: "你的确切地址绝不会在网上公开：只有我们的团队可以查看，以便审核你的申请。", eAddr: "请输入你将用于接待旅行者的地址。",
      pvL: "给团队的私人留言（选填）"
    }
  }[lang];
  Object.keys(X).forEach(function (k) { if (k === "tips") Object.keys(X.tips).forEach(function (t) { T.tips[t] = X.tips[t]; }); else T[k] = X[k]; });
  var SHORT = { fr: ["Janv", "Févr", "Mars", "Avr", "Mai", "Juin", "Juil", "Août", "Sept", "Oct", "Nov", "Déc"], en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], es: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"], pt: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"], ar: [], de: ["Jan", "Feb", "März", "Apr", "Mai", "Juni", "Jul", "August", "Sep", "Okt", "Nov", "Dez"], zh: ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"] }[lang];
  var LABELS_PH = ["", "Photo de nous", "Couchage", "Espace de vie", "Tâches / projets", "Échange culturel / loisirs", "Animaux", "Extérieur / jardin", "Nourriture", "Paysage", "Autre"];
  var MONTHS_FR = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"], STATES_FR = ["", "Besoin", "Partiel", "Indisponible"];
  var LANGS_FR = ["Arabe", "Français", "Anglais", "Allemand", "Italien", "Espagnol", "Portugais", "Turc", "Russe", "Autre"], LEVELS_FR = ["Débutant", "Intermédiaire", "Courant", "Langue maternelle"];
  var AMEN_FR = ["Accès à internet", "Animaux à la maison", "Fumeurs", "Internet limité"], TRAV_FR = ["Nomades numériques", "Familles", "Campeurs / camping-cars", "Voyageurs avec animaux"];
  var COUNTRIES_FR = ["Tunisie", "Maroc", "Algérie", "France", "Allemagne", "Italie", "Espagne", "Portugal", "Belgique", "Pays-Bas", "Irlande", "Autre"];
  function $(id) { return document.getElementById(id); }
  var IDS = ["st1", "st2", "ac", "ty", "pl", "av", "st3", "cx", "lg", "st4", "am", "ad", "oi", "ph", "st5"], TXT = ["st2", "ac", "st3", "cx", "st4", "oi"], REQ = ["st2", "ac", "st3", "cx", "st4"], LAST = IDS.length - 1, done = $("done"), country = $("country"), MIN = 20, cur = 0;
  var HOURS_FR = ["Jusqu'à 2 h par jour", "3 à 4 h par jour", "Maximum 4 à 5 h par jour"], DAYS_FR = ["3 jours par semaine", "4 jours par semaine", "5 jours par semaine"], STAYS_FR = ["Aucun minimum", "1 semaine ou moins", "Au moins 1 semaine", "Au moins 2 semaines", "Au moins 3 semaines", "Au moins 1 mois"];
  var TYPES_FR = ["Jardinage léger", "Aide à la ferme", "Soin des animaux", "Cuisine en famille", "Aide à la maison", "Enseignement et langues", "Accueil et tourisme", "Petits travaux et bricolage", "Informatique et internet", "Garde d'enfants et jeux", "Compagnie aux personnes âgées", "Garde de maison et d'animaux", "Artisanat et savoir-faire", "Récoltes et travaux de saison", "Rénovation et chantier", "Randonnée et étapes chez l’habitant", "Communication et réseaux sociaux", "Écologie et environnement"];
  if (!done || !country || IDS.some(function (i) { return !$(i); })) return;

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i]").forEach(function (el) { var k = el.getAttribute("data-i"); if (T[k] != null) el.textContent = T[k]; });
  document.title = "Host & Go — " + ({ fr: "Devenir hôte", en: "Become a host", es: "Ser anfitrión", pt: "Tornar-se anfitrião", ar: "كن مضيفاً", de: "Gastgeber werden", zh: "成为房东" }[lang]);
  if (lang === "fr") { var hi = $("hero-img"), hr = $("hero"); if (hi && hr) { hi.hidden = false; hr.classList.add("hgh-hero--img"); } }
  var EB = { st2: T.eb_st2, ac: T.eb_ac, ty: T.eb_ty, pl: T.eb_pl, av: T.eb_av, st3: T.eb_st3, cx: T.eb_cx, lg: T.eb_lg, st4: T.eb_st4, am: T.eb_am, ad: T.eb_ad, oi: T.eb_oi, ph: T.eb_ph, st5: T.eyebrow2 };
  Object.keys(EB).forEach(function (id) {
    var e = $(id).querySelector(".hgh-eyebrow"); if (e) e.textContent = T.stepOf.replace("{n}", IDS.indexOf(id) + 1).replace("{t}", IDS.length) + " · " + EB[id];
  });

  /* Tous les pays du monde (hostgo-countries.js), avec recherche ; la valeur est le code ISO (tn, br…). */
  var HC = window.HGCountries;
  HC.searchable(country, lang, { placeholder: T.pickCountry, legacy: true });
  function legacyCountry(v) { var i = COUNTRIES_FR.indexOf(v); return i >= 0 ? ["tn", "ma", "dz", "fr", "de", "it", "es", "pt", "be", "nl", "ie", "other"][i] : v; }   /* anciens brouillons : nom français -> code */
  var decls = $("decls");
  /* Les déclarations sont lues en liste, puis confirmées d'un seul clic (une seule case, pas six). */
  var dl = document.createElement("ul"); dl.className = "hgh-decl-list";
  T.decls.forEach(function (txt) { var li = document.createElement("li"); li.textContent = txt; dl.appendChild(li); });
  decls.appendChild(dl);
  (function () {
    var l = document.createElement("label"), c = document.createElement("input"), s = document.createElement("span");
    l.className = "hgh-decl-all"; c.type = "checkbox"; c.className = "required-check"; s.textContent = T.allAgree; l.appendChild(c); l.appendChild(s); decls.appendChild(l);
  })();
  var typesBox = $("types");
  T.types.forEach(function (txt, i) {
    var l = document.createElement("label"), c = document.createElement("input"), s = document.createElement("span");
    l.className = "hgh-type"; c.type = "checkbox"; c.value = String(i); c.addEventListener("change", function () { l.classList.toggle("on", c.checked); }); s.textContent = txt; l.appendChild(c); l.appendChild(s); typesBox.appendChild(l);
  });
  function fillSel(id, list, def) { var el = $(id); list.forEach(function (t, i) { var o = document.createElement("option"); o.value = String(i); o.textContent = t; el.appendChild(o); }); el.selectedIndex = def; }
  fillSel("pl-hours", T.hours, 2); fillSel("pl-days", T.days, 2); fillSel("pl-stay", T.stays, 0);
  TXT.forEach(function (id) {
    var ul = $("tl-" + id); T.tips[id].forEach(function (x, i, a) { var li = document.createElement("li"); li.textContent = x; if (id === "oi" && i === a.length - 1) li.style.fontWeight = "800"; ul.appendChild(li); });
    var ta = $("ta-" + id), ct = $("ct-" + id);
    function upd() { ct.textContent = ta.value.length + " / " + ta.maxLength + " " + T.chars; } ta.addEventListener("input", upd); upd();
  });

  /* Calendrier : 4 états par mois (non précisé, besoin, partiel, indisponible), pour l'année en cours et la suivante */
  var Y0 = new Date().getFullYear(), year = Y0, cal = {}, SYM = ["", "✓", "~", "✕"];
  $("yr-prev").setAttribute("aria-label", T.prevYear); $("yr-next").setAttribute("aria-label", T.nextYear); $("months").setAttribute("aria-label", T.calHelp);
  function monthLabel(b, m, y) { return T.months[m] + " " + y + " : " + T.states[(cal[y] && cal[y][m]) || 0]; }
  function drawCal() {
    $("yr-lbl").textContent = year; $("yr-prev").disabled = year <= Y0; $("yr-next").disabled = year >= Y0 + 1;
    var box = $("months"); box.innerHTML = "";
    T.months.forEach(function (name, m) {
      var st = (cal[year] && cal[year][m]) || 0, b = document.createElement("button");
      b.type = "button"; b.className = "hgh-mo m" + st; b.setAttribute("aria-label", monthLabel(b, m, year));
      b.innerHTML = '<span class="mn"></span><span class="ms" aria-hidden="true"></span>'; b.firstChild.textContent = SHORT[m] || name; b.lastChild.textContent = SYM[st];
      b.addEventListener("click", function () { cal[year] = cal[year] || {}; cal[year][m] = ((cal[year][m] || 0) + 1) % 4; drawCal(); var again = $("months").children[m]; if (again) again.focus(); });
      box.appendChild(b);
    });
  }
  $("yr-prev").addEventListener("click", function () { if (year > Y0) { year--; drawCal(); } });
  $("yr-next").addEventListener("click", function () { if (year < Y0 + 1) { year++; drawCal(); } });
  var lg = $("legend");
  [1, 2, 3].forEach(function (i) { var li = document.createElement("li"); li.innerHTML = '<i class="sw m' + i + '" aria-hidden="true"></i><span></span>'; li.lastChild.textContent = SYM[i] + " " + T.states[i]; lg.appendChild(li); });
  drawCal();

  /* Langues : lignes ajoutables (langue + niveau) */
  var langsBox = $("langs"), langSeq = 0;
  function addLang(quiet) {
    var row = document.createElement("div"), n = ++langSeq; row.className = "hgh-lrow";
    function sel(label, list, idp) {
      var w = document.createElement("div"), l = document.createElement("label"), s = document.createElement("select"); l.className = "hgh-label"; l.textContent = label; l.htmlFor = idp + n; s.id = idp + n;
      list.forEach(function (t, i) { var o = document.createElement("option"); o.value = String(i); o.textContent = t; s.appendChild(o); }); w.appendChild(l); w.appendChild(s); return w;
    }
    row.appendChild(sel(T.langLbl, T.langs, "lg-l")); var lv = sel(T.levelLbl, T.levels, "lg-v"); lv.lastChild.selectedIndex = 2; row.appendChild(lv);
    var rm = document.createElement("button"); rm.type = "button"; rm.className = "hgh-rm"; rm.textContent = "✕"; rm.setAttribute("aria-label", T.rmLang);
    rm.addEventListener("click", function () { row.remove(); $("add-lang").focus(); }); row.appendChild(rm); langsBox.appendChild(row); if (!quiet) row.querySelector("select").focus();
  }
  $("add-lang").addEventListener("click", function () { addLang(); });

  /* Équipements et voyageurs acceptés : cartes à cocher */
  function cards(boxId, list) {
    var box = $(boxId);
    list.forEach(function (txt, i) {
      var l = document.createElement("label"), c = document.createElement("input"), s = document.createElement("span");
      l.className = "hgh-type"; c.type = "checkbox"; c.value = String(i); c.addEventListener("change", function () { l.classList.toggle("on", c.checked); }); s.textContent = txt; l.appendChild(c); l.appendChild(s); box.appendChild(l);
    });
  }
  cards("amen", T.amen); cards("trav", T.trav);
  function picked(boxId, fr) { return [].slice.call($(boxId).querySelectorAll("input:checked")).map(function (c) { return fr[+c.value]; }).join(", "); }
  function calText() {
    var out = [];
    Object.keys(cal).sort().forEach(function (y) {
      [1, 2, 3].forEach(function (st) {
        var ms = []; for (var m = 0; m < 12; m++) if (cal[y][m] === st) ms.push(MONTHS_FR[m]);
        if (ms.length) out.push(y + " — " + STATES_FR[st] + " : " + ms.join(", "));
      });
    });
    return out.join(" | ");
  }
  function langText() {
    var out = [].slice.call(langsBox.children).map(function (r) { var sl = r.querySelectorAll("select"); return LANGS_FR[+sl[0].value] + " (" + LEVELS_FR[+sl[1].value] + ")"; });
    return out.join(", ");
  }

  /* Photos : aperçus et catégories sur l'appareil (l'envoi réel viendra avec le serveur de fichiers) */
  var phList = $("ph-list"), phFiles = [], PH_MAX = 6, PH_SIZE = 15 * 1024 * 1024, PH_TOTAL = 5 * 1024 * 1024, PH_PX = 1600, PH_TARGET = 600 * 1024;
  T.tips.ph.forEach(function (x) { var li = document.createElement("li"); li.textContent = x; $("tl-ph").appendChild(li); });
  var restoredPh = 0;
  function phCount() { $("ph-count").textContent = T.phCount.replace("{n}", phFiles.length) + (restoredPh && !phFiles.length && DT ? " " + DT.photos : ""); }
  /* Réduit la photo dans le navigateur (1600 px max, JPEG) avant l'envoi : page plus rapide, stockage allégé. Repli : photo d'origine. */
  function phShrink(f) {
    return new Promise(function (ok) {
      if (!window.createImageBitmap) { ok(f); return; }
      createImageBitmap(f).then(function (bm) {
        var sc = Math.min(1, PH_PX / Math.max(bm.width, bm.height)), w = Math.max(1, Math.round(bm.width * sc)), h = Math.max(1, Math.round(bm.height * sc)), c = document.createElement("canvas"), q = 0.82;
        c.width = w; c.height = h; var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, w, h); x.drawImage(bm, 0, 0, w, h); if (bm.close) bm.close();
        (function t() {
          c.toBlob(function (bl) {
            if (!bl) { ok(f); return; }
            if (bl.size > PH_TARGET && q > 0.4) { q -= 0.1; t(); return; }
            if (sc === 1 && bl.size >= f.size) { ok(f); return; }
            ok(new File([bl], f.name.replace(/\.[^.]*$/, "") + ".jpg", { type: "image/jpeg" }));
          }, "image/jpeg", q);
        })();
      }, function () { ok(f); });
    });
  }
  function phMake(f) {
      var url = URL.createObjectURL(f), li = document.createElement("li"), img = new Image(), sel = document.createElement("select"), rm = document.createElement("button"), lab = document.createElement("label"), sid = "ph-c" + Date.now() + phFiles.length;
      img.src = url; img.alt = f.name; img.width = 96; img.height = 96; li.className = "hgh-photo";
      sel.id = sid; T.phCats.forEach(function (c, i) { var o = document.createElement("option"); o.value = String(i); o.textContent = c; sel.appendChild(o); });
      lab.htmlFor = sid; lab.className = "hgh-label"; lab.textContent = T.phCat;
      rm.type = "button"; rm.className = "hgh-rm"; rm.textContent = "✕"; rm.setAttribute("aria-label", T.phRemove);
      var entry = { file: f, url: url, sel: sel };
      rm.addEventListener("click", function () { URL.revokeObjectURL(url); phFiles.splice(phFiles.indexOf(entry), 1); li.remove(); phCount(); $("ph-add").focus(); });
      var box = document.createElement("div"); box.className = "hgh-pbody"; box.appendChild(lab); box.appendChild(sel);
      li.appendChild(img); li.appendChild(box); li.appendChild(rm); phList.appendChild(li); phFiles.push(entry);
  }
  var phBusy = Promise.resolve();
  function phAddFiles(list) {
    var bad = false, files = [].slice.call(list);
    phBusy = phBusy.then(function () {
      return files.reduce(function (chain, f) {
        return chain.then(function () {
          if (!/^image\/(jpeg|png|webp)$/.test(f.type) || f.size > PH_SIZE || phFiles.length >= PH_MAX) { bad = true; return; }
          return phShrink(f).then(function (g) {
            if (g.size > 2 * 1024 * 1024 || phFiles.reduce(function (t, e) { return t + e.file.size; }, g.size) > PH_TOTAL) { bad = true; return; }
            phMake(g);
          });
        });
      }, Promise.resolve());
    }).then(function () { $("err-ph").textContent = bad ? T.phErr : ""; phCount(); });
  }
  $("ph-add").addEventListener("click", function () { $("ph-file").click(); });
  $("ph-file").addEventListener("change", function () { phAddFiles(this.files); this.value = ""; });
  var drop = $("ph-drop");
  ["dragenter", "dragover"].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add("over"); }); });
  ["dragleave", "drop"].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove("over"); }); });
  drop.addEventListener("drop", function (e) { if (e.dataTransfer && e.dataTransfer.files) phAddFiles(e.dataTransfer.files); });
  phCount();
  /* Carte de localisation (hostgo-map.js) : facultative, la position part avec la demande pour l'équipe uniquement. */
  var geo = null, hgmap = null;
  function geoQuery() { var ci = country.value, ok = HC.valid(ci); return { addr: $("addr").value, zip: $("zip").value, country: ok ? country.options[country.selectedIndex].textContent : "", cc: ok ? ci : "" }; }
  if (window.HGMap && $("ad-map")) { try { hgmap = window.HGMap.create({ root: $("ad-map"), lang: lang, query: geoQuery, onChange: function (g) { geo = g; sched(); } }); } catch (e) { hgmap = null; } }
  function geoText() { return geo ? geo.lat + ", " + geo.lon + " — https://www.openstreetmap.org/?mlat=" + geo.lat + "&mlon=" + geo.lon + "#map=18/" + geo.lat + "/" + geo.lon : ""; }
  function sum() { var o = country.options[country.selectedIndex]; $("countrySummary").textContent = country.value ? o.textContent : T.none; }
  country.addEventListener("change", sum); sum();

  var bar = $("hgh-progress");
  IDS.forEach(function () { bar.appendChild(document.createElement("span")); });
  var bars = [].slice.call(bar.children);
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function show(n, focus) {
    cur = n; persist();
    IDS.forEach(function (id, i) { $(id).hidden = i !== n; });
    done.hidden = n !== IDS.length;
    bars.forEach(function (b, i) { b.className = i <= Math.min(n, LAST) ? "on" : ""; });
    bar.setAttribute("aria-valuemax", IDS.length); bar.setAttribute("aria-valuenow", Math.min(n, LAST) + 1);
    bar.setAttribute("aria-label", T.progress.replace("{n}", Math.min(n, LAST) + 1).replace("{t}", IDS.length));
    bar.hidden = n === IDS.length;
    if (focus === false) return;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    var h = n === IDS.length ? done : $("h-" + IDS[n]); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }
  show(0, false);
  function err(id, msg, el) { $(id).textContent = msg; if (el) el.focus(); return false; }

  var validators = {
    st1: function () {
      if (!country.value) return err("error1", T.eCountry, country);
      var miss = [].slice.call(document.querySelectorAll(".required-check")).filter(function (c) { return !c.checked; })[0];
      if (miss) return err("error1", T.eChecks, miss);
      $("error1").textContent = ""; return true;
    },
    ty: function () {
      var any = typesBox.querySelector("input:checked");
      if (!any) return err("err-ty", T.eTy, typesBox.querySelector("input"));
      $("err-ty").textContent = ""; return true;
    }
  };
  validators.ad = function () { var a = $("addr"); if (a.value.trim().length < 5) return err("err-ad", T.eAddr, a); $("err-ad").textContent = ""; return true; };
  REQ.forEach(function (id) {
    validators[id] = function () { var ta = $("ta-" + id); if (ta.value.trim().length < MIN) return err("err-" + id, T.min, ta); $("err-" + id).textContent = ""; return true; };
  });
  document.querySelectorAll("[data-go]").forEach(function (b) {
    b.addEventListener("click", function () {
      if (b.getAttribute("data-go") === "prev") { if (cur > 0) show(cur - 1); return; }
      if (pending) return err("error1", DT.choose);
      var v = validators[IDS[cur]];
      if (cur < LAST && (!v || v())) show(cur + 1);
    });
  });

  /* ---- Brouillon : sauvegarde progressive, reprise, anti-doublon (module hostgo-draft.js) ----
     Champs personnels : sessionStorage seulement ; réponses non identifiantes : localStorage 14 jours ; consentements et photos : jamais. */
  var DR = {
    fr: { title: "Reprendre votre inscription ?", text: "Une inscription est en cours sur cet appareil (étape {n} sur {t}). Par sécurité, vos coordonnées et votre adresse ne sont conservées que pendant la session de ce navigateur : après sa fermeture, vous les saisirez de nouveau.", resume: "Reprendre", restart: "Recommencer", saved: "Brouillon enregistré sur cet appareil.", clear: "Effacer mon brouillon", fail: "Sauvegarde automatique impossible sur cet appareil : ne fermez pas cette page avant l’envoi.", photos: "Vos photos ne sont pas enregistrées : ajoutez-les de nouveau.", choose: "Choisissez « Reprendre » ou « Recommencer » pour continuer.", dup: "Une demande avec cet e-mail a déjà été envoyée depuis cet appareil. Cliquez de nouveau sur « Envoyer » pour la renvoyer quand même.", photosBanner: "{n} photo(s) étaient prévues : elles ne sont pas enregistrées et devront être ajoutées de nouveau." },
    en: { title: "Resume your application?", text: "An application is in progress on this device (step {n} of {t}). For your security, your contact details and address are only kept for this browser session: after it is closed, you will enter them again.", resume: "Resume", restart: "Start over", saved: "Draft saved on this device.", clear: "Delete my draft", fail: "Automatic saving is not possible on this device: do not close this page before sending.", photos: "Your photos are not saved: please add them again.", choose: "Choose “Resume” or “Start over” to continue.", dup: "A request with this e-mail was already sent from this device. Click “Send” again to send it anyway.", photosBanner: "{n} photo(s) were planned: they are not saved and will need to be added again." },
    es: { title: "Reanudar su solicitud?", text: "Hay una solicitud en curso en este dispositivo (paso {n} de {t}). Por su seguridad, sus datos de contacto y su dirección solo se conservan durante esta sesión del navegador: cuando se cierre, deberá volver a introducirlos.", resume: "Reanudar", restart: "Empezar de nuevo", saved: "Borrador guardado en este dispositivo.", clear: "Eliminar mi borrador", fail: "El guardado automático no es posible en este dispositivo: no cierre esta página antes de enviar.", photos: "Sus fotos no se guardan: vuelva a añadirlas.", choose: "Elija «Reanudar» o «Empezar de nuevo» para continuar.", dup: "Ya se envió una solicitud con este correo desde este dispositivo. Pulse «Enviar» de nuevo para enviarla de todos modos.", photosBanner: "Estaban previstas {n} foto(s): no se guardan y habrá que volver a añadirlas." },
    ar: { title: "هل تريد استئناف تسجيلك؟", text: "يوجد تسجيل قيد الإنجاز على هذا الجهاز (الخطوة {n} من {t}). حفاظاً على أمانك، لا تُحفظ بيانات الاتصال والعنوان إلا خلال جلسة هذا المتصفح: بعد إغلاقه ستُدخلها من جديد.", resume: "استئناف", restart: "البدء من جديد", saved: "تم حفظ المسودة على هذا الجهاز.", clear: "حذف مسودتي", fail: "الحفظ التلقائي غير ممكن على هذا الجهاز: لا تغلق هذه الصفحة قبل الإرسال.", photos: "لم تُحفظ صورك: يرجى إضافتها من جديد.", choose: "اختر «استئناف» أو «البدء من جديد» للمتابعة.", dup: "سبق إرسال طلب بهذا البريد الإلكتروني من هذا الجهاز. اضغط «إرسال» مرة أخرى لإرساله على أي حال.", photosBanner: "كان مخططاً لـ {n} صورة: لم تُحفظ وستحتاج إلى إضافتها من جديد." }, de: { title: "Möchten Sie Ihre Anmeldung fortsetzen?", text: "Auf diesem Gerät läuft bereits eine Anmeldung (Schritt {n} von {t}). Aus Sicherheitsgründen werden Ihre Kontaktdaten und Ihre Adresse nur während der Sitzung dieses Browsers gespeichert. Nach dem Schließen des Browsers müssen Sie diese erneut eingeben.", resume: "Fortsetzen", restart: "Erneut starten", saved: "Entwurf auf diesem Gerät gespeichert.", clear: "Meinen Entwurf löschen", fail: "Die automatische Speicherung ist auf diesem Gerät nicht möglich: Schließen Sie diese Seite nicht, bevor Sie das Formular abgeschickt haben.", photos: "Ihre Fotos wurden nicht gespeichert: Bitte fügen Sie sie erneut hinzu.", choose: "Wählen Sie „Fortsetzen“ oder „Neu beginnen“, um fortzufahren.", dup: "Von diesem Gerät wurde bereits eine Anfrage mit dieser E-Mail-Adresse gesendet. Klicken Sie erneut auf „Senden“, um sie trotzdem nochmals zu übermitteln.", photosBanner: "Es waren {n} Foto(s) vorgesehen: Sie wurden nicht gespeichert und müssen erneut hinzugefügt werden." }, zh: { title: "继续你的申请？", text: "此设备上有一份正在进行的申请（第 {n} 步，共 {t} 步）。为保障安全，你的联系方式和地址仅在当前浏览器会话期间保存：关闭浏览器后，你需要重新填写这些信息。", resume: "继续", restart: "重新开始", saved: "草稿已保存在此设备上。", clear: "删除我的草稿", fail: "此设备无法自动保存：发送前请勿关闭此页面。", photos: "你的照片尚未保存：请重新添加。", choose: "请选择“继续”或“重新开始”。", dup: "此设备已发送过使用该电子邮箱的申请。如仍要发送，请再次点击“发送”。", photosBanner: "已计划添加 {n} 张照片：这些照片尚未保存，需要重新添加。" }
  }, DT = DR[lang], H = window.HGDraft || null, store = null;
  try { store = H ? H.create({ local: window.localStorage, session: window.sessionStorage, steps: IDS.length }) : null; } catch (e) { store = null; }
  var sid = "", sentHashes = [], pending = false, restoring = false, discarded = false, sending = false, dupAck = false, saveTimer = null;
  var banner = $("draft-banner"), statusEl = $("draft-status");
  function idx(box) { return [].slice.call(box.querySelectorAll("input")).filter(function (c) { return c.checked; }).map(function (c) { return +c.value; }); }
  function collect() {
    var d = {
      country: country.value, decls: [].slice.call(document.querySelectorAll(".required-check")).map(function (c) { return c.checked; }), types: idx(typesBox),
      hours: +$("pl-hours").value, days: +$("pl-days").value, stay: +$("pl-stay").value, cal: JSON.parse(JSON.stringify(cal)),
      langs: [].slice.call(langsBox.children).map(function (r) { var sl = r.querySelectorAll("select"); return [+sl[0].value, +sl[1].value]; }),
      lxOn: $("lx-on").checked, lxNote: $("lx-note").value, amen: idx($("amen")), trav: idx($("trav")),
      addr: $("addr").value, zip: $("zip").value, firstName: $("firstName").value, email: $("email").value, city: $("city").value, pv: $("pv").value, photos: phFiles.length, geo: geo ? geo.lat + "," + geo.lon : ""
    };
    TXT.forEach(function (id) { d["ta_" + id] = $("ta-" + id).value; });
    return d;
  }
  function setChecks(box, list) { [].slice.call(box.querySelectorAll("input")).forEach(function (c) { var on = list.indexOf(+c.value) >= 0; c.checked = on; c.parentNode.classList.toggle("on", on); }); }
  function setSel(el, n) { if (typeof n === "number" && n >= 0 && n < el.options.length) el.selectedIndex = n; }
  function apply(d) {
    var dc = legacyCountry(d.country); if (dc === "other" && ![].some.call(country.options, function (o) { return o.value === "other"; })) { var xo = document.createElement("option"); xo.value = "other"; xo.textContent = HC.name("other", lang); country.appendChild(xo); }
    if (dc && [].slice.call(country.options).some(function (o) { return o.value === dc; })) country.value = dc;
    sum();
    if (d.decls) [].slice.call(document.querySelectorAll(".required-check")).forEach(function (c) { c.checked = d.decls.length > 0 && d.decls.every(function (v) { return v === true; }); });
    if (d.types) setChecks(typesBox, d.types);
    setSel($("pl-hours"), d.hours); setSel($("pl-days"), d.days); setSel($("pl-stay"), d.stay);
    if (d.cal) { cal = {}; [Y0, Y0 + 1].forEach(function (y) { if (d.cal[y]) cal[y] = d.cal[y]; }); drawCal(); }
    TXT.forEach(function (id) { var v = d["ta_" + id]; if (typeof v === "string") { var ta = $("ta-" + id); ta.value = v; ta.dispatchEvent(new Event("input")); } });
    if (d.langs) { langsBox.innerHTML = ""; d.langs.forEach(function (r) { addLang(true); var sl = langsBox.lastChild.querySelectorAll("select"); setSel(sl[0], r[0]); setSel(sl[1], r[1]); }); }
    if (typeof d.lxOn === "boolean") $("lx-on").checked = d.lxOn;
    if (typeof d.lxNote === "string") $("lx-note").value = d.lxNote;
    if (d.amen) setChecks($("amen"), d.amen);
    if (d.trav) setChecks($("trav"), d.trav);
    ["addr", "zip", "firstName", "email", "city", "pv"].forEach(function (k) { if (typeof d[k] === "string") $(k).value = d[k]; });
    if (typeof d.geo === "string" && d.geo && hgmap) hgmap.set(d.geo);
    restoredPh = d.photos || 0; phCount();
  }
  function setStatus(ok) {
    statusEl.textContent = "";
    var s = document.createElement("span"); s.textContent = ok ? DT.saved : DT.fail; statusEl.appendChild(s);
    if (ok) { var b = document.createElement("button"); b.type = "button"; b.textContent = DT.clear; b.addEventListener("click", discard); statusEl.appendChild(b); }
  }
  function persist() {
    if (!store || pending || restoring || discarded || cur >= IDS.length) return;
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
    var data = collect();
    if (!H.isMeaningful({ step: cur, data: data }) && !sentHashes.length) { store.clear(); statusEl.textContent = ""; return; }
    if (!sid) sid = H.newSid();
    var r = store.save({ step: cur, sid: sid, sent: sentHashes, data: data }); sid = r.sid; setStatus(r.ok);
  }
  function sched() { if (!store || pending || restoring || discarded) return; if (saveTimer) clearTimeout(saveTimer); saveTimer = setTimeout(persist, 500); }
  function discard() { discarded = true; if (saveTimer) clearTimeout(saveTimer); if (store) store.clear(); window.location.reload(); }
  if (store) {
    ["input", "change", "click"].forEach(function (ev) { document.querySelector(".hgh-wrap").addEventListener(ev, sched); });
    window.addEventListener("pagehide", function () { if (saveTimer) persist(); });
    document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden" && saveTimer) persist(); });
    $("email").addEventListener("input", function () { dupAck = false; });
    var saved = store.load();
    if (saved && H.isMeaningful(saved)) {
      pending = true; sid = saved.sid; sentHashes = saved.sent;
      $("draft-title").textContent = DT.title;
      $("draft-text").textContent = DT.text.replace("{n}", saved.step + 1).replace("{t}", IDS.length);
      if (saved.data.photos) { var pn = $("draft-photos"); pn.textContent = DT.photosBanner.replace("{n}", saved.data.photos); pn.hidden = false; }
      $("draft-resume").textContent = DT.resume; $("draft-restart").textContent = DT.restart;
      $("draft-resume").addEventListener("click", function () {
        restoring = true; try { apply(saved.data); } finally { restoring = false; }
        pending = false; banner.hidden = true; show(saved.step); persist();
      });
      $("draft-restart").addEventListener("click", function () { store.clear(); sid = ""; sentHashes = []; pending = false; banner.hidden = true; $("error1").textContent = ""; });
      banner.hidden = false;
    }
  }

  function fallback(msg, name, mail) {
    $("doneMsg").textContent = T.doneFb + TO + "."; show(IDS.length);
    window.location.href = "mailto:" + TO + "?subject=" + encodeURIComponent("[Host & Go] Inscription hôte") + "&body=" + encodeURIComponent(msg + "\n\n--\n" + name + "\n" + mail);
  }

  /* ---------- Envoi via l'API Host & Go (actif seulement si HG_CONFIG.apiEnabled) ---------- */
  var CFG = window.HG_CONFIG || {}, CODES = ["tn", "ma", "dz", "fr", "de", "it", "es", "pt", "be", "nl", "ie", "other"], TIMEOUT = 15000, PH_TOTAL = 5 * 1024 * 1024, PH_ONE = 2 * 1024 * 1024;
  var AM = {
    fr: { ok: "Votre offre est enregistrée et en attente de vérification. Elle ne sera visible qu’après validation par notre équipe.", net: "Connexion impossible ou interrompue. Vos informations sont conservées : réessayez, aucune offre en double ne sera créée.", slow: "Le serveur met trop de temps à répondre. Réessayez dans un instant : aucune offre en double ne sera créée.", srv: "Le service est momentanément indisponible. Réessayez plus tard.", role: "Cette adresse e-mail est déjà utilisée comme voyageur. Utilisez une autre adresse pour proposer un accueil.", reg: "Cette adresse e-mail a déjà une offre hôte.", rate: "Trop de demandes. Patientez un peu avant de réessayer.", bad: "Le serveur a refusé certaines informations. Vérifiez le formulaire (code : {c}).", ph: "Offre enregistrée, mais {n} photo(s) n’ont pas pu être envoyées : {w}. Vous pouvez réessayer.", phType: "format non reconnu (JPG, PNG ou WebP réels uniquement)", phBig: "photo trop lourde (2 Mo maximum)", phTot: "taille totale dépassée (5 Mo)", phNet: "connexion interrompue", sending: "Envoi en cours…" },
    en: { ok: "Your offer is saved and awaiting review. It will only be visible after our team validates it.", net: "Connection failed or interrupted. Your details are kept: try again, no duplicate offer will be created.", slow: "The server is taking too long to answer. Try again in a moment: no duplicate offer will be created.", srv: "The service is temporarily unavailable. Please try again later.", role: "This e-mail address is already used as a traveller. Please use another address to offer hosting.", reg: "This e-mail address already has a host offer.", rate: "Too many requests. Please wait a little before trying again.", bad: "The server rejected some information. Please check the form (code: {c}).", ph: "Offer saved, but {n} photo(s) could not be uploaded: {w}. You can try again.", phType: "unrecognised format (real JPG, PNG or WebP only)", phBig: "photo too large (2 MB max)", phTot: "total size exceeded (5 MB)", phNet: "connection interrupted", sending: "Sending…" },
    es: { ok: "Su oferta se ha guardado y está pendiente de revisión. Solo será visible cuando nuestro equipo la valide.", net: "Conexión fallida o interrumpida. Sus datos se conservan: inténtelo de nuevo, no se creará ninguna oferta duplicada.", slow: "El servidor tarda demasiado en responder. Inténtelo de nuevo en un momento: no se creará ninguna oferta duplicada.", srv: "El servicio no está disponible momentáneamente. Inténtelo más tarde.", role: "Esta dirección de correo ya se utiliza como viajero. Utilice otra dirección para ofrecer acogida.", reg: "Esta dirección de correo ya tiene una oferta de acogida.", rate: "Demasiadas solicitudes. Espere un poco antes de volver a intentarlo.", bad: "El servidor ha rechazado algunos datos. Revise el formulario (código: {c}).", ph: "Oferta guardada, pero no se han podido subir {n} foto(s): {w}. Puede volver a intentarlo.", phType: "formato no reconocido (solo JPG, PNG o WebP reales)", phBig: "foto demasiado grande (2 MB como máximo)", phTot: "tamaño total superado (5 MB)", phNet: "conexión interrumpida", sending: "Enviando…" },
    pt: { ok: "A sua oferta foi guardada e aguarda validação. Só ficará visível depois de ser aprovada pela nossa equipa.", net: "A ligação falhou ou foi interrompida. Os seus dados foram guardados: tente novamente; não será criada uma oferta duplicada.", slow: "O servidor está a demorar demasiado a responder. Tente novamente dentro de instantes: não será criada uma oferta duplicada.", srv: "O serviço está temporariamente indisponível. Tente novamente mais tarde.", role: "Este endereço de e-mail já está a ser utilizado por um viajante. Utilize outro endereço para propor alojamento.", reg: "Este endereço de e-mail já tem uma oferta de acolhimento.", rate: "Demasiados pedidos. Aguarde um pouco antes de tentar novamente.", bad: "O servidor rejeitou algumas informações. Verifique o formulário (código: {c}).", ph: "Oferta guardada, mas não foi possível enviar {n} fotografia(s): {w}. Pode tentar novamente.", phType: "formato não reconhecido (apenas ficheiros JPG, PNG ou WebP válidos)", phBig: "fotografia demasiado grande (máximo de 2 MB)", phTot: "tamanho total excedido (5 MB)", phNet: "ligação interrompida", sending: "A enviar…" },
    ar: { ok: "تم حفظ عرضك وهو بانتظار المراجعة. لن يظهر إلا بعد موافقة فريقنا.", net: "تعذّر الاتصال أو انقطع. معلوماتك محفوظة: أعد المحاولة ولن يُنشأ عرض مكرر.", slow: "الخادم يتأخر في الرد. أعد المحاولة بعد قليل ولن يُنشأ عرض مكرر.", srv: "الخدمة غير متاحة مؤقتاً. حاول لاحقاً.", role: "هذا البريد مستخدم كمسافر. استخدم بريداً آخر لتقديم الاستضافة.", reg: "لهذا البريد عرض استضافة بالفعل.", rate: "طلبات كثيرة. انتظر قليلاً ثم أعد المحاولة.", bad: "رفض الخادم بعض المعلومات. راجع النموذج (الرمز: {c}).", ph: "تم حفظ العرض لكن تعذّر رفع {n} صورة: {w}. يمكنك إعادة المحاولة.", phType: "صيغة غير معروفة (JPG أو PNG أو WebP حقيقية فقط)", phBig: "الصورة كبيرة (2 ميغابايت كحد أقصى)", phTot: "تجاوز الحجم الإجمالي (5 ميغابايت)", phNet: "انقطع الاتصال", sending: "جارٍ الإرسال…" }, de: { ok: "Ihr Angebot wurde gespeichert und wartet auf Überprüfung. Es wird erst nach Freigabe durch unser Team sichtbar sein.", net: "Verbindung nicht möglich oder unterbrochen. Ihre Angaben sind gespeichert: Versuchen Sie es erneut. Es wird kein doppeltes Angebot erstellt.", slow: "Der Server benötigt zu lange für eine Antwort. Versuchen Sie es gleich noch einmal: Es wird kein doppeltes Angebot erstellt.", srv: "Der Dienst ist vorübergehend nicht verfügbar. Bitte versuchen Sie es später erneut.", role: "Diese E-Mail-Adresse wird bereits für ein Reisendenkonto verwendet. Verwenden Sie eine andere Adresse, um eine Unterkunft anzubieten.", reg: "Für diese E-Mail-Adresse besteht bereits ein Gastgeberangebot.", rate: "Zu viele Anfragen. Bitte warten Sie einen Moment, bevor Sie es erneut versuchen.", bad: "Der Server hat einige Angaben abgelehnt. Überprüfen Sie das Formular (Code: {c}).", ph: "Angebot gespeichert, aber {n} Foto(s) konnten nicht hochgeladen werden: {w}. Sie können es erneut versuchen.", phType: "Format nicht erkannt (nur echte JPG-, PNG- oder WebP-Dateien)", phBig: "Foto zu groß (maximal 2 MB)", phTot: "Gesamtgröße überschritten (5 MB)", phNet: "Verbindung unterbrochen", sending: "Upload läuft…" }, zh: { ok: "你的接待提议已保存，正在等待审核。只有经过我们团队验证后才会显示。", net: "连接失败或中断。你的信息仍然保留：请重试，不会创建重复的接待提议。", slow: "服务器响应时间过长。请稍后重试：不会创建重复的接待提议。", srv: "服务暂时不可用。请稍后重试。", role: "此电子邮箱地址已用于旅行者账户。请使用其他地址发布接待提议。", reg: "此电子邮箱地址已经有一份房东接待提议。", rate: "请求过于频繁。请稍等片刻再试。", bad: "服务器拒绝了部分信息。请检查表单（代码：{c}）。", ph: "接待提议已保存，但有 {n} 张照片无法上传：{w}。你可以重试。", phType: "无法识别的格式（仅支持真正的 JPG、PNG 或 WebP 文件）", phBig: "照片过大（最大 2 MB）", phTot: "超出总文件大小限制（5 MB）", phNet: "连接中断", sending: "正在发送……" }
  }[lang] || {};
  function sniff(u8) {
    if (u8.length > 3 && u8[0] === 0xFF && u8[1] === 0xD8 && u8[2] === 0xFF) return "image/jpeg";
    if (u8.length > 7 && u8[0] === 0x89 && u8[1] === 0x50 && u8[2] === 0x4E && u8[3] === 0x47 && u8[4] === 0x0D && u8[5] === 0x0A && u8[6] === 0x1A && u8[7] === 0x0A) return "image/png";
    if (u8.length > 11 && String.fromCharCode(u8[0], u8[1], u8[2], u8[3]) === "RIFF" && String.fromCharCode(u8[8], u8[9], u8[10], u8[11]) === "WEBP") return "image/webp";
    return "";
  }
  function api(path, opt) {
    var ctl = typeof AbortController === "function" ? new AbortController() : null, to = false, timer = ctl ? setTimeout(function () { to = true; ctl.abort(); }, TIMEOUT) : null;
    opt = opt || {}; opt.signal = ctl ? ctl.signal : undefined; opt.credentials = "omit";
    return fetch(String(CFG.api).replace(/\/$/, "") + path, opt)
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, body: j || {} }; }); })
      .catch(function () { return { status: 0, timeout: to, body: {} }; })
      .then(function (x) { if (timer) clearTimeout(timer); return x; });
  }
  function apiMsg(x) {
    var e = x.body && x.body.error;
    if (x.status === 0) return x.timeout ? AM.slow : AM.net;
    if (x.status === 409 && e === "role_conflict") return AM.role;
    if (x.status === 409) return AM.reg;
    if (x.status === 429) return AM.rate;
    if (x.status >= 500 || x.status === 404 || x.status === 403) return AM.srv;
    return AM.bad.replace("{c}", String(e || x.status).slice(0, 40));
  }
  function readHead(f) { return new Promise(function (ok) { try { var r = new FileReader(); r.onload = function () { ok(new Uint8Array(r.result)); }; r.onerror = function () { ok(null); }; r.readAsArrayBuffer(f.slice(0, 16)); } catch (e) { ok(null); } }); }
  function uploadPhotos(id, token) {
    var failed = 0, why = "", total = 0;
    var todo = phFiles.filter(function (e) { return !e.up; });
    return todo.reduce(function (chain, e) {
      return chain.then(function () {
        if (e.file.size > PH_ONE) { failed++; why = why || AM.phBig; return; }
        total += e.file.size; if (total > PH_TOTAL) { failed++; why = why || AM.phTot; return; }
        return readHead(e.file).then(function (h) {
          var mime = h ? sniff(h) : ""; if (!mime) { failed++; why = why || AM.phType; return; }
          return api("/offers/" + id + "/photos?cat=" + (+e.sel.value || 0), { method: "POST", headers: { "Content-Type": mime, "X-Edit-Token": token }, body: e.file }).then(function (x) {
            if (x.status === 201 || (x.status === 200 && x.body.ok)) e.up = true;
            else { failed++; why = why || (x.status === 0 ? AM.phNet : x.status === 415 || x.status === 400 ? AM.phType : x.status === 413 ? AM.phBig : apiMsg(x)); }
          });
        });
      });
    }, Promise.resolve()).then(function () { return { failed: failed, why: why }; });
  }
  /* Alerte e-mail à l'équipe pour chaque nouvelle offre (même circuit gratuit que le formulaire : Worker visa-chat -> Make). Sans adresse ni textes ; un échec ne bloque rien : l'offre reste dans la file de modération. */
  function notifyNew(id, name, mail, city, ci) {
    var text = ["[Host & Go — nouvelle offre à modérer]", "Offre : " + id, "Prénom : " + name, "Pays : " + (HC.name(country.value, "fr") || ci), "Ville : " + city, "Photos jointes : " + phFiles.length, "Langue de la page : " + lang, "À valider sur https://checkmyvisa.org/hostgo-admin.html"].join("\n");
    try { (window.CMV_TS ? window.CMV_TS.fetch : function (u, o) { return fetch(u, o); })(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: name, email: mail, subject: SUBJECT, message: text, consent: true, hp: "" }), credentials: "omit", keepalive: true }).catch(function () { /* ignoré */ }); } catch (e) { /* ignoré */ }
  }
  function apiSubmit(name, mail, city, btn) {
    var tx = function (id) { return $("ta-" + id).value.trim(); }, ci = country.value;
    var body = { sid: sid, consent: true, hp: $("hp").value || "", lang: lang, email: mail, firstName: name, city: city, country: ci, addr: $("addr").value.trim(), zip: $("zip").value.trim(), pv: $("pv").value.trim(), geo: geo || undefined,
      types: idx(typesBox), hours: +$("pl-hours").value, days: +$("pl-days").value, stay: +$("pl-stay").value, cal: cal,
      langs: [].slice.call(langsBox.children).map(function (r) { var sl = r.querySelectorAll("select"); return [+sl[0].value, +sl[1].value]; }), lxOn: $("lx-on").checked, amen: idx($("amen")), trav: idx($("trav")),
      texts: { place: tx("st2"), stay: tx("ac"), help: tx("st3"), culture: tx("cx"), intro: tx("st4"), info: tx("oi") } };
    $("error2").textContent = AM.sending;
    function end() { btn.disabled = false; sending = false; }
    return api("/offers", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).then(function (x) {
      if (!(x.status === 200 || x.status === 201) || !x.body.ok || !x.body.id || !x.body.editToken) {
        end(); $("error2").textContent = apiMsg(x);
        /* Champ refusé par le serveur : on ramène l'hôte à l'étape concernée, avec le message de cette étape. */
        var to = { bad_address: "ad", bad_country: "st1", bad_categories: "ty", bad_text_place: "st2", bad_text_stay: "ac", bad_text_help: "st3", bad_text_culture: "cx", bad_text_intro: "st4" }[x.body && x.body.error];
        if (to && IDS.indexOf(to) >= 0) { var msg = $("error2").textContent, eb = $(to === "st1" ? "error1" : "err-" + to); $("error2").textContent = ""; show(IDS.indexOf(to)); if (validators[to] && validators[to]() && eb) eb.textContent = msg; }
        return;
      }
      /* Le serveur a validé et enregistré l'offre (statut « en attente ») : on mémorise le jeton de gestion pour cette session seulement. */
      try { sessionStorage.setItem("hg_manage", JSON.stringify({ id: x.body.id, token: x.body.editToken })); } catch (e) { /* ignoré */ }
      try { if (H) H.setRole(localStorage, mail, "host"); } catch (e) { /* ignoré */ }
      if (!x.body.duplicate) notifyNew(x.body.id, name, mail, city, ci);
      return uploadPhotos(x.body.id, x.body.editToken).then(function (p) {
        end();
        if (p.failed) { $("error2").textContent = AM.ph.replace("{n}", p.failed).replace("{w}", p.why); return; }
        if (store) { store.rememberSent(mail); store.clear(); discarded = true; sentHashes = []; statusEl.textContent = ""; }
        $("error2").textContent = ""; $("roleNotice").textContent = ""; $("doneMsg").textContent = AM.ok; show(IDS.length);
      });
    });
  }
  $("finish").addEventListener("click", function () {
    if (sending) return;
    var name = $("firstName").value.trim(), mail = $("email").value.trim(), city = $("city").value.trim(), okMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail);
    if (!name || !city || !okMail) return err("error2", T.eFields, !name ? $("firstName") : !okMail ? $("email") : $("city"));
    if (!$("terms").checked) return err("error2", T.eTerms, $("terms"));
    if (!CFG.apiEnabled && store && store.wasSent(mail) && !dupAck) { dupAck = true; return err("error2", DT.dup); }
    /* Toutes les étapes sont revérifiées avant l'envoi : après la reprise d'un brouillon, l'adresse (gardée pour la session seulement) peut manquer. */
    for (var vi = 0; vi < LAST; vi++) { var vf = validators[IDS[vi]]; if (vf && !vf()) { show(vi); vf(); return; } }
    $("error2").textContent = "";
    if (!sid) sid = H ? H.newSid() : "";
    if (CFG.apiEnabled && H) { var b0 = $("finish"); b0.disabled = true; sending = true; persist(); return apiSubmit(name, mail, city, b0); }
    var types = [].slice.call(typesBox.querySelectorAll("input:checked")).map(function (c) { return TYPES_FR[+c.value]; }).join(", ");
    var lines = ["[Host & Go — inscription hôte]", "Pays d'accueil : " + HC.name(country.value, "fr"), "Ville : " + city, "Déclarations : 6/6 confirmées", "E-mails d'information : " + ($("marketing").checked ? "oui" : "non"), "Langue de la page : " + lang, "Réf. demande : " + (sid || "n/a"), "",
      "TYPES D'AIDE : " + types, "HEURES : " + HOURS_FR[+$("pl-hours").value], "JOURS : " + DAYS_FR[+$("pl-days").value], "SÉJOUR MINIMUM : " + STAYS_FR[+$("pl-stay").value],
      "DISPONIBILITÉS : " + (calText() || "non précisées"), "LANGUES : " + (langText() || "non précisées") + " | Échange linguistique : " + ($("lx-on").checked ? "oui" : "non") + ($("lx-note").value.trim() ? " | " + $("lx-note").value.trim() : ""),
      "ÉQUIPEMENTS : " + (picked("amen", AMEN_FR) || "aucun"), "VOYAGEURS ACCEPTÉS : " + (picked("trav", TRAV_FR) || "non précisé"), "ADRESSE : " + $("addr").value.trim() + ($("zip").value.trim() ? ", " + $("zip").value.trim() : ""), "POSITION SUR LA CARTE : " + (geoText() || "non indiquée"), "",
      "LIEU D'ACCUEIL :", $("ta-st2").value.trim(), "", "HÉBERGEMENT :", $("ta-ac").value.trim(), "", "AIDE SOUHAITÉE :", $("ta-st3").value.trim(), "", "ÉCHANGE CULTUREL :", $("ta-cx").value.trim(), "", "PRÉSENTATION :", $("ta-st4").value.trim()];
    if ($("ta-oi").value.trim()) lines.push("", "INFOS UTILES :", $("ta-oi").value.trim());
    if (phFiles.length) lines.push("", "PHOTOS : " + phFiles.length + " préparée(s) sur l'appareil (non transmises) — catégories : " + phFiles.map(function (e) { return e.sel.value === "0" ? "non précisée" : LABELS_PH[+e.sel.value]; }).join(", "));
    if ($("pv").value.trim()) lines.push("", "NOTE PRIVÉE POUR L'ÉQUIPE :", $("pv").value.trim());
    var msg = lines.join("\n");
    var btn = $("finish"); btn.disabled = true; sending = true;
    /* Le Worker garde 3000 caractères par message : au-delà, la demande part en plusieurs messages (suite 2/2…). */
    var parts = [], cur2 = [], size = 0;
    lines.forEach(function (ln) { if (size + ln.length + 1 > 2800 && cur2.length) { parts.push(cur2); cur2 = []; size = 0; } cur2.push(ln); size += ln.length + 1; });
    parts.push(cur2);
    var texts = parts.map(function (p, i) { return (i ? "[Host & Go — suite " + (i + 1) + "/" + parts.length + " — " + mail + " — " + (sid || "n/a") + "]\n" : "") + p.join("\n"); });
    function post(text) {
      var ctl = typeof AbortController === "function" ? new AbortController() : null, timer = ctl ? setTimeout(function () { ctl.abort(); }, 12000) : null;
      return (window.CMV_TS?window.CMV_TS.fetch:function(u,o){return fetch(u,o)})(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: name, email: mail, subject: SUBJECT, message: text, consent: true, hp: $("hp").value || "" }), signal: ctl ? ctl.signal : undefined, credentials: "omit" })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return r.ok && j.ok; }); })
        .catch(function () { return false; })
        .then(function (ok) { if (timer) clearTimeout(timer); return ok; });
    }
    /* Nouvel essai : les parties déjà acceptées par le serveur (même texte) ne sont pas renvoyées. */
    var todo = H ? H.planParts(texts, sentHashes) : texts.map(function (t, i) { return i; });
    todo.reduce(function (chain, i) { return chain.then(function (ok) { return ok ? post(texts[i]).then(function (r) { if (r && H) { sentHashes[i] = H.hash(texts[i]); persist(); } return r; }) : false; }); }, Promise.resolve(true))
      .then(function (sent) {
        btn.disabled = false; sending = false;
        if (sent && store) { store.rememberSent(mail); store.clear(); discarded = true; sentHashes = []; statusEl.textContent = ""; }
        var other = false; try { other = !!H && H.getRole(localStorage, mail) === "traveler"; if (sent && !other && H) H.setRole(localStorage, mail, "host"); } catch (e) { /* stockage indisponible */ }
        $("roleNotice").textContent = other ? T.roleNotice : "";
        if (sent) { $("doneMsg").textContent = T.doneOk; if (window.hgClearDraft) window.hgClearDraft(); show(IDS.length); } else fallback(msg, name, mail);
      });
  });

  /* Brouillon le temps de l'onglet (changement de langue = rechargement) : champs simples seulement, effacé à l'envoi */
  (function () {
    var KEY = "hg_draft_hote", SEL = "input[id]:not([type=file]):not([type=checkbox]):not([type=radio]):not([type=hidden]), textarea[id], select[id]";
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
