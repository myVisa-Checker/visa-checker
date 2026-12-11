/* Parcours en 4 étapes (page « Mon espace candidat », après inscription) : textes en 7 langues.
   Langue : ?lang=, sinon celle du site (window.SI.lang), sinon le français. Le HTML contient déjà le français. */
(function () {
  "use strict";
  var T = {
    fr: {
          "how.h": "Le parcours expliqué en 4 grandes étapes",
          "s1.h": "Choisir son métier",
          "s1.p": "Découvrir les métiers proposés, les secteurs et les conditions d'accès.",
          "s2.h": "Trouver une entreprise formatrice",
          "s2.p": "Comprendre les candidatures, les entretiens et le contrat d'apprentissage.",
          "s3.h": "Préparer son dossier",
          "s3.p": "CV, lettre de motivation, diplômes, traduction et démarches administratives.",
          "s4.h": "Visa et départ",
          "s4.p": "Comprendre les démarches consulaires, le visa et la préparation au départ."
    },
    en: {
          "how.h": "The journey explained in 4 main steps",
          "s1.h": "Choose a trade",
          "s1.p": "Discover the trades on offer, the sectors and the entry requirements.",
          "s2.h": "Find a training company",
          "s2.p": "Understand applications, interviews and the apprenticeship contract.",
          "s3.h": "Prepare your file",
          "s3.p": "CV, cover letter, diplomas, translations and administrative steps.",
          "s4.h": "Visa and departure",
          "s4.p": "Understand the consular steps, the visa and how to prepare for departure."
    },
    es: {
          "how.h": "El recorrido explicado en 4 grandes etapas",
          "s1.h": "Elegir su oficio",
          "s1.p": "Descubrir los oficios disponibles, los sectores y las condiciones de acceso.",
          "s2.h": "Encontrar una empresa formadora",
          "s2.p": "Entender las candidaturas, las entrevistas y el contrato de aprendizaje.",
          "s3.h": "Preparar su expediente",
          "s3.p": "CV, carta de motivación, títulos, traducciones y trámites administrativos.",
          "s4.h": "Visado y salida",
          "s4.p": "Entender los trámites consulares, el visado y la preparación del viaje."
    },
    pt: {
          "how.h": "O percurso explicado em 4 grandes etapas",
          "s1.h": "Escolher a profissão",
          "s1.p": "Descobrir as profissões disponíveis, os setores e as condições de acesso.",
          "s2.h": "Encontrar uma empresa formadora",
          "s2.p": "Compreender as candidaturas, as entrevistas e o contrato de aprendizagem.",
          "s3.h": "Preparar o processo",
          "s3.p": "CV, carta de motivação, diplomas, traduções e procedimentos administrativos.",
          "s4.h": "Visto e partida",
          "s4.p": "Compreender os procedimentos consulares, o visto e a preparação da partida."
    },
    de: {
          "how.h": "Der Weg in 4 großen Schritten erklärt",
          "s1.h": "Beruf wählen",
          "s1.p": "Die angebotenen Berufe, Branchen und Zugangsvoraussetzungen kennenlernen.",
          "s2.h": "Ausbildungsbetrieb finden",
          "s2.p": "Bewerbung, Vorstellungsgespräche und Ausbildungsvertrag verstehen.",
          "s3.h": "Unterlagen vorbereiten",
          "s3.p": "Lebenslauf, Anschreiben, Zeugnisse, Übersetzungen und Behördengänge.",
          "s4.h": "Visum und Abreise",
          "s4.p": "Die konsularischen Schritte, das Visum und die Vorbereitung der Abreise verstehen."
    },
    zh: {
          "how.h": "四个主要步骤，了解整个流程",
          "s1.h": "选择职业",
          "s1.p": "了解可选的职业、行业和入学条件。",
          "s2.h": "寻找培训企业",
          "s2.p": "了解申请、面试和学徒合同。",
          "s3.h": "准备材料",
          "s3.p": "简历、动机信、证书、翻译和行政手续。",
          "s4.h": "签证与出发",
          "s4.p": "了解领事手续、签证和出发准备。"
    },
    ar: {
          "how.h": "المسار مشروحاً في 4 مراحل رئيسية",
          "s1.h": "اختيار المهنة",
          "s1.p": "اكتشاف المهن المتاحة والقطاعات وشروط الالتحاق.",
          "s2.h": "إيجاد شركة مكوِّنة",
          "s2.p": "فهم الترشح والمقابلات وعقد التكوين.",
          "s3.h": "تحضير الملف",
          "s3.p": "السيرة الذاتية ورسالة التحفيز والشهادات والترجمة والإجراءات الإدارية.",
          "s4.h": "التأشيرة والمغادرة",
          "s4.p": "فهم الإجراءات القنصلية والتأشيرة والتحضير للمغادرة."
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
    var dict = T[lang], main = d.getElementById("parcours"); if (!main) return;
    main.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    [].forEach.call(main.querySelectorAll("[data-t]"), function (el) { var v = dict[el.getAttribute("data-t")]; if (v) el.textContent = v; });
  }
  w.AusParcours = { T: T, lang: lang };
  apply();
})();
