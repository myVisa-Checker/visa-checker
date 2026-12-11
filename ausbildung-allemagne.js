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
