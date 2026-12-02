/* Host & Go : page « Join As… ». Deux rôles (Hôte, Voyageur / Worker) puis six thèmes d'échange.
   Aucun parcours n'est encore ouvert : un choix se met en surbrillance et la page l'annonce, sans rien envoyer. Script externe (CSP). */
(function () {
  "use strict";
  var lang = (window.SI && SI.lang) || document.documentElement.lang || "fr";
  if (["fr", "en", "ar", "es", "pt"].indexOf(lang) < 0) lang = lang === "zh" ? "en" : "fr";
  var IX = { fr: 0, en: 1, ar: 2, es: 3, pt: 4 }[lang];
  function t(a) { return a[IX] || a[1]; }
  var copy = {
    en: {cbRead:"First guide: settling in Germany →",mmSub:"The right host for the right traveller.",mmP1:"Host & Go suggests the best matches to both sides: destination, languages, length of stay, type of stay, skills and needs, house rules.",mmP2:"HostMatch connects traveller and host; TwinHosts connects hosts with each other. The two work together.",msSub:"One space to talk, safely.",msP1:"Private chat between traveller and host once a request is accepted, messages between TwinHosts, automatic translation and photo sharing.",msP2:"Contact details stay hidden until acceptance; every conversation can be reported or blocked.",gpSub:"Know your guest before opening your door.",gpP1:"Purpose of the trip, languages spoken, preferred length of stay and compatibility with house rules.",gpP2:"Each traveller prepares their profile; the host sees it with the request and decides to accept, decline or ask questions.",thSub:"Hosts who collaborate across countries.",thP1:"Two hosts from different countries create a partnership and share their experiences, traditions and communities.",thP2:"They can offer cross stays to their travellers.",rlSub:"Bringing travellers back.",rlP1:"After a stay, the system makes reunions easier: yearly invitation, news from the household, cultural events and the chance to come back.",rlP2:"The goal: lasting relationships, not one-off transactions.",cbSoon:"Coming soon",cbSub:"A smart cultural assistant.",cbP1:"Not just translating words: explaining customs, family habits, rules of politeness and cultural differences.",cbP2:"A companion that helps host and traveller understand each other better.",carA:"Experiences",prevL:"Previous",nextL:"Next",cardOf:"Card {n} of {t}",barL:"Host & Go navigation",tabFind:"Discover",tabHost:"Host",tabTrav:"Traveller",tabVisa:"CheckMyVisa",findA:"Become a",findB:"host",findP:"Host & Go opens soon. Sign up to be among the first.",ctaHost:"Become a host →",destT:"Countries where you can become a host",conA:"Connect",conB:"with travellers",conP:"Planning a trip and want to share your adventure? Join the traveller waiting list.",ctaTrav:"Join as a traveller →",chips:["Tunisia","Morocco","Algeria","France","Germany","Italy","Spain","Portugal","Belgium","Netherlands","Ireland"],fPriv:"Privacy",fTerms:"Terms",themesTitle:"Choose your experience",t1:"Family life",t2:"Farms & agriculture",t3:"Gardening & nature",t4:"Guesthouses",t5:"Cultural & language exchange",t6:"Animals & pet-sitting",home:"Home",about:"About",how:"How It Works",safety:"Safety",faq:"FAQ",signin:"Accounts soon",headline:"Travel differently.<br>Experience more.",lead:"Connect with locals, share cultures, and make your journey unforgettable.",start:"Start your journey",rolesLabel:"I am a…",join:"Join As...",sub:"Choose how you want to be part of the Host & Go community",host:"Host",hostDesc:"Welcome travellers and share your home",traveller:"Traveller / Worker",travellerDesc:"Discover places, share your skills and experience local life",secure:"Safety first<br>checks planned",global:"Network in the making<br>opening soon",human:"Real Human<br>Connections",together:"<em>Together,</em> let’s explore the world.",tagline:"Host & Go — More than a trip, a human exchange.",joinNow:"Join Now →"},
    fr: {cbRead:"Premier guide : s’installer en Allemagne →",mmSub:"Le bon hôte pour le bon voyageur.",mmP1:"Host & Go propose les meilleures correspondances aux deux parties : destination, langues, durée, type d’accueil, compétences et besoins, règles de la maison.",mmP2:"HostMatch relie voyageur et hôte ; TwinHosts relie les hôtes entre eux. Les deux sont complémentaires.",msSub:"Un seul espace pour échanger, en sécurité.",msP1:"Discussion privée entre voyageur et hôte après une demande acceptée, messagerie entre TwinHosts, traduction automatique et partage de photos.",msP2:"Les coordonnées restent masquées jusqu’à l’acceptation ; chaque conversation peut être signalée ou bloquée.",gpSub:"Connaître son invité avant de lui ouvrir sa porte.",gpP1:"Objectif du voyage, langues parlées, durée souhaitée et compatibilité avec les règles de la maison.",gpP2:"Chaque voyageur prépare son profil ; l’hôte le voit avec la demande et décide d’accepter, de refuser ou de poser des questions.",thSub:"Des hôtes qui collaborent entre pays.",thP1:"Deux hôtes de pays différents créent un partenariat et échangent leurs expériences, leurs traditions et leurs communautés.",thP2:"Ils peuvent proposer des séjours croisés à leurs voyageurs.",rlSub:"Faire revenir les voyageurs.",rlP1:"Après un séjour, le système facilite les retrouvailles : invitation annuelle, nouvelles du foyer, événements culturels et possibilité de revenir.",rlP2:"L’objectif : créer des relations durables, pas des transactions ponctuelles.",cbSoon:"Bientôt",cbSub:"Un assistant culturel intelligent.",cbP1:"Pas seulement traduire les mots : expliquer les coutumes, les habitudes familiales, les règles de politesse et les différences culturelles.",cbP2:"Un compagnon qui aide l’hôte et le voyageur à mieux se comprendre.",carA:"Expériences",prevL:"Précédent",nextL:"Suivant",cardOf:"Carte {n} sur {t}",barL:"Navigation Host & Go",tabFind:"Découvrir",tabHost:"Hôte",tabTrav:"Voyageur",tabVisa:"CheckMyVisa",findA:"Devenez",findB:"hôte",findP:"Host & Go ouvre bientôt. Inscrivez-vous pour être parmi les premiers.",ctaHost:"Devenir hôte →",destT:"Pays où vous pouvez devenir hôte",conA:"Rencontrez",conB:"des voyageurs",conP:"Vous préparez un voyage et voulez partager l’aventure ? Rejoignez la liste d’attente voyageur.",ctaTrav:"Rejoindre comme voyageur →",chips:["Tunisie","Maroc","Algérie","France","Allemagne","Italie","Espagne","Portugal","Belgique","Pays-Bas","Irlande"],fPriv:"Confidentialité",fTerms:"Conditions",themesTitle:"Choisissez votre expérience",t1:"Vie en famille",t2:"Fermes et agriculture",t3:"Jardinage et nature",t4:"Maisons d'hôtes",t5:"Échange culturel et linguistique",t6:"Animaux et gardiennage",home:"Accueil",about:"À propos",how:"Comment ça marche",safety:"Sécurité",faq:"FAQ",signin:"Comptes bientôt",headline:"Voyagez autrement.<br>Vivez plus.",lead:"Rencontrez les habitants, partagez les cultures et rendez votre voyage inoubliable.",start:"Commencer l’aventure",rolesLabel:"Je suis…",join:"Rejoindre comme…",sub:"Choisissez votre rôle dans la communauté Host & Go",host:"Hôte",hostDesc:"Accueillez des voyageurs et partagez votre quotidien",traveller:"Voyageur / Worker",travellerDesc:"Découvrez de nouveaux lieux, partagez vos compétences et vivez comme un local",secure:"La sécurité d’abord<br>vérifications prévues",global:"Réseau en construction<br>ouverture prochaine",human:"De vraies rencontres<br>humaines",together:"<em>Ensemble,</em> explorons le monde.",tagline:"Host & Go — Plus qu’un voyage, un échange humain.",joinNow:"Rejoindre →"},
    ar: {cbRead:"الدليل الأول: الاستقرار في ألمانيا ←",mmSub:"المضيف المناسب للمسافر المناسب.",mmP1:"يقترح Host & Go أفضل التطابقات على الطرفين: الوجهة واللغات ومدة الإقامة ونوع الاستقبال والمهارات والاحتياجات وقواعد المنزل.",mmP2:"يربط HostMatch المسافر بالمضيف، ويربط TwinHosts المضيفين ببعضهم. والاثنان متكاملان.",msSub:"فضاء واحد للتواصل بأمان.",msP1:"محادثة خاصة بين المسافر والمضيف بعد قبول الطلب، ومراسلة بين مضيفي TwinHosts، وترجمة آلية ومشاركة الصور.",msP2:"تبقى بيانات الاتصال مخفية حتى القبول، ويمكن الإبلاغ عن أي محادثة أو حظرها.",gpSub:"تعرّف على ضيفك قبل أن تفتح له بابك.",gpP1:"هدف الرحلة واللغات المحكية ومدة الإقامة المرغوبة ومدى التوافق مع قواعد المنزل.",gpP2:"يُعدّ كل مسافر ملفه؛ ويطّلع عليه المضيف مع الطلب ثم يقرر القبول أو الرفض أو طرح الأسئلة.",thSub:"مضيفون يتعاونون عبر البلدان.",thP1:"يقيم مضيفان من بلدين مختلفين شراكة ويتبادلان خبراتهما وتقاليدهما ومجتمعاتهما.",thP2:"يمكنهما اقتراح إقامات متبادلة على مسافريهما.",rlSub:"إعادة المسافرين إلى الضيافة.",rlP1:"بعد الإقامة، يسهّل النظام اللقاءات من جديد: دعوة سنوية، أخبار من البيت، فعاليات ثقافية وإمكانية العودة.",rlP2:"الهدف: علاقات دائمة، لا معاملات عابرة.",cbSoon:"قريباً",cbSub:"مساعد ثقافي ذكي.",cbP1:"ليس مجرد ترجمة الكلمات: بل شرح العادات وتقاليد العائلة وقواعد اللياقة والاختلافات الثقافية.",cbP2:"رفيق يساعد المضيف والمسافر على فهم بعضهما بشكل أفضل.",carA:"التجارب",prevL:"السابق",nextL:"التالي",cardOf:"البطاقة {n} من {t}",barL:"التنقل في Host & Go",tabFind:"اكتشف",tabHost:"مضيف",tabTrav:"مسافر",tabVisa:"CheckMyVisa",findA:"كن",findB:"مضيفاً",findP:"يفتح Host & Go قريباً. سجّل لتكون من الأوائل.",ctaHost:"← كن مضيفاً",destT:"البلدان التي يمكنك أن تصبح فيها مضيفاً",conA:"تواصل",conB:"مع المسافرين",conP:"تخطط لرحلة وتريد مشاركة المغامرة؟ انضم إلى قائمة انتظار المسافرين.",ctaTrav:"← انضم كمسافر",chips:["تونس","المغرب","الجزائر","فرنسا","ألمانيا","إيطاليا","إسبانيا","البرتغال","بلجيكا","هولندا","إيرلندا"],fPriv:"الخصوصية",fTerms:"الشروط",themesTitle:"اختر تجربتك",t1:"الحياة العائلية",t2:"المزارع والزراعة",t3:"البستنة والطبيعة",t4:"بيوت الضيافة",t5:"التبادل الثقافي واللغوي",t6:"الحيوانات ورعايتها",home:"الرئيسية",about:"من نحن",how:"كيف يعمل",safety:"السلامة",faq:"الأسئلة",signin:"الحسابات قريباً",headline:"سافر بطريقة مختلفة.<br>اكتشف المزيد.",lead:"تعرّف على السكان المحليين وتبادل الثقافات واجعل رحلتك لا تُنسى.",start:"ابدأ رحلتك",rolesLabel:"أنا…",join:"انضم بصفتك…",sub:"اختر دورك في مجتمع Host & Go",host:"مضيف",hostDesc:"استقبل المسافرين وشاركهم حياتك اليومية",traveller:"مسافر / عامل",travellerDesc:"اكتشف أماكن جديدة وشارك مهاراتك وعِش التجربة المحلية",secure:"الأمان أولاً<br>تحققات مخطط لها",global:"شبكة قيد الإنشاء<br>الافتتاح قريباً",human:"روابط إنسانية<br>حقيقية",together:"<em>معاً،</em> لنستكشف العالم.",tagline:"Host & Go — أكثر من رحلة، إنه تبادل إنساني.",joinNow:"انضم الآن ←"},
    es: {"cbRead": "Primera guía: instalarse en Alemania →", "mmSub": "El anfitrión adecuado para el viajero adecuado.", "mmP1": "Host & Go propone las mejores coincidencias a ambas partes: destino, idiomas, duración de la estancia, tipo de estancia, habilidades y necesidades, normas de la casa.", "mmP2": "HostMatch conecta viajero y anfitrión; TwinHosts conecta a los anfitriones entre sí. Ambos funcionan juntos.", "msSub": "Un solo espacio para hablar, con seguridad.", "msP1": "Chat privado entre viajero y anfitrión una vez aceptada la solicitud, mensajes entre TwinHosts, traducción automática y envío de fotos.", "msP2": "Los datos de contacto permanecen ocultos hasta la aceptación; cada conversación puede denunciarse o bloquearse.", "gpSub": "Conozca a su huésped antes de abrirle la puerta.", "gpP1": "Motivo del viaje, idiomas hablados, duración deseada de la estancia y compatibilidad con las normas de la casa.", "gpP2": "Cada viajero prepara su perfil; el anfitrión lo ve con la solicitud y decide aceptar, rechazar o hacer preguntas.", "thSub": "Anfitriones que colaboran entre países.", "thP1": "Dos anfitriones de países distintos crean una alianza y comparten sus experiencias, tradiciones y comunidades.", "thP2": "Pueden ofrecer estancias cruzadas a sus viajeros.", "rlSub": "Hacer volver a los viajeros.", "rlP1": "Tras una estancia, el sistema facilita los reencuentros: invitación anual, noticias del hogar, eventos culturales y la posibilidad de volver.", "rlP2": "El objetivo: relaciones duraderas, no transacciones puntuales.", "cbSoon": "Próximamente", "cbSub": "Un asistente cultural inteligente.", "cbP1": "No solo traducir palabras: explicar costumbres, hábitos familiares, normas de cortesía y diferencias culturales.", "cbP2": "Un acompañante que ayuda a anfitrión y viajero a entenderse mejor.", "carA": "Experiencias", "prevL": "Anterior", "nextL": "Siguiente", "cardOf": "Tarjeta {n} de {t}", "barL": "Navegación de Host & Go", "tabFind": "Descubrir", "tabHost": "Anfitrión", "tabTrav": "Viajero", "tabVisa": "CheckMyVisa", "findA": "Hazte", "findB": "anfitrión", "findP": "Host & Go abre pronto. Inscríbete para estar entre los primeros.", "ctaHost": "Hazte anfitrión →", "destT": "Países donde puedes ser anfitrión", "conA": "Conecta", "conB": "con viajeros", "conP": "Preparas un viaje y quieres compartir tu aventura? Únete a la lista de espera de viajeros.", "ctaTrav": "Unirme como viajero →", "chips": ["Túnez", "Marruecos", "Argelia", "Francia", "Alemania", "Italia", "España", "Portugal", "Bélgica", "Países Bajos", "Irlanda"], "fPriv": "Privacidad", "fTerms": "Condiciones", "themesTitle": "Elige tu experiencia", "t1": "Vida en familia", "t2": "Granjas y agricultura", "t3": "Jardinería y naturaleza", "t4": "Casas de huéspedes", "t5": "Intercambio cultural y lingüístico", "t6": "Animales y cuidado de casas", "home": "Inicio", "about": "Quiénes somos", "how": "Cómo funciona", "safety": "Seguridad", "faq": "Preguntas frecuentes", "signin": "Cuentas pronto", "headline": "Viaja de otra manera.<br>Vive más.", "lead": "Conecta con gente local, comparte culturas y haz que tu viaje sea inolvidable.", "start": "Empieza tu viaje", "rolesLabel": "Soy…", "join": "Unirse como...", "sub": "Elige cómo quieres formar parte de la comunidad Host & Go", "host": "Anfitrión", "hostDesc": "Recibe a viajeros y comparte tu hogar", "traveller": "Viajero / trabajador", "travellerDesc": "Descubre lugares, comparte tus habilidades y vive la vida local", "secure": "La seguridad primero<br>controles previstos", "global": "Red en construcción<br>apertura próxima", "human": "Conexiones<br>humanas reales", "together": "<em>Juntos,</em> exploremos el mundo.", "tagline": "Host & Go — Más que un viaje, un intercambio humano.", "joinNow": "Únete ahora →"},
    pt: {"cbRead": "Primeiro guia: instalar-se na Alemanha →", "mmSub": "O anfitrião certo para o viajante certo.", "mmP1": "O Host & Go propõe as melhores correspondências às duas partes: destino, línguas, duração da estadia, tipo de estadia, competências e necessidades, regras da casa.", "mmP2": "O HostMatch liga viajante e anfitrião; o TwinHosts liga os anfitriões entre si. Os dois funcionam em conjunto.", "msSub": "Um único espaço para conversar, em segurança.", "msP1": "Chat privado entre viajante e anfitrião depois de o pedido ser aceite, mensagens entre TwinHosts, tradução automática e partilha de fotos.", "msP2": "Os contactos ficam ocultos até à aceitação; cada conversa pode ser denunciada ou bloqueada.", "gpSub": "Conheça o seu hóspede antes de lhe abrir a porta.", "gpP1": "Motivo da viagem, línguas faladas, duração preferida da estadia e compatibilidade com as regras da casa.", "gpP2": "Cada viajante prepara o seu perfil; o anfitrião vê-o com o pedido e decide aceitar, recusar ou fazer perguntas.", "thSub": "Anfitriões que colaboram entre países.", "thP1": "Dois anfitriões de países diferentes criam uma parceria e partilham as suas experiências, tradições e comunidades.", "thP2": "Podem oferecer estadias cruzadas aos seus viajantes.", "rlSub": "Fazer os viajantes voltar.", "rlP1": "Depois de uma estadia, o sistema facilita os reencontros: convite anual, notícias da família, eventos culturais e a possibilidade de voltar.", "rlP2": "O objetivo: relações duradouras, não transações pontuais.", "cbSoon": "Em breve", "cbSub": "Um assistente cultural inteligente.", "cbP1": "Não apenas traduzir palavras: explicar costumes, hábitos familiares, regras de cortesia e diferenças culturais.", "cbP2": "Um companheiro que ajuda anfitrião e viajante a compreenderem-se melhor.", "carA": "Experiências", "prevL": "Anterior", "nextL": "Seguinte", "cardOf": "Cartão {n} de {t}", "barL": "Navegação do Host & Go", "tabFind": "Descobrir", "tabHost": "Anfitrião", "tabTrav": "Viajante", "tabVisa": "CheckMyVisa", "findA": "Torne-se", "findB": "anfitrião", "findP": "O Host & Go abre em breve. Inscreva-se para estar entre os primeiros.", "ctaHost": "Tornar-me anfitrião →", "destT": "Países onde pode ser anfitrião", "conA": "Ligue-se", "conB": "a viajantes", "conP": "Está a preparar uma viagem e quer partilhar a sua aventura? Junte-se à lista de espera de viajantes.", "ctaTrav": "Juntar-me como viajante →", "chips": ["Tunísia", "Marrocos", "Argélia", "França", "Alemanha", "Itália", "Espanha", "Portugal", "Bélgica", "Países Baixos", "Irlanda"], "fPriv": "Privacidade", "fTerms": "Termos", "themesTitle": "Escolha a sua experiência", "t1": "Vida em família", "t2": "Quintas e agricultura", "t3": "Jardinagem e natureza", "t4": "Casas de hóspedes", "t5": "Intercâmbio cultural e linguístico", "t6": "Animais e cuidado da casa", "home": "Início", "about": "Sobre nós", "how": "Como funciona", "safety": "Segurança", "faq": "Perguntas frequentes", "signin": "Contas em breve", "headline": "Viaje de outra forma.<br>Viva mais.", "lead": "Ligue-se a pessoas locais, partilhe culturas e torne a sua viagem inesquecível.", "start": "Comece a sua viagem", "rolesLabel": "Eu sou…", "join": "Juntar-me como...", "sub": "Escolha como quer fazer parte da comunidade Host & Go", "host": "Anfitrião", "hostDesc": "Receba viajantes e partilhe a sua casa", "traveller": "Viajante / Worker", "travellerDesc": "Descubra lugares, partilhe as suas competências e viva a vida local", "secure": "Segurança primeiro<br>verificações previstas", "global": "Rede em construção<br>abertura em breve", "human": "Ligações<br>humanas reais", "together": "<em>Juntos,</em> vamos explorar o mundo.", "tagline": "Host & Go — Mais do que uma viagem, um intercâmbio humano.", "joinNow": "Juntar-me agora →"}
  }[lang];
  var UI = {
    themes: ["Choisissez un thème d’échange", "Choose an exchange theme", "اختر موضوع التبادل", "Elige un tema de intercambio", "Escolha um tema de intercâmbio"],
    soon: ["ce parcours ouvrira bientôt.", "this journey will open soon.", "سيُفتح هذا المسار قريباً.", "este recorrido abrirá pronto.", "este percurso abrirá em breve."],
    sel: ["Sélection", "Selected", "اختيارك", "Selección", "Seleção"]
  };
  /* Six thèmes. Pas encore de photos : tuile illustrée (couleur + pictogramme). Pour passer à une photo, mettre img = "nom" (images/hostgo/nom.webp). */
  var THEMES = [
    { id: "family", icon: "users", t: ["Vie en famille", "Family life", "الحياة العائلية", "Vida en familia", "Vida em família"], d: ["Partagez le quotidien d’une famille d’accueil", "Share daily life with a host family", "شارك الحياة اليومية مع أسرة مضيفة", "Comparte el día a día de una familia de acogida", "Partilhe o dia a dia de uma família de acolhimento"] },
    { id: "farm", icon: "barn", t: ["Fermes et agriculture", "Farms & agriculture", "المزارع والزراعة", "Granjas y agricultura", "Quintas e agricultura"], d: ["Participez aux travaux d’une ferme", "Lend a hand on a working farm", "شارك في أعمال مزرعة", "Participa en las tareas de una granja", "Participe nos trabalhos de uma quinta"] },
    { id: "garden", icon: "sprout", t: ["Jardinage et nature", "Gardening & nature", "البستنة والطبيعة", "Jardinería y naturaleza", "Jardinagem e natureza"], d: ["Entretenez jardins et espaces verts", "Look after gardens and green spaces", "اعتنِ بالحدائق والمساحات الخضراء", "Cuida jardines y espacios verdes", "Cuide de jardins e espaços verdes"] },
    { id: "guesthouse", icon: "bed", t: ["Maisons d’hôtes", "Guesthouses", "بيوت الضيافة", "Casas de huéspedes", "Casas de hóspedes"], d: ["Aidez à accueillir les voyageurs", "Help welcome guests", "ساعد في استقبال الضيوف", "Ayuda a recibir a los viajeros", "Ajude a receber os viajantes"] },
    { id: "exchange", icon: "chat", t: ["Échange culturel et linguistique", "Cultural & language exchange", "التبادل الثقافي واللغوي", "Intercambio cultural y lingüístico", "Intercâmbio cultural e linguístico"], d: ["Partagez votre langue et votre culture", "Share your language and culture", "شارك لغتك وثقافتك", "Comparte tu idioma y tu cultura", "Partilhe a sua língua e a sua cultura"] },
    { id: "pets", icon: "paw", t: ["Animaux et gardiennage", "Pets & house-sitting", "الحيوانات وحراسة المنزل", "Animales y cuidado de casas", "Animais e cuidado da casa"], d: ["Gardez la maison et prenez soin des animaux", "Mind the home and care for pets", "احرس المنزل واعتنِ بالحيوانات", "Cuida la casa y a los animales", "Cuide da casa e dos animais"] }
  ];
  var P = {
    user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1"/>',
    home: '<path d="M3 11.5 12 4l9 7.5M5.5 10v10h13V10M10 20v-6h4v6"/>',
    plane: '<path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-1a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v1M16 5.2a3 3 0 0 1 0 5.6M21 20v-1a5 5 0 0 0-3.5-4.8"/>',
    barn: '<path d="M3 21V10l9-6 9 6v11M3 21h18M8 21v-7h8v7M8 14l8 7M16 14l-8 7"/>',
    sprout: '<path d="M12 21v-9M12 12c0-4 3-6 7-6 0 4-2 7-7 6zM12 15c0-3-2-5-6-5 0 3 2 6 6 5z"/>',
    bed: '<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.5"/>',
    chat: '<path d="M4 5h11v7H9l-3 3v-3H4zM15 9h5v7h-2v3l-3-3h-4v-2"/>',
    paw: '<circle cx="6" cy="10" r="1.8"/><circle cx="10" cy="6" r="1.8"/><circle cx="14" cy="6" r="1.8"/><circle cx="18" cy="10" r="1.8"/><path d="M12 12c-3 0-5.5 3-5.5 5.2 0 1.6 1.3 2.3 2.7 2.3 1 0 1.9-.5 2.8-.5s1.8.5 2.8.5c1.4 0 2.7-.7 2.7-2.3C17.5 15 15 12 12 12z"/>'
  };
  function svg(k) { return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + P[k] + '</svg>'; }
  function $(id) { return document.getElementById(id); }

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-ia]").forEach(function (el) { var k = el.getAttribute("data-ia"); if (copy[k] != null) el.setAttribute("aria-label", copy[k]); });
  var chipBox = $("hg-chips"); if (chipBox) copy.chips.forEach(function (c) { var li = document.createElement("li"), a = document.createElement("a"); a.href = "./hostgo-hote.html"; a.textContent = c; li.appendChild(a); chipBox.appendChild(li); });
  /* Carrousel horizontal : défilement tactile (scroll-snap), carte centrée, voisines visibles, points de navigation */
  function carousel(root, label) {
    var track = root.querySelector(".hg-track"), dots = root.nextElementSibling, prev = root.querySelector(".prev"), next = root.querySelector(".next"); if (!track || !dots) return;
    var cards = [].slice.call(track.children), cur = 0, tick = false, reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    cards.forEach(function (c, i) {
      c.setAttribute("role", "group"); c.setAttribute("aria-roledescription", "slide"); c.setAttribute("aria-label", (label ? label + " — " : "") + copy.cardOf.replace("{n}", i + 1).replace("{t}", cards.length));
      var b = document.createElement("button"); b.type = "button"; b.className = "hg-dot"; b.setAttribute("aria-label", c.getAttribute("aria-label")); b.addEventListener("click", function () { go(i); }); dots.appendChild(b);
    });
    function center(i) { var c = cards[i]; return c.offsetLeft + c.offsetWidth / 2 - track.clientWidth / 2; }
    function go(i) { i = Math.max(0, Math.min(cards.length - 1, i)); track.scrollTo({ left: center(i), behavior: reduce ? "auto" : "smooth" }); }
    function mark() {
      tick = false; var mid = track.scrollLeft + track.clientWidth / 2, best = 0, d = 1e9;
      cards.forEach(function (c, i) { var x = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (x < d) { d = x; best = i; } });
      cur = best; cards.forEach(function (c, i) { c.classList.toggle("on", i === best); }); [].slice.call(dots.children).forEach(function (b, i) { if (i === best) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
      if (prev) prev.disabled = best === 0; if (next) next.disabled = best === cards.length - 1;
    }
    track.addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(mark); } }, { passive: true });
    if (prev) prev.addEventListener("click", function () { go(cur - 1); }); if (next) next.addEventListener("click", function () { go(cur + 1); });
    track.addEventListener("keydown", function (e) { var k = e.key; if (k === "Home") { e.preventDefault(); go(0); return; } if (k === "End") { e.preventDefault(); go(cards.length - 1); return; } var step = k === "ArrowRight" ? 1 : k === "ArrowLeft" ? -1 : 0; if (!step) return; e.preventDefault(); go(cur + step); });
    if (!track.id) track.id = "hg-t" + Math.random().toString(36).slice(2, 7);
    [prev, next].forEach(function (b) { if (b) b.setAttribute("aria-controls", track.id); }); [].slice.call(dots.children).forEach(function (b) { b.setAttribute("aria-controls", track.id); });
    if (!track.getAttribute("aria-label") && label) track.setAttribute("aria-label", label);
    window.addEventListener("resize", function () { go(cur); });
    go(0); track.scrollLeft = center(0); mark();
  }
  if (lang !== "fr") document.documentElement.classList.add("hg-nofr");
  carousel($("hg-car"), copy.carA);
  document.querySelectorAll("[data-i]").forEach(function (el) { var k = el.getAttribute("data-i"); if (copy[k] != null) el.textContent = copy[k]; });
  ["headline", "secure", "global", "human", "together"].forEach(function (k) { var el = document.querySelector('[data-i="' + k + '"]'); if (el && copy[k]) el.innerHTML = copy[k]; });
  document.title = { fr: "Host & Go — Voyage · Échange · Rencontre", ar: "Host & Go — سفر · تبادل · انتماء", es: "Host & Go — Viaje · Intercambio · Encuentro", pt: "Host & Go — Viagem · Intercâmbio · Encontro" }[lang] || "Host & Go — Travel · Exchange · Belong";

  /* Section « Comment ça marche » : deux rôles (voyageur / hôte), trois étapes, trois façons de voyager. Textes propres à Host & Go ; aucune promesse : le réseau est en construction. */
  (function () {
    var trust = $("safety"); if (!trust || !trust.parentNode) return;
    var H = {
      title: ["Comment ça marche", "How it works", "كيف يعمل", "Cómo funciona", "Como funciona"],
      tabT: ["Voyageurs", "Travellers", "المسافرون", "Viajeros", "Viajantes"],
      tabH: ["Hôtes", "Hosts", "المضيفون", "Anfitriones", "Anfitriões"],
      defT: ["Un voyageur découvre un pays en vivant chez ses habitants : il donne un coup de main, partage le quotidien et apprend la culture locale.", "A traveller discovers a country by living with local people: they lend a hand, share daily life and learn the local culture.", "المسافر يكتشف بلداً بالعيش مع أهله: يساعد، ويشارك الحياة اليومية، ويتعرّف على الثقافة المحلية.", "Un viajero descubre un país viviendo con sus habitantes: echa una mano, comparte el día a día y aprende la cultura local.", "Um viajante descobre um país a viver com os seus habitantes: dá uma ajuda, partilha o dia a dia e aprende a cultura local."],
      defH: ["Un hôte ouvre sa maison, partage son quotidien et accueille un voyageur pour un échange simple, clair et respectueux.", "A host opens their home, shares daily life and welcomes a traveller for a simple, clear and respectful exchange.", "المضيف يفتح بيته، ويشارك حياته اليومية، ويستقبل مسافراً في تبادل بسيط وواضح ومحترم.", "Un anfitrión abre su casa, comparte el día a día y acoge a un viajero en un intercambio sencillo, claro y respetuoso.", "Um anfitrião abre a sua casa, partilha o dia a dia e acolhe um viajante numa troca simples, clara e respeitosa."],
      ctaT: ["Créer mon profil voyageur", "Create my traveller profile", "أنشئ ملفي كمسافر", "Crear mi perfil de viajero", "Criar o meu perfil de viajante"],
      ctaH: ["Créer mon profil hôte", "Create my host profile", "أنشئ ملفي كمضيف", "Crear mi perfil de anfitrión", "Criar o meu perfil de anfitrião"],
      steps: [
        [["Créez votre profil", "Create your profile", "أنشئ ملفك", "Crea tu perfil", "Crie o seu perfil"], ["Présentez-vous en quelques lignes. Des vérifications sont prévues avant l’ouverture.", "Introduce yourself in a few lines. Checks are planned before opening.", "عرّف بنفسك في بضعة أسطر. التحقق مُخطَّط له قبل الافتتاح.", "Preséntate en unas líneas. Hay verificaciones previstas antes de la apertura.", "Apresente-se em poucas linhas. Estão previstas verificações antes da abertura."]],
        [["Échangez avec les hôtes", "Talk with hosts", "تواصل مع المضيفين", "Habla con los anfitriones", "Fale com os anfitriões"], ["Contactez un hôte, parlez du séjour et de ce que chacun attend de l’autre.", "Contact a host and talk about the stay and what each side expects.", "تواصل مع مضيف وتحدّثا عن الإقامة وما يتوقعه كل طرف.", "Contacta con un anfitrión y habla de la estancia y de lo que espera cada parte.", "Contacte um anfitrião e fale da estadia e do que cada um espera."]],
        [["Vivez comme un local", "Live like a local", "عِش كأهل البلد", "Vive como un local", "Viva como um local"], ["Découvrez une culture, des personnes et des savoir-faire.", "Discover a culture, people and skills.", "اكتشف ثقافة وأشخاصاً ومهارات.", "Descubre una cultura, personas y saberes.", "Descubra uma cultura, pessoas e saberes."]]
      ],
      howT: ["Comment voyagez-vous ?", "How are you travelling?", "كيف تسافر؟", "Cómo viajas?", "Como viaja?"],
      ways: [
        [["Seul(e)", "Solo", "بمفردك", "Solo/a", "Sozinho/a"], ["Un profil individuel : vous contactez les hôtes pour vous-même.", "A single profile: you contact hosts for yourself.", "ملف فردي: تتواصل مع المضيفين لنفسك.", "Un perfil individual: contactas con los anfitriones por ti mismo.", "Um perfil individual: contacta os anfitriões por si."], "user"],
        [["En famille ou en groupe", "With family or a group", "مع العائلة أو مجموعة", "En familia o en grupo", "Em família ou em grupo"], ["Chaque adulte a son profil ; reliez-les pour écrire aux hôtes ensemble.", "Each adult has a profile; link them to write to hosts together.", "لكل بالغ ملفه؛ اربطها لمراسلة المضيفين معاً.", "Cada adulto tiene su perfil; vincúlalos para escribir juntos a los anfitriones.", "Cada adulto tem o seu perfil; ligue-os para escrever juntos aos anfitriões."], "users"],
        [["En duo", "As a pair", "كثنائي", "En pareja o dúo", "Em dupla"], ["Amis ou couple : un profil à deux, pour candidater ensemble.", "Friends or couple: one shared profile to apply together.", "أصدقاء أو زوجان: ملف مشترك للتقدّم معاً.", "Amigos o pareja: un perfil compartido para presentarse juntos.", "Amigos ou casal: um perfil partilhado para se candidatarem juntos."], "chat"]
      ]
    };
    function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
    var sec = el("section", "hg-how"); sec.id = "how"; sec.setAttribute("aria-labelledby", "hg-how-t");
    var h = el("h2", "", t(H.title)); h.id = "hg-how-t"; sec.appendChild(h);
    var tabs = el("div", "hg-how-tabs"); tabs.setAttribute("role", "tablist");
    var panel = el("div", "hg-how-def"); panel.setAttribute("role", "tabpanel");
    var p = el("p"), cta = el("a", "hg-how-cta");
    panel.appendChild(p); panel.appendChild(cta);
    var tb = [["tabT", "defT", "ctaT", "./hostgo-voyageur.html"], ["tabH", "defH", "ctaH", "./hostgo-hote.html"]].map(function (k, i) {
      var b = el("button", "hg-how-tab", t(H[k[0]])); b.type = "button"; b.setAttribute("role", "tab");
      b.addEventListener("click", function () { pick(i); }); tabs.appendChild(b); return b;
    });
    function pick(i) {
      var k = [["tabT", "defT", "ctaT", "./hostgo-voyageur.html"], ["tabH", "defH", "ctaH", "./hostgo-hote.html"]][i];
      tb.forEach(function (b, j) { b.setAttribute("aria-selected", j === i ? "true" : "false"); b.tabIndex = j === i ? 0 : -1; });
      p.textContent = t(H[k[1]]); cta.textContent = t(H[k[2]]); cta.href = k[3];
    }
    sec.appendChild(tabs); sec.appendChild(panel); pick(0);
    var ol = el("ol", "hg-how-steps");
    H.steps.forEach(function (s) { var li = el("li"); li.appendChild(el("b", "", t(s[0]))); li.appendChild(el("span", "", t(s[1]))); ol.appendChild(li); });
    sec.appendChild(ol);
    var h3 = el("h3", "", t(H.howT)); sec.appendChild(h3);
    var ul = el("ul", "hg-how-ways");
    H.ways.forEach(function (w) { var li = el("li"); var ic = el("span", "hg-how-ico"); ic.innerHTML = svg(w[2]); li.appendChild(ic); var d = el("div"); d.appendChild(el("b", "", t(w[0]))); d.appendChild(el("span", "", t(w[1]))); li.appendChild(d); ul.appendChild(li); });
    sec.appendChild(ul);
    trust.parentNode.insertBefore(sec, trust.nextSibling);
  })();

  /* Rôles */
  var ROLE_ICON = { host: "home", "traveler-worker": "plane" };
  var roleBtns = [].slice.call(document.querySelectorAll(".hg-role"));
  roleBtns.forEach(function (b) { b.querySelector(".hg-role-ico").innerHTML = svg(ROLE_ICON[b.getAttribute("data-role")]); });

  /* Thèmes */
  var grid = $("hg-grid");
  (grid ? THEMES : []).forEach(function (th) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "hg-card t-" + th.id; b.setAttribute("data-theme", th.id); b.setAttribute("aria-pressed", "false");
    var m = document.createElement("span"); m.className = "hg-media"; m.setAttribute("aria-hidden", "true"); m.innerHTML = svg(th.icon);
    var c = document.createElement("span"); c.className = "hg-card-content";
    var s = document.createElement("strong"); s.textContent = t(th.t);
    var d = document.createElement("small"); d.textContent = t(th.d);
    var a = document.createElement("span"); a.className = "hg-arrow"; a.setAttribute("aria-hidden", "true"); a.textContent = lang === "ar" ? "←" : "→";
    c.appendChild(s); c.appendChild(d); b.appendChild(m); b.appendChild(c); b.appendChild(a); grid.appendChild(b);
  });
  var themeBtns = grid ? [].slice.call(grid.querySelectorAll(".hg-card")) : [];

  function pick(list, btn) {
    var was = btn.getAttribute("aria-pressed") === "true";
    list.forEach(function (x) { x.setAttribute("aria-pressed", "false"); x.classList.remove("is-selected"); });
    if (!was) { btn.setAttribute("aria-pressed", "true"); btn.classList.add("is-selected"); }
    status();
  }
  function label(btn) { return btn.querySelector("strong").textContent; }
  function status() {
    var parts = [];
    roleBtns.concat(themeBtns).forEach(function (b) { if (b.getAttribute("aria-pressed") === "true") parts.push(label(b)); });
    $("hg-status").textContent = parts.length ? t(UI.sel) + " : " + parts.join(" · ") + " — " + t(UI.soon) : "";
  }
  roleBtns.forEach(function (b) { b.addEventListener("click", function () { pick(roleBtns, b); }); });
  themeBtns.forEach(function (b) { b.addEventListener("click", function () { pick(themeBtns, b); }); });


  /* ---------- Suite du parcours : Hôte -> inscription hôte, Voyageur / Worker -> tarifs et compte voyageur ---------- */
  var PAGES = { host: "./hostgo-hote.html", "traveler-worker": "./hostgo-voyageur.html" };
  var CTA = {
    host: ["Devenir hôte : commencer mon inscription →", "Become a host: start my sign-up →", "كن مضيفاً: ابدأ تسجيلي ←", "Ser anfitrión: empezar mi inscripción →"],
    "traveler-worker": ["Voyageur / Worker : s’inscrire →", "Traveller / Worker: sign up →", "مسافر / عامل: سجّل ←", "Viajero / trabajador: inscribirme →"]
  };
  function selected(list, attr) { var r = list.filter(function (b) { return b.getAttribute("aria-pressed") === "true"; })[0]; return r ? r.getAttribute(attr) : ""; }
  function syncCta() {
    var r = selected(roleBtns, "data-role"), box = $("hg-host-cta");
    box.hidden = !r; if (r) { var a = $("hg-host-link"); a.href = PAGES[r]; a.textContent = t(CTA[r]); }
  }
  var baseStatus = status;
  status = function () { baseStatus(); syncCta(); };
  syncCta();
  roleBtns.forEach(function (b) {
    b.addEventListener("click", function () { if (b.getAttribute("aria-pressed") === "true") window.location.href = PAGES[b.getAttribute("data-role")]; });
  });

  var role = new URLSearchParams(window.location.search).get("role");
  roleBtns.forEach(function (b) { if (b.getAttribute("data-role") === role) pick(roleBtns, b); });
})();
