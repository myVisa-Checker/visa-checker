/* Host & Go : consultation des offres (FR/EN/AR). Lit l'API du Worker « visa-hostgo » (worker/hostgo-worker.js).
   Tant que ce Worker n'est pas déployé, la page l'indique clairement ; rien n'est simulé. Tout texte d'offre est inséré avec textContent. */
(function () {
  "use strict";
  var lang = (window.SI && SI.lang) || document.documentElement.lang || "fr";
  if (["fr", "en", "es", "ar", "pt", "de", "zh"].indexOf(lang) < 0) lang = "fr";
  var API = String((window.HG_CONFIG && window.HG_CONFIG.api) || "https://hostgo.rabehfly.workers.dev/hg").replace(/\/$/, "");
  var CATS = ["family", "farm", "garden", "guesthouse", "exchange", "pets"];
  var REASONS = ["spam", "fake", "unsafe", "inappropriate", "scam", "other"];
  var L = {
    fr: {
      backHome: "Retour à Host & Go", fPriv: "Confidentialité", fTerms: "Conditions", eyebrow: "OFFRES D’ACCUEIL", title: "Trouver une offre d’accueil", lead: "Seules les offres relues par notre équipe sont affichées.",
      any: "Tous", reset: "Réinitialiser les filtres", more: "Voir plus d’offres", back: "← Retour aux offres", country: "Pays", cat: "Catégorie", stay: "Séjour", lang: "Langue", trav: "Voyageurs", filters: "Filtres",
      loading: "Chargement…", none: "Aucune offre ne correspond à ces filtres.", count: "{n} offre(s)", closed: "Les offres ne sont pas encore ouvertes. Revenez bientôt : aucune offre n’est publiée pour le moment.", err: "Chargement impossible. Réessayez dans un instant.",
      photoAlt: "Photo du lieu d’accueil", view: "Voir l’offre", contact: "Voir les coordonnées", report: "Signaler cette offre", from: "Proposé par {n}", notFound: "Cette offre n’est plus disponible.",
      sec: { place: "Le lieu", stay: "L’hébergement", help: "L’aide attendue", culture: "Culture et échanges", intro: "Présentation", info: "Autres informations" }, cal: "Disponibilités",
      free: "Il vous reste {n} contact(s) gratuit(s).", contactIs: "Contact de {n} :", unlockText: "Vous avez utilisé vos contacts gratuits. Si l’équipe Host & Go vous a remis un code d’accès, saisissez-le ici.", unlockLabel: "Code d’accès", unlockGo: "Débloquer",
      badCode: "Code invalide ou déjà utilisé.", unlocked: "Accès illimité activé jusqu’au {d}.", reasonL: "Motif du signalement", noteL: "Précisions (facultatif)", reportGo: "Envoyer le signalement", reported: "Merci. Votre signalement a été transmis à l’équipe.", rate: "Trop de demandes. Réessayez plus tard.",
      reasons: { spam: "Publicité ou spam", fake: "Fausse annonce", unsafe: "Danger ou insécurité", inappropriate: "Contenu inapproprié", scam: "Arnaque ou demande d’argent", other: "Autre" },
      cats: { family: "Vie en famille", farm: "Fermes et agriculture", garden: "Jardinage", guesthouse: "Maisons d’hôtes", exchange: "Échange culturel", pets: "Animaux et gardiennage" },
      countries: ["Tunisie", "Maroc", "Algérie", "France", "Allemagne", "Italie", "Espagne", "Portugal", "Belgique", "Pays-Bas", "Irlande", "Autre"],
      stays: ["Aucun minimum", "1 semaine ou moins", "Au moins 1 semaine", "Au moins 2 semaines", "Au moins 3 semaines", "Au moins 1 mois"], stayF: ["Tous les séjours", "Séjour d’1 semaine maximum", "Séjour de 2 semaines maximum", "Séjour de 3 semaines maximum"],
      langs: ["Arabe", "Français", "Anglais", "Allemand", "Italien", "Espagnol", "Portugais", "Turc", "Russe", "Autre"], travs: ["Nomades numériques", "Familles", "Campeurs / camping-cars", "Voyageurs avec animaux"],
      months: ["Janv.", "Févr.", "Mars", "Avr.", "Mai", "Juin", "Juil.", "Août", "Sept.", "Oct.", "Nov.", "Déc."], states: ["", "Voyageurs recherchés", "Disponibilité partielle", "Pas de disponibilité"],
      mTitle: "Votre compatibilité", mOnly: "Afficher seulement les offres compatibles", mCount: "{n} offre(s) compatible(s) sur {t}", mNote: "Compatibilité calculée sur votre appareil à partir de votre profil voyageur. Rien n’est envoyé sans votre accord. Les offres sont classées par compatibilité.", mClear: "Effacer mon profil", mNone: "Pour voir votre compatibilité avec chaque offre, ", mNoneLink: "remplissez votre profil voyageur", mScore: "{n} % compatible", mLow: "Peu compatible", mCheck: "À vérifier :", mr: {"dest":"Destination souhaitée","langGood":"Langue commune (courante ou plus)","langOk":"Langue commune","dur":"Durée compatible","type":"Type d’accueil adapté","pets":"Animaux acceptés","family":"Familles bienvenues","remote":"Télétravail possible","typeLow":"Type d’accueil peu lié à votre objectif","smoker":"Fumeur : l’hôte n’a pas indiqué accepter les fumeurs","remoteLim":"Télétravail : internet limité","remoteUnk":"Télétravail : internet non précisé","country":"Autre pays que celui souhaité","noLang":"Aucune langue commune","shortStay":"Séjour plus court que le minimum de l’hôte","noPets":"Animaux non acceptés par l’hôte","noKids":"Familles non indiquées par l’hôte"}
    },
    en: {
      backHome: "Back to Host & Go", fPriv: "Privacy", fTerms: "Terms", eyebrow: "HOSTING OFFERS", title: "Find a hosting offer", lead: "Only offers reviewed by our team are shown.",
      any: "All", reset: "Reset filters", more: "Show more offers", back: "← Back to offers", country: "Country", cat: "Category", stay: "Stay", lang: "Language", trav: "Travellers", filters: "Filters",
      loading: "Loading…", none: "No offer matches these filters.", count: "{n} offer(s)", closed: "Offers are not open yet. Please come back soon: no offer is published at the moment.", err: "Could not load. Please try again in a moment.",
      photoAlt: "Photo of the hosting place", view: "View offer", contact: "Show contact details", report: "Report this offer", from: "Offered by {n}", notFound: "This offer is no longer available.",
      sec: { place: "The place", stay: "The accommodation", help: "Help expected", culture: "Culture and exchange", intro: "Introduction", info: "Other information" }, cal: "Availability",
      free: "You have {n} free contact(s) left.", contactIs: "Contact for {n}:", unlockText: "You have used your free contacts. If the Host & Go team gave you an access code, enter it here.", unlockLabel: "Access code", unlockGo: "Unlock",
      badCode: "Invalid or already used code.", unlocked: "Unlimited access enabled until {d}.", reasonL: "Reason for the report", noteL: "Details (optional)", reportGo: "Send report", reported: "Thank you. Your report has been sent to the team.", rate: "Too many requests. Please try later.",
      reasons: { spam: "Advertising or spam", fake: "Fake listing", unsafe: "Danger or safety concern", inappropriate: "Inappropriate content", scam: "Scam or request for money", other: "Other" },
      cats: { family: "Family life", farm: "Farms & agriculture", garden: "Gardening", guesthouse: "Guesthouses", exchange: "Cultural exchange", pets: "Pets & house-sitting" },
      countries: ["Tunisia", "Morocco", "Algeria", "France", "Germany", "Italy", "Spain", "Portugal", "Belgium", "Netherlands", "Ireland", "Other"],
      stays: ["No minimum", "1 week or less", "At least 1 week", "At least 2 weeks", "At least 3 weeks", "At least 1 month"], stayF: ["Any stay", "Stay of 1 week at most", "Stay of 2 weeks at most", "Stay of 3 weeks at most"],
      langs: ["Arabic", "French", "English", "German", "Italian", "Spanish", "Portuguese", "Turkish", "Russian", "Other"], travs: ["Digital nomads", "Families", "Campers/motorhomes", "Travelling with pets"],
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], states: ["", "Travellers needed", "Partial availability", "No availability"],
      mTitle: "Your match", mOnly: "Show compatible offers only", mCount: "{n} compatible offer(s) out of {t}", mNote: "Compatibility is calculated on your device from your traveller profile. Nothing is sent without your consent. Offers are ranked by compatibility.", mClear: "Clear my profile", mNone: "To see how well you match each offer, ", mNoneLink: "fill in your traveller profile", mScore: "{n}% match", mLow: "Low match", mCheck: "To check:", mr: {"dest":"Destination you wanted","langGood":"Shared language (fluent or better)","langOk":"Shared language","dur":"Compatible length of stay","type":"Suitable type of hosting","pets":"Pets welcome","family":"Families welcome","remote":"Remote work possible","typeLow":"Hosting type not closely linked to your goal","smoker":"Smoker: the host has not said smokers are welcome","remoteLim":"Remote work: limited internet","remoteUnk":"Remote work: internet not specified","country":"Different country from the one you wanted","noLang":"No shared language","shortStay":"Stay shorter than the host’s minimum","noPets":"Pets not accepted by the host","noKids":"Host has not said families are welcome"}
    },
    es: {
      backHome: "Volver a Host & Go", fPriv: "Privacidad", fTerms: "Condiciones", eyebrow: "OFERTAS DE ACOGIDA", title: "Encuentre una oferta de acogida", lead: "Solo se muestran las ofertas revisadas por nuestro equipo.",
      any: "Todos", reset: "Borrar los filtros", more: "Ver más ofertas", back: "← Volver a las ofertas", country: "País", cat: "Categoría", stay: "Estancia", lang: "Idioma", trav: "Viajeros", filters: "Filtros",
      loading: "Cargando…", none: "Ninguna oferta coincide con estos filtros.", count: "{n} oferta(s)", closed: "Las ofertas todavía no están abiertas. Vuelva pronto: por ahora no se ha publicado ninguna oferta.", err: "No se ha podido cargar. Inténtelo de nuevo en un momento.",
      photoAlt: "Foto del lugar de acogida", view: "Ver la oferta", contact: "Mostrar los datos de contacto", report: "Denunciar esta oferta", from: "Ofrecida por {n}", notFound: "Esta oferta ya no está disponible.",
      sec: { place: "El lugar", stay: "El alojamiento", help: "Ayuda esperada", culture: "Cultura e intercambio", intro: "Presentación", info: "Otra información" }, cal: "Disponibilidad",
      free: "Le quedan {n} contacto(s) gratuito(s).", contactIs: "Contacto de {n}:", unlockText: "Ha usado sus contactos gratuitos. Si el equipo de Host & Go le ha dado un código de acceso, introdúzcalo aquí.", unlockLabel: "Código de acceso", unlockGo: "Desbloquear",
      badCode: "Código no válido o ya utilizado.", unlocked: "Acceso ilimitado activado hasta el {d}.", reasonL: "Motivo de la denuncia", noteL: "Detalles (opcional)", reportGo: "Enviar la denuncia", reported: "Gracias. Su denuncia se ha enviado al equipo.", rate: "Demasiadas solicitudes. Inténtelo más tarde.",
      reasons: { spam: "Publicidad o spam", fake: "Anuncio falso", unsafe: "Peligro o problema de seguridad", inappropriate: "Contenido inapropiado", scam: "Estafa o petición de dinero", other: "Otro" },
      cats: { family: "Vida en familia", farm: "Granjas y agricultura", garden: "Jardinería", guesthouse: "Casas de huéspedes", exchange: "Intercambio cultural", pets: "Animales y cuidado del hogar" },
      countries: ["Túnez", "Marruecos", "Argelia", "Francia", "Alemania", "Italia", "España", "Portugal", "Bélgica", "Países Bajos", "Irlanda", "Otro"],
      stays: ["Sin mínimo", "1 semana o menos", "Al menos 1 semana", "Al menos 2 semanas", "Al menos 3 semanas", "Al menos 1 mes"], stayF: ["Cualquier estancia", "Estancia de 1 semana como máximo", "Estancia de 2 semanas como máximo", "Estancia de 3 semanas como máximo"],
      langs: ["Árabe", "Francés", "Inglés", "Alemán", "Italiano", "Español", "Portugués", "Turco", "Ruso", "Otro"], travs: ["Nómadas digitales", "Familias", "Campistas/autocaravanas", "Viajan con animales"],
      months: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"], states: ["", "Se buscan viajeros", "Disponibilidad parcial", "Sin disponibilidad"],
      mTitle: "Su compatibilidad", mOnly: "Mostrar solo las ofertas compatibles", mCount: "{n} oferta(s) compatible(s) de {t}", mNote: "La compatibilidad se calcula en su dispositivo a partir de su perfil de viajero. No se envía nada sin su consentimiento. Las ofertas se ordenan por compatibilidad.", mClear: "Borrar mi perfil", mNone: "Para ver su compatibilidad con cada oferta, ", mNoneLink: "complete su perfil de viajero", mScore: "{n} % compatible", mLow: "Poco compatible", mCheck: "A comprobar:", mr: {"dest":"Destino deseado","langGood":"Idioma común (fluido o superior)","langOk":"Idioma común","dur":"Duración compatible","type":"Tipo de acogida adecuado","pets":"Animales aceptados","family":"Familias bienvenidas","remote":"Teletrabajo posible","typeLow":"Tipo de acogida poco relacionado con su objetivo","smoker":"Fumador: el anfitrión no ha indicado que acepte fumadores","remoteLim":"Teletrabajo: internet limitado","remoteUnk":"Teletrabajo: internet sin especificar","country":"País distinto del deseado","noLang":"Ningún idioma común","shortStay":"Estancia más corta que el mínimo del anfitrión","noPets":"Animales no aceptados por el anfitrión","noKids":"El anfitrión no ha indicado que acepte familias"}
    },
    pt: {
      backHome: "Voltar ao Host & Go", fPriv: "Privacidade", fTerms: "Condições", eyebrow: "OFERTAS DE ACOLHIMENTO", title: "Encontrar uma oferta de acolhimento", lead: "São apresentadas apenas as ofertas analisadas pela nossa equipa.",
      any: "Todas", reset: "Limpar filtros", more: "Ver mais ofertas", back: "← Voltar às ofertas", country: "País", cat: "Categoria", stay: "Estadia", lang: "Idioma", trav: "Viajantes", filters: "Filtros",
      loading: "A carregar…", none: "Não existem ofertas que correspondam a estes filtros.", count: "{n} oferta(s)", closed: "As ofertas ainda não estão disponíveis. Volte em breve: não existe nenhuma oferta publicada neste momento.", err: "Não foi possível carregar. Tente novamente dentro de instantes.",
      photoAlt: "Fotografia do local de acolhimento", view: "Ver oferta", contact: "Ver dados de contacto", report: "Denunciar esta oferta", from: "Proposta por {n}", notFound: "Esta oferta já não está disponível.",
      sec: { place: "O local", stay: "O alojamento", help: "Ajuda pretendida", culture: "Cultura e intercâmbio", intro: "Apresentação", info: "Outras informações" }, cal: "Disponibilidade",
      free: "Ainda tem {n} contacto(s) gratuito(s).", contactIs: "Contacto de {n}:", unlockText: "Já utilizou os seus contactos gratuitos. Se a equipa Host & Go lhe forneceu um código de acesso, introduza-o aqui.", unlockLabel: "Código de acesso", unlockGo: "Desbloquear",
      badCode: "Código inválido ou já utilizado.", unlocked: "Acesso ilimitado ativado até {d}.", reasonL: "Motivo da denúncia", noteL: "Detalhes (opcional)", reportGo: "Enviar denúncia", reported: "Obrigado. A sua denúncia foi enviada à equipa.", rate: "Demasiados pedidos. Tente novamente mais tarde.",
      reasons: { spam: "Publicidade ou spam", fake: "Anúncio falso", unsafe: "Perigo ou falta de segurança", inappropriate: "Conteúdo impróprio", scam: "Burla ou pedido de dinheiro", other: "Outro" },
      cats: { family: "Vida em família", farm: "Quintas e agricultura", garden: "Jardinagem", guesthouse: "Casas de hóspedes", exchange: "Intercâmbio cultural", pets: "Animais e cuidado da casa" },
      countries: ["Tunísia", "Marrocos", "Argélia", "França", "Alemanha", "Itália", "Espanha", "Portugal", "Bélgica", "Países Baixos", "Irlanda", "Outro"],
      stays: ["Sem duração mínima", "1 semana ou menos", "Pelo menos 1 semana", "Pelo menos 2 semanas", "Pelo menos 3 semanas", "Pelo menos 1 mês"], stayF: ["Todas as estadias", "Estadia até 1 semana", "Estadia até 2 semanas", "Estadia até 3 semanas"],
      langs: ["Árabe", "Francês", "Inglês", "Alemão", "Italiano", "Espanhol", "Português", "Turco", "Russo", "Outro"], travs: ["Nómadas digitais", "Famílias", "Campistas / autocaravanas", "Viajantes com animais"],
      months: ["Jan.", "Fev.", "Mar.", "Abr.", "Mai.", "Jun.", "Jul.", "Ago.", "Set.", "Out.", "Nov.", "Dez."], states: ["", "Procura-se viajantes", "Disponibilidade parcial", "Sem disponibilidade"],
      mTitle: "A sua compatibilidade", mOnly: "Mostrar apenas as ofertas compatíveis", mCount: "{n} oferta(s) compatível(eis) de {t}", mNote: "A compatibilidade é calculada no seu dispositivo a partir do seu perfil de viajante. Nada é enviado sem o seu consentimento. As ofertas são ordenadas por compatibilidade.", mClear: "Apagar o meu perfil", mNone: "Para ver a sua compatibilidade com cada oferta, ", mNoneLink: "preencha o seu perfil de viajante", mScore: "{n} % compatível", mLow: "Pouco compatível", mCheck: "A verificar:", mr: {"dest":"Destino pretendido","langGood":"Idioma comum (fluente ou superior)","langOk":"Idioma comum","dur":"Duração compatível","type":"Tipo de acolhimento adequado","pets":"Animais aceites","family":"Famílias bem-vindas","remote":"Teletrabalho possível","typeLow":"Tipo de acolhimento pouco ligado ao seu objetivo","smoker":"Fumador: o anfitrião não indicou que aceita fumadores","remoteLim":"Teletrabalho: internet limitada","remoteUnk":"Teletrabalho: internet não especificada","country":"País diferente do pretendido","noLang":"Nenhum idioma comum","shortStay":"Estadia mais curta do que o mínimo do anfitrião","noPets":"Animais não aceites pelo anfitrião","noKids":"O anfitrião não indicou que aceita famílias"}
    },
    ar: {
      backHome: "العودة إلى Host & Go", fPriv: "الخصوصية", fTerms: "الشروط", eyebrow: "عروض الاستضافة", title: "ابحث عن عرض استضافة", lead: "تُعرض فقط العروض التي راجعها فريقنا.",
      any: "الكل", reset: "إعادة ضبط المرشحات", more: "عرض المزيد", back: "← العودة إلى العروض", country: "البلد", cat: "الفئة", stay: "مدة الإقامة", lang: "اللغة", trav: "المسافرون", filters: "المرشحات",
      loading: "جارٍ التحميل…", none: "لا يوجد عرض يطابق هذه المرشحات.", count: "{n} عرض", closed: "العروض غير مفتوحة بعد. عد قريباً: لا يوجد أي عرض منشور حالياً.", err: "تعذّر التحميل. حاول مجدداً بعد قليل.",
      photoAlt: "صورة مكان الاستضافة", view: "عرض التفاصيل", contact: "إظهار بيانات الاتصال", report: "الإبلاغ عن هذا العرض", from: "مقدَّم من {n}", notFound: "هذا العرض لم يعد متاحاً.",
      sec: { place: "المكان", stay: "الإقامة", help: "المساعدة المنتظرة", culture: "الثقافة والتبادل", intro: "تعريف", info: "معلومات أخرى" }, cal: "فترات التوفر",
      free: "بقي لديك {n} اتصال مجاني.", contactIs: "بيانات اتصال {n}:", unlockText: "استنفدت الاتصالات المجانية. إذا أعطاك فريق Host & Go رمز دخول فأدخله هنا.", unlockLabel: "رمز الدخول", unlockGo: "فتح الوصول",
      badCode: "الرمز غير صالح أو سبق استخدامه.", unlocked: "تم تفعيل الوصول غير المحدود حتى {d}.", reasonL: "سبب الإبلاغ", noteL: "تفاصيل (اختياري)", reportGo: "إرسال البلاغ", reported: "شكراً. تم إرسال بلاغك إلى الفريق.", rate: "طلبات كثيرة. حاول لاحقاً.",
      reasons: { spam: "إعلان أو بريد مزعج", fake: "إعلان مزيّف", unsafe: "خطر أو عدم أمان", inappropriate: "محتوى غير لائق", scam: "احتيال أو طلب مال", other: "أخرى" },
      cats: { family: "الحياة العائلية", farm: "المزارع والفلاحة", garden: "البستنة", guesthouse: "دور الضيافة", exchange: "التبادل الثقافي", pets: "الحيوانات وحراسة المنازل" },
      countries: ["تونس", "المغرب", "الجزائر", "فرنسا", "ألمانيا", "إيطاليا", "إسبانيا", "البرتغال", "بلجيكا", "هولندا", "إيرلندا", "أخرى"],
      stays: ["بلا حد أدنى", "أسبوع أو أقل", "أسبوع على الأقل", "أسبوعان على الأقل", "3 أسابيع على الأقل", "شهر على الأقل"], stayF: ["أي مدة", "إقامة أسبوع كحد أقصى", "إقامة أسبوعان كحد أقصى", "إقامة 3 أسابيع كحد أقصى"],
      langs: ["العربية", "الفرنسية", "الإنجليزية", "الألمانية", "الإيطالية", "الإسبانية", "البرتغالية", "التركية", "الروسية", "أخرى"], travs: ["الرحّالة الرقميون", "العائلات", "المخيّمون / المنازل المتنقلة", "مسافرون مع حيواناتهم"],
      months: ["جانفي", "فيفري", "مارس", "أفريل", "ماي", "جوان", "جويلية", "أوت", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"], states: ["", "المسافرون مطلوبون", "توفر جزئي", "لا يوجد توفر"],
      mTitle: "توافقك", mOnly: "عرض العروض المتوافقة فقط", mCount: "{n} عرض متوافق من أصل {t}", mNote: "يُحسب التوافق على جهازك انطلاقًا من ملفك كمسافر. لا يُرسل أي شيء دون موافقتك. تُرتَّب العروض حسب التوافق.", mClear: "مسح ملفي", mNone: "لمعرفة مدى توافقك مع كل عرض، ", mNoneLink: "املأ ملفك كمسافر", mScore: "توافق {n}%", mLow: "توافق ضعيف", mCheck: "للتحقق:", mr: {"dest":"الوجهة المرغوبة","langGood":"لغة مشتركة (بطلاقة أو أكثر)","langOk":"لغة مشتركة","dur":"مدة إقامة مناسبة","type":"نوع استقبال مناسب","pets":"الحيوانات مقبولة","family":"العائلات مرحّب بها","remote":"العمل عن بُعد ممكن","typeLow":"نوع الاستقبال قليل الصلة بهدفك","smoker":"مدخّن: لم يذكر المضيف أنه يقبل المدخنين","remoteLim":"العمل عن بُعد: إنترنت محدود","remoteUnk":"العمل عن بُعد: الإنترنت غير محدد","country":"بلد مختلف عن المرغوب","noLang":"لا توجد لغة مشتركة","shortStay":"إقامة أقصر من الحد الأدنى للمضيف","noPets":"المضيف لا يقبل الحيوانات","noKids":"لم يذكر المضيف أنه يرحّب بالعائلات"}
    }, de: {
      backHome: "Zurück zu Host & Go", fPriv: "Datenschutz", fTerms: "Bedingungen", eyebrow: "UNTERKUNFTSANGEBOTE", title: "Ein Unterkunftsangebot finden", lead: "Angezeigt werden nur Angebote, die von unserem Team geprüft wurden.",
      any: "Alle", reset: "Filter zurücksetzen", more: "Weitere Angebote anzeigen", back: "← Zurück zu den Angeboten", country: "Land", cat: "Kategorie", stay: "Aufenthalt", lang: "Sprache", trav: "Reisende", filters: "Filter",
      loading: "Wird geladen…", none: "Kein Angebot entspricht diesen Filtern.", count: "{n} Angebot(e)", closed: "Die Angebote sind noch nicht freigeschaltet. Schauen Sie bald wieder vorbei: Derzeit ist noch kein Angebot veröffentlicht.", err: "Laden nicht möglich. Bitte versuchen Sie es gleich noch einmal.",
      photoAlt: "Foto der Unterkunft", view: "Angebot ansehen", contact: "Kontaktdaten anzeigen", report: "Dieses Angebot melden", from: "Angeboten von {n}", notFound: "Dieses Angebot ist nicht mehr verfügbar.",
      sec: { place: "Der Ort", stay: "Die Unterkunft", help: "Erwartete Mithilfe", culture: "Kultur und Austausch", intro: "Vorstellung", info: "Weitere Informationen" }, cal: "Verfügbarkeiten",
      free: "Sie haben noch {n} kostenlose Kontaktaufnahme(n).", contactIs: "Kontaktaufnahme mit {n}:", unlockText: "Sie haben Ihre kostenlosen Kontaktaufnahmen aufgebraucht. Wenn Ihnen das Host & Go-Team einen Zugangscode mitgeteilt hat, geben Sie ihn hier ein.", unlockLabel: "Zugangscode", unlockGo: "Freischalten",
      badCode: "Ungültiger oder bereits verwendeter Code.", unlocked: "Unbegrenzter Zugang aktiviert bis zum {d}.", reasonL: "Grund der Meldung", noteL: "Weitere Angaben (optional)", reportGo: "Meldung senden", reported: "Vielen Dank. Ihre Meldung wurde an unser Team übermittelt.", rate: "Zu viele Anfragen. Bitte versuchen Sie es später erneut.",
      reasons: { spam: "Werbung oder Spam", fake: "Gefälschtes Angebot", unsafe: "Gefahr oder Unsicherheit", inappropriate: "Unangemessener Inhalt", scam: "Betrug oder Geldforderung", other: "Andere" },
      cats: { family: "Leben in einer Gastfamilie", farm: "Landwirtschaft und Bauernhöfe", garden: "Gartenarbeit", guesthouse: "Gästehäuser", exchange: "Kultureller Austausch", pets: "Tiere und Haussitting" },
      countries: ["Tunesien", "Marokko", "Algerien", "Frankreich", "Deutschland", "Italien", "Spanien", "Portugal", "Belgien", "Niederlande", "Irland", "Andere"],
      stays: ["Keine Mindestdauer", "1 Woche oder weniger", "Mindestens 1 Woche", "Mindestens 2 Wochen", "Mindestens 3 Wochen", "Mindestens 1 Monat"], stayF: ["Alle Aufenthalte", "Aufenthalt von maximal 1 Woche", "Aufenthalt von maximal 2 Wochen", "Aufenthalt von maximal 3 Wochen"],
      langs: ["Arabisch", "Französisch", "Englisch", "Deutsch", "Italienisch", "Spanisch", "Portugiesisch", "Türkisch", "Russisch", "Andere"], travs: ["Digitale Nomaden", "Familien", "Camper / Wohnmobile", "Reisende mit Haustieren"],
      months: ["Jan.", "Feb.", "März", "Apr.", "Mai", "Juni", "Jul.", "August", "Sep.", "Okt.", "Nov.", "Dez."], states: ["", "Reisende gesucht", "Teilweise verfügbar", "Nicht verfügbar"],
      mTitle: "Ihre Kompatibilität", mOnly: "Nur passende Angebote anzeigen", mCount: "{n} passende(s) Angebot(e) von {t}", mNote: "Die Kompatibilität wird auf Ihrem Gerät aus Ihrem Reiseprofil berechnet. Ohne Ihre Zustimmung wird nichts gesendet. Die Angebote sind nach Kompatibilität sortiert.", mClear: "Mein Profil löschen", mNone: "Um Ihre Kompatibilität mit jedem Angebot zu sehen, ", mNoneLink: "füllen Sie Ihr Reiseprofil aus", mScore: "{n} % passend", mLow: "Wenig passend", mCheck: "Zu prüfen:", mr: {"dest":"Gewünschtes Reiseziel","langGood":"Gemeinsame Sprache (fließend oder besser)","langOk":"Gemeinsame Sprache","dur":"Passende Aufenthaltsdauer","type":"Passende Art der Aufnahme","pets":"Tiere willkommen","family":"Familien willkommen","remote":"Remote-Arbeit möglich","typeLow":"Art der Aufnahme passt wenig zu Ihrem Ziel","smoker":"Raucher: Der Gastgeber hat nicht angegeben, dass Raucher willkommen sind","remoteLim":"Remote-Arbeit: eingeschränktes Internet","remoteUnk":"Remote-Arbeit: Internet nicht angegeben","country":"Anderes Land als gewünscht","noLang":"Keine gemeinsame Sprache","shortStay":"Aufenthalt kürzer als das Minimum des Gastgebers","noPets":"Tiere beim Gastgeber nicht erlaubt","noKids":"Der Gastgeber hat Familien nicht ausdrücklich genannt"}
    }, zh: {
      backHome: "返回 Host & Go", fPriv: "隐私政策", fTerms: "条款", eyebrow: "接待提议", title: "查找接待机会", lead: "仅显示经过我们团队审核的接待提议。",
      any: "全部", reset: "重置筛选条件", more: "显示更多接待提议", back: "← 返回接待提议", country: "国家", cat: "类别", stay: "住宿时间", lang: "语言", trav: "旅行者", filters: "筛选条件",
      loading: "正在加载…", none: "没有符合这些筛选条件的接待提议。", count: "{n} 个接待提议", closed: "接待提议尚未开放。请稍后再来：目前还没有发布任何提议。", err: "加载失败。请稍后重试。",
      photoAlt: "接待住所的照片", view: "查看接待提议", contact: "显示联系方式", report: "举报此接待提议", from: "由 {n} 提供", notFound: "此接待提议已不再有效。",
      sec: { place: "住所", stay: "住宿条件", help: "所需帮助", culture: "文化与交流", intro: "自我介绍", info: "其他信息" }, cal: "可接待时间",
      free: "你还剩余 {n} 次免费联系机会。", contactIs: "联系 {n}：", unlockText: "你的免费联系次数已用完。如果 Host & Go 团队向你提供了访问代码，请在此输入。", unlockLabel: "访问代码", unlockGo: "解锁",
      badCode: "代码无效或已被使用。", unlocked: "已启用无限访问权限，有效期至 {d}。", reasonL: "举报原因", noteL: "详细说明（选填）", reportGo: "发送举报", reported: "谢谢。你的举报已发送给团队。", rate: "请求过于频繁。请稍后重试。",
      reasons: { spam: "广告或垃圾信息", fake: "虚假信息", unsafe: "危险或安全问题", inappropriate: "不当内容", scam: "诈骗或索要钱财", other: "其他" },
      cats: { family: "家庭生活", farm: "农场与农业", garden: "园艺", guesthouse: "家庭旅馆", exchange: "文化交流", pets: "宠物照料与房屋看护" },
      countries: ["突尼斯", "摩洛哥", "阿尔及利亚", "法国", "德国", "意大利", "西班牙", "葡萄牙", "比利时", "荷兰", "爱尔兰", "其他"],
      stays: ["无最低要求", "不超过 1 周", "至少 1 周", "至少 2 周", "至少 3 周", "至少 1 个月"], stayF: ["任何住宿时间", "最多住宿 1 周", "最多住宿 2 周", "最多住宿 3 周"],
      langs: ["阿拉伯语", "法语", "英语", "德语", "意大利语", "西班牙语", "葡萄牙语", "土耳其语", "俄语", "其他"], travs: ["数字游民", "家庭", "露营者/房车旅行者", "携带宠物旅行的人"],
      months: ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"], states: ["", "需要旅行者", "部分时间可接待", "暂不接待"],
      mTitle: "你的兼容度", mOnly: "仅显示兼容的接待提议", mCount: "{t} 个接待提议中有 {n} 个兼容", mNote: "兼容度在你的设备上根据你的旅行者资料计算，未经你同意，不会发送任何数据。接待提议按兼容度排序。", mClear: "清除我的资料", mNone: "要查看你与每个接待提议的兼容度，请", mNoneLink: "填写你的旅行者资料", mScore: "匹配度 {n}%", mLow: "匹配度较低", mCheck: "需要确认：", mr: {"dest":"符合你想去的目的地","langGood":"有共同语言（流利或更高）","langOk":"有共同语言","dur":"住宿时长相符","type":"接待类型合适","pets":"欢迎宠物","family":"欢迎家庭","remote":"可以远程工作","typeLow":"接待类型与你的目标关联不大","smoker":"吸烟者：主人未表示接受吸烟者","remoteLim":"远程工作：网络有限","remoteUnk":"远程工作：未说明网络情况","country":"与你想去的国家不同","noLang":"没有共同语言","shortStay":"住宿时间短于主人的最低要求","noPets":"主人不接受宠物","noKids":"主人未表示欢迎家庭"}
    }
  }[lang];
  var $ = function (id) { return document.getElementById(id); };
  var page = 0, total = 0, current = null, busy = false, filters = {};
  document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"; document.title = "Host & Go — " + ({ fr: "Offres d’accueil", en: "Hosting offers", es: "Ofertas de alojamiento", pt: "Ofertas de acolhimento", ar: "عروض الاستضافة", de: "Unterkunftsangebote", zh: "接待提议" }[lang]);
  [].forEach.call(document.querySelectorAll("[data-i]"), function (e) { var v = L[e.getAttribute("data-i")]; if (typeof v === "string") e.textContent = v; });
  function fmt(s, o) { return s.replace(/\{(\w+)\}/g, function (m, k) { return o[k]; }); }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  /* ----- appels à l'API : 3 états possibles (ok, fermé = Worker absent, erreur) ----- */
  function api(path, opts) {
    opts = opts || {};
    return fetch(API + path, { method: opts.method || "GET", headers: Object.assign({ "Content-Type": "application/json" }, opts.headers || {}), body: opts.body ? JSON.stringify(opts.body) : undefined, cache: "no-store" })
      .then(function (r) { return r.json().catch(function () { return null; }).then(function (d) { return { status: r.status, data: d }; }); })
      .catch(function () { return { status: 0, data: null }; });
  }
  /* « fermé » = Worker pas encore déployé (404 sans corps JSON de l'API) ; hors ligne ou erreur serveur = simple erreur */
  var closed = function (r) { return (r.status === 0 && navigator.onLine !== false) || (r.status === 404 && !(r.data && r.data.error)); };

  /* ----- filtres ----- */
  function fill(sel, first, labels, values) { sel.textContent = ""; var o = el("option", "", first); o.value = ""; sel.appendChild(o); labels.forEach(function (t, i) { var x = el("option", "", t); x.value = values ? values[i] : String(i); sel.appendChild(x); }); }
  function initFilters() {
    var f = $("filters"); f.setAttribute("aria-label", L.filters);
    var ls = f.querySelectorAll("label"); [L.country, L.cat, L.stay, L.lang, L.trav].forEach(function (t, i) { ls[i].firstChild.nodeValue = t; });
    window.HGCountries.searchable($("f-country"), lang, { placeholder: L.any, legacy: true }); fill($("f-cat"), L.any, CATS.map(function (c) { return L.cats[c]; }), CATS);
    fill($("f-stay"), L.stayF[0], L.stayF.slice(1), ["1", "3", "4"]); fill($("f-lang"), L.any, L.langs); fill($("f-trav"), L.any, L.travs);
    $("f-reset").textContent = L.reset; $("more").textContent = L.more; $("back-list").textContent = L.back;
    ["f-country", "f-cat", "f-stay", "f-lang", "f-trav"].forEach(function (id) { $(id).addEventListener("change", function () { if (id === "f-country" && $(id).value) cont = ""; load(true); }); });
    $("f-reset").addEventListener("click", function () { ["f-country", "f-cat", "f-stay", "f-lang", "f-trav"].forEach(function (id) { $(id).value = ""; }); cont = ""; load(true); });
    f.addEventListener("submit", function (e) { e.preventDefault(); });
  }
  function query() {
    var q = [], m = { country: "f-country", cat: "f-cat", maxStay: "f-stay", lang: "f-lang", trav: "f-trav" };
    Object.keys(m).forEach(function (k) { var v = $(m[k]).value; if (v !== "") q.push(k + "=" + encodeURIComponent(v)); });
    q.push("page=" + page); return "?" + q.join("&");
  }

  /* ----- liste ----- */
  function photoUrl(id, n) { return API + "/offers/" + id + "/photos/" + n; }
  function pic(id, n, alt, cls) { var im = new Image(); im.className = cls; im.alt = alt; im.loading = "lazy"; im.decoding = "async"; im.referrerPolicy = "no-referrer"; im.addEventListener("error", function () { im.remove(); }); im.src = photoUrl(id, n); return im; }
  /* ----- HostMatch v1 : compatibilité calculée sur l'appareil à partir du profil voyageur enregistré à l'inscription (aucun envoi) ----- */
  var MKEY = "hg_match", MTTL = 14 * 864e5, prof = null;
  function loadProf() {
    prof = null;
    try {
      var o = JSON.parse(localStorage.getItem(MKEY) || "null");
      if (o && o.c && Date.now() - o.t < MTTL && window.HGMatch) prof = window.HGMatch.parse(o.c);
      else if (o) localStorage.removeItem(MKEY);
    } catch (e) { prof = null; }
  }
  function matchBox() {
    var b = $("match-box"); b.textContent = ""; b.hidden = false;
    if (prof) {
      b.appendChild(el("p", "hgo-meta", L.mNote));
      var c = el("button", "hgh-btn ghost", L.mClear); c.type = "button";
      c.addEventListener("click", function () { try { localStorage.removeItem(MKEY); } catch (e) { /* stockage indisponible */ } prof = null; onlyOk = false; matchBox(); load(true); });
      b.appendChild(c);
      var lb = el("label", "hgo-only"), cb = document.createElement("input"); cb.type = "checkbox"; cb.id = "m-only"; cb.checked = onlyOk;
      cb.addEventListener("change", function () { onlyOk = cb.checked; renderList(); }); lb.appendChild(cb); lb.appendChild(document.createTextNode(" " + L.mOnly)); b.appendChild(lb);
    } else {
      var p = el("p", "hgo-meta", L.mNone), a = el("a", "", L.mNoneLink); a.href = "./hostgo-voyageur.html"; p.appendChild(a); p.appendChild(document.createTextNode(".")); b.appendChild(p);
    }
  }
  /* Détail d'une offre : score et toutes les raisons (points forts, points à vérifier, blocages). */
  function detailMatch(o) {
    var b = $("d-match"); b.textContent = ""; b.hidden = true;
    if (!prof || !window.HGMatch) return;
    var m = window.HGMatch.score(o, prof), ul = el("ul", "hgo-mlist"); b.hidden = false;
    b.appendChild(el("strong", "", L.mTitle + " : " + (m.ok ? fmt(L.mScore, { n: m.score }) : L.mLow)));
    [["✓ ", m.plusC], ["! ", m.minusC], ["✕ ", m.blockC]].forEach(function (g) { g[1].forEach(function (c) { if (L.mr[c]) ul.appendChild(el("li", "", g[0] + L.mr[c])); }); });
    b.appendChild(ul);
  }
  function matchBadge(li, o) {
    if (!prof || !window.HGMatch) return;
    var m = window.HGMatch.score(o, prof), d = el("p", "hgo-match" + (m.ok ? "" : " low"));
    function say(codes, max) { return codes.slice(0, max).map(function (c) { return L.mr[c]; }).filter(Boolean).join(" · "); }
    if (m.ok) {
      d.appendChild(el("strong", "", fmt(L.mScore, { n: m.score }))); var g = say(m.plusC, 2); if (g) d.appendChild(el("span", "", " — " + g));
      var w = say(m.minusC, 1); if (w) d.appendChild(el("span", "hgo-meta", " (" + L.mCheck + " " + w + ")"));
    } else { d.appendChild(el("strong", "", L.mLow)); var r = say(m.blockC, 1); if (r) d.appendChild(el("span", "", " — " + r)); }
    li.appendChild(d);
  }
  function card(o) {
    var li = el("li", "hgo-item"), h = el("h2", "", (o.cats || []).map(function (c) { return L.cats[c] || ""; }).filter(Boolean).join(" · ") + " — " + o.city);
    var chips = el("ul", "hgo-chips"); chips.appendChild(el("li", "", window.HGCountries.name(o.country, lang)));
    chips.appendChild(el("li", "", L.stays[o.stay] || "")); (o.langs || []).forEach(function (r) { chips.appendChild(el("li", "", (L.langs[r[0]] || "") )); }); (o.trav || []).forEach(function (t) { chips.appendChild(el("li", "", L.travs[t] || "")); });
    var b = el("button", "hgh-btn ghost", L.view); b.type = "button"; b.addEventListener("click", function () { openDetail(o.id, o.firstName); });
    if (typeof o.cover === "number") li.appendChild(pic(o.id, o.cover, L.photoAlt, "hgo-cover")); li.appendChild(h); li.appendChild(el("p", "hgo-meta", fmt(L.from, { n: o.firstName }))); if (o.excerpt) li.appendChild(el("p", "", o.excerpt)); li.appendChild(chips); matchBadge(li, o); li.appendChild(b); return li;
  }
  var all = [], onlyOk = false, MAXAUTO = 5;
  /* Arrivée depuis la recherche du haut de Host & Go : ?country=xx (filtre serveur) ou ?continent=europe (filtre sur l'appareil, 100 offres au plus). */
  var cont = (function () { var c = new URLSearchParams(location.search).get("continent"); return c && window.HGCountries.CONT[c] ? c : ""; })();
  function load(reset) {
    if (busy) return; busy = true; if (reset) { page = 0; all = []; $("results").textContent = ""; }
    $("state").textContent = L.loading;
    api("/offers" + query()).then(function (r) {
      busy = false;
      if (closed(r)) { $("state").textContent = L.closed; $("more").hidden = true; return; }
      if (r.status !== 200 || !r.data || !Array.isArray(r.data.items)) { $("state").textContent = r.status === 429 ? L.rate : L.err; return; }
      all = all.concat(r.data.items); total = r.data.total;
      /* Avec un profil, les premières pages sont chargées à la suite (100 offres au plus) pour classer l'ensemble ; « Voir plus » charge le reste. */
      if ((prof || cont) && r.data.items.length && all.length < total && page < MAXAUTO - 1) { page += 1; load(false); return; }
      renderList();
    });
  }
  function renderList() {
    var rows = prof && window.HGMatch ? window.HGMatch.rank(all, prof) : all.map(function (o) { return { offer: o, m: null }; });
    if (cont) rows = rows.filter(function (x) { return window.HGCountries.continentOf(x.offer.country) === cont; });
    if (prof && onlyOk) rows = rows.filter(function (x) { return x.m.ok; });
    var box = $("results"); box.textContent = ""; rows.forEach(function (x) { box.appendChild(card(x.offer)); });
    var cn = cont ? window.HGCountries.continentName(cont, lang) + " · " : "";
    $("state").textContent = !total || (cont && !rows.length) ? cn + L.none : prof && onlyOk ? cn + fmt(L.mCount, { n: rows.length, t: all.length }) : cn + fmt(L.count, { n: cont ? rows.length : total });
    $("more").hidden = all.length >= total;
  }
  $("more").addEventListener("click", function () { page += 1; load(false); });

  /* ----- détail, coordonnées, signalement ----- */
  function setBox(id, show) { ["contact-box", "unlock-box", "report-box"].forEach(function (b) { $(b).hidden = b !== id || !show; }); }
  function openDetail(id, name) {
    $("d-err").textContent = ""; setBox("", false); current = { id: id }; window.HG_CURRENT_OFFER = id;
    api("/offers/" + id).then(function (r) {
      if (r.status !== 200 || !r.data || !r.data.offer) { $("d-err").textContent = r.status === 404 ? L.notFound : L.err; if (r.status !== 404) return; }
      var o = r.data && r.data.offer; if (!o) return;
      $("list-view").hidden = true; $("detail-view").hidden = false;
      $("h-detail").textContent = (o.cats || []).map(function (c) { return L.cats[c] || ""; }).filter(Boolean).join(" · ") + " — " + o.city;
      detailMatch(o); $("d-meta").textContent = fmt(L.from, { n: o.firstName }) + " · " + (window.HGCountries.name(o.country, lang)) + " · " + (L.stays[o.stay] || "");
      var box = $("d-texts"); box.textContent = ""; ["place", "stay", "help", "culture", "intro", "info"].forEach(function (k) { if (o.texts && o.texts[k]) { var d = el("div", "hgo-text"); d.appendChild(el("strong", "", L.sec[k])); d.appendChild(el("p", "", o.texts[k])); box.appendChild(d); } });
      var gal = $("d-photos"); gal.textContent = ""; (o.photos || []).forEach(function (p) { gal.appendChild(pic(o.id, p.n, L.photoAlt + " " + (p.n + 1), "hgo-photo")); }); gal.hidden = !(o.photos || []).length;
      $("d-cal-h").textContent = L.cal; var cal = $("d-cal"); cal.textContent = "";
      Object.keys(o.cal || {}).sort().forEach(function (y) { Object.keys(o.cal[y]).map(Number).sort(function (a, b) { return a - b; }).forEach(function (m) { var s = o.cal[y][m]; cal.appendChild(el("li", "s" + s, L.months[m] + " " + y + " : " + L.states[s])); }); });
      $("d-cal-h").hidden = !cal.children.length;
      $("d-contact").textContent = L.contact; $("d-report").textContent = L.report; current.name = o.firstName; $("detail").focus(); window.scrollTo(0, 0);
    });
  }
  $("back-list").addEventListener("click", function () { $("detail-view").hidden = true; $("list-view").hidden = false; current = null; });

  function token() { try { return localStorage.getItem("hg_visitor") || ""; } catch (e) { return ""; } }
  function ensureSession() {
    var t = token(); if (/^[0-9a-f]{48}$/.test(t)) return Promise.resolve(t);
    return api("/session", { method: "POST", body: {} }).then(function (r) { if (r.status !== 200 || !r.data || !r.data.token) throw r; try { localStorage.setItem("hg_visitor", r.data.token); } catch (e) { /* stockage indisponible */ } return r.data.token; });
  }
  function showContact(d) {
    var b = $("contact-box"); b.textContent = ""; b.appendChild(el("p", "", fmt(L.contactIs, { n: d.contact.firstName })));
    var a = el("a", "", d.contact.email); a.href = "mailto:" + encodeURIComponent(d.contact.email).replace(/%40/g, "@"); a.rel = "noopener noreferrer"; b.appendChild(el("p", "")).appendChild(a);
    if (typeof d.freeContacts === "number") b.appendChild(el("p", "hgo-meta", fmt(L.free, { n: d.freeContacts }))); setBox("contact-box", true);
  }
  function reveal(retry) {
    $("d-err").textContent = "";
    return ensureSession().then(function (t) {
      return api("/offers/" + current.id + "/contact", { method: "POST", headers: { Authorization: "Bearer " + t }, body: {} }).then(function (r) {
        if (r.status === 200 && r.data && r.data.contact) return showContact(r.data);
        if (r.status === 402) { $("unlock-text").textContent = L.unlockText; $("unlock-label").textContent = L.unlockLabel; $("unlock-go").textContent = L.unlockGo; return setBox("unlock-box", true); }
        if (r.status === 401 && !retry) { try { localStorage.removeItem("hg_visitor"); } catch (e) { /* stockage indisponible */ } return reveal(true); }
        $("d-err").textContent = r.status === 429 ? L.rate : r.status === 404 ? L.notFound : L.err;
      });
    }).catch(function (r) { $("d-err").textContent = r && r.status === 429 ? L.rate : L.err; });
  }
  $("d-contact").addEventListener("click", function () { reveal(false); });
  $("unlock-box").addEventListener("submit", function (e) {
    e.preventDefault(); $("d-err").textContent = "";
    ensureSession().then(function (t) { return api("/unlock", { method: "POST", headers: { Authorization: "Bearer " + t }, body: { code: $("unlock-code").value.trim() } }); }).then(function (r) {
      if (r.status === 200 && r.data && r.data.until) { $("unlock-code").value = ""; setBox("", false); return reveal(false).then(function () { $("contact-box").appendChild(el("p", "hgo-meta", fmt(L.unlocked, { d: new Date(r.data.until).toLocaleDateString(lang) }))); }); }
      $("d-err").textContent = r.status === 429 ? L.rate : L.badCode;
    }).catch(function () { $("d-err").textContent = L.err; });
  });
  $("d-report").addEventListener("click", function () {
    $("d-err").textContent = ""; $("report-reason-l").textContent = L.reasonL; $("report-note-l").textContent = L.noteL; $("report-go").textContent = L.reportGo;
    fill($("report-reason"), "", REASONS.map(function (k) { return L.reasons[k]; }), REASONS); $("report-reason").remove(0); setBox("report-box", true); $("report-reason").focus();
  });
  $("report-box").addEventListener("submit", function (e) {
    e.preventDefault(); $("d-err").textContent = "";
    api("/offers/" + current.id + "/report", { method: "POST", body: { reason: $("report-reason").value, note: $("report-note").value } }).then(function (r) {
      if (r.status === 200) { setBox("", false); $("report-note").value = ""; var b = $("contact-box"); b.textContent = L.reported; setBox("contact-box", true); return; }
      $("d-err").textContent = r.status === 429 ? L.rate : L.err;
    });
  });

  loadProf(); matchBox(); initFilters();
  (function () { var c = new URLSearchParams(location.search).get("country"), f = $("f-country"); if (c && window.HGCountries.valid(c)) { f.value = c; if (f.value !== c) f.value = ""; } })();
  load(true);
})();
