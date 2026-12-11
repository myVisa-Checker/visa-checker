/* Page d'accueil Ausbildung : textes en allemand, anglais, espagnol, français et arabe (arabe standard simplifié).
   Langue : ?lang=de|en|es|fr|ar, sinon la langue du site (window.SI.lang), sinon le français.
   Le HTML contient déjà le français (repli sans JavaScript) ; ce script remplace les éléments marqués data-t / data-alt. */
(function () {
  "use strict";
  var T = {
    fr: {
          "title": "Ausbildung : la formation en alternance | CheckMyVisa",
          "desc": "L'Ausbildung expliquée simplement : la formation professionnelle en alternance, le parcours en 4 étapes, et deux espaces : candidat ou entreprise.",
          "h1": "Ausbildung",
          "ah.h": "Construisez votre avenir professionnel à l'international",
          "ah.p": "Découvrez les formations, trouvez les opportunités et réalisez votre projet dans les pays partenaires.",
          "what.h": "C'est quoi une formation en alternance ?",
          "what.p": "Vous apprenez un métier en le pratiquant : vous alternez entre une entreprise qui vous forme et une école professionnelle. Vous êtes rémunéré pendant la formation et vous obtenez un diplôme reconnu.",
          "w1.h": "Apprendre en pratiquant",
          "w1.p": "Vous êtes formé en entreprise, sur le terrain, et vous suivez des cours à l'école professionnelle.",
          "w2.h": "Une formation rémunérée",
          "w2.p": "Vous recevez une rémunération pendant toute la durée de la formation.",
          "w3.h": "Un diplôme reconnu",
          "w3.p": "À la fin, un diplôme reconnu vous ouvre la porte d'un emploi qualifié.",
          "w4.h": "Pour qui ?",
          "w4.p": "Pour les jeunes diplômés comme pour les personnes en reconversion : l'expérience n'est pas exigée pour commencer.",
          "go.h": "Par où commencer ?",
          "tile1.h": "Je suis candidat",
          "tile1.p": "Découvrez les métiers, trouvez une formation et préparez votre candidature.",
          "tile1.b": "S'inscrire →",
          "tile2.h": "Je représente une entreprise",
          "tile2.p": "Vous souhaitez former un apprenti venu de l'étranger ? Inscrivez gratuitement votre entreprise.",
          "tile2.b": "Créer votre compte →",
          "ent.note": "CheckMyVisa est un outil d'information : nous ne plaçons pas de candidats et ne garantissons ni contrat de formation ni visa."
    },
    en: {
          "title": "Ausbildung: vocational training | CheckMyVisa",
          "desc": "Ausbildung explained simply: dual vocational training, the 4-step journey, and two spaces: candidate or company.",
          "h1": "Ausbildung",
          "ah.h": "Build your professional future internationally",
          "ah.p": "Discover training programmes, find opportunities and carry out your project in the partner countries.",
          "what.h": "What is dual vocational training?",
          "what.p": "You learn a trade by practising it: you alternate between a company that trains you and a vocational school. You are paid during the training and earn a recognised qualification.",
          "w1.h": "Learn by doing",
          "w1.p": "You are trained in a company, on the job, and you attend classes at a vocational school.",
          "w2.h": "A paid training",
          "w2.p": "You receive a salary throughout the training.",
          "w3.h": "A recognised qualification",
          "w3.p": "At the end, a recognised qualification opens the door to a skilled job.",
          "w4.h": "Who is it for?",
          "w4.p": "For recent graduates as well as people changing careers: no experience is required to start.",
          "go.h": "Where to start?",
          "tile1.h": "I am a candidate",
          "tile1.p": "Discover the trades, find a training programme and prepare your application.",
          "tile1.b": "Sign up →",
          "tile2.h": "I represent a company",
          "tile2.p": "Want to train an apprentice from abroad? Register your company for free.",
          "tile2.b": "Create your account →",
          "ent.note": "CheckMyVisa is an information tool: we do not place candidates and we guarantee neither a training contract nor a visa."
    },
    es: {
          "title": "Ausbildung: la formación dual | CheckMyVisa",
          "desc": "La Ausbildung explicada de forma sencilla: formación profesional dual, el recorrido en 4 etapas y dos espacios: candidato o empresa.",
          "h1": "Ausbildung",
          "ah.h": "Construya su futuro profesional a escala internacional",
          "ah.p": "Descubra formaciones, encuentre oportunidades y haga realidad su proyecto en los países asociados.",
          "what.h": "¿Qué es una formación dual?",
          "what.p": "Aprende un oficio practicándolo: alterna entre una empresa que le forma y una escuela profesional. Cobra durante la formación y obtiene un título reconocido.",
          "w1.h": "Aprender practicando",
          "w1.p": "Se forma en una empresa, sobre el terreno, y asiste a clases en una escuela profesional.",
          "w2.h": "Una formación remunerada",
          "w2.p": "Recibe una remuneración durante toda la formación.",
          "w3.h": "Un título reconocido",
          "w3.p": "Al final, un título reconocido le abre la puerta a un empleo cualificado.",
          "w4.h": "¿Para quién?",
          "w4.p": "Para jóvenes titulados y para quienes cambian de profesión: no se exige experiencia para empezar.",
          "go.h": "¿Por dónde empezar?",
          "tile1.h": "Soy candidato/a",
          "tile1.p": "Descubra los oficios, encuentre una formación y prepare su candidatura.",
          "tile1.b": "Registrarse →",
          "tile2.h": "Represento a una empresa",
          "tile2.p": "Quiere formar a un aprendiz del extranjero? Registre su empresa gratis.",
          "tile2.b": "Cree su cuenta →",
          "ent.note": "CheckMyVisa es una herramienta de información: no colocamos a candidatos y no garantizamos ni un contrato de formación ni un visado."
    },
    pt: {
          "title": "Ausbildung: a formação em alternância | CheckMyVisa",
          "desc": "A Ausbildung explicada de forma simples: formação profissional em alternância, o percurso em 4 etapas e dois espaços: candidato ou empresa.",
          "h1": "Ausbildung",
          "ah.h": "Construa o seu futuro profissional a nível internacional",
          "ah.p": "Descubra formações, encontre oportunidades e concretize o seu projeto nos países parceiros.",
          "what.h": "O que é uma formação em alternância?",
          "what.p": "Aprende uma profissão praticando-a: alterna entre uma empresa que o forma e uma escola profissional. É remunerado durante a formação e obtém um diploma reconhecido.",
          "w1.h": "Aprender na prática",
          "w1.p": "É formado numa empresa, no terreno, e frequenta aulas numa escola profissional.",
          "w2.h": "Uma formação remunerada",
          "w2.p": "Recebe uma remuneração durante toda a formação.",
          "w3.h": "Um diploma reconhecido",
          "w3.p": "No final, um diploma reconhecido abre-lhe a porta a um emprego qualificado.",
          "w4.h": "Para quem?",
          "w4.p": "Para recém-diplomados e para quem muda de profissão: não é exigida experiência para começar.",
          "go.h": "Por onde começar?",
          "tile1.h": "Sou candidato",
          "tile1.p": "Descubra as profissões, encontre uma formação e prepare a sua candidatura.",
          "tile1.b": "Registar-se →",
          "tile2.h": "Represento uma empresa",
          "tile2.p": "Pretende formar um aprendiz vindo do estrangeiro? Registe gratuitamente a sua empresa.",
          "tile2.b": "Crie a sua conta →",
          "ent.note": "A CheckMyVisa é uma ferramenta de informação: não recrutamos nem colocamos candidatos e não garantimos um contrato de formação ou um visto."
    },
    de: {
          "title": "Ausbildung: die duale Berufsausbildung | CheckMyVisa",
          "desc": "Die Ausbildung einfach erklärt: duale Berufsausbildung, der Weg in 4 Schritten und zwei Bereiche: Bewerber oder Unternehmen.",
          "h1": "Ausbildung",
          "ah.h": "Gestalten Sie Ihre berufliche Zukunft international",
          "ah.p": "Entdecken Sie Ausbildungen, finden Sie Chancen und verwirklichen Sie Ihr Projekt in den Partnerländern.",
          "what.h": "Was ist eine duale Ausbildung?",
          "what.p": "Sie lernen einen Beruf, indem Sie ihn ausüben: Sie wechseln zwischen einem Ausbildungsbetrieb und einer Berufsschule. Sie werden während der Ausbildung vergütet und erhalten einen anerkannten Abschluss.",
          "w1.h": "Lernen durch Praxis",
          "w1.p": "Sie werden im Betrieb praxisnah ausgebildet und besuchen zusätzlich die Berufsschule.",
          "w2.h": "Eine bezahlte Ausbildung",
          "w2.p": "Sie erhalten während der gesamten Ausbildung eine Vergütung.",
          "w3.h": "Ein anerkannter Abschluss",
          "w3.p": "Am Ende öffnet Ihnen ein anerkannter Abschluss die Tür zu einer qualifizierten Stelle.",
          "w4.h": "Für wen?",
          "w4.p": "Für Berufseinsteiger ebenso wie für Quereinsteiger: Berufserfahrung ist für den Start nicht nötig.",
          "go.h": "Wo anfangen?",
          "tile1.h": "Ich bin Bewerber",
          "tile1.p": "Entdecken Sie Berufe, finden Sie eine Ausbildung und bereiten Sie Ihre Bewerbung vor.",
          "tile1.b": "Registrieren →",
          "tile2.h": "Ich vertrete ein Unternehmen",
          "tile2.p": "Sie möchten einen Auszubildenden aus dem Ausland ausbilden? Registrieren Sie Ihr Unternehmen kostenlos.",
          "tile2.b": "Konto erstellen →",
          "ent.note": "CheckMyVisa ist ein Informationsangebot: Wir vermitteln keine Bewerber und garantieren weder einen Ausbildungsvertrag noch ein Visum."
    },
    zh: {
          "title": "Ausbildung：职业教育双元制培训 | CheckMyVisa",
          "desc": "简单了解 Ausbildung：双元制职业培训、四个步骤的流程，以及两个入口：候选人或企业。",
          "h1": "Ausbildung",
          "ah.h": "在国际舞台上规划您的职业未来",
          "ah.p": "了解培训项目、寻找机会，并在合作国家实现您的计划。",
          "what.h": "什么是双元制职业培训？",
          "what.p": "在实践中学习一门职业：在培训企业和职业学校之间轮流学习。培训期间有报酬，并可获得被认可的文凭。",
          "w1.h": "在实践中学习",
          "w1.p": "您在企业中接受一线培训，同时在职业学校上课。",
          "w2.h": "有报酬的培训",
          "w2.p": "整个培训期间您都能获得报酬。",
          "w3.h": "被认可的文凭",
          "w3.p": "培训结束后，被认可的文凭为您打开通往专业岗位的大门。",
          "w4.h": "适合谁？",
          "w4.p": "无论是应届毕业生还是转行人员，开始时都不要求工作经验。",
          "go.h": "从哪里开始？",
          "tile1.h": "我是求职候选人",
          "tile1.p": "了解职业、寻找培训项目并准备您的申请。",
          "tile1.b": "注册 →",
          "tile2.h": "我代表一家企业",
          "tile2.p": "想从国外招收学徒吗？免费注册您的企业。",
          "tile2.b": "创建您的账户 →",
          "ent.note": "CheckMyVisa 是信息服务工具：我们不负责安置候选人，也不保证获得培训合同或签证。"
    },
    ar: {
          "title": "Ausbildung: التكوين المهني بالتناوب | CheckMyVisa",
          "desc": "شرح مبسّط لنظام Ausbildung: التكوين المهني بالتناوب، والمسار في 4 مراحل، وفضاءان: المترشح أو الشركة.",
          "h1": "Ausbildung",
          "ah.h": "ابنِ مستقبلك المهني على المستوى الدولي",
          "ah.p": "اكتشف التكوينات، وابحث عن الفرص، وحقّق مشروعك في الدول الشريكة.",
          "what.h": "ما هو التكوين بالتناوب؟",
          "what.p": "تتعلّم مهنة بممارستها: تتناوب بين شركة تكوّنك ومدرسة مهنية. تتقاضى أجراً أثناء التكوين وتحصل على شهادة معترف بها.",
          "w1.h": "التعلّم بالممارسة",
          "w1.p": "تتكوّن داخل الشركة في الميدان، وتتابع دروساً في مدرسة مهنية.",
          "w2.h": "تكوين مدفوع الأجر",
          "w2.p": "تتقاضى أجراً طوال مدة التكوين.",
          "w3.h": "شهادة معترف بها",
          "w3.p": "في النهاية، تفتح لك شهادة معترف بها باب وظيفة مؤهّلة.",
          "w4.h": "لمن هذا التكوين؟",
          "w4.p": "للخريجين الجدد ولمن يرغب في تغيير مهنته: لا تُشترط خبرة للبدء.",
          "go.h": "من أين أبدأ؟",
          "tile1.h": "أنا مترشح",
          "tile1.p": "اكتشف المهن، وابحث عن تكوين، وحضّر ترشحك.",
          "tile1.b": "التسجيل ←",
          "tile2.h": "أمثّل شركة",
          "tile2.p": "هل تريد تكوين متدرّب قادم من الخارج؟ سجّل شركتك مجاناً.",
          "tile2.b": "أنشئ حسابك ←",
          "ent.note": "CheckMyVisa أداة معلومات: نحن لا نوظّف المترشحين ولا نضمن عقد تكوين ولا تأشيرة."
    }
  };
  var LANGS = ["de", "en", "es", "fr", "ar", "pt", "zh"], d = document, w = window;
  function pick() {
    var m = /[?&]lang=(de|en|es|fr|ar|pt|zh)\b/.exec(location.search || "");
    if (m) return m[1];
    return (w.SI && LANGS.indexOf(w.SI.lang) >= 0) ? w.SI.lang : "fr";
  }
  var lang = pick();
  function apply() {
    var dict = T[lang], main = d.getElementById("hub");
    main.setAttribute("lang", lang); main.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    [].forEach.call(d.querySelectorAll("[data-t]"), function (el) { var v = dict[el.getAttribute("data-t")]; if (v) el.textContent = v; });
    d.title = dict.title;
    var md = d.querySelector('meta[name="description"]'); if (md) md.setAttribute("content", dict.desc);
  }
  w.AusHub = { T: T, lang: lang };
  apply();
})();
