/* Les images de logos qui ne se chargent pas basculent sur leur lettre de secours (remplace l'ancien onerror en ligne, interdit par la politique de sécurité) */
document.addEventListener("error",function(e){var t=e.target;if(t&&t.tagName==="IMG"&&t.classList.contains("fav")&&t.parentNode){t.parentNode.classList.add("fb");t.remove()}},true);
(function(){
var UI={
fr:{stamp:"Voyageurs de toutes nationalités",h1:"CheckMyVisa",sub:"Choisissez votre destination, puis cochez chaque document au fur et à mesure.",
 s_country:"Destination",cAvail:"Disponible",cSoon:"Bientôt",soonText:"La liste des pièces pour ce pays arrive bientôt.",
 agTitle:"Besoin d'un conseiller visa ?",agSub:"Consultez les coordonnées des conseillers indépendants.",
 gov:"Gouvernorat",govPick:"Choisir un gouvernorat",agCount:function(n){return n+(n>1?" conseillers":" conseiller")},
 agNone:"Pas encore de conseiller disponible.",payBtn:"Voir les options de paiement",payWait:"Lien de paiement bientôt",
 codeLabel:"Vous avez reçu un code d’accès ? Saisissez-le",unlock:"Débloquer",badCode:"Code incorrect.",contactSoon:"Coordonnées à venir",
 agNote:"Les conseillers sont indépendants. CheckMyVisa ne garantit pas l'obtention du visa.",
 s_status:"Votre activité",s_party:"Vous voyagez",s_stay:"Hébergement",s_pay:"Qui finance le voyage",
 status:{employee:"Salarié",self:"Indépendant / entrepreneur",student:"Étudiant",retired:"Retraité"},
 party:{alone:"Seul(e)",family:"En famille"},stay:{hotel:"Hôtel / location",hosted:"Chez un hôte"},pay:{self:"Moi-même",sponsor:"Un garant"},
 groups:{purpose:"Votre type de visa",steps:"Démarches et rendez-vous",core:"Documents de base",money:"Preuves financières",activity:"Votre situation professionnelle",stay:"Voyage et hébergement",family:"Famille"},
 opt:"Conseillé",of:"sur",ready:"prêts",
 msg0:"Commencez par la demande France-Visas.",msgN:function(n){return n+" document"+(n>1?"s":"")+" obligatoire"+(n>1?"s":"")+" à réunir."},msgDone:"Dossier complet. Vérifiez une dernière fois sur France-Visas.",
 bookTitle:"Réservations hôtel et vol",bookSlot:"Agences partenaires · bientôt",
 bookText:"Le consulat demande une réservation d'hôtel et de vol. Prenez uniquement des réservations réelles, de préférence annulables. Les agences partenaires seront proposées ici.",
 linkFV:"France-Visas Tunisie (officiel)",linkTLS:"TLScontact Tunisie",
 disc:"Les pièces exigées peuvent évoluer. Confirmez toujours la liste sur France-Visas et auprès de TLScontact. Cet outil aide à préparer le dossier et ne garantit pas l'obtention du visa. Il n'est lié à aucune ambassade. Passez uniquement par le portail officiel et méfiez-vous des intermédiaires qui promettent des facilités.",
 reset:"Tout décocher",
 brand:"CheckMyVisa",slogan:"Déposez votre dossier visa sans rien oublier.",homeSub:"Choisissez votre destination, dites-nous pourquoi vous voyagez, puis suivez la liste exacte des documents.",
 s_pass:"Passeport",passName:"Tunisie",s_dest:"Destination",s_motive:"Motif du voyage",
 motive:{medical:"Visite médicale",other:"Autre motif"},motiveHint:{medical:"Soins, consultation ou opération",other:"Tourisme, famille, affaires"},
 start:"Commencer",back:"Retour",next:"Continuer",stepWord:function(n){return "Étape "+n+" sur 2"},stepNames:["Motif","Profil","Documents","Aide en plus"],
 pTitle:"Votre profil",pSub:"Quelques réponses pour adapter la liste à votre situation.",dTitle:"Vos documents",dSub:"Cochez chaque document au fur et à mesure.",hTitle:"Analyse IA",hSub:"Faites analyser votre dossier ou votre refus.",
 medNote:"Visite médicale : le consulat veut voir un rendez-vous réel en France, le coût des soins et la preuve que vous pouvez les payer.",gMed:"Votre visite médicale",
 destTitle:"Votre voyage",destSub:"Pourquoi voyagez-vous ?",
 sloganA:"Votre dossier visa, vérifié",sloganB:"avant le dépôt",homeSub2:"Votre conseiller visa : nous vérifions que rien ne manque. Nous ne déposons pas votre demande."
 ,modeTitle:"Que voulez-vous faire ?",modeSub:"CheckMyVisa conseille et vérifie. Nous ne déposons pas votre demande.",mode:{check:["Vérifier mon dossier","Avant le dépôt : la liste exacte des documents à préparer."],appeal:["Recours après un refus","Lettre de recours, conseils pour redéposer, lettres modèles."]},apTitle:"Recours après un refus",apSub:"Reprenez votre dossier avec nos conseils.",adapt:"Adapter la liste à ma situation",ask:"Où partez-vous ?",
 howTitle:"Comment ça marche",how:[["Choisissez","Votre destination et le motif du voyage."],["Répondez","Quelques questions sur votre situation."],["Cochez","Chaque document, au fur et à mesure."]],
 whyTitle:"Pourquoi choisir CheckMyVisa",why:["Guidé étape par étape, en quelques minutes","Liste adaptée à votre situation : motif, activité, famille","Disponible en français, anglais, allemand, espagnol, portugais, chinois et arabe","Votre progression reste enregistrée sur cet appareil","Aide en cas de refus : recours et lettres modèles"],whyNote:"CheckMyVisa conseille et vérifie votre dossier. Il ne dépose pas la demande, ne garantit pas le visa et n'est lié à aucune ambassade.",
 needTitle:"Besoin de documents de voyage ?",needSub:"Billet d'avion, réservation d'hôtel… Pour le visa, prenez des réservations annulables",needFlight:"Billet d'avion",needHotel:"Réservation d'hôtel",spTitle:"Nos partenaires",spSub:"Agences de voyage locales et partenaires dans le monde.",spLocal:"Agence de voyage locale",spWorld:"Partenaire dans le monde",spSlot:"Espace disponible",spTag:"Sponsorisé",spJoin:"Devenir partenaire",spSoon:"Contact à venir",
 s_purpose:"Type de visa",purpose:{tourism:"Tourisme",family:"Visite familiale ou amicale",business:"Affaires"},
 reunTitle:"Visa de long séjour",reunText:"Procédure différente d'un voyage touristique : la personne qui vit en France dépose d'abord la demande de regroupement familial auprès de l'OFII. Cette liste est générale. Confirmez les pièces sur France-Visas et auprès du consulat, car elles varient selon votre cas.",
 rfTitle:"Analyse IA de votre dossier",rfSub:"Décrivez votre situation ou votre refus : l'IA vous aide à voir ce qu'il faut corriger et prépare vos lettres.",
 rfWarn:"Le délai pour contester est court, environ 30 jours après la notification. Lisez dès aujourd'hui le motif indiqué sur votre formulaire de refus.",
 rfInc:["Analyse IA de votre cas : motif expliqué, pièces à corriger, plan d'action","Lettre de motivation ou de recours préparée par l'IA, à modifier","Conseils pour redéposer, étape par étape","4 lettres de motivation modèles : salarié, indépendant, étudiant, retraité","Le tout en PDF, à télécharger ou à recevoir par e-mail"],
 refHint:"Analyse IA de votre dossier ou de votre refus, avec lettres prêtes à modifier.",rfPrice:"Un seul prix, annoncé bientôt",rfPriceSub:"Paiement unique, à l'avance. Vous recevez tout de suite l'analyse et le pack : à télécharger en PDF ou à recevoir par e-mail.",
 caseLabel:"Votre cas, en bref",casePh:"Ex. : moyens de subsistance insuffisants",caseHint:"Écrivez le motif de refus comme indiqué sur le papier remis lors du refus (ou votre question).",advMail:"Écrire par e-mail",advWA:"Écrire sur WhatsApp",advSubject:"demande de conseil",advDest:"Destination",advCase:"Mon cas",pdfBtn:"Télécharger le pack en PDF",pdfHint:"Dans la fenêtre qui s'ouvre, choisissez « Enregistrer au format PDF ».",pdfMail:"Recevoir par e-mail",rfPay:"Payer",rfAdvTitle:"Conseils pour redéposer",rfLetTitle:"Lettres à copier",
 rfNote:"Les lettres sont en français, car elles sont adressées aux autorités françaises. Remplacez tout ce qui est entre [crochets]. Collez le texte dans Word ou Google Docs, puis imprimez.",
 rfNoGuar:"Ces modèles aident à présenter votre dossier. Ils ne garantissent pas le visa.",copy:"Copier le texte",copied:"Copié",selected:"Texte sélectionné, copiez-le",
 adv:["Lisez le formulaire de refus. La case cochée indique le motif à corriger.","Choisissez : un recours (délai court, indiqué sur la notification) ou une nouvelle demande, qui entraîne de nouveaux frais.","Corrigez le motif avec des preuves nouvelles. Moyens financiers : relevés réguliers, sans gros dépôt soudain. Objet du séjour : programme clair et réservations réelles. Retour dans votre pays de résidence : preuves d'attaches (emploi, famille, logement).","Restez cohérent avec la première demande. Le consulat garde votre dossier : dates, emploi et revenus doivent être identiques.","Il n'existe pas de délai légal d'attente avant de redéposer, mais ne redéposez pas le même dossier sans changement.","Aucun intermédiaire ne peut promettre un visa. Un faux document peut entraîner de graves conséquences, dont une interdiction d'entrée."]},
en:{stamp:"Travellers of all nationalities",h1:"CheckMyVisa",sub:"Pick your destination, then tick each document as you collect it.",
 s_country:"Destination",cAvail:"Available",cSoon:"Coming soon",soonText:"The document list for this country is coming soon.",
 agTitle:"Need a visa advisor?",agSub:"View contact details for independent visa advisors.",
 gov:"Governorate",govPick:"Choose a governorate",agCount:function(n){return n+(n>1?" advisors":" advisor")},
 agNone:"No advisor available yet.",payBtn:"View payment options",payWait:"Payment link coming soon",
 codeLabel:"Have you received an access code? Enter it",unlock:"Unlock",badCode:"Incorrect code.",contactSoon:"Contact details coming",
 agNote:"Advisors are independent. CheckMyVisa does not guarantee a visa.",
 s_status:"Your activity",s_party:"You travel",s_stay:"Accommodation",s_pay:"Who pays for the trip",
 status:{employee:"Employee",self:"Self-employed / business owner",student:"Student",retired:"Retired"},
 party:{alone:"Alone",family:"With family"},stay:{hotel:"Hotel / rental",hosted:"With a host"},pay:{self:"Myself",sponsor:"A sponsor"},
 groups:{purpose:"Your visa type",steps:"Steps and appointment",core:"Core documents",money:"Proof of funds",activity:"Your work or study situation",stay:"Travel and accommodation",family:"Family"},
 opt:"Advised",of:"of",ready:"ready",
 msg0:"Start with the France-Visas application.",msgN:function(n){return n+" required document"+(n>1?"s":"")+" to gather."},msgDone:"File complete. Check once more on France-Visas.",
 bookTitle:"Hotel and flight reservations",bookSlot:"Partner agencies · coming soon",
 bookText:"The consulate asks for a hotel and flight reservation. Use real bookings only, preferably cancellable ones. Partner agencies will be listed here.",
 linkFV:"France-Visas Tunisia (official)",linkTLS:"TLScontact Tunisia",
 disc:"Required documents can change. Always confirm the list on France-Visas and with TLScontact. This tool helps you prepare your file and does not guarantee a visa. It is not affiliated with any embassy. Use the official portal only, and be wary of intermediaries who promise shortcuts.",
 reset:"Untick everything",
 brand:"CheckMyVisa",slogan:"Apply for your visa without missing a document.",homeSub:"Pick your destination, tell us why you travel, then follow the exact list of documents.",
 s_pass:"Passport",passName:"Tunisia",s_dest:"Destination",s_motive:"Reason for travel",
 motive:{medical:"Medical visit",other:"Other reason"},motiveHint:{medical:"Treatment, consultation or surgery",other:"Tourism, family, business"},
 start:"Start",back:"Back",next:"Continue",stepWord:function(n){return "Step "+n+" of 2"},stepNames:["Reason","Profile","Documents","Extra help"],
 pTitle:"Your profile",pSub:"A few answers to fit the list to your situation.",dTitle:"Your documents",dSub:"Tick each document as you collect it.",hTitle:"AI analysis",hSub:"Have your file or refusal analysed.",
 medNote:"Medical visit: the consulate wants a real appointment in France, the cost of care and proof you can pay for it.",gMed:"Your medical visit",
 destTitle:"Your trip",destSub:"Why are you travelling?",
 sloganA:"Your visa file, checked",sloganB:"before you apply",homeSub2:"Your visa advisor: we check that nothing is missing. We do not file your application."
 ,modeTitle:"What do you want to do?",modeSub:"CheckMyVisa advises and checks. We do not file your application.",mode:{check:["Check my file","Before you apply: the exact list of documents to prepare."],appeal:["Appeal after a refusal","Appeal letter, advice for applying again, sample letters."]},apTitle:"Appeal after a refusal",apSub:"Rebuild your file with our advice.",adapt:"Adjust the list to my situation",ask:"Where are you headed?",
 howTitle:"How it works",how:[["Choose","Your destination and reason for travel."],["Answer","A few questions about your situation."],["Tick","Each document as you collect it."]],
 whyTitle:"Why travellers choose CheckMyVisa",why:["Guided step by step, in minutes","List fitted to your situation: reason, work, family","Available in French, English, German, Spanish, Portuguese, Chinese and Arabic","Your progress stays saved on this device","Help after a refusal: appeal and sample letters"],whyNote:"CheckMyVisa advises and checks your file. It does not file the application, does not guarantee a visa and is not affiliated with any embassy.",
 needTitle:"Need travel documents?",needSub:"Flight ticket, hotel booking… For the visa, choose cancellable bookings",needFlight:"Flight ticket",needHotel:"Hotel booking",spTitle:"Our partners",spSub:"Local travel agencies and partners around the world.",spLocal:"Local travel agency",spWorld:"Partner worldwide",spSlot:"Space available",spTag:"Sponsored",spJoin:"Become a partner",spSoon:"Contact coming soon",
 s_purpose:"Visa type",purpose:{tourism:"Tourism",family:"Family or friends visit",business:"Business"},
 reunTitle:"Long-stay visa",reunText:"This is a different procedure from a tourist trip: the person living in France first files the family reunification request with the OFII. This list is general. Confirm the documents on France-Visas and with the consulate, because they vary by case.",
 rfTitle:"AI analysis of your file",rfSub:"Describe your situation or your refusal: the AI helps you see what to fix and prepares your letters.",
 rfWarn:"The time to appeal is short, about 30 days after you are notified. Read the reason on your refusal form today.",
 rfInc:["AI analysis of your case: reason explained, documents to fix, action plan","Motivation or appeal letter drafted by the AI, ready to edit","Advice for applying again, step by step","4 sample motivation letters: employee, self-employed, student, retired","All in PDF, to download or receive by e-mail"],
 refHint:"AI analysis of your file or refusal, with letters ready to edit.",rfPrice:"One price, announced soon",rfPriceSub:"One payment, in advance. You get the analysis and the pack at once: download as a PDF or receive by e-mail.",
 caseLabel:"Your case, in brief",casePh:"E.g.: insufficient means of subsistence",caseHint:"Write the refusal reason as shown on the paper you received with the refusal (or your question).",advMail:"Write by e-mail",advWA:"Write on WhatsApp",advSubject:"advice request",advDest:"Destination",advCase:"My case",pdfBtn:"Download the pack as PDF",pdfHint:"In the window that opens, choose \"Save as PDF\".",pdfMail:"Receive by e-mail",rfPay:"Pay",rfAdvTitle:"Advice for applying again",rfLetTitle:"Letters to copy",
 rfNote:"The letters are in French because they go to the French authorities. Replace everything in [brackets]. Paste the text into Word or Google Docs, then print.",
 rfNoGuar:"These models help you present your file. They do not guarantee a visa.",copy:"Copy the text",copied:"Copied",selected:"Text selected, copy it",
 adv:["Read the refusal form. The ticked box shows the reason to fix.","Choose: an appeal (short deadline, shown on the notification) or a new application, which means new fees.","Fix the reason with new evidence. Funds: regular statements, no sudden large deposit. Purpose of stay: a clear plan and real bookings. Return to your home country: proof of ties (job, family, home).","Stay consistent with your first application. The consulate keeps your file: dates, job and income must be identical.","There is no legal waiting period before you apply again, but do not resubmit the same file unchanged.","No intermediary can promise a visa. A false document can have serious consequences, including an entry ban."]},es:{stamp:"Viajeros de todas las nacionalidades",h1:"CheckMyVisa",sub:"Elija su destino y vaya marcando cada documento a medida que lo reúna.",
 s_country:"Destino",cAvail:"Disponible",cSoon:"Próximamente",soonText:"La lista de documentos de este país llegará pronto.",
 agTitle:"Necesita un asesor de visados?",agSub:"Consulte los datos de contacto de los asesores independientes.",
 gov:"Gobernación",govPick:"Elija una gobernación",agCount:function(n){return n+(n>1?" asesores":" asesor")},
 agNone:"Todavía no hay ningún asesor disponible.",payBtn:"Ver las opciones de pago",payWait:"Enlace de pago próximamente",
 codeLabel:"Ha recibido un código de acceso? Introdúzcalo",unlock:"Desbloquear",badCode:"Código incorrecto.",contactSoon:"Datos de contacto próximamente",
 agNote:"Los asesores son independientes. CheckMyVisa no garantiza la obtención del visado.",
 s_status:"Su actividad",s_party:"Usted viaja",s_stay:"Alojamiento",s_pay:"Quién financia el viaje",
 status:{employee:"Asalariado/a",self:"Autónomo/a / empresario/a",student:"Estudiante",retired:"Jubilado/a"},
 party:{alone:"Solo/a",family:"En familia"},stay:{hotel:"Hotel / alquiler",hosted:"En casa de un anfitrión"},pay:{self:"Yo mismo/a",sponsor:"Un garante"},
 groups:{purpose:"Su tipo de visado",steps:"Trámites y citas",core:"Documentos básicos",money:"Pruebas financieras",activity:"Su situación profesional",stay:"Viaje y alojamiento",family:"Familia"},
 opt:"Recomendado",of:"de",ready:"listos",
 msg0:"Empiece por la solicitud en France-Visas.",msgN:function(n){return n+(n>1?" documentos por reunir.":" documento por reunir.")},msgDone:"Expediente completo. Compruébelo una última vez en France-Visas.",
 bookTitle:"Reservas de hotel y de vuelo",bookSlot:"Agencias asociadas · próximamente",
 bookText:"El consulado pide una reserva de hotel y de vuelo. Haga solo reservas reales, preferiblemente cancelables. Aquí se propondrán las agencias asociadas.",
 linkFV:"France-Visas Túnez (oficial)",linkTLS:"TLScontact Túnez",
 disc:"Los documentos exigidos pueden cambiar. Confirme siempre la lista en France-Visas y en TLScontact. Esta herramienta ayuda a preparar el expediente y no garantiza la obtención del visado. No está vinculada a ninguna embajada. Utilice únicamente el portal oficial y desconfíe de los intermediarios que prometen facilidades.",
 reset:"Desmarcar todo",
 brand:"CheckMyVisa",slogan:"Presente su expediente de visado sin olvidar nada.",homeSub:"Elija su destino, cuéntenos por qué viaja y siga la lista exacta de documentos.",
 s_pass:"Pasaporte",passName:"Túnez",s_dest:"Destino",s_motive:"Motivo del viaje",
 motive:{medical:"Visita médica",other:"Otro motivo"},motiveHint:{medical:"Atención médica, consulta u operación",other:"Turismo, familia, negocios"},
 start:"Empezar",back:"Volver",next:"Continuar",stepWord:function(n){return "Paso "+n+" de 2"},stepNames:["Motivo","Perfil","Documentos","Más ayuda"],
 pTitle:"Su perfil",pSub:"Unas cuantas respuestas para adaptar la lista a su situación.",dTitle:"Sus documentos",dSub:"Marque cada documento a medida que lo reúna.",hTitle:"Análisis con IA",hSub:"Haga analizar su expediente o su denegación.",
 medNote:"Visita médica: el consulado quiere ver una cita real en Francia, el coste de la atención y la prueba de que usted puede pagarla.",gMed:"Su visita médica",
 destTitle:"Su viaje",destSub:"Por qué viaja?",
 sloganA:"Su expediente de visado, verificado",sloganB:"antes de presentarlo",homeSub2:"Su asesor de visados: comprobamos que no falte nada. No presentamos su solicitud."
 ,modeTitle:"Qué desea hacer?",modeSub:"CheckMyVisa asesora y verifica. No presentamos su solicitud.",mode:{check:["Verificar mi expediente","Antes de presentarlo: la lista exacta de documentos que hay que preparar."],appeal:["Recurso tras una denegación","Carta de recurso, consejos para volver a presentar la solicitud, cartas modelo."]},apTitle:"Recurso tras una denegación",apSub:"Retome su expediente con nuestros consejos.",adapt:"Adaptar la lista a mi situación",ask:"Adónde viaja?",
 howTitle:"Cómo funciona",how:[["Elija","Su destino y el motivo del viaje."],["Responda","Unas preguntas sobre su situación."],["Marque","Cada documento, a medida que lo reúna."]],
 whyTitle:"Por qué elegir CheckMyVisa",why:["Guiado paso a paso, en pocos minutos","Lista adaptada a su situación: motivo, actividad, familia","Disponible en español, francés, inglés, alemán, portugués, chino y árabe","Su progreso se guarda en este dispositivo","Ayuda en caso de denegación: recursos y cartas modelo"],whyNote:"CheckMyVisa asesora y verifica su expediente. No presenta la solicitud, no garantiza el visado y no está vinculado a ninguna embajada.",
 needTitle:"Necesita documentos de viaje?",needSub:"Billete de avión, reserva de hotel… Para el visado, haga reservas cancelables",needFlight:"Billete de avión",needHotel:"Reserva de hotel",spTitle:"Nuestros socios",spSub:"Agencias de viajes locales y socios de todo el mundo.",spLocal:"Agencia de viajes local",spWorld:"Socio en el mundo",spSlot:"Espacio disponible",spTag:"Patrocinado",spJoin:"Ser socio",spSoon:"Contacto próximamente",
 s_purpose:"Tipo de visado",purpose:{tourism:"Turismo",family:"Visita familiar o de amistad",business:"Negocios"},
 reunTitle:"Visado de larga estancia",reunText:"Procedimiento distinto de un viaje turístico: la persona que vive en Francia presenta primero la solicitud de reagrupación familiar ante la OFII. Esta lista es general. Confirme los documentos en France-Visas y ante el consulado, porque varían según su caso.",
 rfTitle:"Análisis con IA de su expediente",rfSub:"Describa su situación o su denegación: la IA le ayuda a ver qué hay que corregir y prepara sus cartas.",
 rfWarn:"El plazo para recurrir es corto, unos 30 días tras la notificación. Lea hoy mismo el motivo indicado en su formulario de denegación.",
 rfInc:["Análisis con IA de su caso: motivo explicado, documentos que corregir, plan de acción","Carta de motivación o de recurso preparada por la IA, para modificar","Consejos para volver a presentar la solicitud, paso a paso","4 cartas de motivación modelo: asalariado, autónomo, estudiante, jubilado","Todo en PDF, para descargar o recibir por correo electrónico"],
 refHint:"Análisis con IA de su expediente o de su denegación, con cartas listas para modificar.",rfPrice:"Un único precio, que se anunciará pronto",rfPriceSub:"Pago único, por adelantado. Recibe de inmediato el análisis y el pack: para descargar en PDF o recibir por correo electrónico.",
 caseLabel:"Su caso, en breve",casePh:"Ej.: medios de subsistencia insuficientes",caseHint:"Escriba el motivo de denegación tal como figura en el documento entregado al denegarle el visado (o su pregunta).",advMail:"Escribir por correo electrónico",advWA:"Escribir por WhatsApp",advSubject:"solicitud de consejo",advDest:"Destino",advCase:"Mi caso",pdfBtn:"Descargar el pack en PDF",pdfHint:"En la ventana que se abre, elija «Guardar como PDF».",pdfMail:"Recibir por correo electrónico",rfPay:"Pagar",rfAdvTitle:"Consejos para volver a presentar la solicitud",rfLetTitle:"Cartas para copiar",
 rfNote:"Las cartas están en francés, porque se dirigen a las autoridades francesas. Sustituya todo lo que aparece entre [corchetes]. Pegue el texto en Word o Google Docs y luego imprima.",
 rfNoGuar:"Estos modelos ayudan a presentar su expediente. No garantizan el visado.",copy:"Copiar el texto",copied:"Copiado",selected:"Texto seleccionado, cópielo",
 adv:["Lea el formulario de denegación. La casilla marcada indica el motivo que hay que corregir.","Elija: un recurso (plazo corto, indicado en la notificación) o una nueva solicitud, que conlleva nuevas tasas.","Corrija el motivo con pruebas nuevas. Medios financieros: extractos regulares, sin grandes ingresos repentinos. Objeto de la estancia: programa claro y reservas reales. Regreso a su país de residencia: pruebas de vínculos (empleo, familia, vivienda).","Sea coherente con la primera solicitud. El consulado conserva su expediente: las fechas, el empleo y los ingresos deben ser idénticos.","No existe un plazo legal de espera antes de volver a presentar la solicitud, pero no presente el mismo expediente sin cambios.","Ningún intermediario puede prometer un visado. Un documento falso puede acarrear graves consecuencias, incluida una prohibición de entrada."]},
ar:{stamp:"المسافرون من كل الجنسيات",h1:"CheckMyVisa",sub:"اختر وجهتك ثم علّم كل وثيقة بعد تجهيزها.",
 s_country:"الوجهة",cAvail:"متاحة",cSoon:"قريبًا",soonText:"قائمة وثائق هذا البلد قادمة قريبًا.",
 agTitle:"هل تحتاج إلى مستشار تأشيرة؟",agSub:"عرض بيانات الاتصال بالمستشارين المستقلين.",
 gov:"الولاية",govPick:"اختر الولاية",agCount:function(n){return n===1?"مستشار واحد":n+" مستشارين"},
 agNone:"لا يوجد مستشار متاح بعد.",payBtn:"خيارات الدفع",payWait:"رابط الدفع قريبًا",
 codeLabel:"هل تلقيت رمز دخول؟ أدخله هنا",unlock:"فتح",badCode:"الرمز غير صحيح.",contactSoon:"بيانات الاتصال قريبًا",
 agNote:"المستشارون مستقلون. CheckMyVisa لا يضمن الحصول على التأشيرة.",
 s_status:"نشاطك",s_party:"تسافر",s_stay:"الإقامة",s_pay:"من يموّل السفر",
 status:{employee:"موظف",self:"عمل حر / صاحب مشروع",student:"طالب",retired:"متقاعد"},
 party:{alone:"بمفردي",family:"مع العائلة"},stay:{hotel:"فندق / كراء",hosted:"عند مضيف"},pay:{self:"أنا",sponsor:"كفيل"},
 groups:{purpose:"نوع تأشيرتك",steps:"الإجراءات والموعد",core:"الوثائق الأساسية",money:"إثبات الموارد المالية",activity:"وضعك المهني أو الدراسي",stay:"السفر والإقامة",family:"العائلة"},
 opt:"مُستحسن",of:"من",ready:"جاهزة",
 msg0:"ابدأ بالطلب على موقع France-Visas.",msgN:function(n){return "بقيت "+n+" وثيقة إلزامية."},msgDone:"الملف مكتمل. تحقق مرة أخيرة على موقع France-Visas.",
 bookTitle:"حجز الفندق والطائرة",bookSlot:"وكالات شريكة · قريبًا",
 bookText:"تطلب القنصلية حجز فندق وطيران. استعمل حجوزات حقيقية فقط، ويُفضّل القابلة للإلغاء. ستظهر الوكالات الشريكة هنا.",
 linkFV:"France-Visas تونس (الموقع الرسمي)",linkTLS:"TLScontact تونس",
 disc:"قد تتغير الوثائق المطلوبة. تأكد دائمًا من القائمة على موقع France-Visas ولدى TLScontact. هذه الأداة تساعدك على تحضير ملفك ولا تضمن الحصول على التأشيرة، وهي غير تابعة لأي سفارة. اعتمد البوابة الرسمية فقط واحذر من الوسطاء الذين يعدون بتسهيلات.",
 reset:"إلغاء كل العلامات",
 brand:"CheckMyVisa",slogan:"قدّم ملف تأشيرتك دون أن تنسى أي وثيقة.",homeSub:"اختر وجهتك، وأخبرنا سبب سفرك، ثم اتبع قائمة الوثائق الدقيقة.",
 s_pass:"جواز السفر",passName:"تونس",s_dest:"الوجهة",s_motive:"سبب السفر",
 motive:{medical:"زيارة طبية",other:"سبب آخر"},motiveHint:{medical:"علاج أو استشارة أو عملية",other:"سياحة أو عائلة أو أعمال"},
 start:"ابدأ",back:"رجوع",next:"متابعة",stepWord:function(n){return "الخطوة "+n+" من 2"},stepNames:["السبب","ملفك","الوثائق","مساعدة"],
 pTitle:"ملفك",pSub:"بضعة أجوبة لملاءمة القائمة مع وضعك.",dTitle:"وثائقك",dSub:"علّم كل وثيقة بعد تجهيزها.",hTitle:"تحليل بالذكاء الاصطناعي",hSub:"حلّل ملفك أو سبب الرفض.",
 medNote:"زيارة طبية: تريد القنصلية موعدًا حقيقيًا في فرنسا وتكلفة العلاج وإثبات قدرتك على دفعها.",gMed:"زيارتك الطبية",
 destTitle:"رحلتك",destSub:"ما سبب سفرك؟",
 sloganA:"ملف تأشيرتك، مُراجَع",sloganB:"قبل تقديمه",homeSub2:"مستشارك للتأشيرة: نتحقق من أنه لا ينقصك شيء. نحن لا نودع طلبك."
 ,modeTitle:"ماذا تريد أن تفعل؟",modeSub:"CheckMyVisa ينصح ويتحقق. نحن لا نودع طلبك.",mode:{check:["تحقق من ملفي","قبل التقديم: القائمة الدقيقة للوثائق المطلوبة."],appeal:["طعن بعد الرفض","رسالة طعن ونصائح لإعادة التقديم ورسائل نموذجية."]},apTitle:"طعن بعد الرفض",apSub:"أعد بناء ملفك بمساعدة نصائحنا.",adapt:"تكييف القائمة مع وضعي",ask:"إلى أين تسافر؟",
 howTitle:"كيف يعمل",how:[["اختر","وجهتك وسبب السفر."],["أجب","عن بضعة أسئلة حول وضعك."],["علّم","كل وثيقة بعد تجهيزها."]],
 whyTitle:"لماذا يختار المسافرون CheckMyVisa",why:["إرشاد خطوة بخطوة في دقائق","قائمة مناسبة لوضعك: السبب والعمل والعائلة","متاح بالفرنسية والإنجليزية والألمانية والإسبانية والبرتغالية والصينية والعربية","يبقى تقدّمك محفوظًا على هذا الجهاز","مساعدة عند الرفض: طعن ورسائل نموذجية"],whyNote:"CheckMyVisa ينصح ويتحقق من ملفك. لا يودع الطلب ولا يضمن التأشيرة وهو غير تابع لأي سفارة.",
 needTitle:"تحتاج وثائق السفر؟",needSub:"تذكرة طيران، حجز فندق… للتأشيرة، اختر حجوزات قابلة للإلغاء",needFlight:"تذكرة طيران",needHotel:"حجز فندق",spTitle:"شركاؤنا",spSub:"وكالات سفر محلية وشركاء حول العالم.",spLocal:"وكالة سفر محلية",spWorld:"شريك حول العالم",spSlot:"مساحة متاحة",spTag:"برعاية",spJoin:"كن شريكًا",spSoon:"بيانات الاتصال قريبًا",
 s_purpose:"نوع التأشيرة",purpose:{tourism:"سياحة",family:"زيارة عائلية أو للأصدقاء",business:"أعمال"},
 reunTitle:"تأشيرة الإقامة الطويلة",reunText:"الإجراء يختلف عن السفر السياحي: يقدّم الشخص المقيم في فرنسا أولًا طلب لمّ الشمل لدى المكتب الفرنسي للهجرة والاندماج (OFII). هذه القائمة عامة. تأكد من الوثائق على موقع France-Visas ولدى القنصلية لأنها تختلف حسب حالتك.",
 rfTitle:"تحليل ملفك بالذكاء الاصطناعي",rfSub:"صِف وضعك أو سبب الرفض: يساعدك الذكاء الاصطناعي على معرفة ما يجب تصحيحه ويحضّر رسائلك.",
 rfWarn:"مهلة الطعن قصيرة، نحو 30 يومًا بعد التبليغ. اقرأ اليوم سبب الرفض المكتوب في استمارة الرفض.",
 rfInc:["تحليل حالتك بالذكاء الاصطناعي: شرح السبب، وثائق يجب تصحيحها، خطة عمل","رسالة تحفيز أو طعن يحضّرها الذكاء الاصطناعي وقابلة للتعديل","نصائح لإعادة التقديم خطوة بخطوة","4 رسائل تحفيز نموذجية: موظف، عمل حر، طالب، متقاعد","كل ذلك بصيغة PDF، للتحميل أو الاستلام عبر البريد"],
 refHint:"تحليل ملفك أو رفضك بالذكاء الاصطناعي، مع رسائل جاهزة للتعديل.",rfPrice:"سعر واحد، يُعلن قريبًا",rfPriceSub:"دفعة واحدة مسبقًا. تحصل فورًا على التحليل والحزمة: تحميل بصيغة PDF أو استلام عبر البريد.",
 caseLabel:"حالتك باختصار",casePh:"مثال: عدم كفاية وسائل العيش",caseHint:"اكتب سبب الرفض كما هو مذكور في الورقة المسلّمة لك عند الرفض (أو سؤالك).",advMail:"راسل عبر البريد",advWA:"راسل عبر واتساب",advSubject:"طلب نصيحة",advDest:"الوجهة",advCase:"حالتي",pdfBtn:"تحميل الحزمة بصيغة PDF",pdfHint:"في النافذة التي تُفتح، اختر «حفظ بصيغة PDF».",pdfMail:"استلام عبر البريد",rfPay:"ادفع",rfAdvTitle:"نصائح لإعادة التقديم",rfLetTitle:"رسائل للنسخ",
 rfNote:"الرسائل بالفرنسية لأنها موجهة إلى السلطات الفرنسية. عوّض كل ما بين [أقواس]. الصق النص في Word أو Google Docs ثم اطبعه.",
 rfNoGuar:"هذه النماذج تساعدك على عرض ملفك ولا تضمن الحصول على التأشيرة.",copy:"نسخ النص",copied:"تم النسخ",selected:"تم تحديد النص، انسخه",
 adv:["اقرأ استمارة الرفض. الخانة المعلّمة تبيّن السبب الذي يجب إصلاحه.","اختر: الطعن (مهلة قصيرة مذكورة في التبليغ) أو تقديم طلب جديد، وهو يتطلب رسومًا جديدة.","أصلح السبب بإثباتات جديدة. الموارد المالية: كشوف منتظمة دون إيداع كبير مفاجئ. غرض الإقامة: برنامج واضح وحجوزات حقيقية. العودة إلى بلد إقامتك: إثباتات الارتباط (عمل، عائلة، سكن).","حافظ على الانسجام مع الطلب الأول. القنصلية تحتفظ بملفك: يجب أن تتطابق التواريخ والعمل والدخل.","لا توجد مدة انتظار قانونية قبل إعادة التقديم، لكن لا تقدّم الملف نفسه دون تغيير.","لا يستطيع أي وسيط أن يعد بتأشيرة. الوثيقة المزوّرة قد تؤدي إلى عواقب خطيرة منها المنع من الدخول."]}
};
var any=function(){return true};
var ITEMS=[
{id:"fv",g:"steps",w:any,
 fr:["Demande en ligne sur France-Visas, imprimée et signée","Imprimez le récépissé. Le portail officiel est la seule voie pour déposer une demande."],
 en:["Online application on France-Visas, printed and signed","Print the receipt. The official portal is the only route to apply."],es:["Solicitud en línea en France-Visas, impresa y firmada","Imprima el resguardo. El portal oficial es la única vía para presentar una solicitud."],
 ar:["الطلب الإلكتروني على France-Visas، مطبوع وموقّع","اطبع وصل التسجيل. البوابة الرسمية هي الطريقة الوحيدة للتقديم."]},
{id:"appt",g:"steps",w:any,
 fr:["Rendez-vous TLScontact (Tunis ou Sfax) et lettre de confirmation imprimée","À réserver au moins 3 semaines avant le départ et jusqu'à 6 mois avant. Un rendez-vous par personne. Le numéro de passeport doit correspondre à la lettre."],
 en:["TLScontact appointment (Tunis or Sfax) and printed confirmation letter","Book at least 3 weeks before departure and up to 6 months before. One appointment per person. The passport number must match the letter."],es:["Cita en TLScontact (Túnez o Sfax) y carta de confirmación impresa","Resérvela al menos 3 semanas antes de la salida y hasta 6 meses antes. Una cita por persona. El número de pasaporte debe coincidir con el de la carta."],
 ar:["موعد TLScontact (تونس أو صفاقس) ورسالة التأكيد مطبوعة","احجز قبل السفر بـ3 أسابيع على الأقل وحتى 6 أشهر. موعد لكل شخص. يجب أن يطابق رقم جواز السفر الرسالة."]},
{id:"fee",g:"steps",w:any,
 fr:["Frais de visa et frais de service du centre de dépôt","Les montants et le mode de paiement sont indiqués sur France-Visas et sur le site du centre de dépôt. Confirmez-les avant votre rendez-vous."],
 en:["Visa fee and application centre service fee","Amounts and payment method are shown on France-Visas and on the application centre's website. Confirm them before your appointment."],es:["Tasas del visado y gastos de servicio del centro de presentación","Los importes y la forma de pago figuran en France-Visas y en el sitio del centro de presentación. Confírmelos antes de su cita."],
 ar:["رسوم التأشيرة ورسوم خدمة مركز الإيداع","المبالغ وطريقة الدفع مذكورة على موقع France-Visas وعلى موقع مركز الإيداع. تأكد منها قبل موعدك."]},
{id:"passport",g:"core",w:any,
 fr:["Passeport valable 3 mois après votre retour","Délivré depuis moins de 10 ans, avec au moins 2 pages vierges. Apportez aussi les anciens passeports avec visas."],
 en:["Passport valid 3 months after you leave","Issued within the last 10 years, with at least 2 blank pages. Bring older passports that hold visas."],es:["Pasaporte válido 3 meses después de su regreso","Expedido hace menos de 10 años, con al menos 2 páginas en blanco. Lleve también los pasaportes anteriores con visados."],
 ar:["جواز سفر صالح 3 أشهر بعد عودتك","صادر منذ أقل من 10 سنوات وبه صفحتان فارغتان على الأقل. أحضر أيضًا جوازات السفر القديمة التي بها تأشيرات."]},
{id:"passcopy",g:"core",w:any,
 fr:["Copie de la page d'identité du passeport et des anciens visas",""],
 en:["Copy of the passport data page and previous visas",""],es:["Copia de la página de identidad del pasaporte y de los visados anteriores",""],
 ar:["نسخة من صفحة بيانات الجواز والتأشيرات السابقة",""]},
{id:"photos",g:"core",w:any,
 fr:["2 photos d'identité identiques et récentes","35 x 45 mm, en couleur, fond blanc ou très clair, tête nue. Les photos faites à la maison sont souvent refusées."],
 en:["2 identical, recent passport photos","35 x 45 mm, colour, white or very light background, head uncovered. Home-printed photos are often refused."],es:["2 fotos de carné idénticas y recientes","35 x 45 mm, en color, fondo blanco o muy claro, sin cubrir la cabeza. Las fotos hechas en casa suelen ser rechazadas."],
 ar:["صورتا هوية متطابقتان وحديثتان","35 × 45 مم، ملوّنة، خلفية بيضاء أو فاتحة جدًا، دون غطاء للرأس. الصور المطبوعة في البيت تُرفض غالبًا."]},
{id:"cin",g:"core",w:any,
 fr:["Copie de la carte d'identité nationale (CIN)",""],
 en:["Copy of the national ID card (CIN)",""],es:["Copia del documento nacional de identidad (CIN)",""],
 ar:["نسخة من بطاقة التعريف الوطنية",""]},
{id:"civil",g:"core",w:function(s){return s.purpose==="family"||s.party==="family"},
 fr:["Extrait d'acte de naissance avec filiation","Souvent demandé, de moins de 3 mois."],
 en:["Birth certificate extract with filiation","Often requested, less than 3 months old."],es:["Extracto del acta de nacimiento con filiación","A menudo se pide con menos de 3 meses."],
 ar:["مضمون ولادة مع الأصول","يُطلب غالبًا، وعمره أقل من 3 أشهر."]},
{id:"insurance",g:"core",w:any,
 fr:["Assurance voyage médicale, 30 000 € minimum","Valable dans tout l'espace Schengen, avec rapatriement médical, pour la durée complète du séjour."],
 en:["Travel medical insurance, minimum €30,000","Valid across the Schengen area, with medical repatriation, for the whole stay."],es:["Seguro de viaje médico, 30 000 € como mínimo","Válido en todo el espacio Schengen, con repatriación médica, durante toda la estancia."],
 ar:["تأمين سفر طبي بـ30 000 € على الأقل","صالح في كامل فضاء شنغن، ويشمل الإعادة الطبية، ويغطي كامل مدة الإقامة."]},
{id:"transl",g:"core",w:any,opt:1,
 fr:["Traduction française assermentée des documents en arabe","Souvent exigée pour les pièces rédigées en arabe."],
 en:["Sworn French translation of documents written in Arabic","Often required for documents written in Arabic."],es:["Traducción jurada al francés de los documentos en árabe","A menudo se exige para los documentos redactados en árabe."],
 ar:["ترجمة فرنسية محلّفة للوثائق المكتوبة بالعربية","تُطلب غالبًا للوثائق المحرّرة بالعربية."]},
{id:"prev",g:"core",w:any,opt:1,
 fr:["Anciens visas et preuves de voyages passés","Des voyages passés avec retour dans les délais renforcent le dossier."],
 en:["Previous visas and proof of past trips","Past trips returned on time strengthen your file."],es:["Visados anteriores y pruebas de viajes pasados","Los viajes pasados con regreso dentro de plazo refuerzan el expediente."],
 ar:["التأشيرات السابقة وإثباتات الرحلات السابقة","الرحلات السابقة مع العودة في الوقت المحدد تقوّي الملف."]},
{id:"bank",g:"money",w:function(s){return s.pay==="self"},
 fr:["Relevés bancaires des 3 derniers mois et RIB","Évitez les gros dépôts en espèces juste avant la demande. Le solde doit rester cohérent avec la durée du séjour."],
 en:["Bank statements for the last 3 months and your RIB","Avoid large cash deposits just before applying. Your balance should fit the length of the stay."],es:["Extractos bancarios de los 3 últimos meses y RIB","Evite los grandes ingresos en efectivo justo antes de la solicitud. El saldo debe ser coherente con la duración de la estancia."],
 ar:["كشوف الحساب البنكي لآخر 3 أشهر وبيانات الحساب (RIB)","تجنّب الإيداعات النقدية الكبيرة قبل التقديم مباشرة. يجب أن يتناسب الرصيد مع مدة الإقامة."]},
{id:"sp_letter",g:"money",w:function(s){return s.pay==="sponsor"},
 fr:["Lettre de prise en charge du garant","Signée, avec la copie de sa pièce d'identité ou de son titre de séjour."],
 en:["Sponsor's letter of financial support","Signed, with a copy of their ID or residence permit."],es:["Carta de asunción de gastos del garante","Firmada, con la copia de su documento de identidad o de su permiso de residencia."],
 ar:["رسالة تكفّل من الكفيل","موقّعة، مع نسخة من بطاقة هويته أو بطاقة إقامته."]},
{id:"sp_bank",g:"money",w:function(s){return s.pay==="sponsor"},
 fr:["Relevés bancaires et justificatifs de revenus du garant",""],
 en:["Sponsor's bank statements and proof of income",""],es:["Extractos bancarios y justificantes de ingresos del garante",""],
 ar:["كشوف الحساب البنكي وإثباتات دخل الكفيل",""]},
{id:"sp_rel",g:"money",w:function(s){return s.pay==="sponsor"},
 fr:["Preuve du lien avec le garant","Livret de famille, acte de naissance ou autre document officiel."],
 en:["Proof of relationship with the sponsor","Family record, birth certificate or other official document."],es:["Prueba del vínculo con el garante","Libro de familia, partida de nacimiento u otro documento oficial."],
 ar:["إثبات صلة القرابة بالكفيل","دفتر عائلي أو مضمون ولادة أو وثيقة رسمية أخرى."]},
{id:"emp_cert",g:"activity",w:function(s){return s.status==="employee"},
 fr:["Attestation de travail","Poste, date d'embauche et salaire mensuel, sur papier à en-tête de l'employeur."],
 en:["Employment certificate","Position, hire date and monthly salary, on the employer's letterhead."],es:["Certificado de trabajo","Puesto, fecha de contratación y salario mensual, en papel con membrete del empleador."],
 ar:["شهادة عمل","الوظيفة وتاريخ التوظيف والأجر الشهري، على ورقة المؤسسة الرسمية."]},
{id:"emp_leave",g:"activity",w:function(s){return s.status==="employee"&&s.purpose!=="business"},
 fr:["Autorisation de congé de l'employeur","Avec les dates exactes du voyage."],
 en:["Leave authorisation from your employer","With the exact travel dates."],es:["Autorización de vacaciones del empleador","Con las fechas exactas del viaje."],
 ar:["ترخيص عطلة من المشغّل","يتضمن تواريخ السفر بالضبط."]},
{id:"emp_pay",g:"activity",w:function(s){return s.status==="employee"},
 fr:["3 derniers bulletins de paie",""],en:["Last 3 payslips",""],es:["3 últimas nóminas",""],ar:["آخر 3 كشوف أجر",""]},
{id:"emp_cnss",g:"activity",w:function(s){return s.status==="employee"},opt:1,
 fr:["Relevé de sécurité sociale (CNSS, CNRPS, autres)","Montre une activité déclarée et stable."],
 en:["Social security statement (CNSS, CNRPS, others)","Shows declared, stable employment."],es:["Extracto de la seguridad social (CNSS, CNRPS, otros)","Demuestra una actividad declarada y estable."],
 ar:["شهادة الضمان الاجتماعي (CNSS، CNRPS، أخرى)","تُظهر نشاطًا مصرّحًا به ومستقرًا."]},
{id:"self_reg",g:"activity",w:function(s){return s.status==="self"},
 fr:["Registre de commerce, patente ou matricule fiscal","Selon votre activité."],
 en:["Business registration, patente or tax ID","Depending on your activity."],es:["Registro mercantil, patente o número de identificación fiscal","Según su actividad."],
 ar:["السجل التجاري أو الباتيندة أو المعرّف الجبائي","حسب نشاطك."]},
{id:"self_tax",g:"activity",w:function(s){return s.status==="self"},
 fr:["Attestation de situation fiscale et dernières déclarations",""],
 en:["Tax situation certificate and recent tax filings",""],es:["Certificado de situación fiscal y últimas declaraciones",""],
 ar:["شهادة الوضعية الجبائية وآخر التصاريح الجبائية",""]},
{id:"self_bank",g:"activity",w:function(s){return s.status==="self"},
 fr:["Relevés bancaires professionnels",""],en:["Business bank statements",""],es:["Extractos bancarios profesionales",""],ar:["كشوف الحساب البنكي المهني",""]},
{id:"stu_cert",g:"activity",w:function(s){return s.status==="student"},
 fr:["Attestation d'inscription ou de scolarité","Avec la carte d'étudiant."],
 en:["Enrolment or school certificate","With your student card."],es:["Certificado de matrícula o de escolaridad","Con el carné de estudiante."],
 ar:["شهادة تسجيل أو مدرسية","مع بطاقة الطالب."]},
{id:"stu_auth",g:"activity",w:function(s){return s.status==="student"},
 fr:["Autorisation d'absence de l'établissement","Avec les dates du voyage."],
 en:["Absence authorisation from your school","With the travel dates."],es:["Autorización de ausencia del centro de estudios","Con las fechas del viaje."],
 ar:["ترخيص غياب من المؤسسة التعليمية","مع تواريخ السفر."]},
{id:"ret_pen",g:"activity",w:function(s){return s.status==="retired"},
 fr:["Attestation de pension de retraite","Et les relevés montrant son versement."],
 en:["Pension certificate","And statements showing it is paid."],es:["Certificado de pensión de jubilación","Y los extractos que muestren su ingreso."],
 ar:["شهادة جراية التقاعد","وكشوف تُثبت صرفها."]},
{id:"med_hosp",g:"purpose",w:function(s){return s.purpose==="medical"},
 fr:["Attestation du médecin ou de l'établissement de santé en France","Sur papier à en-tête : nature des soins, dates de rendez-vous et durée prévue du séjour."],
 en:["Certificate from the doctor or healthcare facility in France","On letterhead: type of care, appointment dates and expected length of stay."],es:["Certificado del médico o del centro de salud en Francia","En papel con membrete: naturaleza de la atención, fechas de las citas y duración prevista de la estancia."],
 ar:["شهادة من الطبيب أو المؤسسة الصحية في فرنسا","على ورقة رسمية: نوع العلاج وتواريخ المواعيد والمدة المتوقعة للإقامة."]},
{id:"med_cost",g:"purpose",w:function(s){return s.purpose==="medical"},
 fr:["Devis des soins et preuve de paiement ou de prise en charge","Montre que vous pouvez financer les soins en plus du séjour : acompte payé, garantie ou prise en charge écrite."],
 en:["Cost estimate for the care and proof of payment or coverage","Shows you can fund the care on top of the stay: deposit paid, guarantee or written coverage."],es:["Presupuesto de la atención y prueba de pago o de asunción de gastos","Demuestra que puede financiar la atención además de la estancia: anticipo pagado, garantía o asunción de gastos por escrito."],
 ar:["تقدير تكلفة العلاج وإثبات الدفع أو التكفّل","يُثبت قدرتك على تمويل العلاج إضافة إلى الإقامة: عربون مدفوع أو ضمان أو تكفّل كتابي."]},
{id:"med_file",g:"purpose",w:function(s){return s.purpose==="medical"},
 fr:["Dossier médical et rapport de votre médecin en Tunisie","Diagnostic et raison du déplacement. Traduction française assermentée si le document est en arabe."],
 en:["Medical file and report from your doctor in Tunisia","Diagnosis and reason for travelling. Sworn French translation if the document is in Arabic."],es:["Historial médico e informe de su médico en Túnez","Diagnóstico y motivo del desplazamiento. Traducción jurada al francés si el documento está en árabe."],
 ar:["الملف الطبي وتقرير طبيبك في تونس","التشخيص وسبب السفر. ترجمة فرنسية محلّفة إن كانت الوثيقة بالعربية."]},
{id:"med_comp",g:"purpose",w:function(s){return s.purpose==="medical"},opt:1,
 fr:["Accompagnateur éventuel","Si un proche voyage avec vous, il dépose son propre dossier et l'attestation médicale doit le mentionner."],
 en:["Companion, if any","If a relative travels with you, they file their own application and the medical certificate should mention them."],es:["Acompañante, en su caso","Si un allegado viaja con usted, presenta su propio expediente y el certificado médico debe mencionarlo."],
 ar:["المرافق إن وُجد","إذا سافر معك قريب فإنه يقدّم ملفه الخاص ويجب أن تذكره الشهادة الطبية."]},
{id:"kin",g:"purpose",w:function(s){return s.purpose==="family"},
 fr:["Preuve du lien avec la personne que vous visitez","Livret de famille, acte de naissance ou autre document officiel. Ajoutez la copie de sa pièce d'identité ou de son titre de séjour."],
 en:["Proof of your relationship with the person you visit","Family record, birth certificate or other official document. Add a copy of their ID or residence permit."],es:["Prueba del vínculo con la persona a la que visita","Libro de familia, partida de nacimiento u otro documento oficial. Añada la copia de su documento de identidad o de su permiso de residencia."],
 ar:["إثبات صلتك بالشخص الذي تزوره","دفتر عائلي أو مضمون ولادة أو وثيقة رسمية أخرى. أضف نسخة من بطاقة هويته أو بطاقة إقامته."]},
{id:"inv_biz",g:"purpose",w:function(s){return s.purpose==="business"},
 fr:["Lettre d'invitation de l'entreprise ou du salon en France","Elle précise l'objet, les dates et qui prend en charge les frais, avec les coordonnées de l'organisateur."],
 en:["Invitation letter from the company or trade fair in France","It states the purpose, the dates and who covers the costs, with the organiser's contact details."],es:["Carta de invitación de la empresa o de la feria en Francia","Precisa el objeto, las fechas y quién asume los gastos, con los datos de contacto del organizador."],
 ar:["رسالة دعوة من الشركة أو المعرض في فرنسا","تبيّن الغرض والتواريخ ومن يتحمل التكاليف، مع بيانات الاتصال بالمنظّم."]},
{id:"mission",g:"purpose",w:function(s){return s.purpose==="business"&&s.status==="employee"},
 fr:["Ordre de mission de votre employeur","Objet de la mission, dates et prise en charge des frais, sur papier à en-tête."],
 en:["Mission order from your employer","Purpose of the mission, dates and who covers the costs, on letterhead."],es:["Orden de misión de su empleador","Objeto de la misión, fechas y asunción de los gastos, en papel con membrete."],
 ar:["أمر مهمة من المشغّل","غرض المهمة والتواريخ وتحمّل التكاليف، على ورقة المؤسسة الرسمية."]},
{id:"biz_proof",g:"purpose",w:function(s){return s.purpose==="business"&&s.status!=="employee"},
 fr:["Preuves de votre activité et de vos relations d'affaires","Contrats, factures ou échanges avec le partenaire en France."],
 en:["Proof of your activity and business relations","Contracts, invoices or exchanges with your partner in France."],es:["Pruebas de su actividad y de sus relaciones comerciales","Contratos, facturas o intercambios con el socio en Francia."],
 ar:["إثباتات نشاطك وعلاقاتك التجارية","عقود أو فواتير أو مراسلات مع الشريك في فرنسا."]},
{id:"flight",g:"stay",w:any,
 fr:["Réservation de vol aller-retour","Réservation non payée. N'achetez pas de billet non remboursable avant d'avoir le visa."],
 en:["Round-trip flight reservation","Reserved but unpaid. Do not buy a non-refundable ticket before you have the visa."],es:["Reserva de vuelo de ida y vuelta","Reserva sin pagar. No compre un billete no reembolsable antes de tener el visado."],
 ar:["حجز طيران ذهاب وإياب","حجز غير مدفوع. لا تشترِ تذكرة غير قابلة للاسترداد قبل الحصول على التأشيرة."]},
{id:"hotel",g:"stay",w:function(s){return s.stay==="hotel"},
 fr:["Réservation d'hôtel ou de location pour toutes les nuits","Dates et noms des voyageurs conformes au dossier."],
 en:["Hotel or rental reservation for every night","Dates and traveller names must match your file."],es:["Reserva de hotel o de alquiler para todas las noches","Fechas y nombres de los viajeros conformes con el expediente."],
 ar:["حجز فندق أو كراء لكل الليالي","يجب أن تطابق التواريخ وأسماء المسافرين ملفك."]},
{id:"invite",g:"stay",w:function(s){return s.stay==="hosted"},
 fr:["Attestation d'accueil (CERFA) validée par la mairie de l'hôte","Datée de moins de 6 mois. Ajoutez la pièce d'identité de l'hôte, son justificatif de domicile en France, ses revenus et la preuve du lien de parenté."],
 en:["Hosting certificate (CERFA) validated by the host's town hall","Dated within 6 months. Add the host's ID, proof of address in France, proof of income and proof of kinship."],es:["Certificado de acogida (CERFA) validado por el ayuntamiento del anfitrión","Con menos de 6 meses de antigüedad. Añada el documento de identidad del anfitrión, su justificante de domicilio en Francia, sus ingresos y la prueba del parentesco."],
 ar:["شهادة استضافة (CERFA) مصادَق عليها من بلدية المضيف","مؤرخة بأقل من 6 أشهر. أضف هوية المضيف وإثبات إقامته في فرنسا ودخله وإثبات صلة القرابة."]},
{id:"itin",g:"stay",w:any,opt:1,
 fr:["Programme du séjour jour par jour","Utile surtout si vous visitez plusieurs villes."],
 en:["Day-by-day trip plan","Most useful if you visit several cities."],es:["Programa de la estancia día a día","Útil sobre todo si visita varias ciudades."],
 ar:["برنامج الإقامة يومًا بيوم","مفيد خصوصًا إن زرت عدة مدن."]},
{id:"fam_rec",g:"family",w:function(s){return s.party==="family"},
 fr:["Livret de famille ou acte de naissance de chaque enfant","Chaque enfant doit avoir son propre passeport."],
 en:["Family record or birth certificate of each child","Each child needs their own passport."],es:["Libro de familia o partida de nacimiento de cada hijo","Cada hijo debe tener su propio pasaporte."],
 ar:["دفتر عائلي أو مضمون ولادة لكل طفل","يجب أن يملك كل طفل جواز سفره الخاص."]},
{id:"fam_auth",g:"family",w:function(s){return s.party==="family"},
 fr:["Autorisation écrite de l'autre parent","Nécessaire si un enfant voyage avec un seul parent."],
 en:["Written authorisation from the other parent","Needed if a child travels with one parent only."],es:["Autorización escrita del otro progenitor","Necesaria si un hijo viaja con un solo progenitor."],
 ar:["ترخيص كتابي من الوالد الآخر","ضروري إذا سافر الطفل مع أحد والديه فقط."]}
];
/* Family reunification (long-stay visa): general list, to confirm with France-Visas and the consulate. */
var RITEMS=[
{id:"r_ofii",g:"steps",w:any,
 fr:["Décision ou preuve de la demande de regroupement familial déposée en France","La personne qui vit en France dépose d'abord la demande à l'OFII. En règle générale, elle doit résider légalement en France depuis au moins 18 mois."],
 en:["Decision or proof of the family reunification request filed in France","The person living in France files the request with the OFII first. As a rule, they must have lived legally in France for at least 18 months."],es:["Decisión o prueba de la solicitud de reagrupación familiar presentada en Francia","La persona que vive en Francia presenta primero la solicitud ante la OFII. Por regla general, debe residir legalmente en Francia desde hace al menos 18 meses."],
 ar:["قرار أو إثبات طلب لمّ الشمل المقدَّم في فرنسا","يقدّم الشخص المقيم في فرنسا الطلب أولًا لدى OFII. كقاعدة عامة، يجب أن يقيم قانونيًا في فرنسا منذ 18 شهرًا على الأقل."]},
{id:"r_form",g:"steps",w:any,
 fr:["Demande de visa de long séjour sur France-Visas, imprimée et signée","Choisissez le motif famille. Seul le formulaire en vigueur est accepté."],
 en:["Long-stay visa application on France-Visas, printed and signed","Choose the family reason. Only the current form is accepted."],es:["Solicitud de visado de larga estancia en France-Visas, impresa y firmada","Elija el motivo familiar. Solo se acepta el formulario vigente."],
 ar:["طلب تأشيرة الإقامة الطويلة على France-Visas، مطبوع وموقّع","اختر سبب العائلة. لا يُقبل إلا النموذج الساري."]},
{id:"r_appt",g:"steps",w:any,
 fr:["Rendez-vous de dépôt du dossier","Au centre indiqué par France-Visas. Gardez la confirmation imprimée."],
 en:["Appointment to submit your file","At the centre shown on France-Visas. Keep the printed confirmation."],es:["Cita para presentar el expediente","En el centro indicado por France-Visas. Conserve la confirmación impresa."],
 ar:["موعد إيداع الملف","في المركز المحدد على France-Visas. احتفظ بالتأكيد مطبوعًا."]},
{id:"r_fee",g:"steps",w:any,
 fr:["Frais de visa de long séjour","Le montant dépend du type de visa. Confirmez-le sur France-Visas avant de payer."],
 en:["Long-stay visa fee","The amount depends on the visa type. Confirm it on France-Visas before paying."],es:["Tasas del visado de larga estancia","El importe depende del tipo de visado. Confírmelo en France-Visas antes de pagar."],
 ar:["رسوم تأشيرة الإقامة الطويلة","يختلف المبلغ حسب نوع التأشيرة. تأكد منه على France-Visas قبل الدفع."]},
{id:"r_pass",g:"core",w:any,
 fr:["Passeport valide, original et copie des pages utiles","Avec des pages vierges. Ajoutez les anciens visas et tampons français."],
 en:["Valid passport, original and copy of the useful pages","With blank pages. Add previous visas and French stamps."],es:["Pasaporte válido, original y copia de las páginas útiles","Con páginas en blanco. Añada los visados y sellos franceses anteriores."],
 ar:["جواز سفر صالح، الأصل ونسخة من الصفحات المفيدة","به صفحات فارغة. أضف التأشيرات السابقة والأختام الفرنسية."]},
{id:"r_photos",g:"core",w:any,
 fr:["2 photos d'identité récentes","35 x 45 mm, en couleur, fond blanc ou très clair."],
 en:["2 recent passport photos","35 x 45 mm, colour, white or very light background."],es:["2 fotos de carné recientes","35 x 45 mm, en color, fondo blanco o muy claro."],
 ar:["صورتا هوية حديثتان","35 × 45 مم، ملوّنة، خلفية بيضاء أو فاتحة جدًا."]},
{id:"r_cin",g:"core",w:any,
 fr:["Copie de la carte d'identité nationale (CIN)",""],
 en:["Copy of the national ID card (CIN)",""],es:["Copia del documento nacional de identidad (CIN)",""],
 ar:["نسخة من بطاقة التعريف الوطنية",""]},
{id:"r_birth",g:"core",w:any,
 fr:["Acte de naissance, copie intégrale","Récent, avec filiation."],
 en:["Birth certificate, full copy","Recent, with filiation."],es:["Partida de nacimiento, copia íntegra","Reciente, con filiación."],
 ar:["مضمون ولادة، نسخة كاملة","حديث، مع الأصول."]},
{id:"r_mar",g:"family",w:any,
 fr:["Acte de mariage, copie intégrale, et livret de famille",""],
 en:["Marriage certificate, full copy, and family record",""],es:["Acta de matrimonio, copia íntegra, y libro de familia",""],
 ar:["عقد زواج، نسخة كاملة، ودفتر عائلي",""]},
{id:"r_child",g:"family",w:function(s){return s.party==="family"},
 fr:["Acte de naissance de chaque enfant et livret de famille","Chaque enfant doit avoir son propre passeport."],
 en:["Birth certificate of each child and family record","Each child needs their own passport."],es:["Partida de nacimiento de cada hijo y libro de familia","Cada hijo debe tener su propio pasaporte."],
 ar:["مضمون ولادة لكل طفل ودفتر عائلي","يجب أن يملك كل طفل جواز سفره الخاص."]},
{id:"r_auth",g:"family",w:function(s){return s.party==="family"},
 fr:["Autorisation de l'autre parent, signature légalisée","Nécessaire si l'enfant rejoint la France avec un seul parent."],
 en:["Authorisation from the other parent, legalised signature","Needed if the child joins France with one parent only."],es:["Autorización del otro progenitor, con firma legalizada","Necesaria si el niño viaja a Francia con un solo progenitor."],
 ar:["ترخيص من الوالد الآخر، بإمضاء مصادَق عليه","ضروري إذا التحق الطفل بفرنسا مع أحد والديه فقط."]},
{id:"r_transl",g:"core",w:any,opt:1,
 fr:["Traduction française assermentée des actes en arabe","Souvent exigée pour les actes rédigés en arabe."],
 en:["Sworn French translation of documents in Arabic","Often required for documents written in Arabic."],es:["Traducción jurada al francés de las actas en árabe","A menudo se exige para las actas redactadas en árabe."],
 ar:["ترجمة فرنسية محلّفة للوثائق بالعربية","تُطلب غالبًا للوثائق المحرّرة بالعربية."]}
];
var ORDER=["steps","core","purpose","money","activity","stay","family"];
/* ===== Persistance versionnée (localStorage) =====
   Enveloppe : {v:<version>, t:<horodatage>, d:<état>}. Chaque changement de forme du schéma incrémente SCHEMA_V
   et ajoute une fonction dans MIGRATIONS (clé = version de départ). Données illisibles ou trop récentes :
   copie dans CORRUPT_KEY puis retour aux valeurs par défaut (jamais d'exécution de données non validées). */
var KEY="dossier-schengen-v2",SCHEMA_V=2,LEGACY_KEYS=["dossier-schengen-v1"],CORRUPT_KEY="dossier-schengen-corrupt";
var S_DEFAULT={pp:"",pd:"",lang:"fr",step:0,mode:"check",motive:"other",country:"fr",origin:"tn",gov:"",paid:false,pack:false,purpose:"tourism",status:"employee",party:"alone",stay:"hotel",pay:"self",done:{}};
var S=JSON.parse(JSON.stringify(S_DEFAULT));
var MIGRATIONS={
 1:function(d){return d} /* v1 -> v2 : même contenu, nouveau conteneur versionné ; le tri se fait dans sanitizeState */
};
function sanitizeState(o){
  var r=JSON.parse(JSON.stringify(S_DEFAULT));
  if(!o||typeof o!=="object"||Array.isArray(o))return r;
  ["lang","mode","motive","country","origin","gov","purpose","status","party","stay","pay","need","pgov","pt","agent","evc"].forEach(function(k){
    if(typeof o[k]==="string"&&o[k].length<=64&&/^[\w-]*$/.test(o[k]))r[k]=o[k]});
  if(typeof o.refus==="string")r.refus=o.refus.slice(0,300);
  if(typeof o.tok==="string"&&o.tok.length<=1024)r.tok=o.tok;
  ["paid","pack"].forEach(function(k){if(typeof o[k]==="boolean")r[k]=o[k]});
  ["step","back"].forEach(function(k){var n=o[k];if(typeof n==="number"&&isFinite(n)&&Math.floor(n)===n&&n>=0&&n<=13)r[k]=n});
  if(o.done&&typeof o.done==="object"&&!Array.isArray(o.done)){var c=0,id;for(id in o.done){if(/^[A-Za-z0-9_]{1,32}$/.test(id)&&o.done[id]===true&&c<300){r.done[id]=true;c++}}}
  if(["fr","en","es","ar"].indexOf(r.lang)<0)r.lang="fr";
  if(["tn","ma","dz"].indexOf(r.origin)<0)r.origin="tn";
  if(["check","appeal"].indexOf(r.mode)<0)r.mode="check";
  return r;
}
function readJson(k){var raw=localStorage.getItem(k);if(raw==null)return {raw:null};try{return {raw:raw,val:JSON.parse(raw)}}catch(e){return {raw:raw,bad:true}}}
function quarantine(raw,key){try{localStorage.setItem(CORRUPT_KEY,String(raw).slice(0,20000));localStorage.removeItem(key)}catch(e){}}
function migrate(d,from){var v=from;while(v<SCHEMA_V){d=(MIGRATIONS[v]||function(x){return x})(d);v++}return d}
function loadState(){
  try{
    var cur=readJson(KEY);
    if(cur.raw!=null){
      var e=cur.val;
      if(cur.bad||!e||typeof e!=="object"||typeof e.v!=="number"||!e.d||e.v<1||e.v>SCHEMA_V){quarantine(cur.raw,KEY);return null}
      return sanitizeState(migrate(e.d,e.v));
    }
    for(var i=0;i<LEGACY_KEYS.length;i++){
      var lg=readJson(LEGACY_KEYS[i]);
      if(lg.raw==null)continue;
      localStorage.removeItem(LEGACY_KEYS[i]);
      if(lg.bad){quarantine(lg.raw,LEGACY_KEYS[i]);return null}
      return sanitizeState(migrate(lg.val,1));
    }
  }catch(err){}
  return null;
}
(function(){var o=loadState();if(o){for(var k in o)S[k]=o[k]}})();
/* Langue choisie (menu 🌐) : FR / EN / AR traduits ici ; PT, DE et ZH s'affichent en anglais puis sont remplacés ci-dessous. */
var PREF=window.CMVLang?CMVLang.pick():S.lang;
if(UI[PREF])S.lang=PREF;else if(/^(pt|zh|de)$/.test(PREF))S.lang="en";
if(!UI[S.lang])S.lang="fr";
/* Portugais, allemand et chinois : l'application s'affiche en anglais puis chaque texte exact est remplacé par sa traduction (i18n/pt|de|zh/visa-app.js). */
(function(){if(!/^(pt|de|zh)$/.test(PREF)||UI[PREF])return;var D=null,busy=false,A=["placeholder","title","aria-label","alt"];
function nk(x){return String(x).replace(/\s+/g," ").trim()}
function lk1(x){if(D[x])return D[x];var ns=[],g=x.replace(/\d+/g,function(m){ns.push(m);return"{n}"});if(!ns.length||!D[g])return null;var i=0;return D[g].replace(/\{n\}/g,function(){return ns[i++]})}
function lk(x){var v=lk1(x);if(v)return v;var m=x.match(/^(⚠ )?([\s\S]*?)( ↗)?$/);if(m&&(m[1]||m[3])){v=lk1(m[2]);if(v)return(m[1]||"")+v+(m[3]||"")}var rx=window["VA_"+PREF.toUpperCase()+"_RX"];if(rx){v=rx(x,function(q){return lk1(q)||q});if(v)return v}if(x.indexOf(" · ")<0)return null;var ok=false,o=x.split(" · ").map(function(q){var r=lk1(q);if(r)ok=true;return r||q});return ok?o.join(" · "):null}
function pass(r){if(!D||!r)return;busy=true;try{var w=document.createTreeWalker(r,4,null),n,l=[];while((n=w.nextNode())){var p=n.parentNode;if(p&&!/^(SCRIPT|STYLE)$/.test(p.nodeName)&&!(p.closest&&p.closest(".lf-ov,.cmv-lang,[data-no-tr]"))&&/\S/.test(n.nodeValue))l.push(n)}
l.forEach(function(t){var v=lk(nk(t.nodeValue));if(v){var nv=t.nodeValue.replace(/\S[\s\S]*\S|\S/,v);if(nv!==t.nodeValue)t.nodeValue=nv}});
if(r.querySelectorAll){[].slice.call(r.querySelectorAll("*")).concat(r.nodeType===1?[r]:[]).forEach(function(e){A.forEach(function(a){var x=e.getAttribute&&e.getAttribute(a);if(x){var v=lk(nk(x));if(v&&v!==x)e.setAttribute(a,v)}})})}}catch(e){}busy=false}
function go(){var R=window["VA_"+PREF.toUpperCase()];if(!R)return;D={};for(var k in R)D[nk(k)]=R[k];document.documentElement.setAttribute("data-"+PREF,"1");pass(document.body);new MutationObserver(function(m){if(busy)return;m.forEach(function(x){[].forEach.call(x.addedNodes,function(n){pass(n.nodeType===1?n:n.parentNode)});if(x.type==="characterData")pass(x.target.parentNode)})}).observe(document.body,{childList:true,subtree:true,characterData:true})}
var sc=document.createElement("script");sc.src="./i18n/"+PREF+"/visa-app.js";sc.onload=go;document.head.appendChild(sc)})();
(function(){try{var q=new URLSearchParams(location.search);if(q.has("accueil")){S.step=0;S.back=0;save();q.delete("accueil");var qs=q.toString();history.replaceState(null,"",location.pathname+(qs?"?"+qs:"")+location.hash)}}catch(e){}})();
function save(){try{localStorage.setItem(KEY,JSON.stringify({v:SCHEMA_V,t:Date.now(),d:S}));localStorage.setItem("vc_lang",(/^(pt|zh|de)$/.test(PREF))&&!UI[PREF]?PREF:S.lang)}catch(e){}}
save(); /* écrit tout de suite l'état migré (l'ancienne clé a été supprimée) */
/* Effacement complet des données locales (bouton « tout effacer » à brancher si besoin). */
function wipeLocalData(){try{localStorage.removeItem(KEY);localStorage.removeItem(CORRUPT_KEY);LEGACY_KEYS.forEach(function(k){localStorage.removeItem(k)})}catch(e){}S=sanitizeState(null)}
var $=function(id){return document.getElementById(id)};
function chips(q,label){
  var t=UI[S.lang],h='<div class="q"><div class="q-label">'+label+'</div><div class="chips" role="group" aria-label="'+label+'">';
  Object.keys(t[q]).forEach(function(v){h+='<button type="button" class="chip" data-q="'+q+'" data-v="'+v+'" aria-pressed="'+(S[q]===v)+'">'+t[q][v]+'</button>'});
  return h+'</div></div>';
}
/* ===== Paiement et déblocage =====
   PAY_URL / PAY_URL2 : anciens liens directs, laissés vides tant que Konnect et Flouci ne sont pas activés.
   Les codes ne sont PLUS stockés dans cette page : ils sont vérifiés par votre serveur (voir ARCHITECTURE-SECURITE.md).
   UNLOCK_URL : adresse HTTPS de l'API, par exemple "https://api.votre-domaine.tn/v1/unlock". Vide = déblocage désactivé.
   UNLOCK_DEV_MODE : true uniquement pour tester sans serveur (compare l'empreinte SHA-256 du code ; jamais en production). */
var PAY_URL="";
var PAY_URL2="";
var UNLOCK_URL="https://visa-proxy.rabehfly.workers.dev/unlock";
var PACK_URL="https://visa-proxy.rabehfly.workers.dev/pack";
var UNLOCK_TIMEOUT_MS=8000;
var N48={fr:"Modification possible pendant 48 h maximum après la demande, uniquement sur les dates. Le nom et le prénom ne sont jamais modifiables. Passé ce délai, faites une nouvelle demande.",en:"Changes are possible for 48 hours maximum after your request, dates only. First and last name can never be changed. After that, make a new request.",es:"Se puede modificar durante 48 h como máximo tras la solicitud, y solo las fechas. El apellido y el nombre no se pueden modificar nunca. Pasado ese plazo, haga una nueva solicitud.",ar:"يمكن التعديل خلال 48 ساعة كحد أقصى بعد الطلب، وللتواريخ فقط. لا يمكن أبدًا تعديل الاسم واللقب. بعد هذه المدة قدّم طلبًا جديدًا."};
function n48(l){l=l||S.lang;return '<p class="n48" role="note">'+(N48[l]||N48.fr)+'</p>'}
var NXT={fr:"Nous vous informerons dès que les moyens de paiement sécurisés seront disponibles. Vous pourrez ensuite confirmer votre réservation.",en:"We will let you know when secure payment methods are available. You can then confirm your booking.",es:"Le avisaremos en cuanto estén disponibles los medios de pago seguros. Después podrá confirmar su reserva.",ar:"سنُعلمك عند توفر وسائل الدفع الآمنة، لتتمكن بعدها من تأكيد الحجز."};
function laterNotice(a){return '<div class="later-notice" role="region"><p>'+(NXT[S.lang]||NXT.fr)+'</p></div>'}
function paymentMethodsHtml(lang){
  var L=lang||S.lang;
  var T={
    fr:{title:"Moyens de paiement",soon:"Bientôt disponible",desc:"Les paiements en ligne seront activés après validation des partenariats. Aucun paiement n'est demandé pour le moment.",bill:"Adresse de facturation",billText:"Cette rubrique sera complétée lors de l’activation du paiement sécurisé. Aucune adresse ni donnée bancaire n’est collectée à ce stade.",secure:"Paiement sécurisé",pending:"Activation en cours"},
    en:{title:"Payment methods",soon:"Coming soon",desc:"Online payments will be enabled once our provider partnerships are confirmed. No payment is requested at this time.",bill:"Billing address",billText:"This section will be completed when secure checkout is activated. No address or banking details are collected at this stage.",secure:"Secure checkout",pending:"Activation in progress"},es:{title:"Medios de pago",soon:"Disponible próximamente",desc:"Los pagos en línea se activarán tras la validación de los acuerdos con socios. Por ahora no se solicita ningún pago.",bill:"Dirección de facturación",billText:"Este apartado se completará al activarse el pago seguro. En esta fase no se recoge ninguna dirección ni dato bancario.",secure:"Pago seguro",pending:"Activación en curso"},
    ar:{title:"وسائل الدفع",soon:"قريبًا",desc:"سيتم تفعيل الدفع عبر الإنترنت بعد تأكيد الشراكات مع مزودي الخدمة. لا يُطلب أي دفع حاليًا.",bill:"عنوان الفوترة",billText:"سيتم استكمال هذا القسم عند تفعيل الدفع الآمن. لا نجمع حاليًا أي عنوان أو بيانات مصرفية.",secure:"دفع آمن",pending:"جارٍ التفعيل"}
  };
  var t=T[L]||T.fr;
  var konnect='<svg class="provider-logo konnect-logo" viewBox="0 0 172 44" role="img" aria-label="Konnect"><g fill="none" stroke="#9bdc36" stroke-width="5" stroke-linecap="square" stroke-linejoin="miter"><path d="M8 7h12v12H8zM25 7h12v12H25zM8 24h12v12H8z"/><path d="M25 24l12 12M37 24L25 36"/></g><text x="48" y="30" fill="#12334a" font-family="Arial,sans-serif" font-size="25" font-weight="700" letter-spacing="-1">konnect</text></svg>';
  var flouci='<svg class="provider-logo flouci-logo" viewBox="0 0 172 44" role="img" aria-label="Flouci"><g transform="translate(4 5)"><path d="M4 7c8-7 18-5 22 2 4 8-2 18-12 19-5 1-10-1-13-5 9 2 16-3 16-9 0-5-5-8-13-7z" fill="#ef8b47"/><path d="M12 25c8 2 15-3 15-10 0-4-2-7-6-9 10 3 14 14 7 22-7 8-20 6-25-1 3 0 6-1 9-2z" fill="#0eaa7e"/></g><text x="43" y="30" fill="#153b43" font-family="Arial,sans-serif" font-size="25" font-weight="700" letter-spacing="-1">flouci</text></svg>';
  return '<section class="payment-hub" role="region" aria-label="'+t.title+'">'+
    '<div class="payment-hub-head"><div><span class="payment-kicker">'+t.secure+'</span><b class="payment-title">'+t.title+'</b></div><span class="payment-state">'+t.pending+'</span></div>'+
    '<div class="provider-grid">'+
      '<div class="provider-card provider-konnect"><div class="provider-logo-wrap">'+konnect+'</div><span class="provider-status">'+t.soon+'</span></div>'+
      '<div class="provider-card provider-flouci"><div class="provider-logo-wrap">'+flouci+'</div><span class="provider-status">'+t.soon+'</span></div>'+
    '</div>'+
    '<p class="payment-disclaimer">'+t.desc+'</p>'+
    '<div class="billing-card"><div class="billing-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/></svg></div><div class="billing-copy"><b>'+t.bill+'</b><p>'+t.billText+'</p></div><span class="billing-lock" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></span></div>'+
  '</section>';
}

var UNLOCK_DEV_MODE=false;
var UNLOCK_DEV_HASHES={advisors:[],pack:[]};
var UNX={
 fr:{format:"Code invalide : 4 à 32 caractères (lettres, chiffres, tiret).",bad:"Code incorrect ou déjà utilisé.",rate:"Trop d'essais. Réessayez dans quelques minutes.",timeout:"Le serveur met trop de temps à répondre. Réessayez.",network:"Pas de connexion. Vérifiez votre réseau puis réessayez.",server:"Service momentanément indisponible. Réessayez plus tard.",off:"Le déblocage n'est pas encore activé.",checking:"Vérification…"},
 en:{format:"Invalid code: 4 to 32 characters (letters, digits, hyphen).",bad:"Incorrect or already used code.",rate:"Too many attempts. Try again in a few minutes.",timeout:"The server is taking too long to answer. Try again.",network:"No connection. Check your network and try again.",server:"Service temporarily unavailable. Try again later.",off:"Unlocking is not enabled yet.",checking:"Checking…"},es:{format:"Código no válido: de 4 a 32 caracteres (letras, cifras, guion).",bad:"Código incorrecto o ya utilizado.",rate:"Demasiados intentos. Inténtelo de nuevo en unos minutos.",timeout:"El servidor tarda demasiado en responder. Inténtelo de nuevo.",network:"Sin conexión. Compruebe su red y vuelva a intentarlo.",server:"Servicio no disponible momentáneamente. Inténtelo más tarde.",off:"El desbloqueo todavía no está activado.",checking:"Verificando…"},
 ar:{format:"رمز غير صالح: من 4 إلى 32 حرفًا (حروف وأرقام وشرطة).",bad:"الرمز غير صحيح أو مستعمل من قبل.",rate:"محاولات كثيرة. أعد المحاولة بعد دقائق.",timeout:"الخادم يتأخر في الرد. أعد المحاولة.",network:"لا يوجد اتصال. تحقق من الشبكة ثم أعد المحاولة.",server:"الخدمة غير متاحة مؤقتًا. أعد المحاولة لاحقًا.",off:"لم يتم تفعيل فتح الخدمة بعد.",checking:"جارٍ التحقق…"}
};
/* fetch JSON avec délai maximal ; ne lève jamais d'exception : renvoie {ok,status,data} ou {ok:false,status:0,err:"timeout"|"network"} */
function fetchJson(url,opts,ms){
  var ctl=typeof AbortController==="function"?new AbortController():null,timer=null,o=Object.assign({credentials:"omit",cache:"no-store"},opts);
  if(ctl){o.signal=ctl.signal;timer=setTimeout(function(){ctl.abort()},ms)}
  return fetch(url,o).then(function(r){
    clearTimeout(timer);
    return r.text().then(function(t){var d=null;try{d=t?JSON.parse(t):null}catch(e){}return {ok:r.ok,status:r.status,data:d}});
  },function(err){clearTimeout(timer);return {ok:false,status:0,err:(err&&err.name==="AbortError")?"timeout":"network"}});
}
function statusToErr(st){return st===429?"rate":(st===400||st===401||st===403||st===404||st===409||st===410||st===422)?"bad":"server"}
function sha256Hex(txt){
  if(!(window.crypto&&crypto.subtle))return Promise.reject(new Error("no-subtle"));
  return crypto.subtle.digest("SHA-256",new TextEncoder().encode(txt)).then(function(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return ("0"+x.toString(16)).slice(-2)}).join("")});
}
/* kind : "advisors" (liste des agences) ou "pack" (pack recours). Renvoie une promesse {ok:true,token} ou {ok:false,err}. */
function verifyCode(kind,code){
  if(!UNLOCK_URL){
    if(!UNLOCK_DEV_MODE)return Promise.resolve({ok:false,err:"off"});
    return sha256Hex(code).then(function(h){return (UNLOCK_DEV_HASHES[kind]||[]).indexOf(h)>-1?{ok:true,token:"dev"}:{ok:false,err:"bad"}},function(){return {ok:false,err:"server"}});
  }
  return fetchJson(UNLOCK_URL,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({kind:kind,code:code})},UNLOCK_TIMEOUT_MS).then(function(r){
    if(r.err)return {ok:false,err:r.err};
    if(r.ok&&r.data&&r.data.ok===true&&typeof r.data.token==="string")return {ok:true,token:r.data.token};
    return {ok:false,err:r.ok?"bad":statusToErr(r.status)};
  });
}
function doUnlock(kind,inputId,errId,btn){
  var X=UNX[S.lang],err=$(errId),code=($(inputId).value||"").trim().toUpperCase();
  err.setAttribute("role","alert");err.textContent="";$(inputId).setAttribute("aria-invalid","false");
  if(!/^[A-Z0-9-]{4,32}$/.test(code)){err.textContent=X.format;$(inputId).setAttribute("aria-invalid","true");$(inputId).focus();return}
  btn.disabled=true;btn.setAttribute("aria-busy","true");err.textContent=X.checking;
  verifyCode(kind,code).then(function(r){
    btn.disabled=false;btn.removeAttribute("aria-busy");
    if(!r.ok){err.textContent=X[r.err]||X.server;$(inputId).setAttribute("aria-invalid","true");return}
    S.pack=true;S.tok=r.token;PACK_STATE="idle"
    save();render();
  });
}
/* Les lettres du pack ne sont plus dans cette page : elles sont servies par le Worker (/pack) avec le jeton obtenu après un code valide. */
var PACK=[],PACK_STATE="idle";
var PKX={fr:{load:"Chargement du pack…",err:"Impossible de charger le pack. Vérifiez votre connexion.",retry:"Réessayer",exp:"Votre accès a expiré. Saisissez un nouveau code."},en:{load:"Loading the pack…",err:"Could not load the pack. Check your connection.",retry:"Retry",exp:"Your access has expired. Enter a new code."},es:{load:"Cargando el pack…",err:"No se ha podido cargar el pack. Compruebe su conexión.",retry:"Reintentar",exp:"Su acceso ha caducado. Introduzca un código nuevo."},ar:{load:"جارٍ تحميل الحزمة…",err:"تعذّر تحميل الحزمة. تحقق من اتصالك.",retry:"إعادة المحاولة",exp:"انتهت صلاحية وصولك. أدخل رمزاً جديداً."}};
function loadPack(){
  if(PACK_STATE==="loading"||PACK_STATE==="ok"||!S.pack||!S.tok||!PACK_URL)return;
  PACK_STATE="loading";
  fetchJson(PACK_URL,{method:"GET",headers:{"Accept":"application/json","Authorization":"Bearer "+S.tok}},UNLOCK_TIMEOUT_MS).then(function(r){
    if(r.ok&&r.data&&Array.isArray(r.data.pack)){PACK=r.data.pack.filter(function(p){return p&&typeof p.id==="string"&&p.t&&typeof p.body==="string"});PACK_STATE="ok"}
    else if(r.status===401||r.status===403){S.pack=false;S.tok="";PACK_STATE="expired";save()}
    else PACK_STATE="err";
    if(S.step===5)render();
  });
}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function renderRefus(t){
  var L=S.lang,h='<h2>'+t.rfTitle+'</h2><p class="rf-sub">'+t.rfSub+'</p>';
  if(S.mode==="appeal")h+='<div class="book"><p>'+t.rfWarn+'</p></div>';
  if(!S.pack){
    if(PACK_STATE==="expired")h+='<p class="ag-err" role="alert">'+PKX[L].exp+'</p>';
    h+='<ul class="inc">'+t.rfInc.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ul>';
  }else{
    h+='<div class="act"><button type="button" class="pay wide" data-print="1">'+t.pdfBtn+'</button><p class="rf-sub">'+t.pdfHint+'</p>'+(SITE.email?'<a class="reset" href="mailto:'+SITE.email+'?subject='+encodeURIComponent("CheckMyVisa - Pack recours")+'">'+t.pdfMail+'</a>':'')+'</div>';
    h+='<h2>'+t.rfAdvTitle+'</h2><ol class="adv">'+t.adv.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ol>';
    h+=anHtml();
    h+=aiHtml();
    h+='<h2>'+t.rfLetTitle+'</h2><p class="rf-sub">'+t.rfNote+'</p>';
    if(PACK_STATE!=="ok"){var K=PKX[L];loadPack();h+='<p class="rf-sub" role="status">'+(PACK_STATE==="err"?K.err:K.load)+'</p>'+(PACK_STATE==="err"?'<button type="button" class="reset" data-pkretry="1">'+K.retry+'</button>':'');$("refus").innerHTML=h;return}
    PACK.forEach(function(p){
      h+='<details class="lt"><summary>'+p.t[L]+'</summary><div class="lt-body"><pre class="letter" id="pk-'+p.id+'">'+esc(p.body)+'</pre><button type="button" class="cp" data-copy="'+p.id+'">'+t.copy+'</button> <button type="button" class="cp" data-pdf="'+p.id+'">'+({fr:"Enregistrer en PDF",en:"Save as PDF",es:"Guardar en PDF",ar:"حفظ بصيغة PDF"})[L]+'</button></div></details>';
    });
  }
  h+='<p class="ag-note">'+t.rfNoGuar+'</p>';
  $("refus").innerHTML=h;
}
function copyLetter(btn){
  var t=UI[S.lang],pre=$("pk-"+btn.dataset.copy);
  function pick(){var r=document.createRange();r.selectNodeContents(pre);var s=window.getSelection();s.removeAllRanges();s.addRange(r);btn.textContent=t.selected}
  function ok(){btn.textContent=t.copied;setTimeout(function(){btn.textContent=t.copy},1800)}
  try{navigator.clipboard.writeText(pre.textContent).then(ok,pick)}catch(e){pick()}
}
function C(id,fr,en,ar,ready){var es=en;try{es=new Intl.DisplayNames(["es"],{type:"region"}).of(id==="uk"?"GB":id.toUpperCase())||en}catch(e){}if(es===id.toUpperCase())es=en;
  return {id:id,ready:!!ready,n:{fr:fr,en:en,es:es,ar:ar}}}
var COUNTRIES=[
 C("fr","France","France","فرنسا",true),
 C("de","Allemagne","Germany","ألمانيا",true),C("it","Italie","Italy","إيطاليا",true),C("es","Espagne","Spain","إسبانيا",true),
 C("be","Belgique","Belgium","بلجيكا",true),C("nl","Pays-Bas","Netherlands","هولندا",true),C("ch","Suisse","Switzerland","سويسرا",true),
 C("at","Autriche","Austria","النمسا",true),C("dk","Danemark","Denmark","الدنمارك",true),C("fi","Finlande","Finland","فنلندا",true),
 C("pt","Portugal","Portugal","البرتغال"),C("gr","Grèce","Greece","اليونان"),C("pl","Pologne","Poland","بولندا"),C("cz","Tchéquie","Czechia","التشيك"),
 C("hu","Hongrie","Hungary","المجر"),C("se","Suède","Sweden","السويد"),C("no","Norvège","Norway","النرويج"),C("mt","Malte","Malta","مالطا"),
 C("lu","Luxembourg","Luxembourg","لوكسمبورغ"),C("hr","Croatie","Croatia","كرواتيا"),C("si","Slovénie","Slovenia","سلوفينيا"),C("sk","Slovaquie","Slovakia","سلوفاكيا"),
 C("lt","Lituanie","Lithuania","ليتوانيا"),C("lv","Lettonie","Latvia","لاتفيا"),C("ee","Estonie","Estonia","إستونيا"),C("is","Islande","Iceland","آيسلندا"),
 C("li","Liechtenstein","Liechtenstein","ليختنشتاين"),C("bg","Bulgarie","Bulgaria","بلغاريا"),C("ro","Roumanie","Romania","رومانيا"),
 C("ca","Canada","Canada","كندا"),C("us","États-Unis","United States","الولايات المتحدة",true),C("gb","Royaume-Uni","United Kingdom","المملكة المتحدة"),
 C("ae","Émirats arabes unis","United Arab Emirates","الإمارات العربية المتحدة"),C("sa","Arabie saoudite","Saudi Arabia","السعودية"),
 C("jp","Japon","Japan","اليابان"),C("au","Australie","Australia","أستراليا"),C("nz","Nouvelle-Zélande","New Zealand","نيوزيلندا"),C("cn","Chine","China","الصين")
];
function G(id,fr,en,ar,h){return {id:id,n:{fr:fr,en:en,es:en,ar:ar},h:h||null}}
var GOVS=[
 G("tunis","Tunis","Tunis","تونس"),G("ariana","Ariana","Ariana","أريانة"),G("benarous","Ben Arous","Ben Arous","بن عروس"),G("manouba","Manouba","Manouba","منوبة"),
 G("nabeul","Nabeul","Nabeul","نابل",{fr:"Hammamet, Nabeul, Kélibia",en:"Hammamet, Nabeul, Kelibia",es:"Hammamet, Nabeul, Kelibia",ar:"الحمامات، نابل، قليبية"}),
 G("zaghouan","Zaghouan","Zaghouan","زغوان"),G("bizerte","Bizerte","Bizerte","بنزرت"),G("beja","Béja","Beja","باجة"),G("jendouba","Jendouba","Jendouba","جندوبة"),
 G("kef","Le Kef","Kef","الكاف"),G("siliana","Siliana","Siliana","سليانة"),
 G("sousse","Sousse","Sousse","سوسة",{fr:"Sousse, Port El Kantaoui",en:"Sousse, Port El Kantaoui",es:"Susa, Port El Kantaoui",ar:"سوسة، بورت القنطاوي"}),
 G("monastir","Monastir","Monastir","المنستير"),G("mahdia","Mahdia","Mahdia","المهدية"),G("sfax","Sfax","Sfax","صفاقس"),G("kairouan","Kairouan","Kairouan","القيروان"),
 G("kasserine","Kasserine","Kasserine","القصرين",{fr:"Kasserine, Feriana",en:"Kasserine, Feriana",es:"Kasserine, Feriana",ar:"القصرين، فريانة"}),
 G("sidibouzid","Sidi Bouzid","Sidi Bouzid","سيدي بوزيد"),G("gabes","Gabès","Gabes","قابس"),
 G("medenine","Médenine","Medenine","مدنين",{fr:"Djerba, Zarzis, Médenine",en:"Djerba, Zarzis, Medenine",es:"Djerba, Zarzis, Medenine",ar:"جربة، جرجيس، مدنين"}),
 G("tataouine","Tataouine","Tataouine","تطاوين"),G("gafsa","Gafsa","Gafsa","قفصة"),G("tozeur","Tozeur","Tozeur","توزر"),G("kebili","Kébili","Kebili","قبلي")
];
/* Main towns shown in brackets after each governorate: [Latin names, Arabic names]. */
var TOWNS={
 tunis:["La Marsa, Carthage, Le Bardo","المرسى، قرطاج، باردو"],ariana:["Raoued, La Soukra, Sidi Thabet","رواد، سكرة، سيدي ثابت"],
 benarous:["Radès, Ezzahra, Hammam Lif","رادس، الزهراء، حمام الأنف"],manouba:["Den Den, Oued Ellil, Tebourba","دندان، وادي الليل، طبربة"],
 nabeul:["Hammamet, Kélibia, Korba, Grombalia","الحمامات، قليبية، قربة، قرمبالية"],zaghouan:["Zriba, Bir Mcherga, El Fahs","الزريبة، بئر مشارقة، الفحص"],
 bizerte:["Menzel Bourguiba, Mateur, Ras Jebel","منزل بورقيبة، ماطر، رأس الجبل"],beja:["Testour, Medjez el-Bab, Nefza","تستور، مجاز الباب، نفزة"],
 jendouba:["Tabarka, Aïn Draham, Bou Salem","طبرقة، عين دراهم، بوسالم"],kef:["Dahmani, Tajerouine, Sakiet Sidi Youssef","الدهماني، تاجروين، ساقية سيدي يوسف"],
 siliana:["Makthar, Bou Arada, Gaâfour","مكثر، بوعرادة، قعفور"],sousse:["Hammam Sousse, Msaken, Kalaa Kebira, Port El Kantaoui","حمام سوسة، مساكن، القلعة الكبرى، بورت القنطاوي"],
 monastir:["Moknine, Ksar Hellal, Jemmal, Skanes","المكنين، قصر هلال، جمال، سكانس"],mahdia:["El Jem, Chebba, Ksour Essef","الجم، الشابة، قصور الساف"],
 sfax:["Sakiet Ezzit, Mahres, Kerkennah","ساقية الزيت، المحرس، قرقنة"],kairouan:["Haffouz, Sbikha, Oueslatia","حفوز، سبيخة، الوسلاتية"],
 kasserine:["Feriana, Sbeitla, Thala","فريانة، سبيطلة، تالة"],sidibouzid:["Regueb, Meknassy, Jelma","الرقاب، المكناسي، جلمة"],
 gabes:["El Hamma, Mareth, Matmata","الحامة، مارث، مطماطة"],medenine:["Djerba, Zarzis, Ben Gardane","جربة، جرجيس، بن قردان"],
 tataouine:["Ghomrassen, Remada, Bir Lahmar","غمراسن، الرميلة، بئر الأحمر"],gafsa:["Métlaoui, Redeyef, Mdhilla","المتلوي، الرديف، المظيلة"],
 tozeur:["Nefta, Degache, Tamerza","نفطة، دقاش، تمغزة"],kebili:["Douz, Souk Lahad, Faouar","دوز، سوق الأحد، الفوار"]
};
GOVS.forEach(function(g){var x=TOWNS[g.id];g.h=x?{fr:x[0],en:x[0],es:x[0],ar:x[1]}:null});

/* ===== Autres pays Schengen : où déposer la demande en Tunisie (vérifié sur les pages officielles le 21-23 oct. 2026). =====
   Pour ajouter un pays : mettez ready:true dans COUNTRIES et ajoutez une entrée ici. site = page officielle, prov = centre de dépôt. */
var PROF={
 de:{prov:"VFS Global",site:"https://visa.vfsglobal.com/one-pager/germany/tunisia/english/",form:"de"},
 nl:{prov:"VFS Global",site:"https://visa.vfsglobal.com/tun/en/nld/",form:"nl"},
 ch:{prov:"VFS Global",site:"https://visa.vfsglobal.com/tun/en/che"},
 at:{prov:"VFS Global",site:"https://visa.vfsglobal.com/one-pager/austria/tunisia/english/"},
 fi:{prov:"VFS Global",site:"https://visa.vfsglobal.com/one-pager/Finland/Tunisia/English/"},
 dk:{prov:"VFS Global",site:"https://visa.vfsglobal.com/tun/en/"},
 es:{prov:"BLS Spain Visa",site:"https://tunisia.blsspainvisa.com"},
 be:{prov:"TLScontact",site:"https://be.tlscontact.com/tn/tun/index.php?l=fr"},
 it:{prov:"",site:"https://ambtunisi.esteri.it"}
};
var FORMN={
 de:{fr:"Remplissez-le sur le portail Videx (videx.diplo.de) et imprimez-le avec son code-barres.",en:"Complete it on the Videx portal (videx.diplo.de) and print it with its barcode.",es:"Rellénelo en el portal Videx (videx.diplo.de) e imprímalo con su código de barras.",ar:"املأه على بوابة Videx (videx.diplo.de) واطبعه مع الرمز الشريطي."},
 nl:{fr:"Remplissez le formulaire en ligne vous-même pour obtenir un code unique, puis imprimez-le et signez. N'utilisez pas le formulaire de quelqu'un d'autre.",en:"Complete the online form yourself to get a unique code, then print and sign it. Do not use someone else's form.",es:"Rellene usted mismo el formulario en línea para obtener un código único; después imprímalo y fírmelo. No utilice el formulario de otra persona.",ar:"املأ الاستمارة الإلكترونية بنفسك للحصول على رمز فريد، ثم اطبعها ووقّعها. لا تستعمل استمارة شخص آخر."},
 d:{fr:"Utilisez le formulaire indiqué sur le site officiel du centre de dépôt, imprimez-le et signez-le.",en:"Use the form shown on the application centre's official website, then print and sign it.",es:"Utilice el formulario indicado en el sitio oficial del centro de presentación, imprímalo y fírmelo.",ar:"استعمل الاستمارة المذكورة على الموقع الرسمي لمركز الإيداع، ثم اطبعها ووقّعها."}
};
var MAIN={fr:" Déposez la demande auprès du pays où vous passez le plus de nuits (ou du pays d'entrée si les séjours sont égaux).",en:" Apply to the country where you will spend the most nights (or your first country of entry if the stays are equal).",es:" Presente la solicitud en el país en el que pase más noches (o en el país de entrada si las estancias son iguales).",ar:" قدّم الطلب إلى الدولة التي ستقضي فيها أكثر الليالي (أو دولة الدخول الأولى إن تساوت المدد)."};
var PX={
 appealOther:{fr:["Recours après un refus","Chaque pays Schengen a sa propre procédure. Suivez les instructions de la décision de refus.","—"],en:["Appeal after a refusal","Each Schengen country has its own procedure. Follow the instructions in the refusal decision."],es:["Recurso tras una denegación","Cada país Schengen tiene su propio procedimiento. Siga las instrucciones de la resolución de denegación."],ar:["الطعن بعد الرفض","لكل دولة شنغن إجراؤها الخاص. اتبع التعليمات الواردة في قرار الرفض."]},
 msg0:{fr:"Commencez par le formulaire de visa officiel.",en:"Start with the official visa application form.",es:"Empiece por el formulario oficial de visado.",ar:"ابدأ باستمارة التأشيرة الرسمية."},
 link:{fr:"Site officiel du dépôt de demande",en:"Official application page",es:"Sitio oficial de presentación de la solicitud",ar:"الصفحة الرسمية لتقديم الطلب"}
};
var ITEM0={};
/* Points d'attention : documents souvent refusés ou mal préparés (affichés en orange tant qu'ils ne sont pas cochés). */
var ATTN={photos:1,bank:1,insurance:1,flight:1,passport:1};
var STX={
 fr:{ok:"Prêt",warn:"Point d'attention",todo:"À faire",rec:"Conseillé",legend:"Légende",att:function(n){return n+(n>1?" points d'attention":" point d'attention")},step:function(n){return "Étape "+n+" sur 3"},missingTitle:"Documents obligatoires manquants",allDone:"Tous les documents obligatoires sont cochés"},
 en:{ok:"Ready",warn:"Watch out",todo:"To do",rec:"Advised",legend:"Legend",att:function(n){return n+(n>1?" points to watch":" point to watch")},step:function(n){return "Step "+n+" of 3"},missingTitle:"Missing required documents",allDone:"All required documents are checked"},es:{ok:"Listo",warn:"Punto de atención",todo:"Por hacer",rec:"Recomendado",legend:"Leyenda",att:function(n){return n+(n>1?" puntos de atención":" punto de atención")},step:function(n){return "Paso "+n+" de 3"},missingTitle:"Faltan documentos obligatorios",allDone:"Todos los documentos obligatorios están marcados"},
 ar:{ok:"جاهز",warn:"انتبه",todo:"للإنجاز",rec:"مُستحسن",legend:"دليل الألوان",att:function(n){return n+" نقاط للانتباه"},step:function(n){return "الخطوة "+n+" من 3"},missingTitle:"الوثائق الإلزامية الناقصة",allDone:"تم تحديد جميع الوثائق الإلزامية"}
};
/* Barre d'étapes (1 à 3) : étapes passées cochées, étape courante mise en avant. */
function stepper(n,names){return '<ol class="stp">'+names.map(function(x,i){var c=i+1<n?"dn":i+1===n?"on":"";return '<li class="'+c+'"'+(i+1===n?' aria-current="step"':'')+'><i>'+(i+1<n?"✓":i+1)+'</i>'+x+'</li>'}).join("")+'</ol>'}
/* Avertissement général (accueil, e-Visa, billets/hôtels) : ne cite aucun site propre à la France. */
var GENDISC={
  fr:"Les conditions d'entrée peuvent évoluer. Confirmez toujours les informations sur le site officiel du pays concerné. Cet outil aide à préparer le dossier et ne garantit pas l'obtention du visa. Il n'est lié à aucune ambassade. Passez uniquement par le portail officiel et méfiez-vous des intermédiaires qui promettent des facilités.",
  en:"Entry requirements can change. Always confirm the information on the official website of the country concerned. This tool helps you prepare your file and does not guarantee a visa. It is not affiliated with any embassy. Use the official portal only, and be wary of intermediaries who promise shortcuts.",es:"Las condiciones de entrada pueden cambiar. Confirme siempre la información en el sitio oficial del país correspondiente. Esta herramienta ayuda a preparar el expediente y no garantiza la obtención del visado. No está vinculada a ninguna embajada. Utilice únicamente el portal oficial y desconfíe de los intermediarios que prometen facilidades.",
  ar:"قد تتغير شروط الدخول. تأكد دائمًا من المعلومات على الموقع الرسمي للبلد المعني. هذه الأداة تساعدك على تحضير ملفك ولا تضمن الحصول على التأشيرة، وهي غير تابعة لأي سفارة. اعتمد البوابة الرسمية فقط واحذر من الوسطاء الذين يعدون بتسهيلات."
};
function applyCountry0(t){
  var cur=curC(),P=PROF[cur.id],L=S.lang,i;
  ["fv","appt","fee"].forEach(function(id){for(i=0;i<ITEMS.length;i++){if(ITEMS[i].id===id){if(!ITEM0[id])ITEM0[id]={fr:ITEMS[i].fr,en:ITEMS[i].en,es:ITEMS[i].en,ar:ITEMS[i].ar}}}});
  var by={};ITEMS.forEach(function(it){by[it.id]=it});
  if(cur.id==="fr"||!P){["fv","appt","fee"].forEach(function(id){if(ITEM0[id]&&by[id]){by[id].fr=ITEM0[id].fr;by[id].en=ITEM0[id].en;by[id].ar=ITEM0[id].ar}});return t}
  var n=cur.n,fn=FORMN[P.form]||FORMN.d,prov=P.prov;
  by.fv.fr=["Formulaire de demande de visa Schengen ("+n.fr+"), rempli, imprimé et signé",fn.fr+MAIN.fr];
  by.fv.en=["Schengen visa application form ("+n.en+"), completed, printed and signed",fn.en+MAIN.en];
  by.fv.ar=["استمارة طلب تأشيرة شنغن ("+n.ar+")، مملوءة ومطبوعة وموقّعة",fn.ar+MAIN.ar];
  by.appt.fr=[prov?"Rendez-vous au centre de dépôt ("+prov+") et confirmation imprimée":"Rendez-vous ou dépôt selon la procédure de l'ambassade, et confirmation imprimée","Réservez vous-même sur le site officiel, un rendez-vous par personne. Présence en personne et empreintes digitales. Demande jusqu'à 6 mois avant le départ et au moins 15 jours avant."];
  by.appt.en=[prov?"Appointment at the application centre ("+prov+") and printed confirmation":"Appointment or submission following the embassy's procedure, and printed confirmation","Book it yourself on the official website, one appointment per person. You must attend in person and give fingerprints. Apply up to 6 months before departure and at least 15 days before."];
  by.appt.ar=[prov?"موعد في مركز الإيداع ("+prov+") وتأكيد مطبوع":"موعد أو إيداع حسب إجراءات السفارة وتأكيد مطبوع","احجز بنفسك على الموقع الرسمي، موعد لكل شخص. الحضور شخصيًا وبصمات الأصابع مطلوبان. قدّم الطلب قبل السفر بـ6 أشهر كحد أقصى وبـ15 يومًا على الأقل."];
  by.fee.fr=["Frais de visa et frais de service du centre de dépôt","Les montants et le mode de paiement sont indiqués sur le site officiel. Ils changent : confirmez-les avant votre rendez-vous."];
  by.fee.en=["Visa fee and application centre service fee","Amounts and payment method are shown on the official website. They change: confirm them before your appointment."];
  by.fee.ar=["رسوم التأشيرة ورسوم خدمة مركز الإيداع","المبالغ وطريقة الدفع مذكورة على الموقع الرسمي. وهي تتغير: تأكد منها قبل موعدك."];
  var o=Object.assign({},t);
  o.msg0=PX.msg0[L];o.linkFV=PX.link[L]+" · "+n[L];
  o.disc=t.disc.replace("France-Visas et auprès de TLScontact","le site officiel de "+n.fr+" et du centre de dépôt").replace("France-Visas and with TLScontact","the official website of "+n.en+" and the application centre").replace("France-Visas ولدى TLScontact","الموقع الرسمي لدولة "+n.ar+" ومركز الإيداع");
  return o;
}
/* Traducteurs assermentés : données reprises de la liste officielle du Consulat général de France à Tunis (valide au 10/06/2026). Format : [nom, ville, adresse, téléphones, e-mails, index du téléphone WhatsApp ou -1] */
var TR_SRC={date:"10/06/2026",url:"https://tn.diplomatie.gouv.fr/files/tn/files/Consulat/traducteurs-et-interpretes-assermentes-en-langue-francaise_liste-valide-au-10062026.pdf"};
var TR_CITY={"Tunis":[36.8065,10.1815],"Hammam Lif":[36.73,10.335],"La Soukra":[36.878,10.251],"La Marsa":[36.878,10.325],"Grombalia":[36.599,10.5],"Nabeul":[36.4561,10.7376],"Sousse":[35.8256,10.636],"Béja":[36.7256,9.1817],"Sfax":[34.7406,10.7603],"Djerba":[33.875,10.8575]};
var TR_DATA=[["Ines BEN AMOR","Hammam Lif","17 Rue Houcine Bouzaiene, 1er étage, 2050 Hammam Lif",["94 229 283","71 291 522","55 099 005"],["inesba.translator@mail.com","inesbenamor2016@yahoo.com"],-1],["Hend BEN SALEM","Tunis","63 Avenue Habib Bourguiba, Le Parnasse, bureau 507, 5e étage, 1000 Tunis",["98 215 462","29 913 664"],["Hend.bensalem@gmail.com"],-1],["Chaima GHAZOUANI","Tunis","35 Avenue de Paris, Immeuble Le Versailles, 5e étage, Tunis",["21 611 861","71 254 581"],["chaima_ghazouani@yahoo.fr"],-1],["Amel ZRIBI","Tunis","18 Rue Mahres, Jardins de l'Aouina, 2045 Tunis",["56 476 628","28 647 939"],["Serviceslinguist@gmail.com"],-1],["Badreddine SNOUSSI","Tunis","Résidence Rihab, bloc B, appartement 3, 43 Rue du Lac Malaren, Les Berges du Lac 1, Tunis",["98 320 193","26 750 318","52 279 211"],["snoussibadr@gmail.com"],0],["Hanen BEJAOUI","Tunis","Immeuble El Fatah, 6e étage, bureau 6-3, 71 Rue Jean Jaurès, Tunis",["54 276 914"],["hanenebejaoui@yahoo.fr"],-1],["Meriem BEN MESSAOUD","Tunis","105 Rue El Bacha, 1006 Tunis",["54 182 202"],["meriembenmessaoud15@gmail.com"],-1],["Marwa AYADI","La Soukra","Complexe Golf Center, bloc B, bureau 10, 1er étage, Avenue Fattouma Bourguiba, 2036 La Soukra, Ariana",["22 579 496"],["translation.web.agency@gmail.com"],-1],["Latifa AYADI HAKIM","Tunis","18 bis Rue Ibn El Khaldoun, 1000 Tunis",["71 354 267","71 332 308","92 816 817"],["ayadihakimlatifa@yahoo.fr"],-1],["Kamel LOUMI","Tunis","44 bis Avenue Bab Bnet, 1006 Tunis",["95 108 044"],["etudetradkam@gmail.com"],-1],["Hamida BARHOUMI","","",["98 771 779"],["hamidabarhoumi50@gmail.com"],-1],["Mohamed BEN CHIKHA","Tunis","63 Avenue Habib Bourguiba, Le Parnasse, bureau 301, 1001 Tunis",["22 098 518","25 815 045"],["traduitout@gmail.com"],-1],["Brahim BEN ROMDHANE","Tunis","43-45 Avenue Habib Bourguiba, Le Colisée, 5e étage, B517, 1000 Tunis",["71 241 707","22 696 048"],["Benromdhane.brahim2@gmail.com"],-1],["Lotfi BEN ROMDHANE","","",["54 685 052"],["lotfibr2014@gmail.com"],-1],["Samia BESBES","Tunis","63 Rue Radhia Haddad, Tunis",["71 340 580"],[],-1],["Najoua BETTOUZIA","Tunis","Centre Alyssa, bureau 45, Manar 1, Tunis",["97 299 817"],["Najoua.bettouzia@gmail.com"],-1],["Aymen CHALBI","La Marsa","3 Rue Tahar Ben Achour, 2070 La Marsa",["71 743 632"],[],-1],["Nizar DRIDI","Tunis","37 Rue Mokthar Attia, Tunis",["71 335 262","58 530 756"],["Nizar.dridi@planet.tn"],-1],["Asma KHLASS","Tunis","102 Rue Radhia Haddad (ex rue de Yougoslavie), impasse Guettar, 2e étage, 1001 Tunis",["71 336 946","54 873 329","26 497 217"],["s.traduction@gmail.com"],-1],["Alaeddine MAHOUECHI","","",["55 310 440"],["alamahouechi@gmail.com"],-1],["Ahmed SAID CHABBI","Tunis","28 Avenue Bab Bnet, 1006 Tunis",["71 563 673","28 672 807","98 347 509"],["traductionalios@gmail.com"],-1],["Narjes CHIKHAOUI","Grombalia","Place de la Révolution du 14 janvier, immeuble Bajli, route de Benikhaled, en face de la station Agil, 8030 Grombalia",["93 614 993","72 214 072"],[],-1],["Mouna M'HAMED","Nabeul","Avenue de France, Immeuble Chelbi, 2e étage, bureau 3, 8000 Nabeul",["55 500 360","36 452 350"],["traductionexpress3@gmail.com"],-1],["Emna BEN HAMOUDA","Sousse","14 Avenue de la République, Immeuble Jaiem Trocadéro, Sousse",["22 652 574"],["emnabenh71@yahoo.fr"],-1],["Saïd BEN LATIFA","Sousse","3 Rue Bechir Sfar, Immeuble Chelly, 2e étage, Sousse",["73 219 153"],[],-1],["Samir BOULILA","Béja","3 Rue Ferhat Hached, 9000 Béja",["98 444 038"],["Samirboulila90@gmail.com"],-1],["Anis BEN FREDJ","Sfax","Route de Tunis, km 0,5, Immeuble Zayatine, Médina, Sfax",["96 816 798","27 634 099"],["anis.bf@hotmail.com"],-1],["Asma BOUSSOFFARA","Djerba","Avenue Abdelhamid El Kadhi, 4180 Houmt Souk, Djerba",["75 620 111","97 742 616"],["asma.traductrice.assermentee@gmail.com"],-1],["Chiheb CHAÂBANE","Sfax","12 Avenue Hédi Chaker (au-dessus d'El Arem), 3000 Sfax",["27 838 385"],["chiheb.traducteur@gmail.com"],-1],["Monia DEKKEM","","",["92 604 633","24 731 633"],["dekkemmonia@gmail.com"],-1],["Imen ELFEKI","","",["29 474 721"],["ifeki29@gmail.com"],-1],["Waël KHABOU","Sfax","4 Rue Habib Maazoun, Bab Bhar, Immeuble Bourji, Sfax",["50 424 325","25 424 321"],["Waelkhabou995@gmail.com"],-1]];
var TRT={
 fr:{t:"Traducteurs assermentés selon votre pays",sub:function(d){return "Liste officielle du Consulat général de France à Tunis (valide au "+d+"), pour la traduction vers et depuis le français. Pour un autre pays Schengen, demandez à son ambassade ou à son consulat quelles traductions il accepte."},src:"Source",all:"Toutes les villes",unk:"Ville non précisée",near:"Près de moi",nearOff:"Position refusée ou indisponible.",n:function(n){return n+(n>1?" traducteurs":" traducteur")},call:"Appeler",wa:"WhatsApp",mail:"E-mail",map:"Voir sur la carte",more:function(n){return "Afficher tout ("+n+")"},less:"Réduire",city:"Filtrer par ville",appr:"Distances approximatives, calculées depuis le centre de la ville.",note:"Liste donnée à titre d'information par le consulat : elle ne remplace pas la vérification auprès des autorités locales. Pour corriger ou retirer une fiche, écrivez-nous."},
 en:{t:"Sworn translators by applicant country",sub:function(d){return "Official list of the Consulate General of France in Tunis (valid on "+d+"), for translation to and from French. For another Schengen country, ask its embassy or consulate which translations it accepts."},src:"Source",all:"All cities",unk:"City not specified",near:"Near me",nearOff:"Location denied or unavailable.",n:function(n){return n+(n>1?" translators":" translator")},call:"Call",wa:"WhatsApp",mail:"E-mail",map:"View on map",more:function(n){return "Show all ("+n+")"},less:"Show less",city:"Filter by city",appr:"Approximate distances, measured from the city centre.",note:"List provided for information by the consulate: it does not replace checking with the local authorities. To correct or remove an entry, write to us."},es:{t:"Traductores jurados según su país",sub:function(d){return "Lista oficial del Consulado General de Francia en Túnez (válida a fecha de "+d+"), para traducir desde y hacia el francés. Para otro país Schengen, pregunte a su embajada o consulado qué traducciones acepta."},src:"Fuente",all:"Todas las ciudades",unk:"Ciudad no indicada",near:"Cerca de mí",nearOff:"Ubicación denegada o no disponible.",n:function(n){return n+(n>1?" traductores":" traductor")},call:"Llamar",wa:"WhatsApp",mail:"Correo electrónico",map:"Ver en el mapa",more:function(n){return "Ver todos ("+n+")"},less:"Reducir",city:"Filtrar por ciudad",appr:"Distancias aproximadas, calculadas desde el centro de la ciudad.",note:"Lista facilitada a título informativo por el consulado: no sustituye la verificación ante las autoridades locales. Para corregir o retirar una ficha, escríbanos."},
 ar:{t:"المترجمون المحلَّفون حسب بلد مقدم الطلب",sub:function(d){return "القائمة الرسمية للقنصلية العامة لفرنسا في تونس (سارية بتاريخ "+d+")، للترجمة من الفرنسية وإليها. بالنسبة لدولة شنغن أخرى، اسأل سفارتها أو قنصليتها عن الترجمات المقبولة."},src:"المصدر",all:"كل المدن",unk:"المدينة غير محددة",near:"الأقرب إليّ",nearOff:"تم رفض الموقع أو هو غير متاح.",n:function(n){return n+" مترجم"},call:"اتصال",wa:"واتساب",mail:"بريد إلكتروني",map:"عرض على الخريطة",more:function(n){return "عرض الكل ("+n+")"},less:"عرض أقل",city:"التصفية حسب المدينة",appr:"المسافات تقريبية، محسوبة من وسط المدينة.",note:"القائمة مقدَّمة للإعلام من القنصلية ولا تغني عن التحقق لدى السلطات المحلية. لتصحيح بطاقة أو حذفها، راسلنا."}
};
var TRS={q:"",city:"",pos:null,posErr:false,all:false,every:false,org:""},trSig="",TRD_COUNTRY="tn";
var TR_ALIAS={"tunis":"Tunis","تونس":"Tunis","lac":"Tunis","menzah":"Tunis","manar":"Tunis","bab bnet":"Tunis","sfax":"Sfax","صفاقس":"Sfax","sousse":"Sousse","سوسة":"Sousse","nabeul":"Nabeul","نابل":"Nabeul","hammamet":"Nabeul","الحمامات":"Nabeul","beja":"Béja","باجة":"Béja","djerba":"Djerba","jerba":"Djerba","جربة":"Djerba","houmt souk":"Djerba","medenine":"Djerba","la marsa":"La Marsa","marsa":"La Marsa","المرسى":"La Marsa","la soukra":"La Soukra","soukra":"La Soukra","ariana":"La Soukra","السكرة":"La Soukra","أريانة":"La Soukra","hammam lif":"Hammam Lif","ben arous":"Hammam Lif","حمام الأنف":"Hammam Lif","grombalia":"Grombalia","قرمبالية":"Grombalia"};
var TRX={
 fr:{ph:"Tapez votre ville…",fix:"Une fiche à corriger ou à retirer ?",hint:"Choisissez ou tapez votre ville pour voir les traducteurs assermentés",noRes:function(q){return "Aucun traducteur trouvé pour « "+q+" ». Essayez une ville proche ou le bouton « Près de moi »."}},
 en:{ph:"Type your city…",fix:"An entry to correct or remove?",hint:"Pick or type your city to see the sworn translators",noRes:function(q){return "No translator found for “"+q+"”. Try a nearby city or the “Near me” button."}},es:{ph:"Escriba su ciudad…",fix:"Una ficha que corregir o retirar?",hint:"Elija o escriba su ciudad para ver los traductores jurados",noRes:function(q){return "No se ha encontrado ningún traductor para «"+q+"». Pruebe con una ciudad cercana o con el botón «Cerca de mí»."}},
 ar:{ph:"اكتب مدينتك…",fix:"بطاقة تحتاج إلى تصحيح أو حذف؟",hint:"اختر مدينتك أو اكتبها لتظهر لك قائمة المترجمين المحلَّفين",noRes:function(q){return "لم نجد أي مترجم لـ «"+q+"». جرّب مدينة قريبة أو زر «الأقرب إليّ»."}}
};
/* Répertoire par pays du passeport (S.origin) : tn = fiches individuelles ; ma et dz = listes officielles des consulats de France (PDF), les coordonnées de chaque traducteur étant dans le PDF. Pour passer à des fiches individuelles : remplir data et city (même format que TR_DATA / TR_CITY). */
var TRL={
 kind:{
  cas:{fr:"Traducteurs dont la signature est déposée et reconnue pour une légalisation au consulat général",en:"Translators whose signature is on file and recognised for legalisation at the Consulate General",es:"Traductores cuya firma está depositada y reconocida para una legalización en el consulado general",ar:"مترجمون توقيعهم مودع ومعترف به للتصديق لدى القنصلية العامة"},
  atj:{fr:"Traducteurs assermentés, membres de l'association ATAJ, agréés près les juridictions",en:"Sworn translators, members of the ATAJ association, approved by the courts",es:"Traductores jurados, miembros de la asociación ATAJ, autorizados ante los tribunales",ar:"المترجمون المحلَّفون، أعضاء جمعية ATAJ، المقبولون لدى المحاكم"},
  gen:{fr:"Liste de traducteurs assermentés",en:"List of sworn translators",es:"Lista de traductores jurados",ar:"قائمة المترجمين المحلَّفين"},
  not:{fr:"Liste de notoriété des traducteurs-interprètes assermentés",en:"Reference list of sworn translators-interpreters",es:"Lista de notoriedad de los traductores-intérpretes jurados",ar:"قائمة إرشادية للمترجمين الترجمانيين المحلَّفين"}
 },
 who:{fr:function(c){return "Liste publiée par le consulat de France à "+c},en:function(c){return "List published by the French consulate in "+c},es:function(c){return "List published by the French consulate in "+c},ar:function(c){return "قائمة منشورة من قنصلية فرنسا في "+c}},
 open:{fr:"Ouvrir la liste officielle (PDF)",en:"Open the official list (PDF)",es:"Abrir la lista oficial (PDF)",ar:"فتح القائمة الرسمية (PDF)"},
 inList:{fr:"Les coordonnées de chaque traducteur figurent dans la liste officielle.",en:"Each translator's contact details are in the official list.",es:"Los datos de contacto de cada traductor figuran en la lista oficial.",ar:"بيانات الاتصال بكل مترجم موجودة في القائمة الرسمية."},
 disc:{fr:"Liste indicative, sans valeur de recommandation : le choix du traducteur est libre.",en:"Indicative list, not a recommendation: you are free to choose your translator.",es:"Lista orientativa, sin valor de recomendación: la elección del traductor es libre.",ar:"قائمة إرشادية وليست توصية: لك حرية اختيار المترجم."},
 src:{fr:"Source",en:"Source",es:"Fuente",ar:"المصدر"},
 upd:{fr:"Liste du ",en:"List dated ",es:"Lista del ",ar:"تاريخ القائمة "}
};
var TR_SETS={
 tn:{tel:"216",cc:"Tunisie",data:TR_DATA,city:TR_CITY,lists:[],t:{fr:"Traducteurs assermentés en Tunisie",en:"Sworn translators in Tunisia",es:"Traductores jurados en Túnez",ar:"المترجمون المحلَّفون في تونس"},src:{u:TR_SRC.url,d:TR_SRC.date,l:{fr:"Consulat général de France à Tunis",en:"Consulate General of France in Tunis",es:"Consulado general de Francia en Túnez",ar:"القنصلية العامة لفرنسا في تونس"}}},
 ma:{tel:"212",cc:"Maroc",data:[],city:{},t:{fr:"Traducteurs assermentés au Maroc",en:"Sworn translators in Morocco",es:"Traductores jurados en Marruecos",ar:"المترجمون المحلَّفون في المغرب"},src:{u:"https://ma.diplomatie.gouv.fr/fr/liste-de-notoriete",d:"",l:{fr:"Consulats de France au Maroc",en:"French consulates in Morocco",es:"Consulados de Francia en Marruecos",ar:"قنصليات فرنسا في المغرب"}},lists:[
  {c:"Casablanca",al:["casa","الدار البيضاء"],k:"cas",d:"2026",u:"https://ma.diplomatie.gouv.fr/files/ma/files/Consulat%20Casablanca/liste-des-traducteurs-assermentes-2026.pdf"},
  {c:"Rabat",al:["الرباط"],k:"atj",d:"02/2025",u:"https://ma.diplomatie.gouv.fr/files/ma/files/Consulat%20Rabat/traducteurs-interpretes_fevrier_2025_rabat.pdf"},
  {c:"Marrakech",al:["marrakesh","مراكش"],k:"gen",d:"",u:"https://ma.diplomatie.gouv.fr/files/ma/files/Consulat%20Marrakech/liste_traducteurs_marrakech.pdf"},
  {c:"Agadir",al:["أكادير"],k:"gen",d:"",u:"https://ma.diplomatie.gouv.fr/files/ma/files/Consulat%20Agadir/liste_traducteurs_assermentes_agadir.pdf"}]},
 dz:{tel:"213",cc:"Algérie",data:[],city:{},t:{fr:"Traducteurs assermentés en Algérie",en:"Sworn translators in Algeria",es:"Traductores jurados en Argelia",ar:"المترجمون المحلَّفون في الجزائر"},src:{u:"https://dz.diplomatie.gouv.fr/fr/liste-de-notoriete",d:"",l:{fr:"Consulats de France en Algérie",en:"French consulates in Algeria",es:"Consulados de Francia en Argelia",ar:"قنصليات فرنسا في الجزائر"}},lists:[
  {c:"Alger",al:["algiers","الجزائر"],k:"not",d:"15/10/2026",u:"https://dz.diplomatie.gouv.fr/files/dz/files/Consulat%20Alger/Etat%20Civil/maj-liste-traducteurs-interpretes-le-15-oct-2026.pdf"},
  {c:"Annaba / Constantine",al:["annaba","عنابة","constantine","قسنطينة"],k:"not",d:"12/04/2026",u:"https://dz.diplomatie.gouv.fr/files/dz/files/Consulat%20Annaba/liste-des-traducteurs-de-la-circonscription-consulaire-annaba-12-04-2026.pdf"}]}
};
function trSet(){return TR_SETS[S.origin]||TR_SETS.tn}
function trListCard(l,L,D){
  var kn=(TRL.kind[l.k]||TRL.kind.gen)[L]||TRL.kind.gen.fr;
  return '<article class="trd-card"><div class="trd-top"><b>'+esc(l.c)+'</b>'+(l.d?'<span class="trd-city"><span class="trd-km">'+TRL.upd[L]+esc(l.d)+'</span></span>':'')+'</div><p class="trd-adr">'+esc(TRL.who[L](l.c))+'</p><p class="trd-adr">'+esc(kn)+'</p><div class="trd-act"><a href="'+escA(l.u)+'" rel="noopener" target="_blank">'+TRL.open[L]+'</a></div></article>';
}
function trListResults(D,R,X,q){
  var L=S.lang,rows=D.lists.filter(function(l){
    if(TRS.city&&l.c!==TRS.city)return false;
    if(q.length>=2&&!(trNorm(l.c).indexOf(q)>-1||l.al.some(function(a){return trNorm(a).indexOf(q)>-1})))return false;
    return true});
  if(!rows.length)return '<p class="trd-none">'+X.noRes(esc(TRS.q.trim()))+'</p>';
  return '<div class="trd-list">'+rows.map(function(l){return trListCard(l,L,D)}).join("")+'</div><p class="trd-src">'+TRL.inList[L]+'</p>';
}
function trNorm(v){return String(v||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9؀-ۿ ]+/g," ").replace(/\s+/g," ").trim()}
function trAlias(q){for(var k in TR_ALIAS){var n=trNorm(k);if(n===q||(q.length>=3&&n.indexOf(q)===0))return TR_ALIAS[k]}return ""}
function trTel(p){return "+"+trSet().tel+String(p).replace(/\D/g,"")}
function trKm(a,b,c,d){var r=Math.PI/180,x=(c-a)*r,y=(d-b)*r,h=Math.sin(x/2)*Math.sin(x/2)+Math.cos(a*r)*Math.cos(c*r)*Math.sin(y/2)*Math.sin(y/2);return 12742*Math.asin(Math.sqrt(h))}
function trCard(x,R){
  var r=x.r,tel=r[3].map(function(p){return '<a href="tel:'+trTel(p)+'" dir="ltr">'+R.call+' '+esc(p)+'</a>'}).join("");
  var wa=r[5]>=0?'<a href="https://wa.me/'+trTel(r[3][r[5]]).slice(1)+'" rel="noopener" target="_blank">'+R.wa+'</a>':'';
  var ml=r[4].length?'<a href="mailto:'+escA(r[4][0])+'">'+R.mail+'</a>':'';
  var mp=r[2]?'<a href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(r[2]+", "+trSet().cc)+'" rel="noopener" target="_blank">'+R.map+'</a>':'';
  return '<article class="trd-card"><div class="trd-top"><b>'+esc(r[0])+'</b>'+(x.km!=null?'<span class="trd-city"><span class="trd-km">≈ '+Math.round(x.km)+' km</span></span>':'')+'</div>'+(r[2]?'<p class="trd-adr">'+esc(r[2])+'</p>':'')+'<div class="trd-act">'+tel+wa+ml+mp+'</div></article>';
}
/* Liste classée par ville : un groupe repliable par ville (Tunis en premier, « ville non précisée » en dernier). */
function trResults(){
  var D=trSet(),R=TRT[S.lang]||TRT.fr,X=TRX[S.lang]||TRX.fr,q=trNorm(TRS.q),rows=[];
  var ac=q.length>=2?trAlias(q):"";
  if(!(TRS.city||q.length>=2||TRS.pos||TRS.every))return '<p class="trd-hint"><i aria-hidden="true">☝</i>'+X.hint+'</p>'+(TRS.posErr&&D.data.length?'<span class="trd-n">'+R.nearOff+'</span>':"");
  if(!D.data.length)return trListResults(D,R,X,q);
  D.data.forEach(function(r){
    if(TRS.city&&r[1]!==TRS.city)return;
    var c=D.city[r[1]],km=(TRS.pos&&c)?trKm(TRS.pos[0],TRS.pos[1],c[0],c[1]):null,sc=0;
    if(q.length>=2){
      if(trNorm(r[1]).indexOf(q)>-1||(ac&&r[1]===ac))sc=1;else if(trNorm(r[2]).indexOf(q)>-1)sc=2;else if(trNorm(r[0]).indexOf(q)>-1)sc=3;else return;
    }
    rows.push({r:r,km:km,sc:sc});
  });
  if(!rows.length)return '<p class="trd-none">'+X.noRes(esc(TRS.q.trim()))+'</p>';
  if(TRS.city){rows.sort(function(a,b){return a.sc-b.sc||(a.km==null?1e9:a.km)-(b.km==null?1e9:b.km)});return '<span class="trd-n">'+R.n(rows.length)+(TRS.pos?' · '+R.appr:'')+(TRS.posErr?' · '+R.nearOff:'')+'</span><div class="trd-list">'+rows.map(function(x){return trCard(x,R)}).join("")+'</div>'}
  var groups={},order=[];
  rows.forEach(function(x){var k=x.r[1]||"",g=groups[k];if(!g){g=groups[k]={k:k,rows:[],min:1e9};order.push(g)}g.rows.push(x);if(x.km!=null&&x.km<g.min)g.min=x.km});
  order.sort(function(a,b){if(!a.k!==!b.k)return a.k?-1:1;if(TRS.pos&&a.min!==b.min)return a.min-b.min;return b.rows.length-a.rows.length||(a.k<b.k?-1:1)});
  var openAll=!!(TRS.city||q.length>=2||order.length===1);
  return '<span class="trd-n">'+R.n(rows.length)+(TRS.pos?' · '+R.appr:'')+(TRS.posErr?' · '+R.nearOff:'')+'</span>'+order.map(function(g,i){
    g.rows.sort(function(a,b){return a.sc-b.sc||(a.km==null?1e9:a.km)-(b.km==null?1e9:b.km)});
    return '<details class="trd-grp"'+((openAll||(TRS.pos&&i===0))?' open':'')+'><summary><b>'+esc(g.k||R.unk)+'</b><span class="trd-cnt">'+g.rows.length+'</span></summary><div class="trd-list">'+g.rows.map(function(x){return trCard(x,R)}).join("")+'</div></details>';
  }).join("");
}
function renderTrans(){
  var el=$("trans");if(!el)return;
  var on=S.step===1;el.hidden=!on;if(!on)return;
  if(TRS.org!==S.origin){TRS.org=S.origin;TRS.city="";TRS.q="";TRS.every=false;TRS.pos=null;TRS.posErr=false;trSig=""}
  var D=trSet(),sig=S.origin+"|"+S.lang+"|"+(TRS.pos?1:0)+"|"+TRS.city+"|"+(TRS.every?1:0)+"|by-country-v1";
  if(sig===trSig&&el.firstChild){var rs=$("trd-res");if(rs)rs.innerHTML=trResults();return}
  trSig=sig;
  var R=TRT[S.lang]||TRT.fr,X=TRX[S.lang]||TRX.fr;
  var hasD=D.data.length>0,cities=hasD?Object.keys(D.city).filter(function(c){return D.data.some(function(r){return r[1]===c})}):D.lists.map(function(l){return l.c});
  var title=D.t[S.lang]||D.t.fr;
  var h='<h2>'+title+'</h2>';
  h+='<div class="trd-search"><span class="trd-lens" aria-hidden="true">🔎</span><input id="trd-q" type="search" inputmode="search" autocomplete="off" enterkeyhint="search" list="trd-dl" placeholder="'+escA(X.ph)+'" aria-label="'+escA(X.ph)+'" value="'+escA(TRS.q)+'"><datalist id="trd-dl">'+cities.map(function(c){return '<option value="'+escA(c)+'">'}).join("")+'</datalist></div>';
  var cnt={};if(hasD)D.data.forEach(function(r){if(r[1])cnt[r[1]]=(cnt[r[1]]||0)+1});
  var cs=hasD?Object.keys(cnt).sort(function(a,b){return cnt[b]-cnt[a]||(a<b?-1:1)}):cities;
  h+='<div class="trd-chips" role="group" aria-label="'+escA(R.city)+'"><button type="button" class="chip" data-trc="*" aria-pressed="'+(TRS.every?"true":"false")+'">'+R.all+' ('+(hasD?D.data.length:D.lists.length)+')</button>'+cs.map(function(c){return '<button type="button" class="chip" data-trc="'+escA(c)+'" aria-pressed="'+(TRS.city===c?"true":"false")+'">'+esc(c)+(hasD?' ('+cnt[c]+')':'')+'</button>'}).join("")+'</div>';
  if(hasD)h+='<button type="button" class="reset trd-near" id="trd-near" aria-pressed="'+(TRS.pos?"true":"false")+'">📍 '+R.near+'</button>';
  h+='<div class="trd-res" id="trd-res" aria-live="polite">'+trResults()+'</div>';
  el.innerHTML=h;
}
document.addEventListener("input",function(e){if(e.target&&e.target.id==="trd-q"){TRS.q=e.target.value;TRS.all=false;TRS.every=false;var rs=$("trd-res");if(rs)rs.innerHTML=trResults()}});
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-trc]");if(!b)return;var v=b.getAttribute("data-trc")||"";if(v==="*"){TRS.every=!TRS.every;TRS.city=""}else{TRS.every=false;TRS.city=(TRS.city===v)?"":v}TRS.q="";trSig="";renderTrans()});
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("#trd-near,#trd-more");if(!b)return;
  if(b.id==="trd-more"){TRS.all=!TRS.all;var rs=$("trd-res");if(rs)rs.innerHTML=trResults();return}
  if(TRS.pos){TRS.pos=null;trSig="";renderTrans();return}
  if(!navigator.geolocation){TRS.posErr=true;trSig="";renderTrans();return}
  navigator.geolocation.getCurrentPosition(function(p){TRS.pos=[p.coords.latitude,p.coords.longitude];TRS.posErr=false;trSig="";renderTrans()},function(){TRS.posErr=true;trSig="";renderTrans()},{timeout:8000,maximumAge:600000})});

/* Bandeau « Devenir partenaire » en haut de l’accueil */
var PTOP={
 fr:{ptop:"Vous êtes une agence, un hôtel, un service ? ",joinBtn:"Devenir partenaire"},
 en:{ptop:"Agency, hotel or service? ",joinBtn:"Become a partner"},
 es:{ptop:"Es usted una agencia, un hotel, un servicio? ",joinBtn:"Ser socio"},
 ar:{ptop:"وكالة أو فندق أو خدمة؟ ",joinBtn:"كن شريكًا"}
};
function renderPtop(){
  var el=$("ptop");if(!el)return;
  var on=S.step===0&&SITE.email;el.hidden=!on;if(!on)return;
  var R=PTOP[S.lang]||PTOP.fr,sig=S.lang;if(el.dataset.sig===sig&&el.firstChild)return;el.dataset.sig=sig;
  el.innerHTML='<span class="ptop-t">'+R.ptop+'</span><a class="ptop-b" href="partenaires.html#choisir">'+R.joinBtn+'</a>';
}
document.addEventListener("click",function(e){
  var sc=e.target.closest&&e.target.closest("[data-spc]");if(sc){var q=sc.dataset.spc.split(":");SPSEL[q[0]]=SPSEL[q[0]]===q[1]?"":q[1];spSync()}
});
function nm(o){return o.n[S.lang]}
function curC(){return COUNTRIES.filter(function(c){return c.id===S.country})[0]||COUNTRIES[0]}
function eff(){if(S.purpose==="reunion")S.purpose="tourism";return S.motive==="medical"?"medical":S.purpose}
/* Drapeaux : vraies images (flags/xx.png, flag-icons, licence MIT) car Windows n'affiche pas les emoji de drapeaux (on y voit « FR », « TN »).
   Si une image manque, on retombe sur l'emoji (voir l'écouteur d'erreur ci-dessous). */
function flag(cc){var c=String(cc||"").toLowerCase();if(!/^[a-z]{2}$/.test(c))return"";return'<img class="fimg" src="flags/'+c+'.png" alt="" width="28" height="21" decoding="async" data-cc="'+c+'">'}
document.addEventListener("error",function(e){var i=e.target;if(i&&i.tagName==="IMG"&&i.classList&&i.classList.contains("fimg")&&i.getAttribute("data-cc")){var t=document.createElement("span");t.textContent=String.fromCodePoint.apply(null,i.getAttribute("data-cc").toUpperCase().split("").map(function(ch){return 127397+ch.charCodeAt(0)}));i.replaceWith(t)}},true);
var open=false,adaptOpen=false;
function adaptHtml(t){return '<details class="adapt"'+(adaptOpen?' open':'')+'><summary>'+t.adapt+'</summary><div class="adapt-body">'+destHtml(t)+panelHtml(t)+'</div></details>'}
function destHtml(t){
  return '<div class="field"><span class="q-label">'+t.s_motive+'</span><div class="mgrid" role="group" aria-label="'+t.s_motive+'">'+["medical","other"].map(function(v){return '<button type="button" class="mcard" data-v="'+v+'" aria-pressed="'+(S.motive===v)+'"><b>'+t.motive[v]+'</b><span>'+t.motiveHint[v]+'</span></button>'}).join("")+'</div></div>';
}
function modeHtml(t){
  var fr=curC().id==="fr";
  return '<div class="mode" role="group" aria-label="'+t.modeTitle+'">'+["check","appeal"].map(function(m){if(m==="appeal"&&!fr){var a=PX.appealOther[S.lang];return '<button type="button" class="mdcard" disabled><b>'+a[0]+'</b><span>'+a[1]+'</span></button>'}return '<button type="button" class="mdcard" data-m="'+m+'"><b>'+t.mode[m][0]+'</b><span>'+t.mode[m][1]+'</span></button>'}).join("")+'</div>';
}
var LOGO_HTML='<span class="logo" data-g="check"><svg class="logo-mk" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><circle cx="32" cy="32" r="32" fill="var(--accent)"/><g class="g g-check"><path d="M37 5.5C17 7 4.5 22 6.2 38.5 7.7 50.5 17.5 58.8 29 59.4 19 54.5 11.8 44.5 12.8 33.2 13.9 20.6 23.5 10.6 37 5.5z" fill="var(--on-accent)"/><path fill="var(--on-accent)" transform="translate(43.5 19.5) rotate(45) scale(.95) translate(-12 -12)" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/><path d="M19 39.5l10.5 11.5L53 26" fill="none" stroke="var(--on-accent)" stroke-width="8.2" stroke-linecap="round" stroke-linejoin="round"/></g><g class="g g-plane"><path fill="var(--on-accent)" transform="translate(32 32) rotate(45) scale(1.55) translate(-12 -12)" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></g><g class="g g-bed"><path fill="none" stroke="var(--on-accent)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" transform="translate(32 32) scale(1.9) translate(-12 -12)" d="M4 19V7M4 15h16v4M20 15v-3a3 3 0 0 0-3-3h-6v6"/></g></svg><span class="wm"><b>Check</b>MyVisa</span></span>';
function setLogo(g){var b=$("brand");if(!b)return;if(!b.querySelector(".logo")){b.innerHTML=LOGO_HTML;b.setAttribute("aria-label","CheckMyVisa")}var l=b.querySelector(".logo");if(l.getAttribute("data-g")!==g)l.setAttribute("data-g",g)}
function photoHtml(){
  var tx={fr:{head:"CHOISISSEZ VOTRE ASSISTANT IA",a:"Je prépare mon dossier",j:"J’ai été refusé",s:"J’ai un entretien",go:"Accéder à l’assistant"},en:{head:"CHOOSE YOUR AI ASSISTANT",a:"I’m preparing my application",j:"I was refused",s:"I have an interview",go:"Open assistant"},es:{head:"ELIJA SU ASISTENTE DE IA",a:"Preparo mi expediente",j:"Me han denegado el visado",s:"Tengo una entrevista",go:"Acceder al asistente"},ar:{head:"اختر مساعدك الذكي",a:"أحضّر ملفي",j:"تم رفض طلبي",s:"لدي مقابلة",go:"فتح المساعد"}}[S.lang]||{head:"CHOISISSEZ VOTRE ASSISTANT IA",a:"Je prépare mon dossier",j:"J’ai été refusé",s:"J’ai un entretien",go:"Accéder à l’assistant"};
  return '<div class="vc-hero-assistants"><div class="vc-hero-assistants-head">'+tx.head+'</div><div class="vc-hero-assistants-grid">'+
    '<a class="vc-hero-assistant vc-hero-aicha" href="./view-dossier.html"><img src="./images/aicha-avatar.webp" data-a3d="aicha" width="112" height="112" alt="Aicha" loading="lazy" decoding="async"><span class="vc-hero-assistant-copy"><b><i class="vc-ia">'+(PREF==="de"?"KI":PREF==="zh"?"AI":"IA")+'</i> Aïcha</b><small>'+tx.a+'</small><em>'+tx.go+' ↗</em></span></a>'+
    '<a class="vc-hero-assistant vc-hero-joury" href="./view-joury.html"><img src="./images/joury-avatar.webp" data-a3d="joury" width="112" height="112" alt="Joury" loading="lazy" decoding="async"><span class="vc-hero-assistant-copy"><b><i class="vc-ia">'+(PREF==="de"?"KI":PREF==="zh"?"AI":"IA")+'</i> Joury</b><small>'+tx.j+'</small><em>'+tx.go+' ↗</em></span></a>'+
    '<a class="vc-hero-assistant vc-hero-saden" href="./view-entretien.html"><img src="./images/saden-avatar.webp" data-a3d="saden" width="112" height="112" alt="Consulat Saden" loading="lazy" decoding="async"><span class="vc-hero-assistant-copy"><b><i class="vc-ia">'+(PREF==="de"?"KI":PREF==="zh"?"AI":"IA")+'</i> Consulat Saden</b><small>'+tx.s+'</small><em>'+tx.go+' ↗</em></span></a>'+
    '</div></div>';
}
/* ===== Pays du passeport (Tunisie, Maroc, Algérie) =====
   ORI_READY : destinations dont la liste de pièces est prête pour chaque pays de départ. Maroc et Algérie : vides tant que les listes ne sont pas vérifiées sur sources officielles. */
var ORIS=[{id:"tn",n:{fr:"Tunisie",en:"Tunisia",es:"Túnez",ar:"تونس"}},{id:"ma",n:{fr:"Maroc",en:"Morocco",es:"Marruecos",ar:"المغرب"}},{id:"dz",n:{fr:"Algérie",en:"Algeria",es:"Argelia",ar:"الجزائر"}}];
var ORI_READY={ma:["fr","es","it"],dz:["fr","es","it"]};
var ORI_SOON={ma:{fr:"Cette destination n'est pas encore prête pour les voyageurs marocains : la liste des pièces est en cours de vérification sur les sources officielles.",en:"This destination is not ready yet for Moroccan travellers: the document list is being checked against official sources.",es:"Este destino todavía no está listo para los viajeros marroquíes: la lista de documentos se está verificando con las fuentes oficiales.",ar:"هذه الوجهة غير جاهزة بعد للمسافرين المغاربة: قائمة الوثائق قيد التحقق من المصادر الرسمية."},dz:{fr:"Cette destination n'est pas encore prête pour les voyageurs algériens : la liste des pièces est en cours de vérification sur les sources officielles.",en:"This destination is not ready yet for Algerian travellers: the document list is being checked against official sources.",es:"Este destino todavía no está listo para los viajeros argelinos: la lista de documentos se está verificando con las fuentes oficiales.",ar:"هذه الوجهة غير جاهزة بعد للمسافرين الجزائريين: قائمة الوثائق قيد التحقق من المصادر الرسمية."}};
var TN_READY=COUNTRIES.filter(function(c){return c.ready}).map(function(c){return c.id});
/* ===== Listes de pièces par pays du passeport (Maroc, Algérie) : France, Espagne, Italie =====
   Établi le 03/11/2026 d'après les sites officiels (France-Visas, Capago, TLScontact, BLS Espagne, VFS Global, ambassades d'Italie à Rabat et Alger).
   Pas de montants ici : les frais changent, on renvoie au site officiel. À re-vérifier régulièrement. */
var ORI_DATE="03/11/2026";
var ORI_SITE={
 ma:{fr:"https://france-visas.gouv.fr/maroc",es:"https://blsspainmorocco.com/",it:"https://ambrabat.esteri.it/"},
 dz:{fr:"https://france-visas.gouv.fr/algerie",es:"https://algeria.blsspainvisa.com/",it:"https://visa.vfsglobal.com/dza/fr/ita"}
};
var ORI_NOTE={
 fr:"Liste vérifiée en novembre 2026 d'après les sites officiels (France-Visas, centres de dépôt, ambassades). Les règles et les frais changent : confirmez-les avant de déposer. CheckMyVisa ne garantit pas l'obtention du visa.",
 en:"List checked in November 2026 from official sources (France-Visas, application centres, embassies). Rules and fees change: confirm them before you apply. CheckMyVisa does not guarantee the visa.",es:"Lista verificada en noviembre de 2026 según los sitios oficiales (France-Visas, centros de presentación, embajadas). Las normas y las tasas cambian: confírmelas antes de presentar la solicitud. CheckMyVisa no garantiza la obtención del visado.",
 ar:"تم التحقق من القائمة في نوفمبر 2026 اعتمادًا على المواقع الرسمية (France-Visas ومراكز الإيداع والسفارات). القواعد والرسوم تتغير: تأكد منها قبل التقديم. لا يضمن CheckMyVisa الحصول على التأشيرة."
};
var ORI_ITEMS={
 ma:{
  fr:{appt:{
   fr:["Rendez-vous TLScontact (Agadir, Casablanca, Fès, Marrakech, Oujda, Rabat ou Tanger) et confirmation imprimée","Réservez vous-même sur le site de TLScontact, un rendez-vous par personne. Dépôt en personne, avec relevé des empreintes. De 6 mois à 15 jours avant le départ. Vérifiez sur France-Visas le centre dont vous dépendez."],
   en:["TLScontact appointment (Agadir, Casablanca, Fès, Marrakech, Oujda, Rabat or Tangier) and printed confirmation","Book it yourself on the TLScontact website, one appointment per person. Submit in person, with fingerprints. From 6 months to 15 days before departure. Check on France-Visas which centre applies to you."],es:["Cita en TLScontact (Agadir, Casablanca, Fez, Marrakech, Uchda, Rabat o Tánger) y confirmación impresa","Reserve usted mismo en el sitio de TLScontact, una cita por persona. Presentación en persona, con toma de huellas. De 6 meses a 15 días antes de la salida. Compruebe en France-Visas de qué centro depende."],
   ar:["موعد في TLScontact (أكادير أو الدار البيضاء أو فاس أو مراكش أو وجدة أو الرباط أو طنجة) وتأكيد مطبوع","احجز بنفسك على موقع TLScontact، موعد لكل شخص. الإيداع حضوريًا مع أخذ البصمات. من 6 أشهر إلى 15 يومًا قبل السفر. تحقق في France-Visas من المركز الذي يتبع له ملفك."]},
   fee:{
   fr:["Frais de visa en dirhams (MAD) et frais de service TLScontact","Le visa se paie en dirhams selon le taux en vigueur. Ces frais ne sont pas remboursés en cas de refus. Les montants changent : confirmez-les sur France-Visas et TLScontact."],
   en:["Visa fee in dirhams (MAD) and TLScontact service fee","The visa is paid in dirhams at the current rate. These fees are not refunded if the visa is refused. Amounts change: confirm them on France-Visas and TLScontact."],es:["Tasas del visado en dírhams (MAD) y gastos de servicio de TLScontact","El visado se paga en dírhams al tipo de cambio vigente. Estas tasas no se reembolsan en caso de denegación. Los importes cambian: confírmelos en France-Visas y en TLScontact."],
   ar:["رسوم التأشيرة بالدرهم (MAD) ورسوم خدمة TLScontact","تُدفع رسوم التأشيرة بالدرهم حسب السعر المعمول به، ولا تُسترجع في حالة الرفض. المبالغ تتغير: تأكد منها على France-Visas وTLScontact."]}},
  es:{appt:{
   fr:["Rendez-vous BLS Espagne (Agadir, Casablanca, Nador, Rabat, Tanger ou Tétouan) et confirmation imprimée","Réservez sur le site de BLS Espagne au Maroc. Dépôt en personne, avec photo et empreintes. À déposer au plus tard 15 jours avant le départ ; l'attente est souvent longue, prévoyez 1 à 3 mois."],
   en:["BLS Spain appointment (Agadir, Casablanca, Nador, Rabat, Tangier or Tetouan) and printed confirmation","Book on the BLS Spain Morocco website. Submit in person, with photo and fingerprints. Apply at least 15 days before departure; waits are often long, plan 1 to 3 months."],es:["Cita en BLS España (Agadir, Casablanca, Nador, Rabat, Tánger o Tetuán) y confirmación impresa","Reserve en el sitio de BLS España en Marruecos. Presentación en persona, con foto y huellas. Preséntela como muy tarde 15 días antes de la salida; la espera suele ser larga, prevea de 1 a 3 meses."],
   ar:["موعد في BLS إسبانيا (أكادير أو الدار البيضاء أو الناظور أو الرباط أو طنجة أو تطوان) وتأكيد مطبوع","احجز على موقع BLS إسبانيا في المغرب. الإيداع حضوريًا مع الصورة والبصمات. قدّم قبل السفر بـ15 يومًا على الأقل؛ الانتظار طويل غالبًا، فاحسب شهرًا إلى 3 أشهر."]},
   fee:{
   fr:["Frais de visa en dirhams (MAD) et frais de service BLS","Ils se paient généralement en espèces au centre et ne sont pas remboursés en cas de refus. Les montants changent selon le taux de l'euro : confirmez-les sur le site de BLS."],
   en:["Visa fee in dirhams (MAD) and BLS service fee","They are usually paid in cash at the centre and are not refunded if the visa is refused. Amounts change with the euro rate: confirm them on the BLS website."],es:["Tasas del visado en dírhams (MAD) y gastos de servicio de BLS","Suelen pagarse en efectivo en el centro y no se reembolsan en caso de denegación. Los importes cambian según el tipo de cambio del euro: confírmelos en el sitio de BLS."],
   ar:["رسوم التأشيرة بالدرهم (MAD) ورسوم خدمة BLS","تُدفع عادة نقدًا في المركز ولا تُسترجع في حالة الرفض. المبالغ تتغير حسب سعر الأورو: تأكد منها على موقع BLS."]}},
  it:{appt:{
   fr:["Dépôt auprès du prestataire désigné par l'Italie au Maroc, rendez-vous et confirmation imprimée","Le prestataire et les lieux de dépôt ont changé ces dernières années : vérifiez-les sur le site de l'ambassade d'Italie à Rabat avant de réserver. Dépôt en personne."],
   en:["Submission through the provider appointed by Italy in Morocco, appointment and printed confirmation","The provider and submission places have changed in recent years: check the website of the Italian Embassy in Rabat before booking. Submit in person."],es:["Presentación ante el proveedor designado por Italia en Marruecos, cita y confirmación impresa","El proveedor y los lugares de presentación han cambiado en los últimos años: compruébelos en el sitio de la embajada de Italia en Rabat antes de reservar. Presentación en persona."],
   ar:["الإيداع لدى المزوّد الذي عيّنته إيطاليا في المغرب، موعد وتأكيد مطبوع","تغيّر المزوّد وأماكن الإيداع في السنوات الأخيرة: تحقق من موقع سفارة إيطاليا في الرباط قبل الحجز. الإيداع حضوريًا."]},
   fee:{
   fr:["Frais de visa et frais de service du prestataire","Les montants changent : confirmez-les sur le site de l'ambassade d'Italie à Rabat et du prestataire. Non remboursés en cas de refus."],
   en:["Visa fee and provider service fee","Amounts change: confirm them on the Italian Embassy in Rabat website and the provider's website. Not refunded if the visa is refused."],es:["Tasas del visado y gastos de servicio del proveedor","Los importes cambian: confírmelos en el sitio de la embajada de Italia en Rabat y del proveedor. No se reembolsan en caso de denegación."],
   ar:["رسوم التأشيرة ورسوم خدمة المزوّد","المبالغ تتغير: تأكد منها على موقع سفارة إيطاليا في الرباط وموقع المزوّد. لا تُسترجع في حالة الرفض."]}},
  all:{
   cin:{fr:["Copie de la carte nationale d'identité électronique (CNIE)",""],en:["Copy of the national electronic ID card (CNIE)",""],es:["Copia del documento nacional de identidad electrónico (CNIE)",""],ar:["نسخة من بطاقة التعريف الوطنية الإلكترونية (CNIE)",""]},
   emp_cnss:{fr:["Attestation CNSS (ou carte CNOPS pour un fonctionnaire)","Montre une activité déclarée et stable."],en:["CNSS certificate (or CNOPS card for a civil servant)","Shows a declared and stable job."],es:["Certificado de la CNSS (o tarjeta CNOPS para un funcionario)","Demuestra una actividad declarada y estable."],ar:["شهادة الضمان الاجتماعي CNSS (أو بطاقة CNOPS للموظف العمومي)","تثبت نشاطًا مصرّحًا به ومستقرًا."]},
   self_reg:{fr:["Extrait du registre du commerce (modèle 7), statuts et attestation fiscale","Selon votre activité : ajoutez la déclaration fiscale et l'attestation de paiement des impôts."],en:["Trade register extract (model 7), articles of association and tax certificate","Depending on your activity: add the tax return and the tax payment certificate."],es:["Extracto del registro mercantil (modelo 7), estatutos y certificado fiscal","Según su actividad: añada la declaración fiscal y el certificado de pago de impuestos."],ar:["مستخرج السجل التجاري (نموذج 7) والقانون الأساسي وشهادة ضريبية","حسب نشاطك: أضف التصريح الضريبي وشهادة أداء الضرائب."]},
   med_file:{fr:["Dossier médical et rapport de votre médecin au Maroc","Diagnostic et raison du déplacement. Traduction assermentée si le document est en arabe."],en:["Medical file and report from your doctor in Morocco","Diagnosis and reason for travelling. Sworn translation if the document is in Arabic."],es:["Historial médico e informe de su médico en Marruecos","Diagnóstico y motivo del desplazamiento. Traducción jurada si el documento está en árabe."],ar:["الملف الطبي وتقرير طبيبك في المغرب","التشخيص وسبب السفر. ترجمة محلّفة إن كانت الوثيقة بالعربية."]},
   transl:{
    fr:{fr:["Traduction française des documents en arabe","Exigée pour les pièces rédigées en arabe ; faites-la faire par un traducteur assermenté, c'est la solution la plus sûre."],en:["French translation of documents in Arabic","Required for documents written in Arabic; have it done by a sworn translator, which is the safest option."],es:["Traducción al francés de los documentos en árabe","Se exige para los documentos redactados en árabe; encárguela a un traductor jurado, es la solución más segura."],ar:["ترجمة فرنسية للوثائق المكتوبة بالعربية","مطلوبة للوثائق بالعربية؛ اطلبها من مترجم محلّف، فهذا أضمن."]},
    es:{fr:["Traduction française ou espagnole des documents en arabe","Les documents doivent être en français ou en espagnol : joignez l'original arabe et sa traduction, faite de préférence par un traducteur assermenté."],en:["French or Spanish translation of documents in Arabic","Documents must be in French or Spanish: attach the Arabic original and its translation, preferably by a sworn translator."],es:["Traducción al francés o al español de los documentos en árabe","Los documentos deben estar en francés o en español: adjunte el original en árabe y su traducción, hecha preferiblemente por un traductor jurado."],ar:["ترجمة فرنسية أو إسبانية للوثائق بالعربية","يجب أن تكون الوثائق بالفرنسية أو الإسبانية: أرفق الأصل العربي وترجمته، ويُفضّل أن يقوم بها مترجم محلّف."]},
    it:{fr:["Traduction en italien des documents en arabe, apostilles si demandées","Selon la liste de l'ambassade d'Italie à Rabat : documents apostillés et pièces en arabe traduites en italien par un traducteur reconnu. Vérifiez la liste à jour avant de déposer."],en:["Italian translation of documents in Arabic, apostilles if requested","According to the Italian Embassy in Rabat list: apostilled documents and Arabic documents translated into Italian by a recognised translator. Check the current list before applying."],es:["Traducción al italiano de los documentos en árabe, apostillas si se piden","Según la lista de la embajada de Italia en Rabat: documentos apostillados y documentos en árabe traducidos al italiano por un traductor reconocido. Compruebe la lista actualizada antes de presentar la solicitud."],ar:["ترجمة إلى الإيطالية للوثائق بالعربية، مع الأبوستيل إن طُلب","حسب قائمة سفارة إيطاليا في الرباط: وثائق مصادق عليها بالأبوستيل ووثائق عربية مترجمة إلى الإيطالية من مترجم معتمد. تحقق من القائمة الحالية قبل التقديم."]}}}
 },
 dz:{
  fr:{appt:{
   fr:["Rendez-vous Capago (Alger, Oran, Annaba ou Constantine) et confirmation imprimée","Depuis avril 2025, Capago remplace VFS Global et TLScontact en Algérie pour la France. Réservez vous-même sur le site officiel de Capago : les intermédiaires n'ont aucun accès privilégié aux rendez-vous. Le centre dépend de votre lieu de résidence."],
   en:["Capago appointment (Algiers, Oran, Annaba or Constantine) and printed confirmation","Since April 2025, Capago replaces VFS Global and TLScontact in Algeria for France. Book yourself on the official Capago website: intermediaries have no privileged access to appointments. The centre depends on where you live."],es:["Cita en Capago (Argel, Orán, Annaba o Constantina) y confirmación impresa","Desde abril de 2025, Capago sustituye a VFS Global y a TLScontact en Argelia para Francia. Reserve usted mismo en el sitio oficial de Capago: los intermediarios no tienen ningún acceso privilegiado a las citas. El centro depende de su lugar de residencia."],
   ar:["موعد في Capago (الجزائر العاصمة أو وهران أو عنابة أو قسنطينة) وتأكيد مطبوع","منذ أفريل 2025 حلّت Capago محل VFS Global وTLScontact في الجزائر بخصوص فرنسا. احجز بنفسك على الموقع الرسمي لـCapago: الوسطاء لا يملكون أي أولوية في المواعيد. يتبع المركز مكان إقامتك."]},
   fee:{
   fr:["Frais de visa et frais de service Capago, en dinars algériens (DZD)","Les frais de visa ne sont pas remboursés en cas de refus. Les montants changent : confirmez-les sur France-Visas et sur le site de Capago avant le rendez-vous."],
   en:["Visa fee and Capago service fee, in Algerian dinars (DZD)","Visa fees are not refunded if the visa is refused. Amounts change: confirm them on France-Visas and the Capago website before your appointment."],es:["Tasas del visado y gastos de servicio de Capago, en dinares argelinos (DZD)","Las tasas del visado no se reembolsan en caso de denegación. Los importes cambian: confírmelos en France-Visas y en el sitio de Capago antes de la cita."],
   ar:["رسوم التأشيرة ورسوم خدمة Capago بالدينار الجزائري (DZD)","رسوم التأشيرة لا تُسترجع في حالة الرفض. المبالغ تتغير: تأكد منها على France-Visas وموقع Capago قبل موعدك."]}},
  es:{appt:{
   fr:["Rendez-vous BLS Espagne (Alger ou Oran) et confirmation imprimée","Réservez sur le site de BLS Espagne en Algérie. Dépôt en personne uniquement, si vous voyagez dans les 90 prochains jours, au moins 15 jours avant le départ. Le centre dépend de votre lieu de résidence."],
   en:["BLS Spain appointment (Algiers or Oran) and printed confirmation","Book on the BLS Spain Algeria website. In-person submission only, if you travel within the next 90 days and at least 15 days before departure. The centre depends on where you live."],es:["Cita en BLS España (Argel u Orán) y confirmación impresa","Reserve en el sitio de BLS España en Argelia. Presentación solo en persona, si viaja en los próximos 90 días, al menos 15 días antes de la salida. El centro depende de su lugar de residencia."],
   ar:["موعد في BLS إسبانيا (الجزائر العاصمة أو وهران) وتأكيد مطبوع","احجز على موقع BLS إسبانيا في الجزائر. الإيداع حضوريًا فقط، إذا كان سفرك خلال 90 يومًا القادمة وقبل 15 يومًا على الأقل من السفر. يتبع المركز مكان إقامتك."]},
   fee:{
   fr:["Frais de visa et frais de service BLS, en dinars algériens (DZD)","Paiement en espèces au centre, non remboursés en cas de refus. Les montants changent : confirmez-les sur le site de BLS."],
   en:["Visa fee and BLS service fee, in Algerian dinars (DZD)","Paid in cash at the centre, not refunded if the visa is refused. Amounts change: confirm them on the BLS website."],es:["Tasas del visado y gastos de servicio de BLS, en dinares argelinos (DZD)","Pago en efectivo en el centro, no reembolsables en caso de denegación. Los importes cambian: confírmelos en el sitio de BLS."],
   ar:["رسوم التأشيرة ورسوم خدمة BLS بالدينار الجزائري (DZD)","تُدفع نقدًا في المركز ولا تُسترجع في حالة الرفض. المبالغ تتغير: تأكد منها على موقع BLS."]}},
  it:{appt:{
   fr:["Rendez-vous VFS Global (Alger, Annaba, Constantine, Oran, Ghardaïa ou Tindouf) et confirmation imprimée","L'ambassade d'Italie indique que la demande se dépose chez VFS Global, en personne. Réservation en ligne sur le site de VFS Global (24 h/24) ou par téléphone au centre d'appels."],
   en:["VFS Global appointment (Algiers, Annaba, Constantine, Oran, Ghardaia or Tindouf) and printed confirmation","The Italian Embassy states the application is submitted at VFS Global, in person. Book online on the VFS Global website (24/7) or by phone with the call centre."],es:["Cita en VFS Global (Argel, Annaba, Constantina, Orán, Gardaya o Tinduf) y confirmación impresa","La embajada de Italia indica que la solicitud se presenta en VFS Global, en persona. Reserva en línea en el sitio de VFS Global (24 h/24) o por teléfono en el centro de llamadas."],
   ar:["موعد في VFS Global (الجزائر العاصمة أو عنابة أو قسنطينة أو وهران أو غرداية أو تندوف) وتأكيد مطبوع","تذكر سفارة إيطاليا أن الطلب يُودع لدى VFS Global حضوريًا. الحجز عبر الإنترنت على موقع VFS Global (على مدار الساعة) أو هاتفيًا عبر مركز الاتصال."]},
   fee:{
   fr:["Frais de visa et frais de service VFS Global, en dinars algériens (DZD)","Non remboursés en cas de refus. Les montants changent : confirmez-les sur le site de l'ambassade d'Italie à Alger et de VFS Global."],
   en:["Visa fee and VFS Global service fee, in Algerian dinars (DZD)","Not refunded if the visa is refused. Amounts change: confirm them on the Italian Embassy in Algiers and VFS Global websites."],es:["Tasas del visado y gastos de servicio de VFS Global, en dinares argelinos (DZD)","No se reembolsan en caso de denegación. Los importes cambian: confírmelos en el sitio de la embajada de Italia en Argel y de VFS Global."],
   ar:["رسوم التأشيرة ورسوم خدمة VFS Global بالدينار الجزائري (DZD)","لا تُسترجع في حالة الرفض. المبالغ تتغير: تأكد منها على موقع سفارة إيطاليا في الجزائر وVFS Global."]}},
  all:{
   cin:{fr:["Copie de la carte nationale d'identité biométrique",""],en:["Copy of the biometric national ID card",""],es:["Copia del documento nacional de identidad biométrico",""],ar:["نسخة من بطاقة التعريف الوطنية البيومترية",""]},
   emp_cnss:{fr:["Attestation d'affiliation à la sécurité sociale (CNAS)","Montre une activité déclarée et stable."],en:["Social security affiliation certificate (CNAS)","Shows a declared and stable job."],es:["Certificado de afiliación a la seguridad social (CNAS)","Demuestra una actividad declarada y estable."],ar:["شهادة الانتساب للضمان الاجتماعي (CNAS)","تثبت نشاطًا مصرّحًا به ومستقرًا."]},
   self_reg:{fr:["Extrait du registre du commerce, NIF et attestation fiscale","Selon votre activité : ajoutez l'affiliation CASNOS et vos dernières déclarations."],en:["Trade register extract, tax ID (NIF) and tax certificate","Depending on your activity: add CASNOS affiliation and your latest returns."],es:["Extracto del registro mercantil, NIF y certificado fiscal","Según su actividad: añada la afiliación a la CASNOS y sus últimas declaraciones."],ar:["مستخرج السجل التجاري والرقم الجبائي (NIF) وشهادة جبائية","حسب نشاطك: أضف الانتساب لـCASNOS وآخر تصريحاتك."]},
   med_file:{fr:["Dossier médical et rapport de votre médecin en Algérie","Diagnostic et raison du déplacement. Traduction assermentée si le document est en arabe."],en:["Medical file and report from your doctor in Algeria","Diagnosis and reason for travelling. Sworn translation if the document is in Arabic."],es:["Historial médico e informe de su médico en Argelia","Diagnóstico y motivo del desplazamiento. Traducción jurada si el documento está en árabe."],ar:["الملف الطبي وتقرير طبيبك في الجزائر","التشخيص وسبب السفر. ترجمة محلّفة إن كانت الوثيقة بالعربية."]},
   transl:{
    fr:{fr:["Traduction française certifiée des documents en arabe","Exigée pour les pièces rédigées en arabe : faites-la faire par un traducteur certifié."],en:["Certified French translation of documents in Arabic","Required for documents written in Arabic: have it done by a certified translator."],es:["Traducción certificada al francés de los documentos en árabe","Se exige para los documentos redactados en árabe: encárguela a un traductor certificado."],ar:["ترجمة فرنسية معتمدة للوثائق بالعربية","مطلوبة للوثائق المكتوبة بالعربية: اطلبها من مترجم معتمد."]},
    es:{fr:["Traduction française ou espagnole des documents en arabe","Les documents doivent être en français ou en espagnol : les originaux en arabe sont accompagnés d'une traduction."],en:["French or Spanish translation of documents in Arabic","Documents must be in French or Spanish: Arabic originals come with a translation."],es:["Traducción al francés o al español de los documentos en árabe","Los documentos deben estar en francés o en español: los originales en árabe se acompañan de una traducción."],ar:["ترجمة فرنسية أو إسبانية للوثائق بالعربية","يجب أن تكون الوثائق بالفرنسية أو الإسبانية: الأصول العربية تُرفق بترجمة."]},
    it:{fr:["Traduction en italien des documents en arabe, si demandée","Vérifiez sur le site de l'ambassade d'Italie à Alger quelles pièces doivent être traduites."],en:["Italian translation of documents in Arabic, if requested","Check on the Italian Embassy in Algiers website which documents must be translated."],es:["Traducción al italiano de los documentos en árabe, si se pide","Compruebe en el sitio de la embajada de Italia en Argel qué documentos deben traducirse."],ar:["ترجمة إلى الإيطالية للوثائق بالعربية عند الطلب","تحقق من موقع سفارة إيطاليا في الجزائر من الوثائق التي يجب ترجمتها."]}}}
 }
};
/* ===== Maroc et Algérie : Belgique, Pays-Bas, Suisse (vérifié sur les pages officielles le 07/11/2026) =====
   Allemagne, Autriche, Danemark, Finlande : pas encore ajoutés, les pages officielles n'étaient pas toutes lisibles. */
(function(){
  function I(f1,f2,e1,e2,a1,a2){return {fr:[f1,f2],en:[e1,e2],es:[e1,e2],ar:[a1,a2]}}
  function F(p,wf,we,wa,xf,xe,xa){return {fr:["Frais de visa et frais de service "+p,"Les montants changent : confirmez-les sur "+wf+" et sur le site de "+p+". Non remboursés en cas de refus."+(xf||"")],en:["Visa fee and "+p+" service fee","Amounts change: confirm them on "+we+" and on the "+p+" website. Not refunded if the visa is refused."+(xe||"")],es:["Visa fee and "+p+" service fee","Amounts change: confirm them on "+we+" and on the "+p+" website. Not refunded if the visa is refused."+(xe||"")],ar:["رسوم التأشيرة ورسوم خدمة "+p,"المبالغ تتغير: تأكد منها على "+wa+" وعلى موقع "+p+". لا تُسترجع في حالة الرفض."+(xa||"")]}}
  var TR=I("Traduction des documents en arabe, dans la langue acceptée","Les langues acceptées varient selon le pays : vérifiez la liste officielle avant de déposer. Une traduction faite par un traducteur assermenté est la solution la plus sûre.","Translation of documents in Arabic, in the accepted language","Accepted languages vary by country: check the official list before you apply. A translation by a sworn translator is the safest option.","ترجمة الوثائق المكتوبة بالعربية إلى اللغة المقبولة","تختلف اللغات المقبولة من بلد إلى آخر: تحقق من القائمة الرسمية قبل التقديم. الترجمة لدى مترجم محلّف هي الحل الأكثر أمانًا.");
  var N={
   ma:{
    be:{appt:I("Rendez-vous TLScontact (Rabat ou Casablanca) et confirmation imprimée","TLScontact reçoit les demandes de court séjour pour la Belgique. Rabat : tous les types de visa ; Casablanca : tous sauf les études. Empreintes relevées sur place. Déposez au moins 3 semaines et au plus 6 mois avant le départ ; en haute saison l'attente dépasse 2 semaines.","TLScontact appointment (Rabat or Casablanca) and printed confirmation","TLScontact takes short-stay applications for Belgium. Rabat: all visa types; Casablanca: all except studies. Fingerprints are taken on site. Apply at least 3 weeks and at most 6 months before departure; in high season the wait exceeds 2 weeks.","موعد في TLScontact (الرباط أو الدار البيضاء) وتأكيد مطبوع","تستقبل TLScontact طلبات الإقامة القصيرة لبلجيكا. الرباط: جميع أنواع التأشيرات؛ الدار البيضاء: جميعها عدا الدراسة. تُؤخذ البصمات في المركز. قدّم قبل السفر بـ3 أسابيع على الأقل وبحد أقصى 6 أشهر؛ في فترة الذروة يتجاوز الانتظار أسبوعين."),
        fee:F("TLScontact","le site de l'ambassade de Belgique","the Belgian Embassy website","موقع سفارة بلجيكا")},
    nl:{appt:I("Rendez-vous VFS Global (Rabat ou Tanger) et confirmation imprimée","Réservez vous-même, un rendez-vous par personne. Empreintes relevées en personne (sauf exceptions, par exemple si elles ont été prises dans les 59 derniers mois). Demande jusqu'à 6 mois avant le départ et au moins 15 jours calendaires avant. Vous ne pouvez déposer au Maroc que si vous y résidez.","VFS Global appointment (Rabat or Tangier) and printed confirmation","Book it yourself, one appointment per person. Fingerprints are taken in person (with exceptions, for example if taken within the last 59 months). Apply up to 6 months before departure and at least 15 calendar days before. You can apply in Morocco only if you live there.","موعد في VFS Global (الرباط أو طنجة) وتأكيد مطبوع","احجز بنفسك، موعد لكل شخص. تُؤخذ البصمات حضوريًا (مع استثناءات، مثلًا إذا أُخذت خلال آخر 59 شهرًا). قدّم حتى 6 أشهر قبل السفر وقبل 15 يومًا تقويميًا على الأقل. لا يمكنك الإيداع في المغرب إلا إذا كنت مقيمًا فيه."),
        fee:F("VFS Global","le site de l'ambassade des Pays-Bas","the Netherlands embassy website","موقع سفارة هولندا")},
    ch:{appt:I("Rendez-vous VFS Global Rabat et confirmation imprimée","Remplissez d'abord le formulaire en ligne, puis réservez un rendez-vous par personne chez VFS à Rabat. L'attente peut atteindre 8 semaines : prévoyez large.","VFS Global Rabat appointment and printed confirmation","Complete the online form first, then book one appointment per person with VFS in Rabat. Waits can reach 8 weeks: plan well ahead.","موعد في VFS Global الرباط وتأكيد مطبوع","املأ أولًا النموذج على الإنترنت، ثم احجز موعدًا لكل شخص لدى VFS في الرباط. قد يصل الانتظار إلى 8 أسابيع: احسب وقتًا كافيًا."),
        fee:F("VFS Global","le site de l'ambassade de Suisse","the Swiss Embassy website","موقع سفارة سويسرا")}
   },
   dz:{
    be:{appt:I("Rendez-vous TLScontact Alger et confirmation imprimée","Depuis le 1er juillet 2026, TLScontact reçoit à Alger les demandes pour la Belgique (71 rue Mohamed Belkacemi, El Madania) ; l'ambassade décide. Empreintes relevées au centre.","TLScontact Algiers appointment and printed confirmation","Since 1 July 2026, TLScontact takes applications for Belgium in Algiers (71 rue Mohamed Belkacemi, El Madania); the embassy decides. Fingerprints are taken at the centre.","موعد في TLScontact الجزائر وتأكيد مطبوع","منذ 1 جويلية 2026 تستقبل TLScontact في الجزائر العاصمة طلبات بلجيكا (71 شارع محمد بلقاسمي، المدنية)، والسفارة هي التي تقرر. تُؤخذ البصمات في المركز."),
        fee:F("TLScontact","le site de l'ambassade de Belgique","the Belgian Embassy website","موقع سفارة بلجيكا"," Les frais de service TLScontact se paient dans les 30 minutes après la réservation, sinon le rendez-vous est annulé."," The TLScontact service fee must be paid within 30 minutes of booking, otherwise the appointment is cancelled."," يجب دفع رسوم خدمة TLScontact خلال 30 دقيقة من الحجز وإلا أُلغي الموعد.")},
    nl:{appt:I("Rendez-vous VFS Global Alger et confirmation imprimée","Réservez vous-même, un rendez-vous par personne. Empreintes relevées en personne (sauf exceptions, par exemple si elles ont été prises dans les 59 derniers mois). Demande jusqu'à 6 mois avant le départ et au moins 15 jours calendaires avant.","VFS Global Algiers appointment and printed confirmation","Book it yourself, one appointment per person. Fingerprints are taken in person (with exceptions, for example if taken within the last 59 months). Apply up to 6 months before departure and at least 15 calendar days before.","موعد في VFS Global الجزائر العاصمة وتأكيد مطبوع","احجز بنفسك، موعد لكل شخص. تُؤخذ البصمات حضوريًا (مع استثناءات، مثلًا إذا أُخذت خلال آخر 59 شهرًا). قدّم حتى 6 أشهر قبل السفر وقبل 15 يومًا تقويميًا على الأقل."),
        fee:F("VFS Global","le site de l'ambassade des Pays-Bas","the Netherlands embassy website","موقع سفارة هولندا")},
    ch:{appt:I("Rendez-vous VFS Global Algérie et confirmation imprimée","Remplissez d'abord le formulaire en ligne sur le site de VFS, puis réservez votre rendez-vous, jusqu'à 6 mois avant le voyage. S'il n'y a pas de créneau, une liste d'attente existe.","VFS Global Algeria appointment and printed confirmation","Complete the online form on the VFS website first, then book your appointment, up to 6 months before travel. If there are no slots, a waiting list exists.","موعد في VFS Global الجزائر وتأكيد مطبوع","املأ أولًا النموذج على الإنترنت في موقع VFS، ثم احجز موعدك قبل السفر بـ6 أشهر كحد أقصى. إذا لم تتوفر مواعيد توجد قائمة انتظار."),
        fee:F("VFS Global","le site de l'ambassade de Suisse","the Swiss Embassy website","موقع سفارة سويسرا")}
   }
  };
  Object.keys(N).forEach(function(o){Object.keys(N[o]).forEach(function(d){ORI_ITEMS[o][d]=N[o][d];ORI_ITEMS[o].all.transl[d]=TR})});
  ORI_SITE.ma.be="https://morocco.diplomatie.belgium.be/fr/venir-en-belgique/visa-pour-la-belgique/demandes-de-visa";
  ORI_SITE.ma.nl="https://www.netherlandsworldwide.nl/visa-the-netherlands/schengen-visa/apply-morocco";
  ORI_SITE.ma.ch="https://www.schweiz-marokko.eda.admin.ch/fr/ou-dois-je-deposer-ma-demande-visa-schengen";
  ORI_SITE.dz.be="https://be.tlscontact.com/dz/alg/index.php";
  ORI_SITE.dz.nl="https://visa.vfsglobal.com/dza/en/nld/";
  ORI_SITE.dz.ch="https://visa.vfsglobal.com/dza/en/che";
  ORI_READY.ma=ORI_READY.ma.concat(["be","nl","ch"]);ORI_READY.dz=ORI_READY.dz.concat(["be","nl","ch"]);
})();
/* ===== Maroc : Allemagne, Autriche, Danemark, Finlande ; Algérie : Allemagne, Danemark (vérifié sur les pages officielles et celles des prestataires le 07/11/2026) =====
   Algérie, Autriche et Finlande : pas encore ajoutés (page de l'ambassade illisible, règles contradictoires). */
(function(){
  function I(f1,f2,e1,e2,a1,a2){return {fr:[f1,f2],en:[e1,e2],es:[e1,e2],ar:[a1,a2]}}
  function F(p,wf,we,wa){return {fr:["Frais de visa et frais de service "+p,"Les montants changent : confirmez-les sur "+wf+" et sur le site de "+p+". Non remboursés en cas de refus."],en:["Visa fee and "+p+" service fee","Amounts change: confirm them on "+we+" and on the "+p+" website. Not refunded if the visa is refused."],es:["Visa fee and "+p+" service fee","Amounts change: confirm them on "+we+" and on the "+p+" website. Not refunded if the visa is refused."],ar:["رسوم التأشيرة ورسوم خدمة "+p,"المبالغ تتغير: تأكد منها على "+wa+" وعلى موقع "+p+". لا تُسترجع في حالة الرفض."]}}
  var TR=ORI_ITEMS.ma.all.transl.be;
  var M={
   ma:{
    de:{appt:I("Rendez-vous TLScontact Rabat et confirmation imprimée","Selon l'ambassade d'Allemagne, les demandes de visa Schengen se déposent à Rabat et un rendez-vous est toujours nécessaire. Des listes d'attente sont possibles : réservez tôt. Vérifiez sur le site de l'ambassade les règles en vigueur.","TLScontact Rabat appointment and printed confirmation","According to the German Embassy, Schengen visa applications are submitted in Rabat and an appointment is always required. Waiting lists are possible: book early. Check the embassy website for the rules in force.","موعد في TLScontact الرباط وتأكيد مطبوع","حسب سفارة ألمانيا، تُودع طلبات تأشيرة شنغن في الرباط والموعد إلزامي دائمًا. قد توجد قوائم انتظار: احجز مبكرًا. تحقق من موقع السفارة من القواعد السارية."),
        fee:F("TLScontact","le site de l'ambassade d'Allemagne","the German Embassy website","موقع سفارة ألمانيا"),tr:TR},
    at:{appt:I("Rendez-vous VFS Global (Maroc) et confirmation imprimée","VFS Global reçoit les demandes pour l'Autriche ; l'ambassade à Rabat décide pour les résidents du Maroc et de la Mauritanie. Données biométriques relevées au dépôt. Déposez au moins 2 semaines avant le départ ; le traitement dure en général 10 jours ouvrables.","VFS Global appointment (Morocco) and printed confirmation","VFS Global takes the applications for Austria; the embassy in Rabat decides for residents of Morocco and Mauritania. Biometric data is recorded at submission. Apply at least 2 weeks before departure; processing usually takes 10 working days.","موعد في VFS Global (المغرب) وتأكيد مطبوع","تستقبل VFS Global طلبات النمسا، وتقرر السفارة في الرباط بالنسبة للمقيمين في المغرب وموريتانيا. تُسجَّل البيانات البيومترية عند الإيداع. قدّم قبل السفر بأسبوعين على الأقل؛ تستغرق المعالجة عادةً 10 أيام عمل."),
        fee:F("VFS Global","le site de l'ambassade d'Autriche","the Austrian Embassy website","موقع سفارة النمسا"),
        tr:I("Traduction en allemand ou en français des documents qui ne sont ni en allemand, ni en français, ni en anglais","Les documents en arabe doivent être traduits ; une traduction faite par un traducteur assermenté est la plus sûre.","German or French translation of documents that are not in German, French or English","Documents in Arabic must be translated; a translation by a sworn translator is the safest option.","ترجمة إلى الألمانية أو الفرنسية للوثائق التي ليست بالألمانية أو الفرنسية أو الإنجليزية","يجب ترجمة الوثائق بالعربية؛ والترجمة لدى مترجم محلّف هي الأكثر أمانًا.")},
    dk:{appt:I("Rendez-vous VFS Global (Maroc) et confirmation imprimée","Remplissez d'abord la demande en ligne sur le portail danois et payez, puis réservez un rendez-vous chez VFS. Casablanca et Tanger sont citées parmi les centres : vérifiez la liste. L'ambassade a annoncé un traitement plus long (environ 45 jours), car les dossiers du Maroc sont traités dans un centre à l'étranger.","VFS Global appointment (Morocco) and printed confirmation","Complete the online application on the Danish portal and pay first, then book an appointment with VFS. Casablanca and Tangier are named among the centres: check the list. The embassy announced a longer processing time (about 45 days), as Moroccan files are handled at a centre abroad.","موعد في VFS Global (المغرب) وتأكيد مطبوع","املأ أولًا الطلب على الإنترنت في البوابة الدنماركية وادفع، ثم احجز موعدًا لدى VFS. تُذكر الدار البيضاء وطنجة ضمن المراكز: تحقق من القائمة. أعلنت السفارة مدة معالجة أطول (حوالي 45 يومًا) لأن ملفات المغرب تُعالج في مركز خارج البلاد."),
        fee:F("VFS Global","le site de l'ambassade du Danemark","the Danish Embassy website","موقع سفارة الدنمارك"),
        tr:I("Traduction des documents en arabe en anglais, en français ou en danois","D'après la liste de VFS pour le Danemark : documents en anglais, en français ou en danois. Vérifiez la liste à jour avant de déposer.","Translation of documents in Arabic into English, French or Danish","According to the VFS list for Denmark: documents in English, French or Danish. Check the up-to-date list before you apply.","ترجمة الوثائق بالعربية إلى الإنجليزية أو الفرنسية أو الدنماركية","حسب قائمة VFS للدنمارك: وثائق بالإنجليزية أو الفرنسية أو الدنماركية. تحقق من القائمة المحدّثة قبل التقديم.")},
    fi:{appt:I("Rendez-vous VFS Global Rabat et confirmation imprimée","Le centre de demande de visa de la Finlande à Rabat accepte les demandes des résidents légaux du Maroc et de la Mauritanie. Demande au plus tôt 6 mois avant le départ. Réservez via le lien du site de VFS.","VFS Global Rabat appointment and printed confirmation","The Finland visa application centre in Rabat accepts applications from legal residents of Morocco and Mauritania. Apply at the earliest 6 months before departure. Book through the link on the VFS website.","موعد في VFS Global الرباط وتأكيد مطبوع","يقبل مركز طلبات تأشيرة فنلندا في الرباط طلبات المقيمين بصفة قانونية في المغرب وموريتانيا. قدّم قبل السفر بـ6 أشهر كحد أقصى. احجز عبر الرابط في موقع VFS."),
        fee:F("VFS Global","le site de l'ambassade de Finlande","the Finnish Embassy website","موقع سفارة فنلندا"),tr:TR}
   },
   dz:{
    de:{appt:I("Rendez-vous VFS Global Alger et confirmation imprimée","Pour l'Allemagne, VFS Global reçoit à Alger les demandes Schengen de court séjour ; les visas de long séjour se déposent à l'ambassade. Les délais de dépôt dépendent du type de visa : vérifiez sur la page de VFS.","VFS Global Algiers appointment and printed confirmation","For Germany, VFS Global takes short-stay Schengen applications in Algiers; long-stay visas are submitted at the embassy. Filing windows depend on the visa type: check the VFS page.","موعد في VFS Global الجزائر العاصمة وتأكيد مطبوع","بالنسبة لألمانيا تستقبل VFS Global في الجزائر العاصمة طلبات شنغن للإقامة القصيرة؛ وتُودع تأشيرات الإقامة الطويلة لدى السفارة. تختلف آجال الإيداع حسب نوع التأشيرة: تحقق من صفحة VFS."),
        fee:F("VFS Global","le site de l'ambassade d'Allemagne","the German Embassy website","موقع سفارة ألمانيا"),
        tr:I("Traduction des documents en arabe en allemand, en français ou en anglais, selon le type de visa","D'après la page de VFS pour l'Allemagne : certains types de visa demandent l'allemand ou le français, d'autres l'anglais ou le français. Vérifiez la liste à jour.","Translation of documents in Arabic into German, French or English, depending on the visa type","According to the VFS page for Germany: some visa types require German or French, others English or French. Check the up-to-date list.","ترجمة الوثائق بالعربية إلى الألمانية أو الفرنسية أو الإنجليزية حسب نوع التأشيرة","حسب صفحة VFS لألمانيا: تتطلب بعض الأنواع الألمانية أو الفرنسية وأنواع أخرى الإنجليزية أو الفرنسية. تحقق من القائمة المحدّثة.")},
    dk:{appt:I("Rendez-vous VFS Global Alger et confirmation imprimée","Remplissez d'abord la demande en ligne et payez, puis réservez chez VFS à Alger. Empreintes relevées en personne au dépôt. Déposez au plus tôt 90 jours avant le voyage. Les dossiers sont traités à Londres, pas à Alger : le délai est plus long.","VFS Global Algiers appointment and printed confirmation","Complete the online application and pay first, then book with VFS in Algiers. Fingerprints are taken in person at submission. Apply at the earliest 90 days before travel. Files are processed in London, not in Algiers: the wait is longer.","موعد في VFS Global الجزائر العاصمة وتأكيد مطبوع","املأ أولًا الطلب على الإنترنت وادفع، ثم احجز لدى VFS في الجزائر العاصمة. تُؤخذ البصمات حضوريًا عند الإيداع. قدّم قبل السفر بـ90 يومًا كحد أقصى. تُعالج الملفات في لندن لا في الجزائر: المدة أطول."),
        fee:F("VFS Global","le site de l'ambassade du Danemark","the Danish Embassy website","موقع سفارة الدنمارك"),tr:TR}
   }
  };
  Object.keys(M).forEach(function(o){Object.keys(M[o]).forEach(function(d){var x=M[o][d];ORI_ITEMS[o][d]={appt:x.appt,fee:x.fee};ORI_ITEMS[o].all.transl[d]=x.tr;ORI_READY[o].push(d)})});
  ORI_SITE.ma.de="https://www.auswaertiges-amt.de/de/reiseundsicherheit/deutsche-auslandsvertretungen/marokko-224062";
  ORI_SITE.ma.at="https://visa.vfsglobal.com/one-pager/austria/morocco/french/index.html";
  ORI_SITE.ma.dk="https://www.vfsglobal.com/one-pager/denmark/morocco/english/index.html";
  ORI_SITE.ma.fi="https://visa.vfsglobal.com/one-pager/Finland/Morocco/English/";
  ORI_SITE.dz.de="https://visa.vfsglobal.com/one-pager/germany/algeria/english/";
  ORI_SITE.dz.dk="https://um.dk/algeriet/fr/voyage-et-sejour/visas/";
})();
var ITEM_TN={};
var ORI_NOTE2={fr:"Il n'est lié à aucune ambassade.",en:"It is not affiliated with any embassy.",es:"No está vinculado a ninguna embajada.",ar:"وهو غير تابع لأي سفارة."};
function applyOriginItems(o){
  var by={};ITEMS.forEach(function(it){by[it.id]=it});
  ["cin","transl","emp_cnss","self_reg","med_file"].forEach(function(id){if(by[id]&&!ITEM_TN[id])ITEM_TN[id]={fr:by[id].fr,en:by[id].en,es:by[id].en,ar:by[id].ar}});
  if(S.origin==="tn"){
    ["cin","transl","emp_cnss","self_reg","med_file"].forEach(function(id){if(ITEM_TN[id]&&by[id]){by[id].fr=ITEM_TN[id].fr;by[id].en=ITEM_TN[id].en;by[id].ar=ITEM_TN[id].ar}});
    return o;
  }
  var D=ORI_ITEMS[S.origin]||{},d=curC().id,P=D[d],A=D.all||{};
  ["cin","emp_cnss","self_reg","med_file"].forEach(function(id){if(by[id]&&A[id]){by[id].fr=A[id].fr;by[id].en=A[id].en;by[id].ar=A[id].ar}});
  if(by.transl&&A.transl&&A.transl[d]){var x=A.transl[d];by.transl.fr=x.fr;by.transl.en=x.en;by.transl.ar=x.ar}
  if(P){["appt","fee"].forEach(function(id){if(by[id]&&P[id]){by[id].fr=P[id].fr;by[id].en=P[id].en;by[id].ar=P[id].ar}})}
  var r=Object.assign({},o);
  r.disc=ORI_NOTE[S.lang]+" "+ORI_NOTE2[S.lang];
  r.linkFV=(curC().id==="fr"?"France-Visas":PX.link[S.lang])+" · "+(curC().id==="fr"?nm(ORIS.filter(function(x){return x.id===S.origin})[0]):nm(curC()));
  return r;
}
function oriLink(cur){return S.origin==="tn"?(cur.id==="fr"?"https://france-visas.gouv.fr/tunisie":(PROF[cur.id]||{}).site):((ORI_SITE[S.origin]||{})[cur.id]||"")}

/* ===== Textes selon la destination choisie (Belgique, Suisse, Italie…) =====
   Les listes de pièces sont écrites une seule fois (modèle Schengen). Pour une destination autre que la France,
   le nom du pays choisi remplace « France » dans les phrases, et les pièces propres à la France
   (attestation d'accueil CERFA, traduction française, France-Visas) deviennent neutres.
   ITEMS0 = copie d'origine, rétablie à chaque affichage pour pouvoir changer de pays sans résidus. */
var ITEMS0=ITEMS.map(function(it){return {id:it.id,fr:it.fr.slice(),en:it.en.slice(),es:it.en.slice(),ar:it.ar.slice()}});
var CFR={
 de:["en Allemagne","l'Allemagne"],it:["en Italie","l'Italie"],es:["en Espagne","l'Espagne"],be:["en Belgique","la Belgique"],
 nl:["aux Pays-Bas","les Pays-Bas"],ch:["en Suisse","la Suisse"],at:["en Autriche","l'Autriche"],dk:["au Danemark","le Danemark"],
 fi:["en Finlande","la Finlande"],pt:["au Portugal","le Portugal"],gr:["en Grèce","la Grèce"],pl:["en Pologne","la Pologne"],
 cz:["en Tchéquie","la Tchéquie"],hu:["en Hongrie","la Hongrie"],se:["en Suède","la Suède"],no:["en Norvège","la Norvège"],
 mt:["à Malte","Malte"],lu:["au Luxembourg","le Luxembourg"],hr:["en Croatie","la Croatie"],si:["en Slovénie","la Slovénie"],
 sk:["en Slovaquie","la Slovaquie"],lt:["en Lituanie","la Lituanie"],lv:["en Lettonie","la Lettonie"],ee:["en Estonie","l'Estonie"],
 is:["en Islande","l'Islande"],li:["au Liechtenstein","le Liechtenstein"],bg:["en Bulgarie","la Bulgarie"],ro:["en Roumanie","la Roumanie"],
 ca:["au Canada","le Canada"],us:["aux États-Unis","les États-Unis"],gb:["au Royaume-Uni","le Royaume-Uni"],
 ae:["aux Émirats arabes unis","les Émirats arabes unis"],sa:["en Arabie saoudite","l'Arabie saoudite"],jp:["au Japon","le Japon"],
 au:["en Australie","l'Australie"],nz:["en Nouvelle-Zélande","la Nouvelle-Zélande"],cn:["en Chine","la Chine"]
};
var CEN_THE={nl:1,us:1,gb:1,ae:1};
function cArt(c){return CFR[c.id]||["en "+c.n.fr,c.n.fr]}
function cDe(art){
  if(/^le /.test(art))return "du "+art.slice(3);
  if(/^la /.test(art))return "de la "+art.slice(3);
  if(/^l'/.test(art))return "de l'"+art.slice(2);
  if(/^les /.test(art))return "des "+art.slice(4);
  return "de "+art;
}
function cEn(c){return (CEN_THE[c.id]?"the ":"")+c.n.en}
function genText(s,l,c){
  if(typeof s!=="string")return s;
  var a=cArt(c);
  if(l==="fr")return s.replace(/en France/g,a[0]).replace(/la France/g,a[1]).replace(/Traduction française assermentée/g,"Traduction assermentée").replace(/traduction française assermentée/g,"traduction assermentée").replace(/sur France-Visas/g,"sur le site officiel").replace(/France-Visas/g,"le site officiel");
  if(l==="en")return s.replace(/in France/g,"in "+cEn(c)).replace(/Sworn French translation/g,"Sworn translation").replace(/on France-Visas/g,"on the official website").replace(/France-Visas/g,"the official website");
  return s.replace(/ترجمة فرنسية محلّفة/g,"ترجمة محلّفة").replace(/فرنسا/g,c.n.ar).replace(/France-Visas/g,"الموقع الرسمي");
}
function restoreItems(){
  ITEMS0.forEach(function(x){
    var it=ITEMS.filter(function(y){return y.id===x.id})[0];
    if(it){it.fr=x.fr.slice();it.en=x.en.slice();it.ar=x.ar.slice()}
  });
}
function sameItem(it,o){return JSON.stringify([it.fr,it.en,it.ar])===JSON.stringify([o.fr,o.en,o.ar])}
function genCountry(o){
  var c=curC();
  if(c.id==="fr")return o;
  var a=cArt(c),de=cDe(a[1]),en=cEn(c),by0={};
  ITEMS0.forEach(function(x){by0[x.id]=x});
  ITEMS.forEach(function(it){
    var pristine=by0[it.id]&&sameItem(it,by0[it.id]);
    if(pristine&&it.id==="transl"){
      it.fr=["Traduction assermentée des documents rédigés en arabe","Souvent exigée. La langue acceptée est indiquée par le centre de dépôt ou l'ambassade "+de+" : confirmez-la sur le site officiel avant de faire traduire."];
      it.en=["Sworn translation of documents written in Arabic","Often required. The accepted language is given by the application centre or the embassy of "+en+": confirm it on the official website before having documents translated."];
      it.ar=["ترجمة محلّفة للوثائق المكتوبة بالعربية","تُطلب غالبًا. اللغة المقبولة يحددها مركز الإيداع أو سفارة "+c.n.ar+": تأكد منها على الموقع الرسمي قبل الترجمة."];
      return;
    }
    if(pristine&&it.id==="invite"){
      it.fr=["Lettre d'invitation ou attestation d'hébergement de l'hôte","Le modèle et les formalités dépendent du pays : confirmez-les sur le site officiel "+de+". Ajoutez la pièce d'identité de l'hôte, son justificatif de domicile "+a[0]+", ses revenus et la preuve du lien de parenté."];
      it.en=["Invitation letter or hosting certificate from your host","The form and formalities depend on the country: confirm them on the official website of "+en+". Add the host's ID, proof of address in "+en+", proof of income and proof of kinship."];
      it.ar=["رسالة دعوة أو شهادة استضافة من المضيف","النموذج والإجراءات يختلفان حسب البلد: تأكد منهما على الموقع الرسمي لدولة "+c.n.ar+". أضف هوية المضيف وإثبات إقامته في "+c.n.ar+" ودخله وإثبات صلة القرابة."];
      return;
    }
    ["fr","en","ar"].forEach(function(l){it[l]=[genText(it[l][0],l,c),genText(it[l][1],l,c)]});
  });
  var r=Object.assign({},o);
  r.msgDone=({fr:"Dossier complet. Vérifiez une dernière fois sur le site officiel "+de+".",en:"File complete. Check once more on the official website of "+en+".",es:"Expediente completo. Compruébelo una última vez en el sitio oficial de "+c.n.es+".",ar:"الملف مكتمل. تحقق مرة أخيرة على الموقع الرسمي لدولة "+c.n.ar+"."})[S.lang];
  r.medNote=genText(r.medNote,S.lang,c);
  r.disc=String(r.disc).replace(/France-Visas, /g,"").replace(/France-Visas و/g,"");
  return r;
}
function applyCountry(t){restoreItems();return genCountry(applyOriginItems(applyCountry0(t)))}
function applyOrigin(){COUNTRIES.forEach(function(c){c.ready=S.origin==="tn"?TN_READY.indexOf(c.id)>=0:(ORI_READY[S.origin]||[]).indexOf(c.id)>=0})}
function oriName(id){var o=ORIS.filter(function(x){return x.id===id})[0];return o?o.n[S.lang]:""}
function oriHtml(t){
  return '<div class="field"><label class="q-label" for="orisel">'+t.s_pass+'</label><div class="orisel"><span class="flag">'+flag(S.origin)+'</span><select class="sel" id="orisel">'+ORIS.map(function(o){return '<option value="'+o.id+'"'+(S.origin===o.id?' selected':'')+'>'+o.n[S.lang]+'</option>'}).join("")+'</select></div></div>';
}
document.addEventListener("change",function(e){
  var q=e.target;if(q&&(q.id==="vm-p"||q.id==="vm-d")){vmPick(q.id,q.value);save();render();var f=$(q.id);if(f)f.focus();return}
  var b=e.target;if(!b||b.id!=="orisel")return;
  var o=b.value;if(o===S.origin||["tn","ma","dz"].indexOf(o)<0)return;
  S.origin=o;S.pp="";S.country="fr";S.step=0;applyOrigin();save();render();
});
/* FAQ de l'accueil : pas de montants de frais, aucune promesse de visa. */
var HFAQ={
fr:{t:"Questions fréquentes",items:[
 ["Qu'est-ce que CheckMyVisa et à quoi sert-il ?","CheckMyVisa est un service indépendant qui aide les voyageurs à préparer leur dossier de visa avant le dépôt. Nous vous aidons à comprendre ce qui sera demandé, à vérifier vos pièces et à éviter les erreurs courantes qui retardent ou font refuser un dossier.\n\nNous ne déposons pas la demande et nous ne sommes ni un consulat ni un centre de visa. Aucun service ne peut garantir l'obtention d'un visa : la décision revient toujours au consulat."],
 ["À qui s'adresse CheckMyVisa ?","Aux voyageurs qui préparent une demande de visa (tourisme, études, visite familiale, affaires, transit), en commençant par les départs de Tunisie."],
 ["Comment fonctionne CheckMyVisa ?","Vous choisissez votre destination et le type de visa, vous répondez à quelques questions sur votre situation, puis vous avancez étape par étape avec la liste des pièces à préparer."],
 ["Comment savoir quels documents préparer pour ma demande de visa ?","La liste s'affiche après vos choix. Elle est indicative : vérifiez toujours auprès du consulat ou du centre de dépôt de visas."],
 ["Pourquoi la liste des documents varie-t-elle selon ma situation ?","Elle dépend de la destination, du type de visa, du motif et de la durée du séjour, ainsi que de votre situation professionnelle et familiale."],
 ["CheckMyVisa garantit-il l'obtention du visa ?","Non. La décision appartient toujours au consulat, et même un dossier complet peut être refusé. CheckMyVisa vous aide à éviter les erreurs courantes."],
 ["CheckMyVisa dépose-t-il ma demande de visa à ma place ?","Non. Vous déposez vous-même votre demande auprès du consulat ou du centre de visas."],
 ["Que faire si ma demande de visa est refusée ?","Choisissez l'aide en cas de refus : lettre de recours et conseils. Respectez le délai indiqué sur votre lettre de refus. Aucun résultat n'est garanti."],
 ["Comment choisir ma destination et le type de visa adapté ?","Choisissez votre destination dans la liste en haut de cette page ; les pays pas encore disponibles sont signalés « bientôt ». Le type de visa dépend de votre motif et de la durée de votre séjour."],
 ["Mes données personnelles sont-elles protégées ?","Ne tapez jamais votre numéro de passeport ni vos données bancaires dans un message. Si Joury ou Aicha vous demandent un document, joignez seulement la page utile après avoir masqué le numéro et les lignes de chiffres en bas (bouton « Masquer des zones ») : gardez le nom et les dates visibles. Les documents sont analysés par un service d'IA tiers ; la page Confidentialité détaille ce qui est utilisé."],
 ["Dans quelles langues CheckMyVisa est-il disponible ?","Français, anglais, allemand, espagnol, portugais, chinois et arabe."],
 ["Ma progression est-elle conservée si je quitte la plateforme ?","Oui, sur cet appareil et dans ce navigateur, tant que vous n'effacez pas les données du navigateur. Elle n'est pas synchronisée entre vos appareils."],
 ["CheckMyVisa est-il un site officiel ?","Non. CheckMyVisa est une plateforme privée et indépendante, sans lien avec un consulat, une ambassade ou un centre de visas."],
 ["Une question ?","Envoyez-nous un message privé : il arrive directement à l'administrateur.","social"]]},
en:{t:"Frequently asked questions",items:[
 ["What does CheckMyVisa do?","It helps you check that your file is complete before you apply: a document list adapted to your situation, advice and help after a refusal. It does not submit the application for you."],
 ["Who is CheckMyVisa for?","Travellers preparing a visa application (tourism, study, family visit, business, transit), starting with departures from Tunisia."],
 ["How does CheckMyVisa work?","You choose your destination and visa type, answer a few questions about your situation, then move forward step by step with the list of documents to prepare."],
 ["How do I know which documents to prepare for my visa application?","The list appears after your choices. It is indicative: always check with the consulate or the visa application centre."],
 ["Why does the document list vary with my situation?","It depends on the destination, the visa type, the purpose and length of stay, and on your professional and family situation."],
 ["Does CheckMyVisa guarantee a visa?","No. The decision always belongs to the consulate, and even a complete file can be refused. CheckMyVisa helps you avoid common mistakes."],
 ["Does CheckMyVisa submit my visa application for me?","No. You submit your application yourself to the consulate or visa centre."],
 ["What if my visa is refused?","Choose the refusal help: appeal letter and advice. Follow the deadline written on your refusal letter."],
 ["Which countries does it cover?","Pick your destination from the list at the top of this page. Countries not yet available are marked \"soon\"."],
 ["Is my data protected?","Never type your passport number or banking details in a message. If Joury or Aicha ask for a document, attach only the useful page after covering the number and the lines of digits at the bottom (“Hide areas” button): keep the name and dates visible. Documents are analysed by a third-party AI service; the Privacy page explains what is used."],
 ["In which languages is CheckMyVisa available?","French, English, German, Spanish, Portuguese, Chinese and Arabic."],
 ["Is my progress kept if I leave the platform?","Yes, on this device and in this browser, as long as you do not clear the browser data. It is not synced between your devices."],
 ["Is CheckMyVisa an official website?","No. CheckMyVisa is a private, independent platform, with no link to any consulate, embassy or visa centre."],
 ["Another question?","Send us a private message: it goes straight to the administrator.","social"]]},
es:{t:"Preguntas frecuentes",items:[
 ["¿Qué hace CheckMyVisa?","Le ayuda a comprobar que su expediente está completo antes de presentarlo: lista de documentos adaptada a su situación, consejos y ayuda en caso de denegación. No presenta la solicitud en su lugar."],
 ["¿A quién va dirigido CheckMyVisa?","A los viajeros que preparan una solicitud de visado (turismo, estudios, visita familiar, negocios, tránsito), empezando por las salidas desde Túnez."],
 ["¿Cómo funciona CheckMyVisa?","Usted elige su destino y el tipo de visado, responde a algunas preguntas sobre su situación y avanza paso a paso con la lista de documentos que debe preparar."],
 ["¿Cómo sé qué documentos preparar para mi solicitud de visado?","La lista aparece después de sus elecciones. Es orientativa: compruébela siempre con el consulado o el centro de solicitud de visados."],
 ["¿Por qué varía la lista de documentos según mi situación?","Depende del destino, del tipo de visado, del motivo y la duración de la estancia, así como de su situación profesional y familiar."],
 ["¿Garantiza CheckMyVisa la obtención del visado?","No. La decisión corresponde siempre al consulado, y incluso un expediente completo puede ser denegado. CheckMyVisa le ayuda a evitar los errores más comunes."],
 ["¿Presenta CheckMyVisa mi solicitud de visado en mi lugar?","No. Usted mismo presenta su solicitud en el consulado o en el centro de visados."],
 ["¿Qué hacer tras una denegación?","Elija la ayuda en caso de denegación: carta de recurso y consejos. Respete el plazo indicado en su carta de denegación."],
 ["¿Para qué países funciona?","Elija su destino en la lista de la parte superior de esta página. Los países que aún no están disponibles figuran como «próximamente»."],
 ["¿Están protegidos mis datos?","No escriba nunca su número de pasaporte ni sus datos bancarios en un mensaje. Si Joury o Aicha le piden un documento, adjunte solo la página útil después de ocultar el número y las líneas de cifras de la parte inferior (botón «Ocultar zonas»): deje visibles el nombre y las fechas. Los documentos los analiza un servicio de IA de terceros; la página de Privacidad detalla lo que se utiliza."],
 ["¿En qué idiomas está disponible CheckMyVisa?","Francés, inglés, alemán, español, portugués, chino y árabe."],
 ["¿Se conserva mi progreso si abandono la plataforma?","Sí, en este dispositivo y en este navegador, mientras no borre los datos del navegador. No se sincroniza entre sus dispositivos."],
 ["¿Es CheckMyVisa un sitio oficial?","No. CheckMyVisa es una plataforma privada e independiente, sin vínculo con ningún consulado, embajada o centro de visados."],
 ["¿Una pregunta?","Envíenos un mensaje privado: llega directamente al administrador.","social"]]},
ar:{t:"الأسئلة الشائعة",items:[
 ["ماذا يفعل CheckMyVisa؟","يساعدك على التأكد من اكتمال ملفك قبل الإيداع: قائمة وثائق تناسب وضعك، ونصائح، ومساعدة في حالة الرفض. وهو لا يودع الطلب نيابةً عنك."],
 ["لمن يتوجه CheckMyVisa؟","للمسافرين الذين يحضّرون طلب تأشيرة (سياحة أو دراسة أو زيارة عائلية أو أعمال أو عبور)، بدءًا بالمغادرين من تونس."],
 ["كيف يعمل CheckMyVisa؟","تختار وجهتك ونوع التأشيرة، وتجيب عن بعض الأسئلة حول وضعك، ثم تتقدم خطوة بخطوة مع قائمة الوثائق المطلوب تحضيرها."],
 ["كيف أعرف الوثائق التي يجب تحضيرها لطلب التأشيرة؟","تظهر القائمة بعد اختياراتك. وهي إرشادية: تحقق دائمًا لدى القنصلية أو مركز إيداع التأشيرات."],
 ["لماذا تختلف قائمة الوثائق حسب وضعي؟","تعتمد على الوجهة ونوع التأشيرة وسبب الإقامة ومدتها، وكذلك على وضعك المهني والعائلي."],
 ["هل يضمن CheckMyVisa الحصول على التأشيرة؟","لا. القرار يعود دائماً إلى القنصلية، وقد يُرفض حتى الملف المكتمل. يساعدك CheckMyVisa على تفادي الأخطاء الشائعة."],
 ["هل يودع CheckMyVisa طلب التأشيرة نيابة عني؟","لا. تودع طلبك بنفسك لدى القنصلية أو مركز التأشيرات."],
 ["ماذا أفعل بعد الرفض؟","اختر مساعدة الرفض: رسالة طعن ونصائح. التزم بالأجل المكتوب في رسالة الرفض."],
 ["ما هي البلدان المتاحة؟","اختر وجهتك من القائمة في أعلى هذه الصفحة. البلدان غير المتاحة بعد مكتوب عليها «قريباً»."],
 ["هل بياناتي محمية؟","لا تكتب رقم جواز سفرك ولا بياناتك البنكية في أي رسالة. إذا طلبت منك جوري أو عائشة وثيقة، أرفق الصفحة اللازمة فقط بعد تغطية الرقم وسطور الأرقام في الأسفل (زر «إخفاء مناطق»)، وأبقِ الاسم والتواريخ ظاهرة. تُحلَّل الوثائق بواسطة خدمة ذكاء اصطناعي تابعة لطرف ثالث، وتشرح صفحة الخصوصية ما يُستعمل."],
 ["بأي لغات يتوفر CheckMyVisa؟","الفرنسية والإنجليزية والألمانية والإسبانية والبرتغالية والصينية والعربية."],
 ["هل يُحفظ تقدّمي إذا غادرت المنصة؟","نعم، على هذا الجهاز وفي هذا المتصفح، ما دمت لا تمسح بيانات المتصفح. ولا تتم مزامنته بين أجهزتك."],
 ["هل CheckMyVisa موقع رسمي؟","لا. CheckMyVisa منصة خاصة ومستقلة، لا صلة لها بأي قنصلية أو سفارة أو مركز تأشيرات."],
 ["عندك سؤال؟","أرسل لنا رسالة خاصة: تصل مباشرة إلى المسؤول.","social"]]}
};
/* Réseaux pour poser une question : l'icône Facebook n'apparaît que lorsque l'adresse de la page est renseignée. */
var HFAQ_SOCIAL={ig:"https://www.instagram.com/visacheckerrr/",fb:""};
function hfaqSocialHtml(){
  var h='<div class="hfaq-soc">';
  if(HFAQ_SOCIAL.ig)h+='<a href="'+escA(HFAQ_SOCIAL.ig)+'" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a>';
  if(HFAQ_SOCIAL.fb)h+='<a href="'+escA(HFAQ_SOCIAL.fb)+'" target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.4-1.7 1.8-1.7H17V3.8c-.3 0-1.3-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.6H7.5v3.3h2.8V22z"/></svg></a>';
  return h+'</div>';
}
function hfaqHtml(){
  var F=HFAQ[S.lang]||HFAQ.fr;
  return '<section class="hfaq" aria-labelledby="hfaq-t"><h2 id="hfaq-t">'+esc(F.t)+'</h2><div class="hfaq-list">'+F.items.map(function(x){
    return '<details class="hfaq-i"><summary>'+esc(x[0])+'</summary><p>'+x[1].split("\n\n").map(esc).join('</p><p>')+'</p>'+(x[2]==="social"?hfaqSocialHtml():'')+'</details>'}).join("")+'</div></section>';
}
function homeHtml(t){
  var cur=curC(),L=S.lang;
  var h='<div class="panel hcard"><div class="ask"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg><span>'+t.ask+'</span></div>';
  h+=oriHtml(t);
  h+='<div class="field"><span class="q-label" id="destlbl">'+t.s_dest+'</span><button type="button" class="fbtn" id="destbtn" aria-expanded="'+open+'" aria-labelledby="destlbl destbtn"><span class="flag">'+flag(cur.id)+'</span><span class="fname">'+nm(cur)+'</span><svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>';
  if(open){
    var cmp=function(a,b){return nm(a).localeCompare(nm(b),L)};
    var all=COUNTRIES.filter(function(c){return c.ready}).sort(cmp).concat(COUNTRIES.filter(function(c){return !c.ready}).sort(cmp));
    h+='<ul class="clist">'+all.map(function(c){return '<li><button type="button" class="crow" data-c="'+c.id+'"'+(c.id===S.country?' aria-current="true"':'')+'><span class="flag">'+flag(c.id)+'</span><span class="cn">'+nm(c)+'</span>'+(c.ready?'':'<span class="ctag">'+t.cSoon+'</span>')+'</button></li>'}).join("")+'</ul>';
  }
  h+='</div>';
  if(!cur.ready){h+='<div class="book"><span class="slot">'+t.cSoon+'</span><b>'+nm(cur)+'</b><p>'+(S.origin==='tn'?t.soonText:ORI_SOON[S.origin][L])+'</p></div>'}
  h+=evCardHtml();
  h+='</div>';
  h+='<div class="side">'+(S.origin==='tn'?needsHtml(t):'')+photoHtml()+'</div>';
  /* Rangée « à découvrir » : quatre vitrines de même taille, en grille 2 × 2 (desktop) ou empilées (mobile), juste sous la zone principale et avant la FAQ. */
  var more=["aus-tpl","hg-tpl","f90-tpl","sl-tpl"].map(function(id){var x=document.getElementById(id);return x?x.innerHTML:""}).join("");
  if(more)h+='<div class="vc-more">'+more+'</div>';
  h+=hfaqHtml();
  var whyIcons=["✦","◎","文","↗","✓"];
  h+='<section class="why why-showcase" aria-labelledby="why-title"><div class="why-head"><span class="why-eyebrow">'+(L==="ar"?"لماذا نحن؟":L==="en"?"THE CHECKMYVISA ADVANTAGE":L==="es"?"LA VENTAJA CHECKMYVISA":"L’AVANTAGE CHECKMYVISA")+'</span><h2 id="why-title">'+t.whyTitle+'</h2><p class="why-lead">'+(L==="ar"?"مرافقة أوضح لتحضير ملف تأشيرتك بثقة.":L==="en"?"A clearer way to prepare your visa file with confidence.":L==="es"?"Una forma más clara de preparar su expediente de visado con confianza.":"Une façon plus claire de préparer votre dossier visa, en toute confiance.")+'</p></div><ul class="why-grid">'+t.why.map(function(x,i){return '<li class="why-card"><span class="why-icon" aria-hidden="true">'+whyIcons[i%whyIcons.length]+'</span><span class="why-copy">'+x+'</span><span class="why-check" aria-hidden="true">✓</span></li>'}).join("")+'</ul><p class="why-note">'+t.whyNote+'</p></section>';
  return h;
}
/* Sponsors: add entries like {name:"Agence X",url:"https://...",tag:{fr:"Voyages à Tunis",en:"Travel in Tunis",ar:"سفر في تونس"}}. SPONSOR_CONTACT is shown as text under the slots. */
var SPONSORS=[];
var SPONSOR_CONTACT="";
var WORLD=[
 {g:"fh",n:"Booking.com",svc:["hotel"],k:{fr:"Hôtels",en:"Hotels",es:"Hoteles",ar:"فنادق"},u:"https://www.booking.com",w:72,h:72,img:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAKpklEQVR42u2ce3BU1R3HP+ece+9mk03C5onBBFEQpFQRxSeCDmJpHRl12lofra9Oobaj1k6n1jrTOo7aVmecEadjh1Y7trVqFbV2QKk6PqBWRQEHQnzwMoEk5EEem2Qf957TP+7uZhMIYEk2IeyZOX/s7r252e/9/n6/7+9xVxhjDBnLfykQAqKxBK/8Zyv/eqeWLduaaGrppDPqMuCEo2hJAcVBm0kVE5hzSjVL5s9k4dnTAdDGIAAhxIBzRCZAWhuk9A/466r1PPrMWmq3NQFgWwrHkshBf+BoW54xJBIecdfDsRVzTqnm9msXcOm8mWmCZIKUBigFTlNrJ0vvf47Va7cSyrMpCDrJE32Ux8OSQiCEwBhDV2+MuOtxw2VzefinVxDMs9HGpIkgjDEm9ca2hlauuONxPvuihYpwAZ42aD0+QBlqKemD1dQe4cK5U3n6/u9SUlyQBkl4WhsBtOyLcMktj7G9vo2SoiBx1+NYWo6taGzrZuE501n54I3YlkIKgcT4jum2h16kbkczJcVBYscYOADxhMdxpYWsWVfHfSvWoKTwWSSl4J9vb2Hl65uoDIeIJzwEx+aKJzwmloRY/uxaNn6yGyUFUmvDo8+uJWBbjHN3c3gOXAqisQTLn3nHf/3e5p1sqK2nMOjgaX3MA+R6muKCPN784HP2NHcgV6/bSl80gZQyR5+Uw7YkLR0R3t64Hbnpkz1YSmDI2VeGfsZowwe1DcjmjghKKXL47J+W1O9pR8ZiCV9V5jDpz0d97UNf3CXneA5maELkADqkqeUgOPiyRiwBlIerx4VfKkjWZMZacjzsAEkp6OyJEYslEEZw0LzFGDAGoyRKCRzLoiDooKTA9fT4A0gIQWdXH4vPP4UrFswiVBD0K5RiaICMp2nt7mHrtiY+3NrA5s+b6E24TCgMIqUYdUYNG0BKSdr39fDLmxZy19LF/1941ZqP6xr408vreWrVejSGUDBAwtOjlkAPi5OWQhDpjXPmrGruWroYbQyup/G+5BZSctrMGh75+ZW8snwpJ1aV0BGJYqnRiyVyuNjT0xdj4RnTMID2DJaSqANsKcWAnfkZ+KVf19OceepkXv39MmbUlBHpjaGkOHoBSoYggkoNaQramHRBPHMDeJ5OBTKkFFhK4rqa0nAhT95zNY6SuNqMipkNK3fNIcxQCEFvT5S+Xn/39kbTDBzcLLEsScLVzJg2iRsvP4f2rr40y456HTSYOUIItu1q4dbfPEfDnnaMkmk0JxTl8a2LTuVH112EtPz3U2BJ6bdhrvv6HFasfBdvFCLaiN8SkzSNB554jdXrttLSG6NxX4TGjghNHT3U7mrltode4pZ7nkEkzbCfdRIhBDOmVHJSVZho3M16X27EAUoV4to6uigOh7CVJGBbBGwLx1YEAxbV1aX87fUNfLB5J1KKdGVTCJ9Blm0xqSrs18vHG0DpSCdSztgM2DrJsHjUZf3G+iTrBoltIJTn+I1LMc580OE4cIR/gHeAdlOqFd7W1YeSEpPl7u7YyOYN2HkWM06uTJtWij0Avb0xdtW3EXAU2e5+Z41BSkksS2FZCpERjYSAprYIp0+dyAVzp2H8Zl1SNGqkFKzfsouGlk4KQ0F0ljsvWQOos6OHjuZOYoV5flohBMIYlK346pQKVvz6agJOanAgRSyDEJIV/3gX1xhGY7BkxAFKfam7b17M95d0I22VzPAFUhvCpQUsOGMqyrZ89mSoa0spVr21mZfe2UK4KB9vFEogWWPQ/HNnHFxQZswmaWNQSvJxXQPLHniOvGAARmn0JmsAedrPt8QQWikNjvaV9+a6Bubf8AieJSktChKLe6NiYtnTQRkg7BfiM0SAf4zhhOoyHr/3GqorJtDe1YdtjU7AzdpVU/5lvxKI9NMJrfvTDCEEoYI8rlw0m9ceW8asKRV09sRQSoxPE0uVOXY37+PTbXsRSqRJ4wQsTq4po6y0KK19UqaUcD2qKibw9G+v54KblhNNeH6b3IwjgLyk8/332lq+96un6OqK9huUATtPUV6UzyXnTOe+H19KuKQwDahtKRKuR01VKb+4/iJ+8vDLlJeEslrQH3ETE8n9xxffpT0SpaKiiLLSEGVlIcrKQxQVBIkkPB574T2u+tmTxGKJASraUn56cc1lZzF5op/RZzNhHXmAkl8m7rnkOTau6+F6Gtf1t6c1CphcFeaNjdtYuWZD0ifp9PnGQFEoyLzZk4lE41ktechsXmioMWKTFIaOrXjjvc8PWHQzBmZNOQ435iGyGNCyF8UO43OpJD1ufADzUh8KAQW2g9E6qyZmMUaWALSnKRDWAB+0v2Y6ANpC7v/mMIU6a6yAYylJPOGx8PyTM1AQ6QOMge54HKFk/zScEKA1xPpASf9AzwOlwLaHBaSsASSEP9AghcBk3nAB2sDOPftYdOZJXL7o9NR88sBzBdTtbMRylF9xFAJcD2Mp9NyzoOp4v8rf1Yn8eBOirRUc54hByhpA8WiCaE+ciBADelxSG/IdmxuXzOXB25eQF7CTOihTgUOkJ8q6TV9QEPBLIngexrHRi78BE4+DeMJHvbISfcIU5JrViN27jxikrJU7Hrrjcu7u6kubiEi6CcuymFRezMTKCRlKWgwQmpaSPL9mA9v3tPtCURtIJNBnnwsTqyDS7bMHIJEAx0FfsAD5wvMIz0v1j8Y2g6ZPnXRoxS0GgeNpLCVp3dfNA0+8Tqgg4PfGtMYEAnB8NcSivs/JvCPxOBQWQ3kl1O+CQGDsm5g/xpLheAexLLP3boxJM8dzPX5w999paO0mXBT0i2bGYBwHLOugnt8EnCNuggy7DjKk56IGbN/Ryv168ynGaGPwtE6XYy0l2d3cwZW3reDVDz+jJAUOgFLIaBSifanm2YHuCKK7iyMtIg07g0SypvPl/i/h3+nkSd3dfTy7ej2/+8ub7G6LUBoO4Wa2hIQfzkXtZsyFF4Pr+uE+FfZDIdixHdHSMracdPLRRTzX43AGaA3+0FRfNEFLew9bdzSy9qMdrFpXy6f1bRSG8igpCg4EJ3kNHAdZV4cuLEbPPj0JsfFFY0MD8u23+h33aDPI9TzCxfn8+dWPWPV+nT8RdhgUMvitnZ7uPpr3dtNrNG7CI1QQoLwkhJecFRpy2Tby/f8ivtiJrq4B20Y0NyN27vCvr9TY0EF+uJa0dURobO38co5RCCwpsfMdwskodkhgMlcggNi7F9XY2G9+jjO0bxotEzMm+WS0rf6vc40xeOZw0toDXdgG2+nnZSoyjLVczCTLEllfxjBST+PkJu1zAOUAGlHTzQE0hNg1BvLzAzmADhZwJk8qyQE0lICVSnLuV2pyAB2oshCPe0wsLeL82VNyAA1eSko6e6IsmT+T8nAoB9Bg9iRcj3BxAT/89jzf1HKwZOS+StHc0cudN13MiZNK/RnJHCzJ/NZW7G7p4vrL5nLrVfPwPI0SMgeQpSQYQf3eTq699Az+cNc3QSQHuQRYg0ufx4IITH1V19O0dPQQzLO5d9li7rx5kd+3y/gdMyvuesQSblocjXeFk3pgTxtDuCifqxbP4fbvzGP2jOpkPX3gj7xZkyuLEfi1nPEOkJSSYMCmpjLMeaedwNfOm8G0mnLAHzJVUu5X5P8fHTzv7+roL4cAAAAASUVORK5CYII="},
 {g:"fh",n:"Trip.com",svc:["flight","hotel"],k:{fr:"Vols et hôtels",en:"Flights & hotels",es:"Vuelos y hoteles",ar:"طيران وفنادق"},u:"https://fr.trip.com/?Allianceid=11517752&SID=337178696&trip_sub1=checkmyvisa_home&trip_sub3=D21614077",w:72,h:72,img:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAJaElEQVR42u2cf4xcVRXHP/e+92Z2Zn+2XUDZlq4ULEhLkVKBUgMSIMYW1IhIQGrEWIgKIRZUNCklRgmCQEI0tPgrKqFpJaBAGy1N+LG0DbQIbdHimkrDry7dbXe7M7O7M/Pu9Y/zXt/Mdmd32+22u+w7ycvuvLlz593vnHPu9/x4T1lrLf3EWjm0ltdvvQ3PbYQtO2DXu9DRCX15GTMeRClIJmBKA5w6Fc6bBZfNh5nN8r4xMkapAT7bHyBjQQcDX9kOj66Blq3QlQEFeB44euDJxrJYC76BQgEsUF8DC+bCt78Kn5l96NoHBMg3svjuLPxsBTz2NOQLUJMGxynXrvEopVri+5DJQcKD66+En9wEtdURBocAZIyY1Nvvwc3LYcubMKlOzvk+H0lxHFn3/gNw3lnwyHJoboqwOAiQtYLs7vfh2qUCUkMtFIpMCPFc6OwWcFb9EqafLFaiFChjRIWyObj6Nti2E+proegzocR1oKsbzj4D/vIQVKfF52obOKZ7VsLWHVBfN/HAAVlzfZ1gcM9KwcTawMS27IAv3QLppHjyiSxaQa4PnnpY6IAGWLFatj+lmfCitGCxYnUAWOtu4Tk16Y/ubnU44vuCRctWaN0Nev1GcU4hz4lFsOjqhvUbQb+6ffyx4mNFKl/dDnrXOxI+WBuDUhqWeB7segd0R5dQ6xigcoAcDR1doPvysYlVMrG+fEAUY6msSTHzGYo4xhDEAMUAxQDFAI1dcQ+HF+gR8CVjJFk+5C+my6sqxowDgJSCYhFyvUf+RdWpgLEP8T25HgkWXUeKB9WpMQ6QUpKbPnEyzJs1PC04ZA5g4+vQeQBcd+CwRmtJ+140F35wI0yuh98/CX94EqqSxy8UGhIgHVDuM2fAr5Yd+Rdd+R34sGPgwFgpKS81nQSP3CXgAPz0Vnj/Q1j7opRkjoe5DdtJ+77kbQtF+RsexkiaNjx8U/5+OH6wxWkFvX1w1mkCTqEor42BC+YEMZEawz7IIj7BdYZpTwPIYAk5Y8WMdrRKWXtKg5RiCEwzmRg6Vx4G3EfbFNWMKwafUgFFA40NMOeMINMf+IxMD3z/G5LcLhbFv7zwCqxcI87VBLuR48DWN+FAkLn0fQFdK8kBh1eQ7YEF58LtN0JNCh5/VvxQ6IN0v5K38aM8erEY/RDh7nc0wHKHpT0a2vfDM8+XaISWiuS1X4i0AGD3B/DUBik8+kFTQLYHEq5cvLWS8/Vc2RX78rKgmjSkq2Ddi5Lq9FwpDZ8wmYM7QyYXAQFQWwO5rAAd+q3ObpmzJi0/2Ej91vBNzIV6rxwgayNTCCXhCTj1NQJaoQifnQuNk6LmgJdfgw/2wuxPit/p6YMNmyHhwHWLIg1wXekoaWsXTVlwrswTasaGzXDFRbD4KphxipzbsxfWb4LV62BfV1CMMKMMUGjbfj+V9QdQ47CLIryobA5u/bp0UoTylVvhu9fBDV+EVFLA2rAJUlVSHy+Vm++Gv24Q4O/4llCNUJ59ARZeXD6+uQkuOAeuWwh33Aeb34iaEsZkqKGUmIbvi3lkc7D8e7DkGnG++YKYaghuV7eMLRSiv6HfyWTlXD54b+HFomnh4q2Nds0Zp8Af74VzzhRfqfUYBSgkgY4jC61Oi2kVi2JuoUmW7nalR6lTDucJDz/ownC07H5Kick7Oqpv/eJ2cfJjVoMG5FSBf3mvDVathT/97fC3aRMk1l/7F3z5Frj0m7DwZmh5LeoD8g3MOh0uv1A019Gj6IOOloQLe/YF8REdnQKW5w6/eBA2XLR1wJJl0rZTVyuNB0uWwdoVML0J/EBLLz0fnlhfmaONGQ06uLB2uPMBOJCV7bkmffiZAaXg+VfgnT1CBRQwuQH27oN1L8nrsMdn2scDsmlCbmdRw4wq9bHWHpDex737hQwWikfOVcKSVWiWIZns7TvUB4ahilYGi6JoFFqZIYE6Lj6oOzuysCBc7IJzZQvvzorZ5nrF6V92YbSDWisa29sHrmPJFjQKy6RUJ9m8pmjUoJZ3XAAq/dWP6PNatPHUafDgj+DEKaJNdTVw71LZJUtDk5at4GhDJq+4aFoLq6+dzzM3zOGBzy8h5XVTNJVNzmWcStgBtugSIaH/exemfSxi2sYIFXi3Dda9ZPESipOqP+TXC6+mcXIb9MHXzn+U3mKaH65/iLqkj7XO0QfIGOEcvg9+hRTpcMaUplV8Pwo2B9O0MJnXUAufPjMIWoMepzDzcNfDsK/LYF2HT52wjcb6NgqZBEobbE4zf+pz1CUNvnXQWGw/gxuRiYWBp+NImOA4EsWXLmo4Y0oX3FAnYzwv+lsJJN+PYsFwTJiWyfbAbfcInaitVrgK3t5/Gr29KbyqPKDwUnl2tp9NJq9xlH8IOCPSIGNl63ziH5LHKRTlYre9VZ6/SSRgzd/h9Z3RmDd2lo85uPvk4f7fyWdswJL/u1vGlna/+b445VXrhANdvwiaTpR59nRIMPzbJ2D7f8QvFX1NlWto3dfMnc/9hh9fspTGqjY2tX6On7fch6crJ7KGzAcN5WxzPeVdsZ4rmhLOOpwxpdqWyZWfS1VB0hONeOw+uHiexGIJDx5ZJVoy8xPiqK0VHrSnXd5PV5WHGEpZsnlFU207jdV7aO2YRd6HpFtZS92RmljYT1x6ztghxjCwH1IqiMtUlAMyg/gh14VJ9bK9/3uXfMx1ZY4wq1B+vYqahGFvrpH3M42kXKhyLcaq0Qs1hkPyDocI+qZyOnXAFIwvviqdjMAfLDA1VuM5loQjwAwGzrjb5ksLAqVFxf5aO7TmqwEd8rgGKLyFqbR4UJ0e/XqZO17A8Vz489Pw8j8lieZ5sGX76BcVR7SLHevwpDsr4IROvCoJ6dToAjR+TMyKiZWVfezoV1vHnZM+5jEfscQAxQDFAB3PvFN8G8Kg1EInE/GNLJVoRTIBekp91IURS6Q5voEp9aBPnVZe/44lSOUWpCig582OTaySic2bDfry+fIggfiG3hLG7gsml88Hffp0KZtkcvGNvSAYZHKCyenTAx500zVB9cDEAFkjWNx0TcCDjJEmzMVXScua605ccFxXMFh8lWBiTPxwkwicSg83UUr+qa2GlXdD81R52pQ3gTTJc2XNzVMFg9pqwUSpwAcpJeo0/WR4/H6YM1PaU5T6aDvusMVv735Z8+P3CwamhDjHj+ga7iO6Qokf8tYP1PgxgYM/JvD/UCVfvRXiKcEAAAAASUVORK5CYII="},
 {g:"car",n:"DiscoverCars",dom:"discovercars.com",svc:["car"],k:{fr:"Location de voiture",en:"Car rental",es:"Alquiler de coche",ar:"تأجير السيارات"},u:"https://www.discovercars.com/?a_aid=checkmyvisa",bg:"#ffffff",fg:"#005a8c",txt:"DC"}
];
/* Agoda : demande de partenariat en attente (lien simple, sans identifiant d'affilié tant qu'elle n'est pas acceptée). */
WORLD.splice(1,0,{g:"fh",n:"Agoda",dom:"agoda.com",svc:["hotel"],k:{fr:"Hôtels",en:"Hotels",es:"Hoteles",ar:"فنادق"},u:"https://www.agoda.com",bg:"#ffffff",fg:"#5392f9",txt:"A"});
/* Avionward : affiliation approuvée le 2026-11-20 (billet de continuation pour dossier de visa, commission 25 %). Lien d'affilié = ?ref=checkmyvisa. */
WORLD.push({g:"fh",n:"Avionward",dom:"avionward.com",svc:["flight"],k:{fr:"Billet de vol pour dossier de visa",en:"Flight ticket for visa applications",es:"Billete de vuelo para expediente de visado",ar:"تذكرة طيران لملف التأشيرة"},u:"https://avionward.com/?ref=checkmyvisa",bg:"#ffffff",fg:"#e5405e",txt:"AV"});
/* BestOnwardTicket : affiliation approuvée le 2026-11-20 (billet de continuation vérifiable). Lien d'affilié = ?ref=351. Paiement des commissions par PayPal uniquement (e-mail de paiement à mettre à jour dans leur espace affilié). */
WORLD.push({g:"fh",n:"BestOnwardTicket",dom:"bestonwardticket.com",svc:["flight"],k:{fr:"Billet de continuation vérifiable",en:"Verifiable onward ticket",es:"Billete de continuación verificable",ar:"تذكرة مغادرة قابلة للتحقق"},u:"https://bestonwardticket.com/?ref=351",bg:"#ffffff",fg:"#2f5090",txt:"BOT"});
var LOCAL=[
 {g:"ag",n:"Despina Travel and Events",k:{fr:"Hammamet",en:"Hammamet",es:"Hammamet",ar:"الحمامات"},u:"",bg:"#e6efff",fg:"#1e3a8a",txt:"DTE"}
];
function tileHtml(x){
  var ic;
  if(x.img)ic='<span class="tile-ic"><img src="'+x.img+'" alt=""></span>';
  else if(x.dom)ic='<span class="tile-ic" style="--tb:'+x.bg+';--tf:'+x.fg+'"><img class="fav" src="https://www.google.com/s2/favicons?domain='+x.dom+'&sz=128" alt="" loading="lazy"><span class="fbt" aria-hidden="true">'+x.txt+'</span></span>';
  else ic='<span class="tile-ic fb" style="--tb:'+x.bg+';--tf:'+x.fg+'"><span class="fbt" aria-hidden="true">'+x.txt+'</span></span>';
  var inner=ic+'<span class="tile-n">'+x.n+'</span><span class="tile-k">'+x.k[S.lang]+'</span>';
  if(x.u)return '<a class="tile" href="'+x.u+'" target="_blank" rel="noopener noreferrer'+(/[?&](a_aid|ref|Allianceid)=/.test(x.u)?' sponsored':'')+'" aria-label="'+x.n+'">'+inner+'</a>';
  return '<span class="tile tile-static" role="group" aria-label="'+x.n+'">'+inner+'</span>';
}
/* Transparence : un lien avec identifiant d'affilié est signalé (commission possible pour CheckMyVisa, sans surcoût pour l'utilisateur). */
var AFFN={fr:"Certains liens sont des liens partenaires : si vous réservez via l'un d'eux, CheckMyVisa peut percevoir une commission, sans surcoût pour vous.",en:"Some links are partner links: if you book through one of them, CheckMyVisa may earn a commission at no extra cost to you.",ar:"بعض الروابط روابط شراكة: إذا حجزت عبر أحدها فقد تحصل CheckMyVisa على عمولة دون أي تكلفة إضافية عليك.",es:"Algunos enlaces son enlaces de socios: si reserva a través de uno de ellos, CheckMyVisa puede recibir una comisión sin coste adicional para usted."};
function tilesHtml(list){return '<div class="tiles">'+list.map(tileHtml).join("")+'</div>'+(list.some(function(x){return /Allianceid=|[?&]aff(iliate)?[_=]/i.test(x.u||"")})?'<p class="aff-note">'+(AFFN[S.lang]||AFFN.en)+'</p>':'')}
var SPT={
 local:{fr:"Partenaires locaux",en:"Local partners",es:"Socios locales",ar:"شركاء محليون"},
 sAg:{fr:"Agences de voyages",en:"Travel agencies",es:"Agencias de viajes",ar:"وكالات السفر"},sIns:{fr:"Assurance voyage",en:"Travel insurance",es:"Seguro de viaje",ar:"تأمين السفر"},sCar:{fr:"Location de voiture",en:"Car rental",es:"Alquiler de coche",ar:"تأجير السيارات"},pick:{fr:"Touchez une catégorie pour voir la liste",en:"Tap a category to see the list",es:"Toque una categoría para ver la lista",ar:"اختر فئة لعرض القائمة"},soon:{fr:"Bientôt disponible",en:"Coming soon",es:"Disponible próximamente",ar:"قريبًا"},
 cIns:{fr:"Assurance voyage",en:"Travel insurance",es:"Seguro de viaje",ar:"تأمين السفر"},cAg:{fr:"Agences de voyages",en:"Travel agencies",es:"Agencias de viajes",ar:"وكالات السفر"},cCar:{fr:"Location de voiture et transferts aéroport",en:"Car rental and airport transfers",es:"Alquiler de coche y traslados al aeropuerto",ar:"تأجير السيارات والنقل من المطار"},cFh:{fr:"Vols et hôtels",en:"Flights and hotels",es:"Vuelos y hoteles",ar:"طيران وفنادق"},
 sHot:{fr:"Hôtels",en:"Hotels",es:"Hoteles",ar:"فنادق"},sFl:{fr:"Vols",en:"Flights",es:"Vuelos",ar:"طيران"},sEsim:{fr:"eSIM",en:"eSIM",es:"eSIM",ar:"شريحة eSIM"},cHot:{fr:"Hôtels",en:"Hotels",es:"Hoteles",ar:"فنادق"},cFl:{fr:"Vols",en:"Flights",es:"Vuelos",ar:"طيران"},cEsim:{fr:"eSIM : internet mobile à l'étranger",en:"eSIM: mobile data abroad",es:"eSIM: internet móvil en el extranjero",ar:"eSIM: إنترنت الجوال في الخارج"},
 world:{fr:"Partenaires internationaux",en:"International partners",es:"Socios internacionales",ar:"شركاء دوليون"},
 note:{fr:"Liens pratiques vers des sites indépendants. Certains sont des liens partenaires : CheckMyVisa peut recevoir une commission, sans frais pour vous. Pour le visa, choisissez des réservations annulables.",en:"Handy links to independent sites. Some are partner links: CheckMyVisa may earn a commission at no cost to you. For the visa, choose cancellable bookings.",es:"Enlaces prácticos a sitios independientes. Algunos son enlaces de socios: CheckMyVisa puede recibir una comisión, sin coste para usted. Para el visado, elija reservas cancelables.",ar:"روابط مفيدة لمواقع مستقلة. بعضها روابط شركاء: قد يحصل CheckMyVisa على عمولة دون أي تكلفة عليك. للتأشيرة، اختر حجوزات قابلة للإلغاء."}
};
var ICONS={
 bed:'<svg class="sp-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20V6M3 16h18v4M21 16v-3a3 3 0 0 0-3-3h-7v6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7" cy="12" r="2" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
 plane:'<svg class="sp-ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg>'
};
var RT={
fr:{svc:{flight:"Billet d'avion",hotel:"Réservation d'hôtel"},t8:"Réservation d'hôtel",s8:"Comparez et réservez sur un site partenaire.",t9:"Vos informations",s9:"Saisissez-les comme sur votre passeport.",t10a:"Demande envoyée",t10b:"Dernière étape",s10a:"L'agence vous répond bientôt.",s10b:"Envoyez votre demande à l'agence.",
 tabL:"Agences locales",tabI:"Partenaires internationaux",choose:"Choisir cette agence",test:"Agence test",noLocal:"Pas encore d'agence locale pour ce service. Essayez un partenaire international.",anyWhere:"Où que vous soyez, vous recevez votre document. Choisissez l'une des agences ci-dessous.",agN:"Serveur ",
 selfT:"Vous préférez réserver vous-même ?",selfN:"Sites indépendants, sans lien avec CheckMyVisa. Pour le visa, prenez une réservation annulable.",you:"Agence choisie",
 ln:"Nom (comme sur le passeport)",fn:"Prénom(s) (comme sur le passeport)",d1f:"Date d'aller",d2f:"Date de retour",d1h:"Check-in (arrivée)",d2h:"Check-out (départ)",city:"Ville de destination",phone:"Numéro WhatsApp / téléphone",tg:"Identifiant Telegram (facultatif)",mail:"E-mail (obligatoire)",chan:"Comment voulez-vous être prévenu(e) ?",chanNote:"Le lien de paiement et le document sont toujours envoyés par e-mail. Si vous choisissez WhatsApp, nous vous écrirons seulement pour vous dire de vérifier votre e-mail.",
 ch:{whatsapp:"WhatsApp",telegram:"Telegram",email:"E-mail",sms:"SMS"},
 consent:"J'accepte que ces informations soient transmises à l'agence choisie pour traiter ma demande.",send:"Envoyer ma demande",sending:"Envoi en cours…",
 payNote:"Pour le visa, demandez une réservation annulable.",
 e:{req:"Champ obligatoire",name:"Écrivez en lettres latines, comme sur le passeport.",phone:"Numéro invalide : choisissez l\u2019indicatif du pays, puis saisissez le numéro (ex. 20 123 456).",tg:"Identifiant invalide (5 à 32 caractères : lettres, chiffres, _).",mail:"E-mail invalide.",needTg:"Ajoutez votre identifiant Telegram pour ce canal.",needMail:"Votre e-mail est obligatoire : le lien de paiement et le document vous sont envoyés par e-mail.",past:"La date doit être aujourd'hui ou plus tard.",dFlight:"Le retour doit être le jour de l'aller ou après.",dHotel:"Le check-out doit être après le check-in.",consent:"Cochez la case pour continuer."},
 okT:function(a){return "Demande envoyée"},okTxt:function(c,v){return "Vous recevrez votre document par "+c+" ("+v+")."},
 manT:"Envoyez votre demande à l'agence",manTxt:"Cette page n'est pas encore reliée à un serveur (mode test). Utilisez un des boutons : l'agence vous répondra avec le lien de paiement.",failTxt:"L'envoi automatique a échoué. Utilisez un des boutons pour envoyer la demande à l'agence.",
 recap:"Récapitulatif",bWA:"Envoyer par WhatsApp",bMail:"Envoyer par e-mail",bTg:"Ouvrir Telegram (texte copié)",tgHint:"Le texte est copié : collez-le dans la conversation Telegram."},
en:{svc:{flight:"Flight ticket",hotel:"Hotel booking"},t8:"Hotel booking",s8:"Compare and book on a partner site.",t9:"Your details",s9:"Enter them exactly as in your passport.",t10a:"Request sent",t10b:"Last step",s10a:"The agency will reply soon.",s10b:"Send your request to the agency.",
 tabL:"Local agencies",tabI:"International partners",choose:"Choose this agency",test:"Test agency",noLocal:"No local agency for this service yet. Try an international partner.",anyWhere:"Wherever you are, you receive your document. Choose one of the agencies below.",agN:"Server ",
 selfT:"Prefer to book yourself?",selfN:"Independent sites, not affiliated with CheckMyVisa. For the visa, choose a cancellable booking.",you:"Chosen agency",
 ln:"Last name (as in passport)",fn:"First name(s) (as in passport)",d1f:"Departure date",d2f:"Return date",d1h:"Check-in (arrival)",d2h:"Check-out (departure)",city:"Destination city (optional)",phone:"WhatsApp / phone number",tg:"Telegram username (optional)",mail:"E-mail (required)",chan:"How would you like to be notified?",chanNote:"The payment link and the document are always sent by e-mail. If you choose WhatsApp, we will only message you to check your e-mail.",
 ch:{whatsapp:"WhatsApp",telegram:"Telegram",email:"E-mail",sms:"SMS"},
 consent:"I agree that this information is shared with the chosen agency to process my request.",send:"Send my request",sending:"Sending…",
 payNote:"For the visa, ask for a cancellable booking.",
 e:{req:"Required field",name:"Use Latin letters, as in your passport.",phone:"Invalid number: pick the country code, then type the number (e.g. 20 123 456).",tg:"Invalid username (5 to 32 characters: letters, digits, _).",mail:"Invalid e-mail.",needTg:"Add your Telegram username for this channel.",needMail:"Your e-mail is required: the payment link and the document are sent to you by e-mail.",past:"The date must be today or later.",dFlight:"Return must be on or after the departure date.",dHotel:"Check-out must be after check-in.",consent:"Tick the box to continue."},
 okT:function(a){return "Request sent"},okTxt:function(c,v){return "You will receive your document by "+c+" ("+v+")."},
 manT:"Send your request to the agency",manTxt:"This page is not connected to a server yet (test mode). Use one of the buttons: the agency will reply with the payment link.",failTxt:"Automatic sending failed. Use one of the buttons to send the request to the agency.",
 recap:"Summary",bWA:"Send by WhatsApp",bMail:"Send by e-mail",bTg:"Open Telegram (text copied)",tgHint:"The text is copied: paste it into the Telegram chat."},es:{svc:{flight:"Billete de avión",hotel:"Reserva de hotel"},t8:"Reserva de hotel",s8:"Compare y reserve en un sitio asociado.",t9:"Sus datos",s9:"Escríbalos tal como figuran en su pasaporte.",t10a:"Solicitud enviada",t10b:"Último paso",s10a:"La agencia le responderá pronto.",s10b:"Envíe su solicitud a la agencia.",
 tabL:"Agencias locales",tabI:"Socios internacionales",choose:"Elegir esta agencia",test:"Agencia de prueba",noLocal:"Todavía no hay agencia local para este servicio. Pruebe con un socio internacional.",anyWhere:"Esté donde esté, recibe su documento. Elija una de las agencias siguientes.",agN:"Servidor ",
 selfT:"Prefiere reservar usted mismo?",selfN:"Sitios independientes, sin relación con CheckMyVisa. Para el visado, haga una reserva cancelable.",you:"Agencia elegida",
 ln:"Apellido (como en el pasaporte)",fn:"Nombre(s) (como en el pasaporte)",d1f:"Fecha de ida",d2f:"Fecha de regreso",d1h:"Check-in (llegada)",d2h:"Check-out (salida)",city:"Ciudad de destino",phone:"Número de WhatsApp / teléfono",tg:"Identificador de Telegram (opcional)",mail:"Correo electrónico (obligatorio)",chan:"Cómo quiere que le avisemos?",chanNote:"El enlace de pago y el documento se envían siempre por correo electrónico. Si elige WhatsApp, solo le escribiremos para decirle que revise su correo.",
 ch:{whatsapp:"WhatsApp",telegram:"Telegram",email:"Correo electrónico",sms:"SMS"},
 consent:"Acepto que esta información se transmita a la agencia elegida para tramitar mi solicitud.",send:"Enviar mi solicitud",sending:"Enviando…",
 payNote:"Para el visado, pida una reserva cancelable.",
 e:{req:"Campo obligatorio",name:"Escriba con letras latinas, como en el pasaporte.",phone:"Número no válido: elija el prefijo del país y después escriba el número (p. ej. 20 123 456).",tg:"Identificador no válido (de 5 a 32 caracteres: letras, cifras, _).",mail:"Correo electrónico no válido.",needTg:"Añada su identificador de Telegram para este canal.",needMail:"Su correo electrónico es obligatorio: el enlace de pago y el documento se le envían por correo electrónico.",past:"La fecha debe ser hoy o posterior.",dFlight:"El regreso debe ser el día de la ida o después.",dHotel:"El check-out debe ser posterior al check-in.",consent:"Marque la casilla para continuar."},
 okT:function(a){return "Solicitud enviada"},okTxt:function(c,v){return "Recibirá su documento por "+c+" ("+v+")."},
 manT:"Envíe su solicitud a la agencia",manTxt:"Esta página todavía no está conectada a un servidor (modo de prueba). Utilice uno de los botones: la agencia le responderá con el enlace de pago.",failTxt:"El envío automático ha fallado. Utilice uno de los botones para enviar la solicitud a la agencia.",
 recap:"Resumen",bWA:"Enviar por WhatsApp",bMail:"Enviar por correo electrónico",bTg:"Abrir Telegram (texto copiado)",tgHint:"El texto está copiado: péguelo en la conversación de Telegram."},
ar:{svc:{flight:"تذكرة طيران",hotel:"حجز فندق"},t8:"حجز فندق",s8:"قارن واحجز عبر موقع شريك.",t9:"بياناتك",s9:"اكتبها تمامًا كما في جواز سفرك.",t10a:"تم إرسال الطلب",t10b:"الخطوة الأخيرة",s10a:"ستردّ عليك الوكالة قريبًا.",s10b:"أرسل طلبك إلى الوكالة.",
 tabL:"وكالات محلية",tabI:"شركاء دوليون",choose:"اختر هذه الوكالة",test:"وكالة تجريبية",noLocal:"لا توجد وكالة محلية لهذه الخدمة بعد. جرّب شريكًا دوليًا.",anyWhere:"أينما كنت، ستستلم وثيقتك. اختر إحدى الوكالات أدناه.",agN:"الخادم ",
 selfT:"تفضّل الحجز بنفسك؟",selfN:"مواقع مستقلة لا علاقة لها بـ CheckMyVisa. للتأشيرة، اختر حجزًا قابلًا للإلغاء.",you:"الوكالة المختارة",
 ln:"اللقب (كما في جواز السفر)",fn:"الاسم (كما في جواز السفر)",d1f:"تاريخ الذهاب",d2f:"تاريخ العودة",d1h:"الوصول (Check-in)",d2h:"المغادرة (Check-out)",city:"مدينة الوجهة (اختياري)",phone:"رقم واتساب / الهاتف",tg:"معرّف تيليغرام (اختياري)",mail:"البريد الإلكتروني (إلزامي)",chan:"كيف تريد أن نُخطرك؟",chanNote:"يصلك رابط الدفع والوثيقة دائمًا عبر البريد الإلكتروني. إذا اخترت واتساب فسنراسلك فقط لنطلب منك مراجعة بريدك الإلكتروني.",
 ch:{whatsapp:"واتساب",telegram:"تيليغرام",email:"بريد إلكتروني",sms:"رسالة SMS"},
 consent:"أوافق على إرسال هذه المعلومات إلى الوكالة المختارة لمعالجة طلبي.",send:"أرسل طلبي",sending:"جارٍ الإرسال…",
 payNote:"للتأشيرة، اطلب حجزًا قابلًا للإلغاء.",
 e:{req:"حقل إلزامي",name:"اكتب بحروف لاتينية كما في جواز السفر.",phone:"رقم غير صالح: اختر رمز الدولة ثم اكتب الرقم (مثال: 20 123 456).",tg:"معرّف غير صالح (من 5 إلى 32 حرفًا: حروف وأرقام و _).",mail:"بريد إلكتروني غير صالح.",needTg:"أضف معرّف تيليغرام لهذه القناة.",needMail:"البريد الإلكتروني إلزامي: يصلك رابط الدفع والوثيقة عبر البريد الإلكتروني.",past:"يجب أن يكون التاريخ اليوم أو بعده.",dFlight:"يجب أن تكون العودة في يوم الذهاب أو بعده.",dHotel:"يجب أن تكون المغادرة بعد الوصول.",consent:"علّم المربع للمتابعة."},
 okT:function(a){return "تم إرسال الطلب"},okTxt:function(c,v){return "ستصلك وثيقتك عبر "+c+" ("+v+")."},
 manT:"أرسل طلبك إلى الوكالة",manTxt:"هذه الصفحة غير مرتبطة بخادم بعد (وضع تجريبي). استعمل أحد الأزرار: ستردّ عليك الوكالة برابط الدفع.",failTxt:"فشل الإرسال التلقائي. استعمل أحد الأزرار لإرسال الطلب إلى الوكالة.",
 recap:"الملخص",bWA:"أرسل عبر واتساب",bMail:"أرسل بالبريد الإلكتروني",bTg:"افتح تيليغرام (تم نسخ النص)",tgHint:"تم نسخ النص: الصقه في محادثة تيليغرام."}
};
function escA(s){return esc(s).replace(/"/g,"&quot;")}
function today(){return new Date().toISOString().slice(0,10)}
function fmtD(v){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(v||"");return m?m[3]+"/"+m[2]+"/"+m[1]:v}
function cleanTxt(v){return String(v||"").replace(/[\u0000-\u001f\u007f]/g,"").replace(/\s+/g," ").trim()}
function rq(st){return RT[S.lang].t8}
function rqs(st){return RT[S.lang].s8}
function pickHtml(t){
  var R=RT[S.lang],links=WORLD.filter(function(x){return x.svc.indexOf(S.need)>-1});
  return '<div class="panel"><span class="svc-pill">'+R.svc[S.need]+'</span></div><div class="needs"><h2>'+R.selfT+'</h2><p class="ag-sub">'+R.selfN+'</p>'+tilesHtml(links)+'</div>';
}
var NEEDART={flight:'<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><defs><linearGradient id="ngf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b8cff"/><stop offset=".6" stop-color="#7cc4ff"/><stop offset="1" stop-color="#ffb347"/></linearGradient></defs><rect width="64" height="64" fill="url(#ngf)"/><circle cx="46" cy="44" r="11" fill="#fff3c4" opacity=".9"/><ellipse cx="16" cy="50" rx="16" ry="7" fill="#fff" opacity=".95"/><ellipse cx="50" cy="56" rx="18" ry="7" fill="#fff"/><path class="nt" d="M6 40C16 36 24 30 32 24" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="1 6" fill="none"/><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" transform="translate(37 22) rotate(45) scale(1.5) translate(-12 -12)" fill="#fff" stroke="#1d4ed8" stroke-width="1.1" paint-order="stroke"/></svg>',hotel:'<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><defs><linearGradient id="nhg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2a8c"/><stop offset=".55" stop-color="#b24a8f"/><stop offset="1" stop-color="#3b82f6"/></linearGradient></defs><rect width="64" height="64" fill="url(#nhg)"/><g fill="#fff"><circle cx="10" cy="10" r="1.3"/><circle cx="26" cy="7" r="1"/><circle cx="56" cy="9" r="1.3"/><circle cx="38" cy="14" r="1"/></g><circle cx="47" cy="24" r="11" fill="#ffd27a" opacity=".5"/><circle cx="47" cy="24" r="4.5" fill="#fff3c4"/><rect x="7" y="22" width="5" height="32" rx="2" fill="#fff"/><rect x="7" y="38" width="50" height="12" rx="3" fill="#fff"/><rect x="24" y="38" width="33" height="12" rx="3" fill="#ffb347"/><rect x="13" y="31" width="15" height="8" rx="4" fill="#fff3e6"/><rect x="10" y="50" width="4" height="6" rx="1" fill="#fff"/><rect x="50" y="50" width="4" height="6" rx="1" fill="#fff"/></svg>'};
/* Photos réelles (optionnelles) : déposez photo-avion.jpg et photo-hotel.jpg à côté de index.html. Si le fichier est absent, l'illustration reste affichée. */
var NEEDPHOTO={flight:'photo-avion.jpg',hotel:'photo-hotel.jpg'};
document.addEventListener('load',function(e){var i=e.target;if(i&&i.classList&&i.classList.contains('need-ph'))i.classList.add('ok')},true);
document.addEventListener('error',function(e){var i=e.target;if(i&&i.classList&&i.classList.contains('need-ph'))i.remove()},true);
var NEEDGO={fr:'Choisir',en:'Choose',es:"Elegir",ar:'اختر'};
function needCard(k,label){return '<button type="button" class="sp-chip need-card" data-need="'+k+'"><span class="need-ic">'+NEEDART[k]+'<img class="need-ph" src="'+NEEDPHOTO[k]+'" alt="" width="136" height="136" loading="lazy" decoding="async"></span><span class="need-tx"><b>'+label+'</b><span class="need-go">'+(NEEDGO[S.lang]||NEEDGO.fr)+'</span></span></button>'}
function advisorCards(){
 var L=S.lang||'fr',c={fr:['VOS ASSISTANTS IA','Aicha','Joury','Votre guide pour préparer votre dossier','Votre assistante pour analyser et comprendre','Découvrir','Consulat Saden','Votre assistant pour préparer votre entretien consulaire'],en:['YOUR AI ASSISTANTS','Aicha','Joury','Your guide to prepare your application','Your assistant to analyse and understand','Explore','Consulat Saden','Your assistant to prepare your consular interview'],es:["SUS ASISTENTES DE IA","Aicha","Joury","Su guía para preparar su expediente","Su asistente para analizar y comprender","Descubrir","Consulado Saden","Su asistente para preparar su entrevista consular"],ar:['مساعدوك الأذكياء','عائشة','جوري','مرافقتك لتحضير ملف التأشيرة','مساعدتك لفهم وتحليل ملفك','اكتشف','قنصلية سادن','مساعدك لتحضير مقابلتك القنصلية']}[L]||[];
 return '<section class="vc-advisors" aria-label="Assistantes IA"><div class="vc-advisors-head">'+c[0]+'</div><div class="vc-advisors-grid">'+
 '<a class="vc-advisor-card vc-aicha" href="./view-dossier.html"><span class="vc-avatar"><img src="./images/aicha-avatar.webp" data-a3d="aicha" alt="Portrait illustré d’Aicha" width="180" height="180"></span><span class="vc-advisor-copy"><b>'+c[1]+'</b><small>'+c[3]+'</small><em>'+c[5]+' ↗</em></span></a>'+
 '<a class="vc-advisor-card vc-joury" href="./view-joury.html"><span class="vc-avatar"><img src="./images/joury-avatar.webp" data-a3d="joury" alt="Portrait illustré de Joury" width="180" height="180"></span><span class="vc-advisor-copy"><b>'+c[2]+'</b><small>'+c[4]+'</small><em>'+c[5]+' ↗</em></span></a>'+
 '<a class="vc-advisor-card vc-saden" href="./view-entretien.html"><span class="vc-avatar"><img src="./images/saden-avatar.webp" data-a3d="saden" alt="Portrait illustré de Consulat Saden" width="180" height="180"></span><span class="vc-advisor-copy"><b>'+c[6]+'</b><small>'+c[7]+'</small><em>'+c[5]+' ↗</em></span></a>'+
 '</div></section>';
}
/* Réservation de vol (vols.html) : réservée au propriétaire (?fh=test ouvert une fois dans ce navigateur ; ?fh=off retire l'accès). */
function ownerFlight(){var q=location.search;try{if(/[?&]fh=test(&|$)/.test(q))localStorage.setItem("vc-owner-flight","1");else if(/[?&]fh=off(&|$)/.test(q))localStorage.removeItem("vc-owner-flight");return localStorage.getItem("vc-owner-flight")==="1"}catch(e){return /[?&]fh=test(&|$)/.test(q)}}
function needsHtml(t){return '<div class="needs"><h2 class="hot">'+t.needTitle+'</h2><p class="ag-sub">'+t.needSub+'</p><div class="sp-chips">'+(ownerFlight()?needCard('flight',t.needFlight):'')+needCard('hotel',t.needHotel)+'</div></div>'}
/* Raccourcis vers les assistants IA, en haut de l'étape « Analyse IA » : Aïcha (vérification du dossier) ou Joury (recours après refus). */
var AICHAGO={
 fr:{t:"Analysez votre dossier avec Aïcha",d:"Importez vos documents : Aïcha les compare, repère ce qui manque et vous dit quoi corriger avant le dépôt.",go:"Ouvrir Aïcha"},
 en:{t:"Analyse your file with Aïcha",d:"Upload your documents: Aïcha cross-checks them, spots what is missing and tells you what to fix before you apply.",go:"Open Aïcha"},es:{t:"Analice su expediente con Aïcha",d:"Suba sus documentos: Aïcha los compara, detecta lo que falta y le dice qué corregir antes de presentarlo.",go:"Abrir Aïcha"},
 ar:{t:"حلّل ملفك مع عائشة",d:"ارفع وثائقك: تقارنها عائشة وتكشف ما ينقص وتخبرك بما يجب تصحيحه قبل الإيداع.",go:"افتح عائشة"}};
var JOURYGO={
 fr:{t:"Analysez votre refus avec Joury",d:"Importez la décision de refus : Joury relève les motifs, explique quelles preuves ajouter et prépare votre lettre de recours.",go:"Ouvrir Joury"},
 en:{t:"Analyse your refusal with Joury",d:"Upload the refusal decision: Joury identifies the grounds, explains which evidence to add and prepares your appeal letter.",go:"Open Joury"},es:{t:"Analice su denegación con Joury",d:"Suba la decisión de denegación: Joury identifica los motivos, explica qué pruebas añadir y prepara su carta de recurso.",go:"Abrir Joury"},
 ar:{t:"حلّل قرار الرفض مع جوري",d:"ارفع قرار الرفض: تستخرج جوري الأسباب وتشرح الأدلة التي يجب إضافتها وتجهّز رسالة الطعن.",go:"افتح جوري"}};
function assistGoHtml(who){
 var j=who==="joury",X=(j?JOURYGO:AICHAGO)[S.lang]||(j?JOURYGO:AICHAGO).fr;
 return '<a class="vc-aicha-go" href="./'+(j?'view-joury.html':'view-dossier.html')+'"><img src="./images/'+(j?'joury':'aicha')+'-avatar.webp" data-a3d="'+(j?'joury':'aicha')+'" width="72" height="72" alt="" decoding="async"><span class="vc-aicha-go-copy"><strong><i class="vc-ia">'+(PREF==="de"?"KI":PREF==="zh"?"AI":"IA")+'</i> '+X.t+'</strong><small>'+X.d+'</small></span><span class="vc-aicha-go-cta">'+X.go+' ↗</span></a>';
}
function aichaGoHtml(){return assistGoHtml("aicha")}
var SPSEL={all:""};
/* Une seule liste, classée par catégorie (plus de séparation locaux / internationaux). Un partenaire peut figurer dans plusieurs catégories (svc). */
function spCats(x){return x.svc?x.svc.slice():[x.g]}
/* Seuls les partenaires validés ou en attente figurent ici (Despina, agence de test, n'est plus listée). Une catégorie sans partenaire n'est pas affichée : elle réapparaît dès qu'on en ajoute un. */
function spGroups(){
 var list=WORLD,all=[["hotel",SPT.sHot,SPT.cHot],["flight",SPT.sFl,SPT.cFl],["car",SPT.sCar,SPT.cCar],["esim",SPT.sEsim,SPT.cEsim],["ins",SPT.sIns,SPT.cIns],["ag",SPT.sAg,SPT.cAg]];
 return [{id:"all",title:null,cats:all.filter(function(c){return list.some(function(x){return spCats(x).indexOf(c[0])>-1})}),list:list}]}
function spResult(g){
  var L=S.lang,sel=SPSEL[g.id],c=g.cats.filter(function(x){return x[0]===sel})[0];
  if(!c)return '<p class="sp-hint"><i aria-hidden="true">\uD83D\uDC46</i>'+SPT.pick[L]+'</p>';
  var arr=g.list.filter(function(x){return spCats(x).indexOf(sel)>-1});
  return '<p class="sp-cat">'+c[2][L]+'</p>'+(arr.length?tilesHtml(arr):'<p class="sp-hint">'+SPT.soon[L]+'</p>');
}
function t0(){return {fr:"Catégories de partenaires",en:"Partner categories",es:"Categorías de socios",ar:"فئات الشركاء"}[S.lang]||"Catégories"}
function groupsHtml(){
  var L=S.lang;
  return spGroups().map(function(g){
    return '<div class="spg" data-g="'+g.id+'"><div class="spg-head"><div class="sp-cats" role="group" aria-label="'+esc(t0())+'">'
      +g.cats.map(function(c){return '<button type="button" class="sp-cb" data-spc="'+g.id+':'+c[0]+'" aria-pressed="'+(SPSEL[g.id]===c[0])+'">'+c[1][L]+'</button>'}).join("")
      +'</div></div><div class="sp-res" id="spr-'+g.id+'" aria-live="polite">'+spResult(g)+'</div></div>';
  }).join("");
}
function spSync(){
  document.querySelectorAll(".sp-cb").forEach(function(b){var p=b.dataset.spc.split(":");b.setAttribute("aria-pressed",String(SPSEL[p[0]]===p[1]))});
  spGroups().forEach(function(g){var el=$("spr-"+g.id);if(el)el.innerHTML=spResult(g)});
}
/* ===== États-Unis : pas de liste de pièces, tout se joue à l'entretien ===== */
var USX={
 fr:{t:"États-Unis : tout se joue à l'entretien",i:"Pour le visa visiteur (B1/B2), il n'y a pas de liste de pièces justificatives comme pour Schengen. Votre dossier repose sur le formulaire DS-160 et surtout sur l'entretien à l'ambassade de Tunis.",sh:"Les étapes",st:["Remplir le formulaire DS-160 en ligne.","Payer les frais de visa (le montant est sur le site officiel).","Prendre rendez-vous sur le site officiel de l'ambassade.","Venir à l'entretien."],bh:"À apporter le jour de l'entretien",b:["La confirmation du rendez-vous","La confirmation du formulaire DS-160","Le reçu de paiement des frais de visa","Le passeport actuel et les anciens passeports","Une photo","Une lettre expliquant le motif du voyage et l'itinéraire"],wh:"Attention : la caution",w:"Le consul peut demander une caution remboursable de 5 000 à 15 000 $. Elle se paie seulement après l'entretien, sur demande du consul. Ne payez rien avant et ne passez pas par un intermédiaire.",btn:"S'entraîner à l'entretien",link:"Site officiel (ustraveldocs Tunisie)",n:"Aucun visa n'est garanti : la décision revient au consul. Vérifiez toujours les règles sur le site officiel."},
 en:{t:"United States: everything is decided at the interview",i:"For the visitor visa (B1/B2), there is no list of supporting documents like for Schengen. Your case rests on the DS-160 form and above all on the interview at the Tunis embassy.",sh:"The steps",st:["Fill in the DS-160 form online.","Pay the visa fee (the amount is on the official website).","Book an appointment on the embassy's official website.","Attend the interview."],bh:"What to bring on interview day",b:["Your appointment confirmation","Your DS-160 confirmation","The visa fee payment receipt","Your current and previous passports","A photo","A letter explaining the purpose of your trip and your itinerary"],wh:"Warning: the bond",w:"The consul may ask for a refundable bond of $5,000 to $15,000. It is paid only after the interview, when the consul asks for it. Do not pay anything before that and do not go through an intermediary.",btn:"Practise for the interview",link:"Official website (ustraveldocs Tunisia)",n:"No visa is guaranteed: the consul decides. Always check the rules on the official website."},es:{t:"Estados Unidos: todo se decide en la entrevista",i:"Para el visado de visitante (B1/B2), no hay una lista de documentos justificativos como para Schengen. Su expediente se basa en el formulario DS-160 y sobre todo en la entrevista en la embajada de Túnez.",sh:"Los pasos",st:["Rellenar el formulario DS-160 en línea.","Pagar las tasas del visado (el importe figura en el sitio oficial).","Pedir cita en el sitio oficial de la embajada.","Acudir a la entrevista."],bh:"Qué llevar el día de la entrevista",b:["La confirmación de la cita","La confirmación del formulario DS-160","El recibo del pago de las tasas del visado","El pasaporte actual y los pasaportes anteriores","Una foto","Una carta que explique el motivo del viaje y el itinerario"],wh:"Atención: la fianza",w:"El cónsul puede pedir una fianza reembolsable de 5 000 a 15 000 $. Solo se paga después de la entrevista, a petición del cónsul. No pague nada antes y no recurra a un intermediario.",btn:"Practicar la entrevista",link:"Sitio oficial (ustraveldocs Túnez)",n:"Ningún visado está garantizado: la decisión corresponde al cónsul. Compruebe siempre las normas en el sitio oficial."},
 ar:{t:"الولايات المتحدة: كل شيء يُحسم في المقابلة",i:"بالنسبة لتأشيرة الزيارة (B1/B2)، لا توجد قائمة وثائق ثبوتية كما في شنغن. يعتمد ملفك على استمارة DS-160 وخاصة على المقابلة في سفارة تونس.",sh:"المراحل",st:["املأ استمارة DS-160 عبر الإنترنت.","ادفع رسوم التأشيرة (المبلغ على الموقع الرسمي).","احجز موعداً عبر الموقع الرسمي للسفارة.","احضر المقابلة."],bh:"ما يجب إحضاره يوم المقابلة",b:["تأكيد الموعد","تأكيد استمارة DS-160","وصل دفع رسوم التأشيرة","جواز السفر الحالي وجوازات السفر السابقة","صورة","رسالة تشرح الغرض من السفر والبرنامج"],wh:"تنبيه: الكفالة المالية",w:"قد يطلب منك القنصل كفالة مالية قابلة للاسترجاع بين 5000 و15000 دولار. تُدفع فقط بعد المقابلة وبطلب من القنصل. لا تدفع شيئاً قبل ذلك ولا تلجأ إلى وسيط.",btn:"التدرّب على المقابلة",link:"الموقع الرسمي (ustraveldocs تونس)",n:"لا ضمان للتأشيرة: القرار يعود إلى القنصل. تحقق دائماً من القواعد على الموقع الرسمي."}};
function usHtml(){
  var X=USX[S.lang]||USX.fr,ul=function(a){return '<ul class="adv">'+a.map(function(i){return '<li>'+esc(i)+'</li>'}).join("")+'</ul>'};
  return '<section class="group"><div class="g-head"><h2>'+esc(X.t)+'</h2></div><p class="ag-sub">'+esc(X.i)+'</p>'
   +'<h3 class="us-h">'+esc(X.sh)+'</h3><ol class="adv">'+X.st.map(function(i){return '<li>'+esc(i)+'</li>'}).join("")+'</ol>'
   +'<h3 class="us-h">'+esc(X.bh)+'</h3>'+ul(X.b)
   +'<div class="us-warn"><b>'+esc(X.wh)+'</b><p>'+esc(X.w)+'</p></div>'
   +'<p class="ag-sub"><a href="https://ustraveldocs.com/tn/index.html" target="_blank" rel="noopener noreferrer">'+esc(X.link)+'</a></p>'
   +'<p class="ag-note">'+esc(X.n)+'</p></section>';
}
function renderSponsors(t){
  var nt=$("needsTop");if(nt)nt.innerHTML=(S.step===5?assistGoHtml(S.mode==="appeal"?"joury":"aicha"):'')+(S.step>0&&S.step<8&&S.step!==7?needsHtml(t):'');
  var h='<h2 id="sp-h" class="c">'+t.spTitle+'</h2>'+groupsHtml();
  h+='<p class="sp-join c">'+SPT.note[S.lang]+'</p>';
  $("sponsors").innerHTML=h;
}
function jouryProfileCard(){
  var L=S.lang||"fr",c={
    fr:["AI Visa Assistant","Votre espace intelligent pour vérifier votre dossier, comprendre un refus et préparer votre entretien.","Découvrir Joury"],
    en:["AI Visa Assistant","Your intelligent space to review your file, understand a refusal and prepare for your interview.","Explore Joury"],es:["AI Visa Assistant","Su espacio inteligente para verificar su expediente, entender una denegación y preparar su entrevista.","Descubrir Joury"],
    ar:["مساعد التأشيرة الذكي","مساحتك للتحقق من ملفك وفهم الرفض والتحضير للمقابلة.","اكتشف جوري"]
  }[L]||[];
  return '<section class="joury-entry" aria-label="Joury AI Visa Assistant"><div class="joury-entry-head"><span class="joury-entry-symbol">✳</span><span>AI POWERED</span></div><div><strong class="joury-word">JOURY</strong><b class="joury-entry-title">'+c[0]+'</b><p>'+c[1]+'</p></div><a href="./view-joury.html" class="joury-entry-button">'+c[2]+' <span>↗</span></a></section>';
}
function panelHtml(t){
  var e=eff(),j=jouryProfileCard();
  if(e==="reunion"){return chips("purpose",t.s_purpose)+chips("party",t.s_party)+'<div class="book"><b>'+t.reunTitle+'</b><p>'+t.reunText+'</p></div>'+j}
  if(e==="medical"){return '<div class="book"><b>'+t.gMed+'</b><p>'+t.medNote+'</p></div>'+chips("status",t.s_status)+chips("party",t.s_party)+chips("stay",t.s_stay)+chips("pay",t.s_pay)+j}
  return chips("purpose",t.s_purpose)+chips("status",t.s_status)+chips("party",t.s_party)+chips("stay",t.s_stay)+chips("pay",t.s_pay)+j;
}
/* ===== e-Visa section: countries where Tunisian passports can use an electronic visa or authorisation. =====
   Sources checked on 20 Oct 2026: Henley Passport Index 2026 (via La Presse), Wikipedia "Visa requirements for Tunisian citizens",
   official pages when readable (Oman MFA, Georgia, Azerbaijan ASAN, Pakistan, Sri Lanka, Armenia, UAE ICP).
   To add a country: copy one E(...) block. type = evisa | eta | mixed | cond | check ("check" shows the "to confirm" box). */
function E(id,type,url,host,n,intro,notes){return {id:id,type:type,url:url,host:host,n:n,intro:intro,notes:notes}}
var EV=[
 E("al","evisa","https://e-visa.al","e-visa.al",
  {fr:"Albanie",en:"Albania",es:"Albania",ar:"ألبانيا"},
  {fr:"L'Albanie propose une e-visa aux passeports tunisiens (Henley Passport Index 2026).",en:"Albania offers an e-visa to Tunisian passports (Henley Passport Index 2026).",es:"Albania ofrece un e-visado a los pasaportes tunecinos (Henley Passport Index 2026).",ar:"تتيح ألبانيا تأشيرة إلكترونية لحاملي جواز السفر التونسي (مؤشر هينلي لجوازات السفر 2026)."},
  {fr:["Séjour de 90 jours indiqué par notre source (indicatif).","Les titulaires de certains visas à entrées multiples du Royaume-Uni ou de l'espace Schengen peuvent être dispensés de visa, sous conditions d'entrées et de séjours antérieurs. Vérifiez les conditions exactes sur le portail."],
   en:["Stay of 90 days according to our source (indicative).","Holders of certain multiple-entry UK or Schengen visas may be exempt from the visa, subject to earlier entries and stays. Check the exact conditions on the portal."],es:["Estancia de 90 días indicada por nuestra fuente (orientativo).","Los titulares de ciertos visados de entradas múltiples del Reino Unido o del espacio Schengen pueden estar exentos de visado, bajo condiciones de entradas y estancias anteriores. Compruebe las condiciones exactas en el portal."],
   ar:["مدة الإقامة 90 يومًا حسب مصدرنا (للاسترشاد).","قد يُعفى أصحاب بعض تأشيرات الدخول المتعدد للمملكة المتحدة أو شنغن من التأشيرة، بشروط تتعلق بالدخول والإقامة السابقين. تحقق من الشروط الدقيقة على البوابة."]}),
 E("am","evisa","https://evisa.mfa.am","evisa.mfa.am",
  {fr:"Arménie",en:"Armenia",es:"Armenia",ar:"أرمينيا"},
  {fr:"L'Arménie propose une e-visa aux passeports tunisiens (Henley 2026 et sources publiques).",en:"Armenia offers an e-visa to Tunisian passports (Henley 2026 and public sources).",es:"Armenia ofrece un e-visado a los pasaportes tunecinos (Henley 2026 y fuentes públicas).",ar:"تتيح أرمينيا تأشيرة إلكترونية لحاملي جواز السفر التونسي (مؤشر هينلي 2026 ومصادر عامة)."},
  {fr:["Le portail est géré par le ministère arménien des Affaires étrangères. Il permet de vérifier les conditions selon la nationalité et le type de passeport.","Séjour jusqu'à 120 jours indiqué par une source secondaire (indicatif). Confirmez la durée sur le portail."],
   en:["The portal is run by the Armenian Ministry of Foreign Affairs. It lets you check the conditions by nationality and passport type.","Stay of up to 120 days according to a secondary source (indicative). Confirm the duration on the portal."],es:["El portal lo gestiona el ministerio armenio de Asuntos Exteriores. Permite comprobar las condiciones según la nacionalidad y el tipo de pasaporte.","Estancia de hasta 120 días indicada por una fuente secundaria (orientativo). Confirme la duración en el portal."],
   ar:["تديرها وزارة الخارجية الأرمينية، وتتيح البوابة التحقق من الشروط حسب الجنسية ونوع جواز السفر.","مدة الإقامة حتى 120 يومًا حسب مصدر ثانوي (للاسترشاد). تأكد من المدة على البوابة."]}),
 E("az","check","https://evisa.gov.az","evisa.gov.az",
  {fr:"Azerbaïdjan",en:"Azerbaijan",es:"Azerbaiyán",ar:"أذربيجان"},
  {fr:"Selon nos sources, le voyage passe par une approbation préalable (ASAN Visa).",en:"According to our sources, travel goes through a prior approval (ASAN Visa).",es:"Según nuestras fuentes, el viaje requiere una aprobación previa (ASAN Visa).",ar:"حسب مصادرنا، يمرّ السفر عبر موافقة مسبقة (ASAN Visa)."},
  {fr:["Traitement standard sous 3 jours ouvrables ; traitement urgent sous 3 heures, même les jours fériés (page officielle).","Le portail renvoie vers la liste officielle des pays éligibles à l'e-visa : consultez-la pour vérifier le cas de la Tunisie.","Ne prenez aucun billet non remboursable avant l'approbation."],
   en:["Standard processing within 3 working days; urgent processing within 3 hours, even on holidays (official page).","The portal links to the official list of countries eligible for the e-visa: check it for Tunisia.","Do not buy any non-refundable ticket before approval."],es:["Tramitación estándar en 3 días hábiles; tramitación urgente en 3 horas, incluso los días festivos (página oficial).","El portal remite a la lista oficial de países elegibles para el e-visado: consúltela para comprobar el caso de Túnez.","No compre ningún billete no reembolsable antes de la aprobación."],
   ar:["المعالجة العادية خلال 3 أيام عمل، والمستعجلة خلال 3 ساعات حتى في العطل (الصفحة الرسمية).","تحيل البوابة إلى القائمة الرسمية للدول المؤهلة للتأشيرة الإلكترونية: راجعها للتأكد من حالة تونس.","لا تشترِ تذكرة غير قابلة للاسترداد قبل الموافقة."]}),
 E("bh","mixed","https://www.evisa.gov.bh","evisa.gov.bh",
  {fr:"Bahreïn",en:"Bahrain",es:"Baréin",ar:"البحرين"},
  {fr:"Bahreïn propose une e-visa ou une visa à l'arrivée aux passeports tunisiens, selon nos sources.",en:"Bahrain offers an e-visa or a visa on arrival to Tunisian passports, according to our sources.",es:"Baréin ofrece un e-visado o un visado a la llegada a los pasaportes tunecinos, según nuestras fuentes.",ar:"تتيح البحرين تأشيرة إلكترونية أو تأشيرة عند الوصول لحاملي جواز السفر التونسي حسب مصادرنا."},
  {fr:["Séjour de 14 jours indiqué par notre source (indicatif).","Préférez demander l'e-visa avant le départ pour éviter une mauvaise surprise à l'aéroport."],
   en:["Stay of 14 days according to our source (indicative).","Prefer to apply for the e-visa before departure to avoid a bad surprise at the airport."],es:["Estancia de 14 días indicada por nuestra fuente (orientativo).","Es preferible solicitar el e-visado antes de la salida para evitar una mala sorpresa en el aeropuerto."],
   ar:["مدة الإقامة 14 يومًا حسب مصدرنا (للاسترشاد).","فضّل طلب التأشيرة الإلكترونية قبل السفر لتفادي أي مفاجأة في المطار."]}),
 E("ge","check","https://www.evisa.gov.ge","evisa.gov.ge",
  {fr:"Géorgie",en:"Georgia",es:"Georgia",ar:"جورجيا"},
  {fr:"Henley 2026 indique une e-visa pour les Tunisiens, mais ce statut ne figure pas dans toutes nos sources, et le portail ne liste pas les nationalités éligibles sur sa page de présentation.",en:"Henley 2026 lists an e-visa for Tunisians, but this status is not in all our sources, and the portal does not list eligible nationalities on its overview page.",es:"Henley 2026 indica un e-visado para los tunecinos, pero ese estatus no figura en todas nuestras fuentes, y el portal no enumera las nacionalidades elegibles en su página de presentación.",ar:"يذكر مؤشر هينلي 2026 تأشيرة إلكترونية للتونسيين، لكن هذا الوضع غير مذكور في كل مصادرنا، ولا تعرض البوابة الجنسيات المؤهلة في صفحة التعريف."},
  {fr:["Pièces à présenter à la frontière, selon le portail officiel : passeport, justificatif du motif du voyage, preuve d'hébergement, assurance voyage et santé, justificatif de moyens financiers.","La demande en ligne demande des copies numérisées de ces documents."],
   en:["Documents to show at the border, according to the official portal: passport, proof of the purpose of travel, proof of accommodation, travel and health insurance, proof of sufficient funds.","The online application asks for scanned copies of these documents."],es:["Documentos que presentar en la frontera, según el portal oficial: pasaporte, justificante del motivo del viaje, prueba de alojamiento, seguro de viaje y de salud, justificante de medios económicos.","La solicitud en línea pide copias escaneadas de estos documentos."],
   ar:["الوثائق التي تُعرض على الحدود حسب البوابة الرسمية: جواز السفر، وثيقة تثبت سبب السفر، إثبات الإقامة، تأمين السفر والصحة، إثبات الموارد المالية.","يتطلب الطلب عبر الإنترنت نسخًا ممسوحة ضوئيًا من هذه الوثائق."]}),
 E("kg","evisa","https://www.evisa.e-gov.kg","evisa.e-gov.kg",
  {fr:"Kirghizistan",en:"Kyrgyzstan",es:"Kirguistán",ar:"قيرغيزستان"},
  {fr:"Le Kirghizistan propose une e-visa aux passeports tunisiens (Henley 2026 et sources publiques).",en:"Kyrgyzstan offers an e-visa to Tunisian passports (Henley 2026 and public sources).",es:"Kirguistán ofrece un e-visado a los pasaportes tunecinos (Henley 2026 y fuentes públicas).",ar:"تتيح قيرغيزستان تأشيرة إلكترونية لحاملي جواز السفر التونسي (مؤشر هينلي 2026 ومصادر عامة)."},
  {fr:["Séjour de 60 jours indiqué par notre source (indicatif)."],
   en:["Stay of 60 days according to our source (indicative)."],es:["Estancia de 60 días indicada por nuestra fuente (orientativo)."],
   ar:["مدة الإقامة 60 يومًا حسب مصدرنا (للاسترشاد)."]}),
 E("kr","eta","https://www.k-eta.go.kr","k-eta.go.kr",
  {fr:"Corée du Sud",en:"South Korea",es:"Corea del Sur",ar:"كوريا الجنوبية"},
  {fr:"La Corée du Sud demande une autorisation électronique de voyage (K-ETA) aux passeports tunisiens : ce n'est pas un visa.",en:"South Korea asks Tunisian passports for an electronic travel authorisation (K-ETA): it is not a visa.",es:"Corea del Sur pide una autorización electrónica de viaje (K-ETA) a los pasaportes tunecinos: no es un visado.",ar:"تطلب كوريا الجنوبية إذن سفر إلكترونيًا (K-ETA) من حاملي جواز السفر التونسي، وهو ليس تأشيرة."},
  {fr:["Séjour de 30 jours indiqué par notre source (indicatif).","Autorisation valable 3 ans à partir de l'approbation, selon une source secondaire. Confirmez sur le portail.","Faites la demande avant de réserver un billet non remboursable."],
   en:["Stay of 30 days according to our source (indicative).","Authorisation valid for 3 years from approval, according to a secondary source. Confirm on the portal.","Apply before booking a non-refundable ticket."],es:["Estancia de 30 días indicada por nuestra fuente (orientativo).","Autorización válida 3 años desde la aprobación, según una fuente secundaria. Confirme en el portal.","Haga la solicitud antes de reservar un billete no reembolsable."],
   ar:["مدة الإقامة 30 يومًا حسب مصدرنا (للاسترشاد).","الإذن صالح 3 سنوات من تاريخ الموافقة حسب مصدر ثانوي. تأكد من البوابة.","قدّم الطلب قبل حجز تذكرة غير قابلة للاسترداد."]}),
 E("lk","eta","https://www.eta.gov.lk","eta.gov.lk",
  {fr:"Sri Lanka",en:"Sri Lanka",es:"Sri Lanka",ar:"سريلانكا"},
  {fr:"Le Sri Lanka exige une autorisation électronique de voyage (ETA) avant l'arrivée.",en:"Sri Lanka requires an electronic travel authorisation (ETA) before arrival.",es:"Sri Lanka exige una autorización electrónica de viaje (ETA) antes de la llegada.",ar:"تشترط سريلانكا الحصول على تصريح سفر إلكتروني (ETA) قبل الوصول."},
  {fr:["La page officielle indique que tous les étrangers doivent obtenir l'ETA avant d'arriver au Sri Lanka.","La Tunisie ne figure pas dans la liste des 40 pays bénéficiant de l'ETA gratuite sur la page officielle : l'ETA peut donc être payante. Vérifiez les conditions de votre nationalité."],
   en:["The official page says all foreign nationals must obtain the ETA before arriving in Sri Lanka.","Tunisia is not on the official list of 40 countries with a free ETA: the ETA may therefore be paid. Check the conditions for your nationality."],es:["La página oficial indica que todos los extranjeros deben obtener la ETA antes de llegar a Sri Lanka.","Túnez no figura en la lista de los 40 países que se benefician de la ETA gratuita en la página oficial: por tanto, la ETA puede ser de pago. Compruebe las condiciones de su nacionalidad."],
   ar:["تذكر الصفحة الرسمية أن على جميع الأجانب الحصول على التصريح الإلكتروني (ETA) قبل الوصول إلى سريلانكا.","تونس ليست ضمن قائمة 40 دولة المستفيدة من التصريح المجاني في الصفحة الرسمية، لذا قد يكون التصريح مدفوعًا. تحقق من شروط جنسيتك."]}),
 E("om","cond","https://evisa.rop.gov.om/en/home","evisa.rop.gov.om",
  {fr:"Oman",en:"Oman",es:"Omán",ar:"عُمان"},
  {fr:"Selon le ministère omanais des Affaires étrangères, l'entrée sans visa (14 jours) pour les Tunisiens est soumise à des conditions. Sinon, il faut une e-visa de la Royal Oman Police.",en:"According to Oman's Ministry of Foreign Affairs, visa-free entry (14 days) for Tunisians is subject to conditions. Otherwise an e-visa from the Royal Oman Police is needed.",es:"Según el ministerio omaní de Asuntos Exteriores, la entrada sin visado (14 días) para los tunecinos está sujeta a condiciones. En caso contrario, se necesita un e-visado de la Royal Oman Police.",ar:"حسب وزارة الخارجية العُمانية، الدخول دون تأشيرة (14 يومًا) للتونسيين مشروط. وإلا فيلزم الحصول على تأشيرة إلكترونية من شرطة عُمان السلطانية."},
  {fr:["Sans visa pendant 14 jours : seulement pour les résidents d'Oman ou du CCG, ou les titulaires d'un visa valide pour les États-Unis, le Canada, l'Australie, le Royaume-Uni, l'espace Schengen ou le Japon.","Sinon, la demande se fait sur le système e-visa de la Royal Oman Police.","Pièces demandées pour l'entrée : passeport valable au moins 6 mois, billet retour, réservation d'hôtel confirmée, assurance santé et fonds suffisants."],
   en:["Visa-free for 14 days: only for residents of Oman or the GCC, or holders of a valid visa for the United States, Canada, Australia, the United Kingdom, the Schengen area or Japan.","Otherwise, apply on the Royal Oman Police e-visa system.","Documents asked for entry: passport valid for at least 6 months, return ticket, confirmed hotel booking, health insurance and sufficient funds."],es:["Sin visado durante 14 días: solo para los residentes en Omán o en el CCG, o los titulares de un visado válido para Estados Unidos, Canadá, Australia, Reino Unido, el espacio Schengen o Japón.","En caso contrario, la solicitud se hace en el sistema de e-visado de la Royal Oman Police.","Documentos exigidos para la entrada: pasaporte válido al menos 6 meses, billete de vuelta, reserva de hotel confirmada, seguro de salud y fondos suficientes."],
   ar:["الدخول دون تأشيرة لمدة 14 يومًا: فقط للمقيمين في عُمان أو دول مجلس التعاون الخليجي، أو أصحاب تأشيرة سارية للولايات المتحدة أو كندا أو أستراليا أو المملكة المتحدة أو شنغن أو اليابان.","وإلا فيُقدَّم الطلب عبر نظام التأشيرة الإلكترونية لشرطة عُمان السلطانية.","الوثائق المطلوبة للدخول: جواز سفر صالح 6 أشهر على الأقل، تذكرة عودة، حجز فندقي مؤكد، تأمين صحي وأموال كافية."]}),
 E("pk","evisa","https://visa.nadra.gov.pk","visa.nadra.gov.pk",
  {fr:"Pakistan",en:"Pakistan",es:"Pakistán",ar:"باكستان"},
  {fr:"Le Pakistan propose un visa en ligne aux passeports tunisiens, selon nos sources (Henley 2026 et sources publiques).",en:"Pakistan offers an online visa to Tunisian passports, according to our sources (Henley 2026 and public sources).",es:"Pakistán ofrece un visado en línea a los pasaportes tunecinos, según nuestras fuentes (Henley 2026 y fuentes públicas).",ar:"تتيح باكستان تأشيرة عبر الإنترنت لحاملي جواز السفر التونسي حسب مصادرنا (مؤشر هينلي 2026 ومصادر عامة)."},
  {fr:["Durée de 3 mois indiquée par notre source (indicatif).","La page officielle précise que l'approbation n'est pas garantie et recommande de ne pas réserver le voyage avant d'avoir un visa valide.","Le système en ligne est ouvert à 175 pays, mais la page officielle n'affiche pas la liste : vérifiez que votre passeport est accepté."],
   en:["Duration of 3 months according to our source (indicative).","The official page states that approval is not guaranteed and advises not to book travel before holding a valid visa.","The online system is open to 175 countries, but the official page does not show the list: check that your passport is accepted."],es:["Duración de 3 meses indicada por nuestra fuente (orientativo).","La página oficial precisa que la aprobación no está garantizada y recomienda no reservar el viaje antes de tener un visado válido.","El sistema en línea está abierto a 175 países, pero la página oficial no muestra la lista: compruebe que su pasaporte es aceptado."],
   ar:["مدة 3 أشهر حسب مصدرنا (للاسترشاد).","تؤكد الصفحة الرسمية أن الموافقة غير مضمونة وتنصح بعدم حجز السفر قبل الحصول على تأشيرة سارية.","النظام الإلكتروني مفتوح لـ 175 دولة، لكن الصفحة الرسمية لا تعرض القائمة: تأكد من قبول جواز سفرك."]}),
 E("qa","evisa","https://hayya.qa","hayya.qa",
  {fr:"Qatar",en:"Qatar",es:"Catar",ar:"قطر"},
  {fr:"Le Qatar propose une e-visa via la plateforme Hayya aux passeports tunisiens (Henley 2026 et sources publiques).",en:"Qatar offers an e-visa through the Hayya platform to Tunisian passports (Henley 2026 and public sources).",es:"Catar ofrece un e-visado a través de la plataforma Hayya a los pasaportes tunecinos (Henley 2026 y fuentes públicas).",ar:"تتيح قطر تأشيرة إلكترونية عبر منصة «حيّاك» لحاملي جواز السفر التونسي (مؤشر هينلي 2026 ومصادر عامة)."},
  {fr:["La demande se fait via la plateforme officielle Hayya.","Les conditions précises (hébergement, billet, durée) sont affichées sur Hayya : confirmez-les avant de payer."],
   en:["The application is made through the official Hayya platform.","The exact conditions (accommodation, ticket, duration) are shown on Hayya: confirm them before paying."],es:["La solicitud se hace a través de la plataforma oficial Hayya.","Las condiciones precisas (alojamiento, billete, duración) se muestran en Hayya: confírmelas antes de pagar."],
   ar:["يُقدَّم الطلب عبر منصة «حيّاك» الرسمية.","الشروط الدقيقة (الإقامة، التذكرة، المدة) معروضة على المنصة: تأكد منها قبل الدفع."]}),
 E("ae","check","https://icp.gov.ae","icp.gov.ae",
  {fr:"Émirats arabes unis",en:"United Arab Emirates",es:"Emiratos Árabes Unidos",ar:"الإمارات العربية المتحدة"},
  {fr:"Les sources divergent : certaines indiquent une e-visa, d'autres une visa à obtenir via un sponsor ou une compagnie aérienne.",en:"Sources disagree: some say an e-visa, others a visa to be obtained through a sponsor or an airline.",es:"Las fuentes divergen: algunas indican un e-visado, otras un visado que hay que obtener a través de un patrocinador o de una aerolínea.",ar:"تتضارب المصادر: بعضها يذكر تأشيرة إلكترونية، وبعضها تأشيرة تُستخرج عبر كفيل أو شركة طيران."},
  {fr:["Les demandes passent par la plateforme officielle ICP (services intelligents), qui prévient de n'utiliser que les canaux officiels agréés.","Avant de payer ou d'acheter un billet, confirmez la procédure pour les passeports tunisiens sur le portail ICP ou auprès de votre compagnie aérienne."],
   en:["Applications go through the official ICP platform (smart services), which warns to use only the approved official channels.","Before paying or buying a ticket, confirm the procedure for Tunisian passports on the ICP portal or with your airline."],es:["Las solicitudes se tramitan en la plataforma oficial ICP (servicios inteligentes), que advierte de que solo se usen los canales oficiales autorizados.","Antes de pagar o de comprar un billete, confirme el procedimiento para los pasaportes tunecinos en el portal ICP o con su aerolínea."],
   ar:["تتم الطلبات عبر منصة الهيئة الاتحادية للهوية والجنسية والجمارك وأمن المنافذ (ICP) الرسمية، وهي تحذّر من استخدام القنوات الرسمية المعتمدة فقط.","قبل الدفع أو شراء تذكرة، تأكد من الإجراء المعتمد لجوازات السفر التونسية على بوابة ICP أو لدى شركة الطيران."]}),
 E("uz","evisa","https://e-visa.gov.uz","e-visa.gov.uz",
  {fr:"Ouzbékistan",en:"Uzbekistan",es:"Uzbekistán",ar:"أوزبكستان"},
  {fr:"L'Ouzbékistan propose une e-visa aux passeports tunisiens (Henley 2026 et sources publiques).",en:"Uzbekistan offers an e-visa to Tunisian passports (Henley 2026 and public sources).",es:"Uzbekistán ofrece un e-visado a los pasaportes tunecinos (Henley 2026 y fuentes públicas).",ar:"تتيح أوزبكستان تأشيرة إلكترونية لحاملي جواز السفر التونسي (مؤشر هينلي 2026 ومصادر عامة)."},
  {fr:["Séjour de 30 jours indiqué par notre source (indicatif).","Transit sans visa de 5 jours dans les aéroports internationaux, avec un billet de continuation confirmé (source secondaire)."],
   en:["Stay of 30 days according to our source (indicative).","Visa-free transit of 5 days at international airports, with a confirmed onward ticket (secondary source)."],es:["Estancia de 30 días indicada por nuestra fuente (orientativo).","Tránsito sin visado de 5 días en los aeropuertos internacionales, con un billete de continuación confirmado (fuente secundaria)."],
   ar:["مدة الإقامة 30 يومًا حسب مصدرنا (للاسترشاد).","عبور بدون تأشيرة لمدة 5 أيام في المطارات الدولية مع تذكرة مواصلة مؤكدة (مصدر ثانوي)."]}),
 E("vn","evisa","https://evisa.gov.vn","evisa.gov.vn",
  {fr:"Vietnam",en:"Vietnam",es:"Vietnam",ar:"فيتنام"},
  {fr:"Le Vietnam propose une e-visa aux passeports tunisiens (Henley 2026 et sources publiques).",en:"Vietnam offers an e-visa to Tunisian passports (Henley 2026 and public sources).",es:"Vietnam ofrece un e-visado a los pasaportes tunecinos (Henley 2026 y fuentes públicas).",ar:"تتيح فيتنام تأشيرة إلكترونية لحاملي جواز السفر التونسي (مؤشر هينلي 2026 ومصادر عامة)."},
  {fr:["E-visa valable 90 jours, à entrées multiples, selon notre source (indicatif).","De faux sites imitent souvent le portail officiel du Vietnam : saisissez vous-même l'adresse evisa.gov.vn dans votre navigateur."],
   en:["E-visa valid for 90 days, multiple entry, according to our source (indicative).","Fake sites often imitate Vietnam's official portal: type the address evisa.gov.vn yourself in your browser."],es:["E-visado válido 90 días, de entradas múltiples, según nuestra fuente (orientativo).","Hay falsos sitios que imitan con frecuencia el portal oficial de Vietnam: escriba usted mismo la dirección evisa.gov.vn en su navegador."],
   ar:["تأشيرة إلكترونية صالحة 90 يومًا ومتعددة الدخول حسب مصدرنا (للاسترشاد).","تقلّد مواقع مزيفة كثيرة البوابة الرسمية لفيتنام: اكتب العنوان evisa.gov.vn بنفسك في المتصفح."]}),
 /* ===== Afrique et Amériques / Caraïbes : ajoutés le 30 oct. 2026 (Wikipedia « Visa requirements for Tunisian citizens » ; portails officiels vérifiés quand l'adresse est renseignée) ===== */
 E("ao","evisa",null,null,
  {fr:"Angola",en:"Angola",es:"Angola",ar:"أنغولا"},
  {fr:"Angola : e-visa pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Angola: e-visa for Tunisian passports (Wikipedia, October 2026).",es:"Angola: e-visado para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"أنغولا: تأشيرة إلكترونية لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 30 jours indiqué par notre source (indicatif).","Billet retour, réservation d'hôtel et certificat de vaccination demandés selon notre source.","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["Stay of 30 days according to our source (indicative).","Return ticket, hotel booking and vaccination certificate asked for according to our source.","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Estancia de 30 días indicada por nuestra fuente (orientativo).","Se piden billete de vuelta, reserva de hotel y certificado de vacunación, según nuestra fuente.","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["مدة الإقامة 30 يومًا حسب مصدرنا (للاسترشاد).","تذكرة العودة وحجز الفندق وشهادة التطعيم مطلوبة حسب مصدرنا.","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("bw","evisa","https://evisa.gov.bw","evisa.gov.bw",
  {fr:"Botswana",en:"Botswana",es:"Botsuana",ar:"بوتسوانا"},
  {fr:"Botswana : e-visa pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Botswana: e-visa for Tunisian passports (Wikipedia, October 2026).",es:"Botsuana: e-visado para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"بوتسوانا: تأشيرة إلكترونية لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 3 mois indiqué par notre source (indicatif)."],en:["Stay of 3 months according to our source (indicative)."],es:["Estancia de 3 meses indicada por nuestra fuente (orientativo)."],ar:["مدة الإقامة 3 أشهر حسب مصدرنا (للاسترشاد)."]}),
 E("bf","mixed",null,null,
  {fr:"Burkina Faso",en:"Burkina Faso",es:"Burkina Faso",ar:"بوركينا فاسو"},
  {fr:"Burkina Faso : e-visa ou visa à l'arrivée pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Burkina Faso: e-visa or visa on arrival for Tunisian passports (Wikipedia, October 2026).",es:"Burkina Faso: e-visado o visado a la llegada para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"بوركينا فاسو: تأشيرة إلكترونية أو تأشيرة عند الوصول لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("bi","mixed",null,null,
  {fr:"Burundi",en:"Burundi",es:"Burundi",ar:"بوروندي"},
  {fr:"Burundi : e-visa ou visa à l'arrivée pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Burundi: e-visa or visa on arrival for Tunisian passports (Wikipedia, October 2026).",es:"Burundi: e-visado o visado a la llegada para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"بوروندي: تأشيرة إلكترونية أو تأشيرة عند الوصول لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 1 mois indiqué par notre source (indicatif).","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["Stay of 1 month according to our source (indicative).","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Estancia de 1 mes indicada por nuestra fuente (orientativo).","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["مدة الإقامة شهر واحد حسب مصدرنا (للاسترشاد).","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("cm","evisa",null,null,
  {fr:"Cameroun",en:"Cameroon",es:"Camerún",ar:"الكاميرون"},
  {fr:"Cameroun : e-visa pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Cameroon: e-visa for Tunisian passports (Wikipedia, October 2026).",es:"Camerún: e-visado para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"الكاميرون: تأشيرة إلكترونية لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Visa à l'arrivée possible avec un accord préalable.","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["Visa on arrival possible with prior approval.","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Visado a la llegada posible con un acuerdo previo.","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["قد تتاح تأشيرة عند الوصول بموافقة مسبقة.","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("td","evisa",null,null,
  {fr:"Tchad",en:"Chad",es:"Chad",ar:"تشاد"},
  {fr:"Tchad : e-visa pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Chad: e-visa for Tunisian passports (Wikipedia, October 2026).",es:"Chad: e-visado para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"تشاد: تأشيرة إلكترونية لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("cd","evisa",null,null,
  {fr:"RD Congo",en:"DR Congo",es:"RD del Congo",ar:"جمهورية الكونغو الديمقراطية"},
  {fr:"RD Congo : e-visa pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"DR Congo: e-visa for Tunisian passports (Wikipedia, October 2026).",es:"RD del Congo: e-visado para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"جمهورية الكونغو الديمقراطية: تأشيرة إلكترونية لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 7 jours indiqué par notre source (indicatif).","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["Stay of 7 days according to our source (indicative).","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Estancia de 7 días indicada por nuestra fuente (orientativo).","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["مدة الإقامة 7 أيام حسب مصدرنا (للاسترشاد).","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("dj","evisa",null,null,
  {fr:"Djibouti",en:"Djibouti",es:"Yibuti",ar:"جيبوتي"},
  {fr:"Djibouti : e-visa pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Djibouti: e-visa for Tunisian passports (Wikipedia, October 2026).",es:"Yibuti: e-visado para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"جيبوتي: تأشيرة إلكترونية لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 90 jours indiqué par notre source (indicatif).","Billet retour demandé ; passeport valable au moins 6 mois pour le visa à l'arrivée.","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["Stay of 90 days according to our source (indicative).","Return ticket required; passport valid for at least 6 months for the visa on arrival.","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Estancia de 90 días indicada por nuestra fuente (orientativo).","Se pide billete de vuelta; pasaporte válido al menos 6 meses para el visado a la llegada.","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["مدة الإقامة 90 يومًا حسب مصدرنا (للاسترشاد).","تذكرة العودة مطلوبة؛ وجواز سفر صالح 6 أشهر على الأقل للتأشيرة عند الوصول.","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("et","mixed","https://www.evisa.gov.et","evisa.gov.et",
  {fr:"Éthiopie",en:"Ethiopia",es:"Etiopía",ar:"إثيوبيا"},
  {fr:"Éthiopie : e-visa ou visa à l'arrivée pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Ethiopia: e-visa or visa on arrival for Tunisian passports (Wikipedia, October 2026).",es:"Etiopía: e-visado o visado a la llegada para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"إثيوبيا: تأشيرة إلكترونية أو تأشيرة عند الوصول لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 30 ou 90 jours indiqué par notre source (indicatif).","Visa à l'arrivée seulement à l'aéroport d'Addis-Abeba (Bole)."],en:["Stay of 30 or 90 days according to our source (indicative).","Visa on arrival only at Addis Ababa airport (Bole)."],es:["Estancia de 30 o 90 días indicada por nuestra fuente (orientativo).","Visado a la llegada solo en el aeropuerto de Adís Abeba (Bole)."],ar:["مدة الإقامة 30 أو 90 يومًا حسب مصدرنا (للاسترشاد).","التأشيرة عند الوصول متاحة فقط في مطار أديس أبابا (بولي)."]}),
 E("ga","evisa",null,null,
  {fr:"Gabon",en:"Gabon",es:"Gabón",ar:"الغابون"},
  {fr:"Gabon : e-visa pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Gabon: e-visa for Tunisian passports (Wikipedia, October 2026).",es:"Gabón: e-visado para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"الغابون: تأشيرة إلكترونية لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 90 jours indiqué par notre source (indicatif).","Arrivée obligatoire par l'aéroport de Libreville.","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["Stay of 90 days according to our source (indicative).","You must arrive through Libreville airport.","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Estancia de 90 días indicada por nuestra fuente (orientativo).","Llegada obligatoria por el aeropuerto de Libreville.","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["مدة الإقامة 90 يومًا حسب مصدرنا (للاسترشاد).","يجب الوصول عبر مطار ليبرفيل.","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("lr","mixed",null,null,
  {fr:"Liberia",en:"Liberia",es:"Liberia",ar:"ليبيريا"},
  {fr:"Liberia : e-visa ou visa à l'arrivée pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Liberia: e-visa or visa on arrival for Tunisian passports (Wikipedia, October 2026).",es:"Liberia: e-visado o visado a la llegada para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"ليبيريا: تأشيرة إلكترونية أو تأشيرة عند الوصول لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 3 mois indiqué par notre source (indicatif).","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["Stay of 3 months according to our source (indicative).","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Estancia de 3 meses indicada por nuestra fuente (orientativo).","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["مدة الإقامة 3 أشهر حسب مصدرنا (للاسترشاد).","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("mg","mixed",null,null,
  {fr:"Madagascar",en:"Madagascar",es:"Madagascar",ar:"مدغشقر"},
  {fr:"Madagascar : e-visa ou visa à l'arrivée pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Madagascar: e-visa or visa on arrival for Tunisian passports (Wikipedia, October 2026).",es:"Madagascar: e-visado o visado a la llegada para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"مدغشقر: تأشيرة إلكترونية أو تأشيرة عند الوصول لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 90 jours indiqué par notre source (indicatif).","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["Stay of 90 days according to our source (indicative).","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Estancia de 90 días indicada por nuestra fuente (orientativo).","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["مدة الإقامة 90 يومًا حسب مصدرنا (للاسترشاد).","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("mz","mixed","https://evisa.gov.mz","evisa.gov.mz",
  {fr:"Mozambique",en:"Mozambique",es:"Mozambique",ar:"موزمبيق"},
  {fr:"Mozambique : e-visa ou visa à l'arrivée pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Mozambique: e-visa or visa on arrival for Tunisian passports (Wikipedia, October 2026).",es:"Mozambique: e-visado o visado a la llegada para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"موزمبيق: تأشيرة إلكترونية أو تأشيرة عند الوصول لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 30 jours indiqué par notre source (indicatif)."],en:["Stay of 30 days according to our source (indicative)."],es:["Estancia de 30 días indicada por nuestra fuente (orientativo)."],ar:["مدة الإقامة 30 يومًا حسب مصدرنا (للاسترشاد)."]}),
 E("na","mixed",null,null,
  {fr:"Namibie",en:"Namibia",es:"Namibia",ar:"ناميبيا"},
  {fr:"Namibie : e-visa ou visa à l'arrivée pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Namibia: e-visa or visa on arrival for Tunisian passports (Wikipedia, October 2026).",es:"Namibia: e-visado o visado a la llegada para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"ناميبيا: تأشيرة إلكترونية أو تأشيرة عند الوصول لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 90 jours indiqué par notre source (indicatif).","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["Stay of 90 days according to our source (indicative).","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Estancia de 90 días indicada por nuestra fuente (orientativo).","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["مدة الإقامة 90 يومًا حسب مصدرنا (للاسترشاد).","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("ng","evisa",null,null,
  {fr:"Nigeria",en:"Nigeria",es:"Nigeria",ar:"نيجيريا"},
  {fr:"Nigeria : e-visa pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Nigeria: e-visa for Tunisian passports (Wikipedia, October 2026).",es:"Nigeria: e-visado para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"نيجيريا: تأشيرة إلكترونية لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 30 jours indiqué par notre source (indicatif).","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["Stay of 30 days according to our source (indicative).","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Estancia de 30 días indicada por nuestra fuente (orientativo).","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["مدة الإقامة 30 يومًا حسب مصدرنا (للاسترشاد).","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("ug","evisa","https://visas.immigration.go.ug","visas.immigration.go.ug",
  {fr:"Ouganda",en:"Uganda",es:"Uganda",ar:"أوغندا"},
  {fr:"Ouganda : e-visa pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Uganda: e-visa for Tunisian passports (Wikipedia, October 2026).",es:"Uganda: e-visado para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"أوغندا: تأشيرة إلكترونية لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 3 mois indiqué par notre source (indicatif)."],en:["Stay of 3 months according to our source (indicative)."],es:["Estancia de 3 meses indicada por nuestra fuente (orientativo)."],ar:["مدة الإقامة 3 أشهر حسب مصدرنا (للاسترشاد)."]}),
 E("rw","mixed","https://www.irembo.gov.rw","irembo.gov.rw",
  {fr:"Rwanda",en:"Rwanda",es:"Ruanda",ar:"رواندا"},
  {fr:"Rwanda : e-visa ou visa à l'arrivée pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Rwanda: e-visa or visa on arrival for Tunisian passports (Wikipedia, October 2026).",es:"Ruanda: e-visado o visado a la llegada para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"رواندا: تأشيرة إلكترونية أو تأشيرة عند الوصول لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 30 jours indiqué par notre source (indicatif)."],en:["Stay of 30 days according to our source (indicative)."],es:["Estancia de 30 días indicada por nuestra fuente (orientativo)."],ar:["مدة الإقامة 30 يومًا حسب مصدرنا (للاسترشاد)."]}),
 E("st","check",null,null,
  {fr:"Sao Tomé-et-Principe",en:"São Tomé and Príncipe",es:"Santo Tomé y Príncipe",ar:"ساو تومي وبرينسيبي"},
  {fr:"Sao Tomé-et-Principe : une démarche en ligne semble exister pour les passeports tunisiens, mais ce statut est à confirmer (Wikipedia, octobre 2026).",en:"São Tomé and Príncipe: an online procedure seems to exist for Tunisian passports, but this status needs confirming (Wikipedia, October 2026).",es:"Santo Tomé y Príncipe: parece existir un trámite en línea para los pasaportes tunecinos, pero ese estatus está por confirmar (Wikipedia, octubre de 2026).",ar:"ساو تومي وبرينسيبي: يبدو أن هناك إجراءً عبر الإنترنت لحاملي جواز السفر التونسي، لكن هذه الحالة تحتاج إلى تأكيد (ويكيبيديا، أكتوبر 2026)."},
  {fr:["L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("sc","eta",null,null,
  {fr:"Seychelles",en:"Seychelles",es:"Seychelles",ar:"سيشل"},
  {fr:"Seychelles : autorisation de voyage électronique en ligne pour les passeports tunisiens ; ce n'est pas un visa (Wikipedia, octobre 2026).",en:"Seychelles: online electronic travel authorisation for Tunisian passports; it is not a visa (Wikipedia, October 2026).",es:"Seychelles: autorización de viaje electrónica en línea para los pasaportes tunecinos; no es un visado (Wikipedia, octubre de 2026).",ar:"سيشل: إذن سفر إلكتروني عبر الإنترنت لحاملي جواز السفر التونسي، وهو ليس تأشيرة (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 3 mois indiqué par notre source (indicatif).","À demander jusqu'à 30 jours avant le départ ; certificat de fièvre jaune si vous venez d'un pays à risque.","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["Stay of 3 months according to our source (indicative).","Apply up to 30 days before departure; yellow fever certificate if you come from an at-risk country.","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Estancia de 3 meses indicada por nuestra fuente (orientativo).","Hay que solicitarla hasta 30 días antes de la salida; certificado de fiebre amarilla si viene de un país de riesgo.","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["مدة الإقامة 3 أشهر حسب مصدرنا (للاسترشاد).","تُطلب حتى 30 يومًا قبل السفر؛ وشهادة الحمى الصفراء إن كنت قادمًا من بلد معرّض.","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("sl","mixed",null,null,
  {fr:"Sierra Leone",en:"Sierra Leone",es:"Sierra Leona",ar:"سيراليون"},
  {fr:"Sierra Leone : e-visa ou visa à l'arrivée pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Sierra Leone: e-visa or visa on arrival for Tunisian passports (Wikipedia, October 2026).",es:"Sierra Leona: e-visado o visado a la llegada para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"سيراليون: تأشيرة إلكترونية أو تأشيرة عند الوصول لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 30 jours à 3 mois indiqué par notre source (indicatif).","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["Stay of 30 days to 3 months according to our source (indicative).","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Estancia de 30 días a 3 meses indicada por nuestra fuente (orientativo).","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["مدة الإقامة من 30 يومًا إلى 3 أشهر حسب مصدرنا (للاسترشاد).","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("so","evisa",null,null,
  {fr:"Somalie",en:"Somalia",es:"Somalia",ar:"الصومال"},
  {fr:"Somalie : e-visa pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Somalia: e-visa for Tunisian passports (Wikipedia, October 2026).",es:"Somalia: e-visado para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"الصومال: تأشيرة إلكترونية لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 30 jours indiqué par notre source (indicatif).","Autorisation eTAS à obtenir avant le voyage.","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["Stay of 30 days according to our source (indicative).","eTAS authorisation to obtain before travel.","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Estancia de 30 días indicada por nuestra fuente (orientativo).","Autorización eTAS que obtener antes del viaje.","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["مدة الإقامة 30 يومًا حسب مصدرنا (للاسترشاد).","يجب الحصول على إذن eTAS قبل السفر.","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("ss","evisa",null,null,
  {fr:"Soudan du Sud",en:"South Sudan",es:"Sudán del Sur",ar:"جنوب السودان"},
  {fr:"Soudan du Sud : e-visa pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"South Sudan: e-visa for Tunisian passports (Wikipedia, October 2026).",es:"Sudán del Sur: e-visado para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"جنوب السودان: تأشيرة إلكترونية لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Autorisation imprimée à présenter à l'arrivée.","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["Printed approval to show on arrival.","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Autorización impresa que presentar a la llegada.","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["يجب تقديم الإذن مطبوعًا عند الوصول.","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("tz","mixed","https://visa.immigration.go.tz","visa.immigration.go.tz",
  {fr:"Tanzanie",en:"Tanzania",es:"Tanzania",ar:"تنزانيا"},
  {fr:"Tanzanie : e-visa ou visa à l'arrivée pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Tanzania: e-visa or visa on arrival for Tunisian passports (Wikipedia, October 2026).",es:"Tanzania: e-visado o visado a la llegada para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"تنزانيا: تأشيرة إلكترونية أو تأشيرة عند الوصول لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 90 jours indiqué par notre source (indicatif)."],en:["Stay of 90 days according to our source (indicative)."],es:["Estancia de 90 días indicada por nuestra fuente (orientativo)."],ar:["مدة الإقامة 90 يومًا حسب مصدرنا (للاسترشاد)."]}),
 E("tg","evisa","https://voyage.gouv.tg","voyage.gouv.tg",
  {fr:"Togo",en:"Togo",es:"Togo",ar:"توغو"},
  {fr:"Togo : e-visa pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Togo: e-visa for Tunisian passports (Wikipedia, October 2026).",es:"Togo: e-visado para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"توغو: تأشيرة إلكترونية لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 15 jours indiqué par notre source (indicatif)."],en:["Stay of 15 days according to our source (indicative)."],es:["Estancia de 15 días indicada por nuestra fuente (orientativo)."],ar:["مدة الإقامة 15 يومًا حسب مصدرنا (للاسترشاد)."]}),
 E("zm","evisa","https://zamportal.gov.zm","zamportal.gov.zm",
  {fr:"Zambie",en:"Zambia",es:"Zambia",ar:"زامبيا"},
  {fr:"Zambie : e-visa pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Zambia: e-visa for Tunisian passports (Wikipedia, October 2026).",es:"Zambia: e-visado para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"زامبيا: تأشيرة إلكترونية لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 90 jours indiqué par notre source (indicatif)."],en:["Stay of 90 days according to our source (indicative)."],es:["Estancia de 90 días indicada por nuestra fuente (orientativo)."],ar:["مدة الإقامة 90 يومًا حسب مصدرنا (للاسترشاد)."]}),
 E("zw","evisa","https://www.evisa.gov.zw","evisa.gov.zw",
  {fr:"Zimbabwe",en:"Zimbabwe",es:"Zimbabue",ar:"زيمبابوي"},
  {fr:"Zimbabwe : e-visa pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Zimbabwe: e-visa for Tunisian passports (Wikipedia, October 2026).",es:"Zimbabue: e-visado para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"زيمبابوي: تأشيرة إلكترونية لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 1 mois indiqué par notre source (indicatif)."],en:["Stay of 1 month according to our source (indicative)."],es:["Estancia de 1 mes indicada por nuestra fuente (orientativo)."],ar:["مدة الإقامة شهر واحد حسب مصدرنا (للاسترشاد)."]}),
 E("ai","check",null,null,
  {fr:"Anguilla",en:"Anguilla",es:"Anguila",ar:"أنغويلا"},
  {fr:"Anguilla : une démarche en ligne semble exister pour les passeports tunisiens, mais ce statut est à confirmer (Wikipedia, octobre 2026).",en:"Anguilla: an online procedure seems to exist for Tunisian passports, but this status needs confirming (Wikipedia, October 2026).",es:"Anguila: parece existir un trámite en línea para los pasaportes tunecinos, pero ese estatus está por confirmar (Wikipedia, octubre de 2026).",ar:"أنغويلا: يبدو أن هناك إجراءً عبر الإنترنت لحاملي جواز السفر التونسي، لكن هذه الحالة تحتاج إلى تأكيد (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Territoire britannique d'outre-mer.","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["British overseas territory.","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Territorio británico de ultramar.","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["إقليم بريطاني ما وراء البحار.","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("ag","evisa",null,null,
  {fr:"Antigua-et-Barbuda",en:"Antigua and Barbuda",es:"Antigua y Barbuda",ar:"أنتيغوا وبربودا"},
  {fr:"Antigua-et-Barbuda : e-visa pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Antigua and Barbuda: e-visa for Tunisian passports (Wikipedia, October 2026).",es:"Antigua y Barbuda: e-visado para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"أنتيغوا وبربودا: تأشيرة إلكترونية لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("bs","evisa",null,null,
  {fr:"Bahamas",en:"Bahamas",es:"Bahamas",ar:"جزر البهاما"},
  {fr:"Bahamas : e-visa pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Bahamas: e-visa for Tunisian passports (Wikipedia, October 2026).",es:"Bahamas: e-visado para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"جزر البهاما: تأشيرة إلكترونية لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 3 mois indiqué par notre source (indicatif).","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["Stay of 3 months according to our source (indicative).","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Estancia de 3 meses indicada por nuestra fuente (orientativo).","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["مدة الإقامة 3 أشهر حسب مصدرنا (للاسترشاد).","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("bo","check",null,null,
  {fr:"Bolivie",en:"Bolivia",es:"Bolivia",ar:"بوليفيا"},
  {fr:"Bolivie : une démarche en ligne semble exister pour les passeports tunisiens, mais ce statut est à confirmer (Wikipedia, octobre 2026).",en:"Bolivia: an online procedure seems to exist for Tunisian passports, but this status needs confirming (Wikipedia, October 2026).",es:"Bolivia: parece existir un trámite en línea para los pasaportes tunecinos, pero ese estatus está por confirmar (Wikipedia, octubre de 2026).",ar:"بوليفيا: يبدو أن هناك إجراءً عبر الإنترنت لحاملي جواز السفر التونسي، لكن هذه الحالة تحتاج إلى تأكيد (ويكيبيديا، أكتوبر 2026)."},
  {fr:["L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("co","check",null,null,
  {fr:"Colombie",en:"Colombia",es:"Colombia",ar:"كولومبيا"},
  {fr:"Colombie : une démarche en ligne semble exister pour les passeports tunisiens, mais ce statut est à confirmer (Wikipedia, octobre 2026).",en:"Colombia: an online procedure seems to exist for Tunisian passports, but this status needs confirming (Wikipedia, October 2026).",es:"Colombia: parece existir un trámite en línea para los pasaportes tunecinos, pero ese estatus está por confirmar (Wikipedia, octubre de 2026).",ar:"كولومبيا: يبدو أن هناك إجراءً عبر الإنترنت لحاملي جواز السفر التونسي، لكن هذه الحالة تحتاج إلى تأكيد (ويكيبيديا، أكتوبر 2026)."},
  {fr:["L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("cu","evisa",null,null,
  {fr:"Cuba",en:"Cuba",es:"Cuba",ar:"كوبا"},
  {fr:"Cuba : e-visa pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Cuba: e-visa for Tunisian passports (Wikipedia, October 2026).",es:"Cuba: e-visado para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"كوبا: تأشيرة إلكترونية لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 90 jours indiqué par notre source (indicatif).","Assurance voyage obligatoire.","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["Stay of 90 days according to our source (indicative).","Travel insurance is mandatory.","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Estancia de 90 días indicada por nuestra fuente (orientativo).","Seguro de viaje obligatorio.","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["مدة الإقامة 90 يومًا حسب مصدرنا (للاسترشاد).","التأمين على السفر إلزامي.","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("gy","check",null,null,
  {fr:"Guyana",en:"Guyana",es:"Guyana",ar:"غيانا"},
  {fr:"Guyana : une démarche en ligne semble exister pour les passeports tunisiens, mais ce statut est à confirmer (Wikipedia, octobre 2026).",en:"Guyana: an online procedure seems to exist for Tunisian passports, but this status needs confirming (Wikipedia, October 2026).",es:"Guyana: parece existir un trámite en línea para los pasaportes tunecinos, pero ese estatus está por confirmar (Wikipedia, octubre de 2026).",ar:"غيانا: يبدو أن هناك إجراءً عبر الإنترنت لحاملي جواز السفر التونسي، لكن هذه الحالة تحتاج إلى تأكيد (ويكيبيديا، أكتوبر 2026)."},
  {fr:["L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("ms","check",null,null,
  {fr:"Montserrat",en:"Montserrat",es:"Montserrat",ar:"مونتسيرات"},
  {fr:"Montserrat : une démarche en ligne semble exister pour les passeports tunisiens, mais ce statut est à confirmer (Wikipedia, octobre 2026).",en:"Montserrat: an online procedure seems to exist for Tunisian passports, but this status needs confirming (Wikipedia, October 2026).",es:"Montserrat: parece existir un trámite en línea para los pasaportes tunecinos, pero ese estatus está por confirmar (Wikipedia, octubre de 2026).",ar:"مونتسيرات: يبدو أن هناك إجراءً عبر الإنترنت لحاملي جواز السفر التونسي، لكن هذه الحالة تحتاج إلى تأكيد (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Territoire britannique d'outre-mer.","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["British overseas territory.","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Territorio británico de ultramar.","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["إقليم بريطاني ما وراء البحار.","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("kn","evisa",null,null,
  {fr:"Saint-Christophe-et-Niévès",en:"Saint Kitts and Nevis",es:"San Cristóbal y Nieves",ar:"سانت كيتس ونيفيس"},
  {fr:"Saint-Christophe-et-Niévès : e-visa pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Saint Kitts and Nevis: e-visa for Tunisian passports (Wikipedia, October 2026).",es:"San Cristóbal y Nieves: e-visado para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"سانت كيتس ونيفيس: تأشيرة إلكترونية لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Autorisation imprimée à présenter à l'arrivée.","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["Printed approval to show on arrival.","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Autorización impresa que presentar a la llegada.","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["يجب تقديم الإذن مطبوعًا عند الوصول.","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("tt","evisa",null,null,
  {fr:"Trinité-et-Tobago",en:"Trinidad and Tobago",es:"Trinidad y Tobago",ar:"ترينيداد وتوباغو"},
  {fr:"Trinité-et-Tobago : e-visa pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Trinidad and Tobago: e-visa for Tunisian passports (Wikipedia, October 2026).",es:"Trinidad y Tobago: e-visado para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"ترينيداد وتوباغو: تأشيرة إلكترونية لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 90 jours indiqué par notre source (indicatif).","Exemption à l'arrivée possible avec une pré-approbation.","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["Stay of 90 days according to our source (indicative).","Waiver on arrival possible with a pre-approval.","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Estancia de 90 días indicada por nuestra fuente (orientativo).","Exención a la llegada posible con una preaprobación.","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["مدة الإقامة 90 يومًا حسب مصدرنا (للاسترشاد).","قد يُسمح بالدخول عند الوصول بموافقة مسبقة.","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("ve","check",null,null,
  {fr:"Venezuela",en:"Venezuela",es:"Venezuela",ar:"فنزويلا"},
  {fr:"Venezuela : une démarche en ligne semble exister pour les passeports tunisiens, mais ce statut est à confirmer (Wikipedia, octobre 2026).",en:"Venezuela: an online procedure seems to exist for Tunisian passports, but this status needs confirming (Wikipedia, October 2026).",es:"Venezuela: parece existir un trámite en línea para los pasaportes tunecinos, pero ese estatus está por confirmar (Wikipedia, octubre de 2026).",ar:"فنزويلا: يبدو أن هناك إجراءً عبر الإنترنت لحاملي جواز السفر التونسي، لكن هذه الحالة تحتاج إلى تأكيد (ويكيبيديا، أكتوبر 2026)."},
  {fr:["L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 /* ===== Asie, Europe, Océanie : ajoutés le 31 oct. 2026 ===== */
 E("af","evisa",null,null,
  {fr:"Afghanistan",en:"Afghanistan",es:"Afganistán",ar:"أفغانستان"},
  {fr:"Afghanistan : e-visa pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Afghanistan: e-visa for Tunisian passports (Wikipedia, October 2026).",es:"Afganistán: e-visado para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"أفغانستان: تأشيرة إلكترونية لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 30 jours indiqué par notre source (indicatif).","Arrivée obligatoire par l'aéroport international de Kaboul.","Consultez les conseils aux voyageurs de votre pays avant de réserver.","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["Stay of 30 days according to our source (indicative).","You must arrive through Kabul international airport.","Check official travel advice before booking.","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Estancia de 30 días indicada por nuestra fuente (orientativo).","Llegada obligatoria por el aeropuerto internacional de Kabul.","Consulte las recomendaciones de viaje de su país antes de reservar.","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["مدة الإقامة 30 يومًا حسب مصدرنا (للاسترشاد).","يجب الوصول عبر مطار كابول الدولي.","راجع نصائح السفر الرسمية قبل الحجز.","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("bt","evisa",null,null,
  {fr:"Bhoutan",en:"Bhutan",es:"Bután",ar:"بوتان"},
  {fr:"Bhoutan : e-visa pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Bhutan: e-visa for Tunisian passports (Wikipedia, October 2026).",es:"Bután: e-visado para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"بوتان: تأشيرة إلكترونية لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 90 jours indiqué par notre source (indicatif).","Une taxe de développement durable est facturée par nuit : consultez le portail officiel.","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["Stay of 90 days according to our source (indicative).","A sustainable development fee is charged per night: check the official portal.","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Estancia de 90 días indicada por nuestra fuente (orientativo).","Se cobra una tasa de desarrollo sostenible por noche: consulte el portal oficial.","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["مدة الإقامة 90 يومًا حسب مصدرنا (للاسترشاد).","تُفرض رسوم تنمية مستدامة عن كل ليلة: راجع البوابة الرسمية.","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("kh","mixed","https://www.evisa.gov.kh","evisa.gov.kh",
  {fr:"Cambodge",en:"Cambodia",es:"Camboya",ar:"كمبوديا"},
  {fr:"Cambodge : e-visa ou visa à l'arrivée pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Cambodia: e-visa or visa on arrival for Tunisian passports (Wikipedia, October 2026).",es:"Camboya: e-visado o visado a la llegada para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"كمبوديا: تأشيرة إلكترونية أو تأشيرة عند الوصول لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 30 jours indiqué par notre source (indicatif)."],en:["Stay of 30 days according to our source (indicative)."],es:["Estancia de 30 días indicada por nuestra fuente (orientativo)."],ar:["مدة الإقامة 30 يومًا حسب مصدرنا (للاسترشاد)."]}),
 E("id","mixed","https://evisa.imigrasi.go.id","evisa.imigrasi.go.id",
  {fr:"Indonésie",en:"Indonesia",es:"Indonesia",ar:"إندونيسيا"},
  {fr:"Indonésie : e-visa ou visa à l'arrivée pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Indonesia: e-visa or visa on arrival for Tunisian passports (Wikipedia, October 2026).",es:"Indonesia: e-visado o visado a la llegada para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"إندونيسيا: تأشيرة إلكترونية أو تأشيرة عند الوصول لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 30 jours indiqué par notre source (indicatif).","Visa à l'arrivée en ligne (e-VOA) ou à l'aéroport."],en:["Stay of 30 days according to our source (indicative).","Online visa on arrival (e-VOA) or at the airport."],es:["Estancia de 30 días indicada por nuestra fuente (orientativo).","Visado a la llegada en línea (e-VOA) o en el aeropuerto."],ar:["مدة الإقامة 30 يومًا حسب مصدرنا (للاسترشاد).","تأشيرة عند الوصول عبر الإنترنت (e-VOA) أو في المطار."]}),
 E("iq","evisa",null,null,
  {fr:"Irak",en:"Iraq",es:"Irak",ar:"العراق"},
  {fr:"Irak : e-visa pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Iraq: e-visa for Tunisian passports (Wikipedia, October 2026).",es:"Irak: e-visado para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"العراق: تأشيرة إلكترونية لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 30 jours indiqué par notre source (indicatif).","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["Stay of 30 days according to our source (indicative).","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Estancia de 30 días indicada por nuestra fuente (orientativo).","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["مدة الإقامة 30 يومًا حسب مصدرنا (للاسترشاد).","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("kz","check","https://www.vmp.gov.kz","vmp.gov.kz",
  {fr:"Kazakhstan",en:"Kazakhstan",es:"Kazajistán",ar:"كازاخستان"},
  {fr:"Kazakhstan : une démarche en ligne semble exister pour les passeports tunisiens, mais ce statut est à confirmer (Wikipedia, octobre 2026).",en:"Kazakhstan: an online procedure seems to exist for Tunisian passports, but this status needs confirming (Wikipedia, October 2026).",es:"Kazajistán: parece existir un trámite en línea para los pasaportes tunecinos, pero ese estatus está por confirmar (Wikipedia, octubre de 2026).",ar:"كازاخستان: يبدو أن هناك إجراءً عبر الإنترنت لحاملي جواز السفر التونسي، لكن هذه الحالة تحتاج إلى تأكيد (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Selon notre source, un numéro d'invitation d'un hôte au Kazakhstan est demandé, et l'entrée se fait par les aéroports d'Astana ou d'Almaty."],en:["According to our source, an invitation number from a host in Kazakhstan is required, and entry is through Astana or Almaty airports."],es:["Según nuestra fuente, se pide un número de invitación de un anfitrión en Kazajistán, y la entrada se hace por los aeropuertos de Astaná o de Almaty."],ar:["حسب مصدرنا، يُطلب رقم دعوة من مضيف في كازاخستان، ويتم الدخول عبر مطاري أستانا أو ألماتي."]}),
 E("la","mixed","https://laoevisa.gov.la","laoevisa.gov.la",
  {fr:"Laos",en:"Laos",es:"Laos",ar:"لاوس"},
  {fr:"Laos : e-visa ou visa à l'arrivée pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Laos: e-visa or visa on arrival for Tunisian passports (Wikipedia, October 2026).",es:"Laos: e-visado o visado a la llegada para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"لاوس: تأشيرة إلكترونية أو تأشيرة عند الوصول لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 30 jours indiqué par notre source (indicatif).","Seuls certains postes-frontières acceptent l'e-visa."],en:["Stay of 30 days according to our source (indicative).","Only some border crossings accept the e-visa."],es:["Estancia de 30 días indicada por nuestra fuente (orientativo).","Solo algunos puestos fronterizos aceptan el e-visado."],ar:["مدة الإقامة 30 يومًا حسب مصدرنا (للاسترشاد).","تقبل بعض المنافذ الحدودية فقط التأشيرة الإلكترونية."]}),
 E("np","mixed","https://nepaliport.immigration.gov.np","nepaliport.immigration.gov.np",
  {fr:"Népal",en:"Nepal",es:"Nepal",ar:"نيبال"},
  {fr:"Népal : e-visa ou visa à l'arrivée pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Nepal: e-visa or visa on arrival for Tunisian passports (Wikipedia, October 2026).",es:"Nepal: e-visado o visado a la llegada para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"نيبال: تأشيرة إلكترونية أو تأشيرة عند الوصول لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 90 jours indiqué par notre source (indicatif).","Visa en ligne ou à l'arrivée."],en:["Stay of 90 days according to our source (indicative).","Online visa or visa on arrival."],es:["Estancia de 90 días indicada por nuestra fuente (orientativo).","Visado en línea o a la llegada."],ar:["مدة الإقامة 90 يومًا حسب مصدرنا (للاسترشاد).","تأشيرة عبر الإنترنت أو عند الوصول."]}),
 E("tj","evisa",null,null,
  {fr:"Tadjikistan",en:"Tajikistan",es:"Tayikistán",ar:"طاجيكستان"},
  {fr:"Tadjikistan : e-visa pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Tajikistan: e-visa for Tunisian passports (Wikipedia, October 2026).",es:"Tayikistán: e-visado para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"طاجيكستان: تأشيرة إلكترونية لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 60 jours indiqué par notre source (indicatif).","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["Stay of 60 days according to our source (indicative).","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Estancia de 60 días indicada por nuestra fuente (orientativo).","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["مدة الإقامة 60 يومًا حسب مصدرنا (للاسترشاد).","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("md","cond","https://evisa.gov.md","evisa.gov.md",
  {fr:"Moldavie",en:"Moldova",es:"Moldavia",ar:"مولدوفا"},
  {fr:"Moldavie : e-visa sous conditions pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Moldova: e-visa under conditions for Tunisian passports (Wikipedia, October 2026).",es:"Moldavia: e-visado con condiciones para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"مولدوفا: تأشيرة إلكترونية بشروط لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["E-visa réservée aux titulaires d'un visa ou d'un titre de séjour de l'Union européenne ou de Schengen."],en:["E-visa reserved for holders of a European Union or Schengen visa or residence permit."],es:["E-visado reservado a los titulares de un visado o de un permiso de residencia de la Unión Europea o de Schengen."],ar:["التأشيرة الإلكترونية مخصصة لأصحاب تأشيرة أو إقامة من الاتحاد الأوروبي أو شنغن."]}),
 E("rs","evisa",null,null,
  {fr:"Serbie",en:"Serbia",es:"Serbia",ar:"صربيا"},
  {fr:"Serbie : e-visa pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Serbia: e-visa for Tunisian passports (Wikipedia, October 2026).",es:"Serbia: e-visado para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"صربيا: تأشيرة إلكترونية لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 90 jours indiqué par notre source (indicatif).","Exemption possible avec certains visas à entrées multiples du Royaume-Uni, des États-Unis ou de l'EEE.","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["Stay of 90 days according to our source (indicative).","Exemption possible with certain multiple-entry visas from the UK, the US or the EEA.","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Estancia de 90 días indicada por nuestra fuente (orientativo).","Exención posible con ciertos visados de entradas múltiples del Reino Unido, de Estados Unidos o del EEE.","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["مدة الإقامة 90 يومًا حسب مصدرنا (للاسترشاد).","قد يُعفى أصحاب بعض تأشيرات الدخول المتعدد من المملكة المتحدة أو الولايات المتحدة أو المنطقة الاقتصادية الأوروبية.","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]}),
 E("pg","evisa",null,null,
  {fr:"Papouasie-Nouvelle-Guinée",en:"Papua New Guinea",es:"Papúa Nueva Guinea",ar:"بابوا غينيا الجديدة"},
  {fr:"Papouasie-Nouvelle-Guinée : e-visa pour les passeports tunisiens (Wikipedia, octobre 2026).",en:"Papua New Guinea: e-visa for Tunisian passports (Wikipedia, October 2026).",es:"Papúa Nueva Guinea: e-visado para los pasaportes tunecinos (Wikipedia, octubre de 2026).",ar:"بابوا غينيا الجديدة: تأشيرة إلكترونية لحاملي جواز السفر التونسي (ويكيبيديا، أكتوبر 2026)."},
  {fr:["Séjour de 60 jours indiqué par notre source (indicatif).","Demande en ligne dans la catégorie « Tourist – Own Itinerary ».","L'adresse officielle exacte n'est pas encore vérifiée dans notre liste : cherchez le portail d'un organisme du gouvernement (immigration ou affaires étrangères) et évitez les sites qui ne sont pas gouvernementaux."],en:["Stay of 60 days according to our source (indicative).","Apply online in the “Tourist – Own Itinerary” category.","The exact official address is not yet verified in our list: look for the portal of a government body (immigration or foreign affairs) and avoid non-government sites."],es:["Estancia de 60 días indicada por nuestra fuente (orientativo).","Solicitud en línea en la categoría «Tourist – Own Itinerary».","La dirección oficial exacta todavía no está verificada en nuestra lista: busque el portal de un organismo del gobierno (inmigración o asuntos exteriores) y evite los sitios que no sean gubernamentales."],ar:["مدة الإقامة 60 يومًا حسب مصدرنا (للاسترشاد).","يُقدَّم الطلب عبر الإنترنت ضمن فئة «Tourist – Own Itinerary».","لم يُتحقق بعد من العنوان الرسمي الدقيق في قائمتنا: ابحث عن بوابة جهة حكومية (الهجرة أو الخارجية) وتجنب المواقع غير الحكومية."]})
];
var EVT={
 fr:{cardTitle:"e-Visa",cardSub:"Visa électronique : choisissez un pays, voyez les règles et le lien officiel",
  listTitle:"Choisissez votre pays",listSub:"Voyez les règles de l'e-Visa et le portail officiel de chaque destination, classées par ordre alphabétique.",detailSub:"Règles, lien officiel et documents à préparer.",
  listWarn:"Liste établie d'après des sources publiques consultées les 20 et 30 octobre 2026. Les règles changent souvent : confirmez toujours sur le portail officiel avant de payer.",
  notListed:"Pas d'e-visa pour les passeports tunisiens selon nos sources : Arabie saoudite (la Tunisie ne figure pas dans la liste officielle des pays éligibles) et Égypte (visa consulaire).",
  type:{evisa:"e-Visa",eta:"ETA",mixed:"e-Visa / à l'arrivée",cond:"Sous conditions",check:"À confirmer"},
  confirmBox:"Statut à confirmer : les sources consultées ne sont pas d'accord pour les passeports tunisiens. Vérifiez sur le portail officiel avant de payer ou d'acheter un billet.",
  portalBtn:"Ouvrir le portail officiel",portalSearch:"Chercher le portail officiel",portalAddr:"Adresse officielle :",portalWarn:"Comparez cette adresse avec celle de la barre de votre navigateur : de faux sites imitent ces portails et facturent beaucoup plus cher.",
  notesTitle:"À savoir pour ce pays",prepTitle:"Avant de payer, préparez",prepSub:"Documents souvent demandés pour une e-visa. Chaque pays a sa liste : confirmez sur le portail.",
  prep:[["ev_pass","Passeport valide","Souvent 6 mois après la date d'arrivée, avec des pages vierges."],
   ["ev_scan","Scan couleur du passeport","Page d'identité, nette et sans reflet."],
   ["ev_photo","Photo d'identité numérique","Récente, fond clair, au format demandé par le portail."],
   ["ev_ticket","Billet retour ou de continuation","Prenez une réservation annulable tant que le visa n'est pas accordé."],
   ["ev_stay","Preuve d'hébergement","Réservation d'hôtel annulable ou invitation."],
   ["ev_funds","Preuve de moyens financiers","Relevés bancaires récents."],
   ["ev_ins","Assurance voyage ou santé","Exigée par certains pays, par exemple la Géorgie."],
   ["ev_card","Carte bancaire internationale et e-mail valide","Demandez à votre banque le plafond de paiement à l'étranger de votre carte."]],
  pitTitle:"Pièges à éviter",
  pits:["Utilisez uniquement le portail officiel. Les sites qui l'imitent facturent beaucoup plus cher.","Saisissez le nom, la date de naissance et le numéro de passeport exactement comme sur le passeport : une petite erreur peut faire refuser la demande.","N'achetez pas de billet non remboursable avant l'approbation. Une e-visa approuvée ne garantit pas l'entrée : le contrôle à la frontière décide.","Déposez la demande avec une marge de temps, et gardez l'approbation en PDF et imprimée."],
  srcNote:"Statuts d'après le Henley Passport Index 2026, des pages officielles et des sources publiques consultées les 20 et 30 octobre 2026. CheckMyVisa n'est pas un site officiel et ne dépose pas la demande à votre place."},
 en:{cardTitle:"e-Visa",cardSub:"Electronic visa: pick a country, see the rules and the official link",
  listTitle:"Choose your country",listSub:"See the e-visa rules and the official portal for each destination, in alphabetical order.",detailSub:"Rules, official link and documents to prepare.",
  listWarn:"List compiled from public sources checked on 20 and 30 October 2026. Rules change often: always confirm on the official portal before paying.",
  notListed:"No e-visa for Tunisian passports according to our sources: Saudi Arabia (Tunisia is not on the official eligible list) and Egypt (consular visa).",
  type:{evisa:"e-Visa",eta:"ETA",mixed:"e-Visa / on arrival",cond:"Conditional",check:"To confirm"},
  confirmBox:"Status to confirm: the sources we checked disagree for Tunisian passports. Verify on the official portal before paying or buying a ticket.",
  portalBtn:"Open the official portal",portalSearch:"Search for the official portal",portalAddr:"Official address:",portalWarn:"Compare this address with your browser bar: fake sites imitate these portals and charge far more.",
  notesTitle:"Good to know for this country",prepTitle:"Before you pay, get ready",prepSub:"Documents often asked for an e-visa. Each country has its own list: confirm on the portal.",
  prep:[["ev_pass","Valid passport","Often 6 months beyond the arrival date, with blank pages."],
   ["ev_scan","Colour scan of your passport","Photo page, sharp and glare-free."],
   ["ev_photo","Digital passport photo","Recent, light background, in the format the portal asks for."],
   ["ev_ticket","Return or onward ticket","Book a cancellable reservation until the visa is granted."],
   ["ev_stay","Proof of accommodation","Cancellable hotel booking or invitation."],
   ["ev_funds","Proof of funds","Recent bank statements."],
   ["ev_ins","Travel or health insurance","Required by some countries, for example Georgia."],
   ["ev_card","International bank card and a valid e-mail","Ask your bank for your card's limit for payments abroad."]],
  pitTitle:"Pitfalls to avoid",
  pits:["Use only the official portal. Sites that imitate it charge far more.","Enter your name, date of birth and passport number exactly as in your passport: a small error can get the application refused.","Do not buy a non-refundable ticket before approval. An approved e-visa does not guarantee entry: the border check decides.","Apply with time to spare, and keep the approval as a PDF and printed."],
  srcNote:"Statuses based on the Henley Passport Index 2026, official pages and public sources checked on 20 and 30 October 2026. CheckMyVisa is not an official website and does not file the application for you."},es:{cardTitle:"e-Visado",cardSub:"Visado electrónico: elija un país, consulte las normas y el enlace oficial",
  listTitle:"Elija su país",listSub:"Consulte las normas del e-visado y el portal oficial de cada destino, ordenados alfabéticamente.",detailSub:"Normas, enlace oficial y documentos que preparar.",
  listWarn:"Lista elaborada a partir de fuentes públicas consultadas el 20 y el 30 de octubre de 2026. Las normas cambian con frecuencia: confirme siempre en el portal oficial antes de pagar.",
  notListed:"No hay e-visado para los pasaportes tunecinos según nuestras fuentes: Arabia Saudí (Túnez no figura en la lista oficial de países elegibles) y Egipto (visado consular).",
  type:{evisa:"e-Visado",eta:"ETA",mixed:"e-Visado / a la llegada",cond:"Con condiciones",check:"Por confirmar"},
  confirmBox:"Estatus por confirmar: las fuentes consultadas no coinciden para los pasaportes tunecinos. Compruebe en el portal oficial antes de pagar o de comprar un billete.",
  portalBtn:"Abrir el portal oficial",portalSearch:"Buscar el portal oficial",portalAddr:"Dirección oficial:",portalWarn:"Compare esta dirección con la de la barra de su navegador: hay falsos sitios que imitan estos portales y cobran mucho más.",
  notesTitle:"Conviene saber para este país",prepTitle:"Antes de pagar, prepare",prepSub:"Documentos que se piden con frecuencia para un e-visado. Cada país tiene su lista: confírmela en el portal.",
  prep:[["ev_pass","Pasaporte válido","A menudo 6 meses después de la fecha de llegada, con páginas en blanco."],
   ["ev_scan","Escaneado en color del pasaporte","Página de identidad, nítida y sin reflejos."],
   ["ev_photo","Foto de carné digital","Reciente, fondo claro, en el formato que pide el portal."],
   ["ev_ticket","Billete de vuelta o de continuación","Haga una reserva cancelable mientras no se conceda el visado."],
   ["ev_stay","Prueba de alojamiento","Reserva de hotel cancelable o invitación."],
   ["ev_funds","Prueba de medios económicos","Extractos bancarios recientes."],
   ["ev_ins","Seguro de viaje o de salud","Lo exigen algunos países, por ejemplo Georgia."],
   ["ev_card","Tarjeta bancaria internacional y correo electrónico válido","Pregunte a su banco cuál es el límite de pago en el extranjero de su tarjeta."]],
  pitTitle:"Trampas que evitar",
  pits:["Utilice únicamente el portal oficial. Los sitios que lo imitan cobran mucho más.","Escriba el nombre, la fecha de nacimiento y el número de pasaporte exactamente como figuran en el pasaporte: un pequeño error puede hacer que se deniegue la solicitud.","No compre un billete no reembolsable antes de la aprobación. Un e-visado aprobado no garantiza la entrada: decide el control fronterizo.","Presente la solicitud con margen de tiempo y conserve la aprobación en PDF e impresa."],
  srcNote:"Estatus según el Henley Passport Index 2026, páginas oficiales y fuentes públicas consultadas el 20 y el 30 de octubre de 2026. CheckMyVisa no es un sitio oficial y no presenta la solicitud en su lugar."},
 ar:{cardTitle:"e-Visa",cardSub:"التأشيرة الإلكترونية: اختر دولة لتعرف الشروط والرابط الرسمي",
  listTitle:"اختر وجهتك",listSub:"اطّلع على شروط التأشيرة الإلكترونية والبوابة الرسمية لكل وجهة، بالترتيب الأبجدي.",detailSub:"الشروط والرابط الرسمي والوثائق التي يجب تحضيرها.",
  listWarn:"القائمة مبنية على مصادر عامة اطُّلع عليها في 20 و30 أكتوبر 2026. القواعد تتغير كثيرًا: تأكد دائمًا من البوابة الرسمية قبل الدفع.",
  notListed:"لا توجد تأشيرة إلكترونية لجوازات السفر التونسية حسب مصادرنا: السعودية (تونس ليست في القائمة الرسمية للدول المؤهلة) ومصر (تأشيرة قنصلية).",
  type:{evisa:"تأشيرة إلكترونية",eta:"إذن إلكتروني",mixed:"إلكترونية / عند الوصول",cond:"بشروط",check:"للتأكيد"},
  confirmBox:"الوضع يحتاج إلى تأكيد: المصادر التي راجعناها غير متفقة بخصوص جوازات السفر التونسية. تحقق من البوابة الرسمية قبل الدفع أو شراء تذكرة.",
  portalBtn:"افتح البوابة الرسمية",portalSearch:"ابحث عن البوابة الرسمية",portalAddr:"العنوان الرسمي:",portalWarn:"قارن هذا العنوان بشريط المتصفح: المواقع المزيفة تقلّد هذه البوابات وتأخذ مبالغ أكبر بكثير.",
  notesTitle:"ما يجب معرفته عن هذه الدولة",prepTitle:"قبل الدفع، جهّز",prepSub:"وثائق تُطلب غالبًا للتأشيرة الإلكترونية. لكل دولة قائمتها: تأكد من البوابة.",
  prep:[["ev_pass","جواز سفر ساري","غالبًا 6 أشهر بعد تاريخ الوصول مع صفحات فارغة."],
   ["ev_scan","مسح ملوّن لجواز السفر","صفحة البيانات واضحة وبدون انعكاس ضوء."],
   ["ev_photo","صورة شخصية رقمية","حديثة وخلفية فاتحة وبالمقاس الذي تطلبه البوابة."],
   ["ev_ticket","تذكرة عودة أو مواصلة","احجز حجزًا قابلًا للإلغاء إلى أن تُمنح التأشيرة."],
   ["ev_stay","إثبات الإقامة","حجز فندق قابل للإلغاء أو دعوة."],
   ["ev_funds","إثبات الموارد المالية","كشوف حساب بنكية حديثة."],
   ["ev_ins","تأمين السفر أو الصحة","تطلبه بعض الدول، مثل جورجيا."],
   ["ev_card","بطاقة بنكية دولية وبريد إلكتروني صالح","اسأل بنكك عن سقف الدفع بالخارج لبطاقتك."]],
  pitTitle:"أخطاء يجب تجنبها",
  pits:["استعمل البوابة الرسمية فقط. المواقع التي تقلّدها تأخذ مبالغ أكبر بكثير.","اكتب الاسم وتاريخ الميلاد ورقم الجواز تمامًا كما في جواز السفر: خطأ صغير قد يؤدي إلى رفض الطلب.","لا تشترِ تذكرة غير قابلة للاسترداد قبل الموافقة. التأشيرة الإلكترونية الموافَق عليها لا تضمن الدخول: المراقبة على الحدود هي التي تقرّر.","قدّم الطلب بوقت كافٍ، واحتفظ بالموافقة بصيغة PDF ومطبوعة."],
  srcNote:"الأوضاع مبنية على مؤشر هينلي لجوازات السفر 2026 وصفحات رسمية ومصادر عامة اطُّلع عليها في 20 و30 أكتوبر 2026. CheckMyVisa ليس موقعًا رسميًا ولا يقدّم الطلب بدلًا عنك."}
};
var EVICON='<span class="ev3d" aria-hidden="true"><svg viewBox="0 0 48 48"><defs><linearGradient id="evg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3e6"/><stop offset="1" stop-color="#bcd5ff"/></linearGradient><radialGradient id="evg2" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#7cc6ff"/><stop offset=".6" stop-color="#2f7de1"/><stop offset="1" stop-color="#1b4fa8"/></radialGradient></defs><rect x="6" y="5" width="30" height="38" rx="5" fill="#1e40af"/><rect x="8" y="3" width="30" height="38" rx="5" fill="url(#evg1)" stroke="#fff" stroke-width="1"/><circle cx="23" cy="19" r="10" fill="url(#evg2)"/><g class="evspin" fill="none" stroke="#fff" stroke-width="1.2" opacity=".85"><ellipse cx="23" cy="19" rx="4.2" ry="10"/><path d="M13 19h20M15 13h16M15 25h16"/></g><circle cx="20" cy="15.5" r="2.6" fill="#fff" opacity=".35"/><rect x="14" y="32" width="18" height="3" rx="1.5" fill="#1d4ed8"/><circle cx="37" cy="37" r="8" fill="#1f9d55" stroke="#fff" stroke-width="2"/><path d="M33.2 37l2.7 2.7 4.8-5.4" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
var EVARROW='<svg class="evarrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* Arabic alphabetical order ignores the article "ال" and treats hamza forms of alef as alef. */
function evKey(c,L){var n=c.n[L];if(L==="ar"){n=n.replace(/^ال(?=.)/,"").replace(/[\u0623\u0625\u0622]/g,"\u0627")}return n}
function evFind(id){var l=evList();for(var i=0;i<l.length;i++){if(l[i].id===id)return l[i]}return null}
function evEmoji(cc){return cc.replace(/./g,function(ch){return String.fromCodePoint(127397+ch.toUpperCase().charCodeAt(0))})}
function evFlag(cc){return flag(cc)}
/* ===== Outils : calculateur Schengen 90/180 (étape 11), FAQ (12), planning de dépôt + rappels .ics (13) ===== */
var TLS={
fr:{
 t11:"Calculateur Schengen 90/180",s11:"Combien de jours vous reste-t-il dans l'espace Schengen ?",
 t12:"Questions fréquentes",s12:"Réponses courtes, par pays de destination.",
 t13:"Planifier mon dépôt",s13:"Dates clés, délai de rendez-vous et rappels dans votre agenda.",
 c11:"Calculateur 90/180",d11:"Jours restants dans l'espace Schengen",c12:"Questions fréquentes",d12:"Réponses par pays",c13:"Planifier mon dépôt",d13:"Dates clés et rappels .ics",
 rule:"Règle : sur toute période de 180 jours glissants, 90 jours de séjour maximum (jours d'entrée et de sortie compris). Calcul indicatif : seul le garde-frontière fait foi. Vos dates restent sur cet appareil.",
 stays:"Mes séjours passés ou en cours",inL:"Entrée",outL:"Sortie",add:"Ajouter un séjour",del:"Supprimer ce séjour",plan:"Date d'entrée prévue",
 used:"Jours déjà utilisés sur les 180 derniers jours : {n}",left:"Jours restants à cette date : {n}",
 max:"Séjour maximal à partir du {d} : {n} jours. Sortie au plus tard le {e}.",
 none:"Aucun jour disponible à cette date. Prochaine entrée possible le {d} (séjour de {n} jours maximum).",
 over:"Attention : vos séjours dépassent 90 jours sur 180 (dépassement constaté le {d}).",
 bad:"Une date de sortie précède son entrée.",need:"Renseignez au moins la date d'entrée prévue.",
 faqC:"Pays de destination",faqG:"Général",
 trav:"Date de départ prévue",ctry:"Pays de destination",
 win:"Dépôt possible dès le {d} (6 mois avant le départ).",late:"Dernier jour conseillé pour déposer : {d} (15 jours avant le départ).",
 rdv:"Délai de rendez-vous constaté : environ {n} jours (mis à jour le {u}). Prenez rendez-vous au plus tard le {d}.",
 rdv0:"Délai de rendez-vous non renseigné pour ce pays. Consultez le site de {p}.",
 past:"La date de départ est trop proche ou passée : vérifiez les délais d'urgence.",
 ics:"Télécharger les rappels (.ics)",icsNote:"Les rappels s'ajoutent à votre agenda (téléphone, Google, Outlook). Il n'y a pas de notification envoyée par le site.",
 evOpen:"Ouverture possible des dépôts",evLate:"Dernier jour conseillé pour déposer",evRdv:"Prendre rendez-vous (visa {c})",evChk:"Vérifier les créneaux de rendez-vous ({c})",
 site:"Site officiel",back:"Retour"
},
en:{
 t11:"Schengen 90/180 calculator",s11:"How many days do you have left in the Schengen area?",
 t12:"Frequently asked questions",s12:"Short answers, by destination country.",
 t13:"Plan my application",s13:"Key dates, appointment delay and calendar reminders.",
 c11:"90/180 calculator",d11:"Days left in the Schengen area",c12:"FAQ",d12:"Answers by country",c13:"Plan my application",d13:"Key dates and .ics reminders",
 rule:"Rule: in any rolling 180-day period you may stay up to 90 days (entry and exit days count). Indicative only: the border officer's decision prevails. Your dates stay on this device.",
 stays:"My past or current stays",inL:"Entry",outL:"Exit",add:"Add a stay",del:"Remove this stay",plan:"Planned entry date",
 used:"Days already used in the last 180 days: {n}",left:"Days left on that date: {n}",
 max:"Maximum stay from {d}: {n} days. Leave by {e} at the latest.",
 none:"No day available on that date. Next possible entry: {d} (maximum stay {n} days).",
 over:"Warning: your stays exceed 90 days in 180 (overstay found on {d}).",
 bad:"An exit date is before its entry date.",need:"Enter at least the planned entry date.",
 faqC:"Destination country",faqG:"General",
 trav:"Planned departure date",ctry:"Destination country",
 win:"You can apply from {d} (6 months before departure).",late:"Last recommended day to apply: {d} (15 days before departure).",
 rdv:"Observed appointment delay: about {n} days (updated {u}). Book by {d} at the latest.",
 rdv0:"Appointment delay not available for this country. Check the {p} website.",
 past:"The departure date is too close or in the past: check urgent-processing options.",
 ics:"Download reminders (.ics)",icsNote:"Reminders are added to your calendar (phone, Google, Outlook). The site does not send notifications.",
 evOpen:"Applications may open",evLate:"Last recommended day to apply",evRdv:"Book appointment ({c} visa)",evChk:"Check appointment slots ({c})",
 site:"Official website",back:"Back"
},es:{
 t11:"Calculadora Schengen 90/180",s11:"Cuántos días le quedan en el espacio Schengen?",
 t12:"Preguntas frecuentes",s12:"Respuestas breves, por país de destino.",
 t13:"Planificar mi solicitud",s13:"Fechas clave, plazo de cita y recordatorios en su agenda.",
 c11:"Calculadora 90/180",d11:"Días restantes en el espacio Schengen",c12:"Preguntas frecuentes",d12:"Respuestas por país",c13:"Planificar mi solicitud",d13:"Fechas clave y recordatorios .ics",
 rule:"Regla: en cualquier período de 180 días consecutivos, 90 días de estancia como máximo (incluidos los días de entrada y de salida). Cálculo orientativo: solo el guardia fronterizo tiene valor oficial. Sus fechas permanecen en este dispositivo.",
 stays:"Mis estancias pasadas o en curso",inL:"Entrada",outL:"Salida",add:"Añadir una estancia",del:"Eliminar esta estancia",plan:"Fecha de entrada prevista",
 used:"Días ya utilizados en los últimos 180 días: {n}",left:"Días restantes en esa fecha: {n}",
 max:"Estancia máxima a partir del {d}: {n} días. Salida como muy tarde el {e}.",
 none:"Ningún día disponible en esa fecha. Próxima entrada posible el {d} (estancia de {n} días como máximo).",
 over:"Atención: sus estancias superan los 90 días en 180 (exceso constatado el {d}).",
 bad:"Una fecha de salida es anterior a su entrada.",need:"Indique al menos la fecha de entrada prevista.",
 faqC:"País de destino",faqG:"General",
 trav:"Fecha de salida prevista",ctry:"País de destino",
 win:"Presentación posible a partir del {d} (6 meses antes de la salida).",late:"Último día aconsejado para presentar la solicitud: {d} (15 días antes de la salida).",
 rdv:"Plazo de cita constatado: unos {n} días (actualizado el {u}). Pida cita como muy tarde el {d}.",
 rdv0:"Plazo de cita no indicado para este país. Consulte el sitio de {p}.",
 past:"La fecha de salida es demasiado próxima o ya ha pasado: compruebe los plazos de urgencia.",
 ics:"Descargar los recordatorios (.ics)",icsNote:"Los recordatorios se añaden a su agenda (teléfono, Google, Outlook). El sitio no envía ninguna notificación.",
 evOpen:"Apertura posible de las presentaciones",evLate:"Último día aconsejado para presentar la solicitud",evRdv:"Pedir cita (visado {c})",evChk:"Comprobar los huecos de cita ({c})",
 site:"Sitio oficial",back:"Volver"
},
ar:{
 t11:"حاسبة شنغن 90/180",s11:"كم يوماً بقي لك في فضاء شنغن؟",
 t12:"الأسئلة الشائعة",s12:"إجابات قصيرة حسب بلد الوجهة.",
 t13:"خطّط لتقديم ملفك",s13:"التواريخ المهمة وأجل الموعد وتذكيرات في تقويمك.",
 c11:"حاسبة 90/180",d11:"الأيام المتبقية في فضاء شنغن",c12:"الأسئلة الشائعة",d12:"إجابات حسب البلد",c13:"خطّط لتقديم ملفك",d13:"تواريخ مهمة وتذكيرات .ics",
 rule:"القاعدة: خلال أي فترة 180 يوماً متحركة يمكنك الإقامة 90 يوماً كحد أقصى (يُحتسب يوما الدخول والخروج). الحساب إرشادي فقط والقرار لعون الحدود. تبقى تواريخك على هذا الجهاز.",
 stays:"إقاماتي السابقة أو الحالية",inL:"الدخول",outL:"الخروج",add:"إضافة إقامة",del:"حذف هذه الإقامة",plan:"تاريخ الدخول المتوقع",
 used:"الأيام المستعملة خلال آخر 180 يوماً: {n}",left:"الأيام المتبقية في هذا التاريخ: {n}",
 max:"أقصى مدة إقامة ابتداءً من {d}: {n} يوماً. المغادرة في {e} على الأكثر.",
 none:"لا توجد أيام متاحة في هذا التاريخ. أقرب دخول ممكن: {d} (أقصى إقامة {n} يوماً).",
 over:"تنبيه: إقاماتك تتجاوز 90 يوماً خلال 180 يوماً (تجاوز بتاريخ {d}).",
 bad:"تاريخ خروج يسبق تاريخ دخوله.",need:"أدخل على الأقل تاريخ الدخول المتوقع.",
 faqC:"بلد الوجهة",faqG:"عام",
 trav:"تاريخ السفر المتوقع",ctry:"بلد الوجهة",
 win:"يمكنك التقديم ابتداءً من {d} (6 أشهر قبل السفر).",late:"آخر يوم مُوصى به للتقديم: {d} (15 يوماً قبل السفر).",
 rdv:"أجل الموعد المُلاحَظ: حوالي {n} يوماً (آخر تحديث {u}). احجز في {d} على الأكثر.",
 rdv0:"أجل الموعد غير متوفر لهذا البلد. راجع موقع {p}.",
 past:"تاريخ السفر قريب جداً أو انقضى: راجع خيارات المعالجة المستعجلة.",
 ics:"تنزيل التذكيرات (.ics)",icsNote:"تُضاف التذكيرات إلى تقويمك (الهاتف، Google، Outlook). الموقع لا يرسل إشعارات.",
 evOpen:"بداية إمكانية إيداع الملف",evLate:"آخر يوم مُوصى به للإيداع",evRdv:"حجز موعد (تأشيرة {c})",evChk:"تفقّد مواعيد متاحة ({c})",
 site:"الموقع الرسمي",back:"رجوع"
}};
var FAQG={
fr:[["Quand déposer ma demande ?","Au plus tôt 6 mois avant le départ et idéalement au moins 15 jours avant. Ajoutez le délai d'attente du rendez-vous."],
 ["Où déposer mon dossier ?","Dans le pays qui est votre destination principale (séjour le plus long) ou, à durée égale, le premier pays d'entrée. Le dépôt se fait auprès du consulat ou de son prestataire."],
 ["Quel est le délai de traitement ?","En règle générale jusqu'à 15 jours calendaires, pouvant aller jusqu'à 45 jours dans certains cas. Ne réservez rien de non remboursable avant la décision."],
 ["Quels sont les frais ?","Le tarif consulaire Schengen est de 90 € pour un adulte, 45 € pour un enfant de 6 à 11 ans, gratuit en dessous de 6 ans. Le prestataire ajoute ses propres frais de service."],
 ["Quelle assurance voyage ?","Une assurance couvrant au minimum 30 000 € de frais médicaux et de rapatriement, valable dans tout l'espace Schengen pour toute la durée du séjour."],
 ["Quelles conditions pour le passeport ?","Valable au moins 3 mois après la date de sortie prévue, délivré depuis moins de 10 ans, avec au moins 2 pages vierges."],
 ["Que faire en cas de refus ?","Lisez les motifs sur la lettre de refus. Un recours est possible avec un délai souvent de 15 à 30 jours selon le pays : respectez la date indiquée sur votre lettre."]],
en:[["When should I apply?","No earlier than 6 months before departure, ideally at least 15 days before. Add the appointment waiting time."],
 ["Where do I apply?","In the country that is your main destination (longest stay) or, if equal, your first country of entry. Applications go through the consulate or its service provider."],
 ["How long does processing take?","Usually up to 15 calendar days, up to 45 days in some cases. Do not book anything non-refundable before the decision."],
 ["What are the fees?","The Schengen consular fee is €90 for adults, €45 for children aged 6 to 11, free under 6. The service provider adds its own service fee."],
 ["Which travel insurance?","Cover of at least €30,000 for medical costs and repatriation, valid across the Schengen area for the whole stay."],
 ["Passport requirements?","Valid at least 3 months after your planned exit date, issued within the last 10 years, with at least 2 blank pages."],
 ["What if I am refused?","Read the reasons on the refusal letter. An appeal is possible, often within 15 to 30 days depending on the country: follow the date on your letter."]],es:[["Cuándo presentar mi solicitud?","Como pronto 6 meses antes de la salida y, idealmente, al menos 15 días antes. Añada el plazo de espera de la cita."],
 ["Dónde presentar mi expediente?","En el país que sea su destino principal (estancia más larga) o, a igual duración, el primer país de entrada. La presentación se hace ante el consulado o su proveedor."],
 ["Cuál es el plazo de tramitación?","Por regla general hasta 15 días naturales, pudiendo llegar a 45 días en algunos casos. No reserve nada no reembolsable antes de la decisión."],
 ["Cuáles son las tasas?","La tasa consular Schengen es de 90 € para un adulto, 45 € para un niño de 6 a 11 años y gratuita por debajo de 6 años. El proveedor añade sus propios gastos de servicio."],
 ["Qué seguro de viaje?","Un seguro que cubra como mínimo 30 000 € de gastos médicos y de repatriación, válido en todo el espacio Schengen durante toda la estancia."],
 ["Qué condiciones debe cumplir el pasaporte?","Válido al menos 3 meses después de la fecha de salida prevista, expedido hace menos de 10 años, con al menos 2 páginas en blanco."],
 ["Qué hacer en caso de denegación?","Lea los motivos en la carta de denegación. Cabe un recurso, con un plazo que suele ser de 15 a 30 días según el país: respete la fecha indicada en su carta."]],
ar:[["متى أقدّم طلبي؟","قبل السفر بستة أشهر كحد أقصى، والأفضل 15 يوماً على الأقل. أضف مدة انتظار الموعد."],
 ["أين أقدّم ملفي؟","في بلد وجهتك الرئيسية (أطول إقامة) أو عند التساوي أول بلد تدخله. يتم الإيداع لدى القنصلية أو مزوّد الخدمة."],
 ["كم تستغرق المعالجة؟","عادة حتى 15 يوماً، وقد تصل إلى 45 يوماً في بعض الحالات. لا تحجز شيئاً غير قابل للاسترجاع قبل القرار."],
 ["ما هي الرسوم؟","رسوم شنغن القنصلية 90 أورو للبالغ، 45 أورو للطفل من 6 إلى 11 سنة، ومجانية دون 6 سنوات. ويضيف مزوّد الخدمة رسوم خدمته."],
 ["أي تأمين سفر؟","تأمين لا يقل عن 30 000 أورو للمصاريف الطبية والإعادة إلى الوطن، صالح في كامل فضاء شنغن طوال الإقامة."],
 ["شروط جواز السفر؟","صالح 3 أشهر على الأقل بعد تاريخ الخروج المتوقع، صادر منذ أقل من 10 سنوات، وبه صفحتان فارغتان على الأقل."],
 ["ماذا لو رُفض طلبي؟","اقرأ أسباب الرفض في الرسالة. الطعن ممكن وغالباً خلال 15 إلى 30 يوماً حسب البلد: التزم بالتاريخ المذكور في رسالتك."]]
};
var SCH={trips:[],plan:"",loaded:false},PLN={trav:"",c:"",rdv:null,rdvTried:false};
var SCH_KEY="sch-trips-v1";
function schLoad(){if(SCH.loaded)return;SCH.loaded=true;try{var a=JSON.parse(localStorage.getItem(SCH_KEY)||"[]");if(Array.isArray(a))SCH.trips=a.filter(function(x){return x&&typeof x.a==="string"&&typeof x.b==="string"}).slice(0,40).map(function(x){return{a:isoOk(x.a)?x.a:"",b:isoOk(x.b)?x.b:""}})}catch(e){}if(!SCH.trips.length)SCH.trips=[{a:"",b:""}];SCH.plan=today()}
function schSave(){try{localStorage.setItem(SCH_KEY,JSON.stringify(SCH.trips))}catch(e){}}
function isoOk(v){if(!/^\d{4}-\d{2}-\d{2}$/.test(v||""))return false;var d=new Date(v+"T00:00:00Z");return !isNaN(d.getTime())&&d.toISOString().slice(0,10)===v}
function dnum(v){return Math.round(Date.parse(v+"T00:00:00Z")/864e5)}
function dstr(n){return new Date(n*864e5).toISOString().slice(0,10)}
function tFill(s,o){return s.replace(/\{(\w+)\}/g,function(m,k){return o[k]!=null?o[k]:m})}
function schCalc(){
  var L=TLS[S.lang],days={},bad=false,i,t,d;
  SCH.trips.forEach(function(x){if(x.a&&x.b&&isoOk(x.a)&&isoOk(x.b)){var a=dnum(x.a),b=dnum(x.b);if(b<a){bad=true;return}if(b-a>3650)return;for(d=a;d<=b;d++)days[d]=1}else if((x.a&&!x.b)||(!x.a&&x.b)){}});
  function cnt(e){var c=0,k;for(k=e-179;k<=e;k++)if(days[k])c++;return c}
  var over=null,keys=Object.keys(days).map(Number).sort(function(a,b){return a-b});
  for(i=0;i<keys.length;i++){if(cnt(keys[i])>90){over=keys[i];break}}
  if(!SCH.plan||!isoOk(SCH.plan))return{bad:bad,over:over,need:true};
  var E=dnum(SCH.plan),used=cnt(E-1);
  function maxFrom(e){var k,n=0,c;var add={};for(k=0;k<181;k++){var day=e+k;add[day]=1;c=0;var j;for(j=day-179;j<=day;j++)if(days[j]||add[j])c++;if(c>90)break;n++}return n}
  var m=maxFrom(E),r={bad:bad,over:over,used:used,left:Math.max(0,90-used),max:m};
  if(m>0)r.exit=dstr(E+m-1);else{for(i=1;i<=400;i++){var mm=maxFrom(E+i);if(mm>0){r.next=dstr(E+i);r.nextMax=mm;break}}}
  return r;
}
function schHtml(L){
  schLoad();var r=schCalc(),h='<div class="panel tool"><p class="ag-note">'+esc(L.rule)+'</p>';
  h+='<div class="q-label" id="sc-h">'+esc(L.stays)+'</div><div role="group" aria-labelledby="sc-h" class="sc-list">';
  SCH.trips.forEach(function(x,i){
    h+='<div class="sc-row"><label>'+esc(L.inL)+'<input type="date" class="sel" data-sc="a" data-i="'+i+'" value="'+escA(x.a)+'"></label><label>'+esc(L.outL)+'<input type="date" class="sel" data-sc="b" data-i="'+i+'" value="'+escA(x.b)+'"></label>'
     +'<button type="button" class="reset" data-sc-del="'+i+'" aria-label="'+escA(L.del)+'">\u2715</button></div>'});
  h+='</div><button type="button" class="reset" data-sc-add="1">+ '+esc(L.add)+'</button>';
  h+='<label class="sc-plan">'+esc(L.plan)+'<input type="date" class="sel" id="sc-plan" value="'+escA(SCH.plan)+'"></label>';
  h+='<div id="sc-res" class="sc-res" role="status" aria-live="polite">'+schResHtml(L,r)+'</div></div>';
  return h;
}
function schResHtml(L,r){
  var h="";
  if(r.bad)h+='<p class="i-warn">\u26A0 '+esc(L.bad)+'</p>';
  if(r.over!=null)h+='<p class="i-warn">\u26A0 '+esc(tFill(L.over,{d:fmtD(dstr(r.over))}))+'</p>';
  if(r.need)return h+'<p class="ag-note">'+esc(L.need)+'</p>';
  var pct=Math.min(100,Math.round(r.used/90*100));
  h+='<div class="bar'+(r.left===0?"":" done")+'" role="progressbar" aria-valuemin="0" aria-valuemax="90" aria-valuenow="'+Math.min(90,r.used)+'" aria-label="'+escA(tFill(L.used,{n:r.used}))+'"><i style="width:'+pct+'%"></i></div>';
  h+='<p><b><bdi dir="ltr">'+esc(tFill(L.used,{n:r.used}))+'</bdi></b></p><p><b>'+esc(tFill(L.left,{n:r.left}))+'</b></p>';
  if(r.max>0)h+='<p class="sc-ok">\u2713 '+esc(tFill(L.max,{d:fmtD(SCH.plan),n:r.max,e:fmtD(r.exit)}))+'</p>';
  else h+='<p class="i-warn">\u26A0 '+esc(r.next?tFill(L.none,{d:fmtD(r.next),n:r.nextMax}):L.none.split(".")[0]+".")+'</p>';
  return h;
}
function faqHtml(L){
  var id=PLN.c||(curC().ready?curC().id:"fr"),G=FAQG[S.lang],h='<div class="panel tool"><label class="q-label" for="faq-c">'+esc(L.faqC)+'</label><select class="sel" id="faq-c">';
  COUNTRIES.filter(function(c){return c.ready}).forEach(function(c){h+='<option value="'+c.id+'"'+(c.id===id?' selected':'')+'>'+esc(nm(c))+'</option>'});
  h+='</select>';
  var p=id==="fr"?{prov:"France-Visas / TLScontact",site:"https://france-visas.gouv.fr/tunisie"}:(PROF[id]||null);
  var items=G.slice();
  if(p){var q={fr:["Où et comment déposer pour ce pays ?","Via "+p.prov+". Consultez toujours le site officiel pour la liste à jour des pièces et des tarifs."],en:["Where and how do I apply for this country?","Through "+p.prov+". Always check the official website for the current document list and fees."],es:["¿Dónde y cómo presentar la solicitud para este país?","A través de "+p.prov+". Consulte siempre en el sitio oficial la lista actualizada de documentos y tasas."],ar:["أين وكيف أقدّم لهذا البلد؟","عبر "+p.prov+". راجع دائماً الموقع الرسمي للقائمة والرسوم المحدّثة."]}[S.lang];items.unshift(q)}
  h+='<div class="faq">';
  items.forEach(function(x,i){h+='<details class="lt"><summary>'+esc(x[0])+'</summary><p>'+esc(x[1])+'</p></details>'});
  h+='</div>';
  if(p&&p.site)h+='<p><a href="'+escA(p.site)+'" target="_blank" rel="noopener noreferrer">'+esc(L.site)+' \u2197</a></p>';
  return h+'</div>';
}
function rdvLoad(){if(PLN.rdvTried)return;PLN.rdvTried=true;try{var c=new AbortController(),tm=setTimeout(function(){c.abort()},6000);fetch("rdv.json",{signal:c.signal,cache:"no-cache"}).then(function(r){return r.ok?r.json():null}).then(function(j){clearTimeout(tm);if(j&&typeof j==="object"&&j.items&&typeof j.items==="object"){PLN.rdv=j;if(S.step===13)planRes()}}).catch(function(){})}catch(e){}}
function planData(){
  var L=TLS[S.lang],id=PLN.c||(curC().ready?curC().id:"fr");
  if(!PLN.trav||!isoOk(PLN.trav))return null;
  var T=dnum(PLN.trav),o={id:id,T:T,open:dstr(T-183),late:dstr(T-15),past:T-dnum(today())<15};
  var it=PLN.rdv&&PLN.rdv.items&&PLN.rdv.items[id];
  if(it&&typeof it.days==="number"&&it.days>=0&&it.days<400){o.days=Math.round(it.days);o.upd=String(PLN.rdv.updated||"").slice(0,10);o.book=dstr(T-15-o.days)}
  return o;
}
function planRes(){var el=$("plan-res");if(el)el.innerHTML=planResHtml(TLS[S.lang])}
function planResHtml(L){
  var o=planData();if(!o)return '<p class="ag-note">'+esc({fr:"Renseignez votre date de départ prévue.",en:"Enter your planned departure date.",es:"Indique su fecha de salida prevista.",ar:"أدخل تاريخ السفر المتوقع."}[S.lang])+'</p>';
  var c=COUNTRIES.filter(function(x){return x.id===o.id})[0],p=o.id==="fr"?{prov:"TLScontact"}:(PROF[o.id]||{prov:"?"}),h="";
  h+='<p>'+esc(tFill(L.win,{d:fmtD(o.open)}))+'</p><p>'+esc(tFill(L.late,{d:fmtD(o.late)}))+'</p>';
  if(o.days!=null)h+='<p><b>'+esc(tFill(L.rdv,{n:o.days,u:fmtD(o.upd),d:fmtD(o.book)}))+'</b></p>';else h+='<p class="ag-note">'+esc(tFill(L.rdv0,{p:p.prov}))+'</p>';
  if(o.past)h+='<p class="i-warn">\u26A0 '+esc(L.past)+'</p>';
  h+='<button type="button" class="pay" data-ics="1">'+esc(L.ics)+'</button><p class="ag-note">'+esc(L.icsNote)+'</p>';
  return h;
}
function planHtml(L){
  rdvLoad();var id=PLN.c||(curC().ready?curC().id:"fr");
  var h='<div class="panel tool"><label class="q-label" for="pl-c">'+esc(L.ctry)+'</label><select class="sel" id="pl-c">';
  COUNTRIES.filter(function(c){return c.ready}).forEach(function(c){h+='<option value="'+c.id+'"'+(c.id===id?' selected':'')+'>'+esc(nm(c))+'</option>'});
  h+='</select><label class="q-label" for="pl-t">'+esc(L.trav)+'</label><input type="date" class="sel" id="pl-t" value="'+escA(PLN.trav)+'" min="'+today()+'">';
  h+='<div id="plan-res" class="sc-res" role="status" aria-live="polite">'+planResHtml(L)+'</div></div>';
  return h;
}
function toolsHtml(t){var L=TLS[S.lang];return S.step===11?schHtml(L):S.step===12?faqHtml(L):planHtml(L)}
var TICON={11:'<path d="M5 4h14v16H5z M8 8h8 M8 12h3 M13 12h3 M8 16h3 M13 16h3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',12:'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9.5 9.5a2.5 2.5 0 115 0c0 1.6-2.5 2-2.5 3.5M12 17h.01" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',13:'<rect x="4" y="5" width="16" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 3v4M16 3v4M4 10h16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'};
function toolsCardsHtml(){var L=TLS[S.lang],h='<div class="toolcards">';[11,12,13].forEach(function(n){h+='<button type="button" class="evcard toolcard" data-tool="'+n+'"><span class="evico"><svg viewBox="0 0 24 24" aria-hidden="true">'+TICON[n]+'</svg></span><span class="evtxt"><b>'+L["c"+n]+'</b><span>'+L["d"+n]+'</span></span>'+EVARROW+'</button>'});return h+'</div>'}
function icsEsc(s){return String(s).replace(/\\/g,"\\\\").replace(/;/g,"\;").replace(/,/g,"\\,").replace(/\r?\n/g,"\\n")}
function icsDl(){
  var o=planData();if(!o)return;var L=TLS[S.lang],c=COUNTRIES.filter(function(x){return x.id===o.id})[0],cn=nm(c),stamp=new Date().toISOString().replace(/[-:]/g,"").slice(0,15)+"Z";
  var ev=[[o.open,L.evOpen,0],[o.late,L.evLate,1]];
  if(o.days!=null)ev.push([o.book,tFill(L.evRdv,{c:cn}),2]);
  var out=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//CheckMyVisa//FR","CALSCALE:GREGORIAN"];
  ev.forEach(function(e,i){
    var d=e[0].replace(/-/g,""),nx=dstr(dnum(e[0])+1).replace(/-/g,"");
    out.push("BEGIN:VEVENT","UID:vc-"+o.id+"-"+d+"-"+i+"@checkmyvisa.org","DTSTAMP:"+stamp,"DTSTART;VALUE=DATE:"+d,"DTEND;VALUE=DATE:"+nx,"SUMMARY:"+icsEsc("CheckMyVisa - "+e[1]),
      "BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:"+icsEsc(e[1]),"TRIGGER:PT9H","END:VALARM","END:VEVENT")});
  var s=Math.max(dnum(today())+1,dnum(o.late)-13),e2=dnum(o.late);
  if(e2>=dnum(today())){var cnt=Math.min(30,Math.max(1,e2-s+1));
    out.push("BEGIN:VEVENT","UID:vc-"+o.id+"-chk@checkmyvisa.org","DTSTAMP:"+stamp,"DTSTART;VALUE=DATE:"+dstr(s).replace(/-/g,""),"DTEND;VALUE=DATE:"+dstr(s+1).replace(/-/g,""),"RRULE:FREQ=DAILY;COUNT="+cnt,"SUMMARY:"+icsEsc("CheckMyVisa - "+tFill(L.evChk,{c:cn})),
      "BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:"+icsEsc(tFill(L.evChk,{c:cn})),"TRIGGER:PT9H","END:VALARM","END:VEVENT")}
  out.push("END:VCALENDAR");
  var blob=new Blob([out.join("\r\n")+"\r\n"],{type:"text/calendar;charset=utf-8"}),a=document.createElement("a");
  a.href=URL.createObjectURL(blob);a.download="visa-rappels-"+o.id+".ics";document.body.appendChild(a);a.click();
  setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1000);
}
document.addEventListener("click",function(e){
  var t=e.target.closest&&e.target.closest("[data-tool]");
  if(t){S.step=+t.dataset.tool;save();render();window.scrollTo(0,0);try{$("h1").focus({preventScroll:true})}catch(x){}return}
  if(S.step<11)return;
  if(e.target.closest("[data-ics]")){icsDl();return}
  if(e.target.closest("[data-sc-add]")){if(SCH.trips.length<40){SCH.trips.push({a:"",b:""});schSave();render();var ins=document.querySelectorAll('[data-sc="a"]');if(ins.length)ins[ins.length-1].focus()}return}
  var d=e.target.closest("[data-sc-del]");
  if(d){SCH.trips.splice(+d.dataset.scDel,1);if(!SCH.trips.length)SCH.trips=[{a:"",b:""}];schSave();render();return}
});
document.addEventListener("input",function(e){
  var el=e.target;if(S.step<11||!el.dataset)return;
  if(el.dataset.sc){var i=+el.dataset.i;if(SCH.trips[i]){SCH.trips[i][el.dataset.sc]=isoOk(el.value)?el.value:"";schSave();var r=$("sc-res");if(r)r.innerHTML=schResHtml(TLS[S.lang],schCalc())}return}
  if(el.id==="sc-plan"){SCH.plan=isoOk(el.value)?el.value:"";var r2=$("sc-res");if(r2)r2.innerHTML=schResHtml(TLS[S.lang],schCalc());return}
  if(el.id==="pl-t"){PLN.trav=isoOk(el.value)?el.value:"";planRes();return}
});
document.addEventListener("change",function(e){
  var el=e.target;if(S.step<11)return;
  if(el.id==="faq-c"||el.id==="pl-c"){PLN.c=el.value;render();var n=$(el.id);if(n)n.focus()}
});


/* ===== Générateur de lettre sur mesure (IA, via le Worker /letter, réservé au pack) ===== */
var LETTER_URL="https://visa-proxy.rabehfly.workers.dev/letter";
var AIS={f:{language:"fr",purpose:"tourism",profile:"employee",country:"",dateFrom:"",dateTo:"",job:"",income:"",budget:"",lodging:"",ties:"",notes:""},busy:false,err:"",res:""};
var AIX={
fr:{title:"Lettre de motivation sur mesure (IA)",intro:"Renseignez votre situation : l'IA rédige un brouillon que vous relisez et corrigez. Ne saisissez jamais de numéro de passeport. Votre texte est envoyé à un service d'intelligence artificielle tiers pour écrire la lettre ; notre serveur ne le conserve pas.",
 lang:"Langue de la lettre",purpose:"Motif du voyage",prof:"Votre situation",country:"Pays de destination",from:"Départ prévu",to:"Retour prévu",job:"Profession et employeur / établissement",income:"Revenu mensuel (ex. 1800 dinars)",budget:"Budget du séjour (ex. 1500 euros)",lodging:"Hébergement (hôtel, chez un proche…)",ties:"Attaches dans votre pays de résidence (famille, logement, travail…)",notes:"Précisions utiles (facultatif)",go:"Générer la lettre",busy:"Rédaction en cours…",
 reqErr:"Renseignez la situation, le pays et des dates valides (retour après le départ).",auth:"Votre accès a expiré. Saisissez un nouveau code.",rate:"Limite du jour atteinte. Réessayez demain.",fail:"La génération a échoué. Réessayez dans un instant.",resT:"Votre lettre (brouillon IA)",warn:"Brouillon : vérifiez chaque fait, complétez les [crochets] et signez vous-même.",
 purposes:{tourism:"Tourisme",family:"Visite familiale ou amicale",business:"Affaires",medical:"Soins médicaux"},profs:{employee:"Salarié(e)",self:"Indépendant(e)",student:"Étudiant(e)",retired:"Retraité(e)",other:"Autre"},copy:"Copier",pdf:"Enregistrer en PDF"},
en:{title:"Tailor-made cover letter (AI)",intro:"Describe your situation: the AI writes a draft that you review and correct. Never enter a passport number. Your text is sent to a third-party artificial intelligence service to write the letter; our server does not keep it.",
 lang:"Letter language",purpose:"Purpose of travel",prof:"Your situation",country:"Destination country",from:"Planned departure",to:"Planned return",job:"Job and employer / school",income:"Monthly income (e.g. 1800 dinars)",budget:"Trip budget (e.g. 1500 euros)",lodging:"Accommodation (hotel, with a relative…)",ties:"Ties to your home country (family, home, work…)",notes:"Useful details (optional)",go:"Generate the letter",busy:"Writing…",
 reqErr:"Fill in your situation, the country and valid dates (return after departure).",auth:"Your access has expired. Enter a new code.",rate:"Daily limit reached. Try again tomorrow.",fail:"Generation failed. Try again shortly.",resT:"Your letter (AI draft)",warn:"Draft: check every fact, fill in the [brackets] and sign it yourself.",
 purposes:{tourism:"Tourism",family:"Family or friends visit",business:"Business",medical:"Medical care"},profs:{employee:"Employee",self:"Self-employed",student:"Student",retired:"Retired",other:"Other"},copy:"Copy",pdf:"Save as PDF"},es:{title:"Carta de motivación a medida (IA)",intro:"Indique su situación: la IA redacta un borrador que usted relee y corrige. No escriba nunca un número de pasaporte. Su texto se envía a un servicio de inteligencia artificial de terceros para redactar la carta; nuestro servidor no lo conserva.",
 lang:"Idioma de la carta",purpose:"Motivo del viaje",prof:"Su situación",country:"País de destino",from:"Salida prevista",to:"Regreso previsto",job:"Profesión y empleador / centro de estudios",income:"Ingresos mensuales (p. ej., 1800 dinares)",budget:"Presupuesto de la estancia (p. ej., 1500 euros)",lodging:"Alojamiento (hotel, en casa de un allegado…)",ties:"Vínculos en su país de residencia (familia, vivienda, trabajo…)",notes:"Detalles útiles (opcional)",go:"Generar la carta",busy:"Redacción en curso…",
 reqErr:"Indique la situación, el país y fechas válidas (regreso posterior a la salida).",auth:"Su acceso ha caducado. Introduzca un código nuevo.",rate:"Límite diario alcanzado. Inténtelo de nuevo mañana.",fail:"La generación ha fallado. Inténtelo de nuevo en un momento.",resT:"Su carta (borrador de IA)",warn:"Borrador: compruebe cada dato, complete lo que está entre [corchetes] y firme usted mismo.",
 purposes:{tourism:"Turismo",family:"Visita familiar o de amistad",business:"Negocios",medical:"Atención médica"},profs:{employee:"Asalariado/a",self:"Autónomo/a",student:"Estudiante",retired:"Jubilado/a",other:"Otro"},copy:"Copiar",pdf:"Guardar en PDF"},
ar:{title:"رسالة تحفيز مخصّصة (ذكاء اصطناعي)",intro:"صف وضعيتك: يكتب الذكاء الاصطناعي مسودة تراجعها وتصحّحها. لا تدخل أبداً رقم جواز السفر. يُرسل نصك إلى خدمة ذكاء اصطناعي تابعة لطرف ثالث لكتابة الرسالة ولا يحتفظ به خادمنا.",
 lang:"لغة الرسالة",purpose:"سبب السفر",prof:"وضعيتك",country:"بلد الوجهة",from:"تاريخ السفر المتوقع",to:"تاريخ العودة المتوقع",job:"المهنة والمؤجّر / المؤسسة",income:"الدخل الشهري (مثال: 1800 دينار)",budget:"ميزانية الرحلة (مثال: 1500 أورو)",lodging:"الإقامة (فندق، عند قريب…)",ties:"الروابط في بلد إقامتك (عائلة، سكن، عمل…)",notes:"تفاصيل مفيدة (اختياري)",go:"إنشاء الرسالة",busy:"جارٍ الكتابة…",
 reqErr:"أدخل وضعيتك والبلد وتواريخ صحيحة (العودة بعد السفر).",auth:"انتهت صلاحية وصولك. أدخل رمزاً جديداً.",rate:"بلغتَ الحد اليومي. أعد المحاولة غداً.",fail:"فشل الإنشاء. أعد المحاولة بعد قليل.",resT:"رسالتك (مسودة بالذكاء الاصطناعي)",warn:"مسودة: تحقق من كل معلومة وأكمل ما بين [الأقواس] ووقّع بنفسك.",
 purposes:{tourism:"سياحة",family:"زيارة عائلية أو أصدقاء",business:"أعمال",medical:"علاج طبي"},profs:{employee:"موظف",self:"عمل حر",student:"طالب",retired:"متقاعد",other:"آخر"},copy:"نسخ",pdf:"حفظ بصيغة PDF"}};
function aiOpts(o,v){return Object.keys(o).map(function(k){return '<option value="'+k+'"'+(k===v?' selected':'')+'>'+esc(o[k])+'</option>'}).join("")}
function aiResHtml(){
  var X=AIX[S.lang],h="";
  if(AIS.err)h+='<p class="ag-err" role="alert">'+esc(AIS.err)+'</p>';
  if(AIS.busy)h+='<p class="rf-sub" role="status">'+esc(X.busy)+'</p>';
  if(AIS.res)h+='<p class="rf-sub">'+esc(X.warn)+'</p><details class="lt" open><summary>'+esc(X.resT)+'</summary><div class="lt-body"><pre class="letter" id="pk-ai">'+esc(AIS.res)+'</pre><button type="button" class="cp" data-copy="ai">'+esc(X.copy)+'</button> <button type="button" class="cp" data-pdf="ai">'+esc(X.pdf)+'</button></div></details>';
  return h;
}
function aiHtml(){
  var X=AIX[S.lang],f=AIS.f;
  function inp(k,l,ph){return '<label class="q-label" for="ai-'+k+'">'+esc(l)+'</label><input class="sel" id="ai-'+k+'" data-ai="'+k+'" type="text" maxlength="160" autocomplete="off" value="'+escA(f[k])+'">'}
  var h='<section class="aibox"><h2>'+esc(X.title)+'</h2><p class="rf-sub">'+esc(X.intro)+'</p>';
  h+='<label class="q-label" for="ai-language">'+esc(X.lang)+'</label><select class="sel" id="ai-language" data-ai="language">'+aiOpts({fr:"Français",en:"English",es:"Español"},f.language)+'</select>';
  h+='<label class="q-label" for="ai-purpose">'+esc(X.purpose)+'</label><select class="sel" id="ai-purpose" data-ai="purpose">'+aiOpts(X.purposes,f.purpose)+'</select>';
  h+='<label class="q-label" for="ai-profile">'+esc(X.prof)+'</label><select class="sel" id="ai-profile" data-ai="profile">'+aiOpts(X.profs,f.profile)+'</select>';
  h+=inp("country",X.country)+'<label class="q-label" for="ai-dateFrom">'+esc(X.from)+'</label><input class="sel" id="ai-dateFrom" data-ai="dateFrom" type="date" value="'+escA(f.dateFrom)+'">';
  h+='<label class="q-label" for="ai-dateTo">'+esc(X.to)+'</label><input class="sel" id="ai-dateTo" data-ai="dateTo" type="date" value="'+escA(f.dateTo)+'">';
  h+=inp("job",X.job)+inp("income",X.income)+inp("budget",X.budget)+inp("lodging",X.lodging)+inp("ties",X.ties)+inp("notes",X.notes);
  h+='<button type="button" class="pay" data-ai-go="1"'+(AIS.busy?' disabled':'')+'>'+esc(X.go)+'</button><div id="ai-res" role="status" aria-live="polite">'+aiResHtml()+'</div></section>';
  return h;
}
function aiShow(){var el=$("ai-res");if(el)el.innerHTML=aiResHtml();var b=document.querySelector("[data-ai-go]");if(b)b.disabled=AIS.busy}
document.addEventListener("input",function(e){var k=e.target.dataset&&e.target.dataset.ai;if(k&&AIS.f.hasOwnProperty(k))AIS.f[k]=e.target.value});
document.addEventListener("change",function(e){var k=e.target.dataset&&e.target.dataset.ai;if(k&&AIS.f.hasOwnProperty(k))AIS.f[k]=e.target.value});
document.addEventListener("click",function(e){
  if(!(e.target.closest&&e.target.closest("[data-ai-go]"))||AIS.busy)return;
  var X=AIX[S.lang],f=AIS.f;
  if(!f.country.trim()||!isoOk(f.dateFrom)||!isoOk(f.dateTo)||f.dateTo<f.dateFrom){AIS.err=X.reqErr;aiShow();return}
  AIS.err="";AIS.res="";AIS.busy=true;aiShow();
  var body={};Object.keys(f).forEach(function(k){body[k]=cleanTxt(f[k])});
  fetchJson(LETTER_URL,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json","Authorization":"Bearer "+S.tok},body:JSON.stringify(body)},35000).then(function(r){
    AIS.busy=false;
    if(r.ok&&r.data&&r.data.ok&&typeof r.data.letter==="string")AIS.res=r.data.letter;
    else if(r.status===401){S.pack=false;S.tok="";PACK_STATE="expired";save();render();return}
    else AIS.err=r.status===429?X.rate:X.fail;
    aiShow();
  });
});


/* ===== Analyseur de lettre de refus (IA, via le Worker /analyze, réservé au pack) ===== */
var ANALYZE_URL="https://visa-proxy.rabehfly.workers.dev/analyze";
var ANS={reason:"",situation:"",busy:false,err:"",res:""};
var ANX={
fr:{title:"Analyseur de lettre de refus (IA)",intro:"Recopiez le motif de refus et décrivez votre situation : l'IA explique le motif, liste les pièces à corriger, propose un plan d'action et un brouillon de recours. Votre texte est envoyé à un service d'intelligence artificielle tiers ; notre serveur ne le conserve pas. N'écrivez jamais de numéro de passeport ni d'identité.",reason:"Motif de refus (comme sur le papier remis)",sit:"Votre situation en quelques lignes",go:"Analyser mon refus",busy:"Analyse en cours…",reqErr:"Indiquez le motif et votre situation (quelques mots suffisent).",auth:"Votre accès a expiré. Saisissez un nouveau code.",rate:"Limite du jour atteinte. Réessayez demain.",fail:"L'analyse a échoué. Réessayez dans un instant.",resT:"Votre analyse (brouillon IA)",warn:"Aide à la préparation, pas un avis juridique. Vérifiez chaque point. Aucun résultat n'est garanti : seul le consulat décide.",copy:"Copier"},
en:{title:"Refusal letter analyzer (AI)",intro:"Copy the refusal reason and describe your situation: the AI explains the reason, lists documents to fix, suggests an action plan and an appeal draft. Your text is sent to a third-party artificial intelligence service; our server does not keep it. Never write a passport or ID number.",reason:"Refusal reason (as on the paper you received)",sit:"Your situation in a few lines",go:"Analyze my refusal",busy:"Analyzing…",reqErr:"Enter the reason and your situation (a few words are enough).",auth:"Your access has expired. Enter a new code.",rate:"Daily limit reached. Try again tomorrow.",fail:"Analysis failed. Try again shortly.",resT:"Your analysis (AI draft)",warn:"Preparation aid, not legal advice. Check every point. No result is guaranteed: only the consulate decides.",copy:"Copy"},es:{title:"Analizador de cartas de denegación (IA)",intro:"Copie el motivo de denegación y describa su situación: la IA explica el motivo, enumera los documentos que corregir, propone un plan de acción y un borrador de recurso. Su texto se envía a un servicio de inteligencia artificial de terceros; nuestro servidor no lo conserva. No escriba nunca un número de pasaporte ni datos de identidad.",reason:"Motivo de denegación (como figura en el documento entregado)",sit:"Su situación en unas líneas",go:"Analizar mi denegación",busy:"Análisis en curso…",reqErr:"Indique el motivo y su situación (bastan unas palabras).",auth:"Su acceso ha caducado. Introduzca un código nuevo.",rate:"Límite diario alcanzado. Inténtelo de nuevo mañana.",fail:"El análisis ha fallado. Inténtelo de nuevo en un momento.",resT:"Su análisis (borrador de IA)",warn:"Ayuda a la preparación, no un dictamen jurídico. Compruebe cada punto. No se garantiza ningún resultado: solo decide el consulado.",copy:"Copiar"},
ar:{title:"محلل رسالة الرفض (ذكاء اصطناعي)",intro:"انسخ سبب الرفض وصف وضعيتك: يشرح الذكاء الاصطناعي السبب ويحدد الوثائق التي يجب تصحيحها ويقترح خطة عمل ومسودة طعن. يُرسل نصك إلى خدمة ذكاء اصطناعي تابعة لطرف ثالث ولا يحتفظ به خادمنا. لا تكتب أبداً رقم جواز السفر أو الهوية.",reason:"سبب الرفض (كما في الورقة المسلّمة)",sit:"وضعيتك في بضعة أسطر",go:"حلّل رفضي",busy:"جارٍ التحليل…",reqErr:"أدخل السبب ووضعيتك (كلمات قليلة تكفي).",auth:"انتهت صلاحية وصولك. أدخل رمزاً جديداً.",rate:"بلغتَ الحد اليومي. أعد المحاولة غداً.",fail:"فشل التحليل. أعد المحاولة بعد قليل.",resT:"تحليلك (مسودة بالذكاء الاصطناعي)",warn:"مساعدة على التحضير وليست استشارة قانونية. تحقق من كل نقطة. لا نتيجة مضمونة: القنصلية وحدها تقرر.",copy:"نسخ"}};
function anResHtml(){
  var X=ANX[S.lang],h="";
  if(ANS.err)h+='<p class="ag-err" role="alert">'+esc(ANS.err)+'</p>';
  if(ANS.busy)h+='<p class="rf-sub" role="status">'+esc(X.busy)+'</p>';
  if(ANS.res)h+='<p class="rf-sub">'+esc(X.warn)+'</p><details class="lt" open><summary>'+esc(X.resT)+'</summary><div class="lt-body"><pre class="letter" id="pk-an">'+esc(ANS.res)+'</pre><button type="button" class="cp" data-copy="an">'+esc(X.copy)+'</button></div></details>';
  return h;
}
function anHtml(){
  var X=ANX[S.lang];
  return '<section class="aibox"><h2>'+esc(X.title)+'</h2><p class="rf-sub">'+esc(X.intro)+'</p>'
   +'<label class="q-label" for="an-reason">'+esc(X.reason)+'</label><textarea class="sel" id="an-reason" data-an="reason" rows="3" maxlength="600">'+esc(ANS.reason)+'</textarea>'
   +'<label class="q-label" for="an-sit">'+esc(X.sit)+'</label><textarea class="sel" id="an-sit" data-an="situation" rows="5" maxlength="1500">'+esc(ANS.situation)+'</textarea>'
   +'<button type="button" class="pay" data-an-go="1"'+(ANS.busy?' disabled':'')+'>'+esc(X.go)+'</button><div id="an-res" role="status" aria-live="polite">'+anResHtml()+'</div></section>';
}
function anShow(){var el=$("an-res");if(el)el.innerHTML=anResHtml();var b=document.querySelector("[data-an-go]");if(b)b.disabled=ANS.busy}
document.addEventListener("input",function(e){var k=e.target.dataset&&e.target.dataset.an;if(k&&ANS.hasOwnProperty(k))ANS[k]=e.target.value});
document.addEventListener("click",function(e){
  if(!(e.target.closest&&e.target.closest("[data-an-go]"))||ANS.busy)return;
  var X=ANX[S.lang];
  if(cleanTxt(ANS.reason).length<3||cleanTxt(ANS.situation).length<10){ANS.err=X.reqErr;anShow();return}
  ANS.err="";ANS.res="";ANS.busy=true;anShow();
  var body={lang:S.lang,reason:ANS.reason.slice(0,600),situation:ANS.situation.slice(0,1500)};
  fetchJson(ANALYZE_URL,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json","Authorization":"Bearer "+S.tok},body:JSON.stringify(body)},40000).then(function(r){
    ANS.busy=false;
    if(r.ok&&r.data&&r.data.ok&&typeof r.data.analysis==="string")ANS.res=r.data.analysis;
    else if(r.status===401){S.pack=false;S.tok="";PACK_STATE="expired";save();render();return}
    else ANS.err=r.status===429?X.rate:X.fail;
    anShow();
  });
});

/* ===== Autres services : bientôt disponibles (aucun paiement possible) ===== */
var SOONX={
fr:{h:"Bientôt disponible",badge:"Bientôt",items:[["Relecture humaine de votre recours","Un conseiller relit votre lettre de recours et vous renvoie ses corrections.","Tarif annoncé avant activation."],["Vérification finale avant dépôt","Envoyez vos documents en photo : pièces manquantes ou incohérentes signalées.","Tarif annoncé avant activation."]]},
en:{h:"Coming soon",badge:"Soon",items:[["Human review of your appeal","An advisor reads your appeal letter and sends back corrections.","Price announced before launch."],["Final check before filing","Send your documents as photos: missing or inconsistent items are flagged.","Price announced before launch."]]},es:{h:"Disponible próximamente",badge:"Próximamente",items:[["Revisión humana de su recurso","Un asesor revisa su carta de recurso y le devuelve sus correcciones.","Tarifa anunciada antes de la activación."],["Verificación final antes de presentar","Envíe sus documentos en foto: se señalan los documentos que faltan o son incoherentes.","Tarifa anunciada antes de la activación."]]},
ar:{h:"قريباً",badge:"قريباً",items:[["مراجعة بشرية لطعنك","يقرأ مستشار رسالة الطعن ويرسل لك التصحيحات.","سيُعلن عن السعر قبل التفعيل."],["تدقيق نهائي قبل الإيداع","أرسل وثائقك بالصور: يتم تنبيهك إلى الناقص أو غير المتناسق.","سيُعلن عن السعر قبل التفعيل."]]}};
function soonHtml(){
  var X=SOONX[S.lang];
  return '<h2>'+esc(X.h)+'</h2><ul class="inc">'+X.items.map(function(i){return '<li><b>'+esc(i[0])+'</b> <span class="evtag">'+esc(X.badge)+'</span><br>'+esc(i[1])+' <b>'+esc(i[2])+'</b></li>'}).join("")+'</ul>';
}

function evCardHtml(){var x=EVT[S.lang];return '<button type="button" class="evcard" id="evbtn"><span class="evico">'+EVICON+'</span><span class="evtxt"><b>'+x.cardTitle+'</b><span>'+x.cardSub+'</span></span>'+EVARROW+'</button>'}
var EVCONT={md:"eu",rs:"eu",af:"as",bt:"as",id:"as",iq:"as",kh:"as",kz:"as",la:"as",np:"as",tj:"as",pg:"oc",ao:"af",bf:"af",bi:"af",bw:"af",cd:"af",cm:"af",dj:"af",et:"af",ga:"af",lr:"af",mg:"af",mz:"af",na:"af",ng:"af",rw:"af",sc:"af",sl:"af",so:"af",ss:"af",st:"af",td:"af",tg:"af",tz:"af",ug:"af",zm:"af",zw:"af",ag:"na",ai:"na",bo:"sa",bs:"na",co:"sa",cu:"na",gy:"sa",kn:"na",ms:"na",tt:"na",ve:"sa",al:"eu",am:"eu",az:"eu",ge:"eu",bh:"as",kg:"as",kr:"as",lk:"as",om:"as",pk:"as",qa:"as",ae:"as",uz:"as",vn:"as"};
var EVCN={
 fr:{eu:"Europe / Caucase",af:"Afrique",na:"Amérique du Nord, centrale et Caraïbes",sa:"Amérique du Sud",as:"Asie",oc:"Océanie"},
 en:{eu:"Europe / Caucasus",af:"Africa",na:"North, Central America and Caribbean",sa:"South America",as:"Asia",oc:"Oceania"},es:{eu:"Europa / Cáucaso",af:"África",na:"América del Norte, Central y Caribe",sa:"América del Sur",as:"Asia",oc:"Oceanía"},
 ar:{eu:"أوروبا / القوقاز",af:"أفريقيا",na:"أمريكا الشمالية والوسطى والكاريبي",sa:"أمريكا الجنوبية",as:"آسيا",oc:"أوقيانوسيا"}
};
var evk="";var EVCK=["eu","af","na","sa","as","oc"];
var EVO={fr:"Ces conditions sont celles d'un passeport tunisien. Pour un passeport marocain ou algérien, elles peuvent différer : vérifiez sur le portail officiel avant de payer.",en:"These conditions are for a Tunisian passport. For a Moroccan or Algerian passport they may differ: check the official portal before paying.",es:"Estas condiciones son las de un pasaporte tunecino. Para un pasaporte marroquí o argelino pueden ser distintas: compruébelo en el portal oficial antes de pagar.",ar:"هذه الشروط خاصة بجواز السفر التونسي. قد تختلف بالنسبة لجواز السفر المغربي أو الجزائري: تحقق من البوابة الرسمية قبل الدفع."};
var EVCI={
 af:'<g transform="translate(-2.95 -1.15) scale(1.092)"><g transform="translate(1.6 1.6) scale(.205)" fill="currentColor"><path d="M30 10 48 7l15 6 10 4 6 9 3 10 10 12-3 12-9 8-5 14-9 12-8 5-8-8-4-14-5-14-9-4-10-6-4-10 4-10 8-12 12-8Z"/></g><path d="M19.5 2.2l.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7z" fill="currentColor"/></g>',
 na:'<g transform="scale(.235) translate(1 2)" fill="currentColor"><path d="M6 20 22 8l20 4 14-5 18 8-8 10 10 8-12 16-10 4-2 12 8 8-6 3-12-10-6-14-10-8-6-12-10 2Z"/><circle cx="68" cy="72" r="4"/><circle cx="80" cy="78" r="4"/></g><path d="M20.5 2.4l.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7z" fill="currentColor"/>',
 sa:'<g transform="scale(.235) translate(8 2)" fill="currentColor"><path d="M24 8 42 6l14 8 18 8-4 16-12 10-2 14-14 12-6 18-8-2 2-20-4-18-14-14 4-18Z"/></g><path d="M20.5 2.4l.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7z" fill="currentColor"/>',
 eu:'<g transform="translate(-2.88 -0.40) scale(1.034)"><path fill="currentColor" fill-rule="evenodd" d="M12 1.6l.9 4.2h.9l.5 4.4h.7l1.2 3.8h.6L18.6 22.4h-3.1l-.9-3.2H9.4l-.9 3.2H5.4L8.6 14h.6l1.2-3.8h.7l.5-4.4h.9zM10.1 17.2h3.8l-.5-1.9h-2.8z"/><path d="M20.8 2.6l.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7z" fill="currentColor"/></g>',
 as:'<g transform="translate(-1.88 -0.42) scale(1.044)"><path fill="currentColor" fill-rule="evenodd" d="M12 1.8l4.6 3.6H7.4zM5.2 9.4L12 5.2l6.8 4.2zM3 15.2l9-5.4 9 5.4zM5.6 16.2h12.8V22H5.6zM10.6 22v-3.6a1.4 1.4 0 0 1 2.8 0V22z"/><path d="M21 3.6l.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7z" fill="currentColor"/></g>',
 oc:'<g transform="translate(-0.74 -0.44) scale(0.995)"><path fill="currentColor" d="M12.2 9.2c-1.9-3.2-5.8-3.6-8.2-1.6 3-.7 5.4.2 8.2 1.6zM12.2 9.2c1.9-3.2 5.8-3.6 8.2-1.6-3-.7-5.4.2-8.2 1.6zM12 9c-.9-3 0-5.8 2.8-7-.9 2-1 4.2-1.2 7zM12 9c-1.9-1.9-3.1-4.6-1.4-6.8.1 2.9.5 4.9 1.4 6.8zM11 9.6c.9 3.8.8 7.4-.2 10.4h2.2c-.6-3.2-.1-6.9.9-10.4z"/><path fill="currentColor" d="M2 20.6c2-1.4 3.6-1.4 5.5 0s3.6 1.4 5.5 0 3.6-1.4 5.5 0c1.3.9 2.6 1.2 3.5 1V23H2z"/><path d="M21 2.2l.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7z" fill="currentColor"/></g>'
};
var EVCX={
 fr:{back:"Tous les continents",soon:"Aucun pays e-Visa dans cette région pour le moment. La liste sera complétée.",sel:"Choisir un pays",selp:"Choisissez dans la liste…",pick:"Choisissez un continent, puis un pays (ordre alphabétique).",n:["pays","pays"]},
 en:{back:"All continents",soon:"No e-Visa country in this region yet. The list will be completed.",sel:"Choose a country",selp:"Choose from the list…",pick:"Pick a continent, then a country (alphabetical order).",n:["country","countries"]},es:{back:"Todos los continentes",soon:"Por ahora no hay ningún país con e-visado en esta región. La lista se completará.",sel:"Elegir un país",selp:"Elija en la lista…",pick:"Elija un continente y después un país (orden alfabético).",n:["países","países"]},
 ar:{back:"كل القارات",soon:"لا توجد دول للتأشيرة الإلكترونية في هذه المنطقة حاليًا. ستُستكمل القائمة.",sel:"اختر دولة",selp:"اختر من القائمة…",pick:"اختر قارة ثم دولة (بالترتيب الأبجدي).",n:["دولة","دول"]}
};
/* ===== e-Visa selon le passeport (ajouté le 08/11/2026) =====
   La liste EV ci-dessus décrit le passeport TUNISIEN. Pour les passeports marocain (ma) et algérien (dz), la liste est différente :
   EVORI.<origine> = { id_pays : [type, séjour] } où type = evisa | eta | mixed | cond | check et séjour = "90d" (jours) ou "3m" (mois), ou "" si inconnu.
   Sources : Wikipedia « Visa requirements for Moroccan citizens » et « ... Algerian citizens » (2026), consultées le 08/11/2026.
   Les pays absents de EV mais présents ici sont définis dans EVNEW (url = portail officiel si connu, sinon null : le site propose alors une recherche).
   Pour ajouter un pays à un passeport : une ligne dans EVORI.ma ou EVORI.dz. Pour un pays nouveau : un bloc dans EVNEW + son continent dans EVCONT. */
var EVNEW=[
 {id:"au",n:{fr:"Australie",en:"Australia",es:"Australia",ar:"أستراليا"},url:"https://immi.homeaffairs.gov.au",host:"immi.homeaffairs.gov.au",c:"oc"},
 {id:"ca",n:{fr:"Canada",en:"Canada",es:"Canadá",ar:"كندا"},url:"https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta.html",host:"canada.ca",c:"na"},
 {id:"cv",n:{fr:"Cap-Vert",en:"Cape Verde",es:"Cabo Verde",ar:"الرأس الأخضر"},url:null,host:null,c:"af"},
 {id:"gq",n:{fr:"Guinée équatoriale",en:"Equatorial Guinea",es:"Guinea Ecuatorial",ar:"غينيا الاستوائية"},url:null,host:null,c:"af"},
 {id:"fj",n:{fr:"Fidji",en:"Fiji",es:"Fiyi",ar:"فيجي"},url:null,host:null,c:"oc"},
 {id:"gh",n:{fr:"Ghana",en:"Ghana",es:"Ghana",ar:"غانا"},url:"https://evisa.immigration.gov.gh",host:"evisa.immigration.gov.gh",c:"af"},
 {id:"in",n:{fr:"Inde",en:"India",es:"India",ar:"الهند"},url:"https://indianvisaonline.gov.in/evisa/tvoa.html",host:"indianvisaonline.gov.in",c:"as"},
 {id:"ir",n:{fr:"Iran",en:"Iran",es:"Irán",ar:"إيران"},url:"https://evisa.mfa.ir",host:"evisa.mfa.ir",c:"as"},
 {id:"il",n:{fr:"Israël",en:"Israel",es:"Israel",ar:"إسرائيل"},url:null,host:null,c:"as"},
 {id:"jp",n:{fr:"Japon",en:"Japan",es:"Japón",ar:"اليابان"},url:"https://www.evisa.mofa.go.jp",host:"evisa.mofa.go.jp",c:"as"},
 {id:"jo",n:{fr:"Jordanie",en:"Jordan",es:"Jordania",ar:"الأردن"},url:null,host:null,c:"as"},
 {id:"ly",n:{fr:"Libye",en:"Libya",es:"Libia",ar:"ليبيا"},url:null,host:null,c:"af"},
 {id:"mw",n:{fr:"Malawi",en:"Malawi",es:"Malaui",ar:"ملاوي"},url:null,host:null,c:"af"},
 {id:"mr",n:{fr:"Mauritanie",en:"Mauritania",es:"Mauritania",ar:"موريتانيا"},url:null,host:null,c:"af"},
 {id:"mm",n:{fr:"Myanmar (Birmanie)",en:"Myanmar",es:"Myanmar (Birmania)",ar:"ميانمار"},url:"https://evisa.moip.gov.mm",host:"evisa.moip.gov.mm",c:"as"},
 {id:"ni",n:{fr:"Nicaragua",en:"Nicaragua",es:"Nicaragua",ar:"نيكاراغوا"},url:null,host:null,c:"na"},
 {id:"za",n:{fr:"Afrique du Sud",en:"South Africa",es:"Sudáfrica",ar:"جنوب أفريقيا"},url:null,host:null,c:"af"},
 {id:"sr",n:{fr:"Suriname",en:"Suriname",es:"Surinam",ar:"سورينام"},url:null,host:null,c:"sa"},
 {id:"ye",n:{fr:"Yémen",en:"Yemen",es:"Yemen",ar:"اليمن"},url:null,host:null,c:"as"},
 {id:"ci",n:{fr:"Côte d'Ivoire",en:"Côte d'Ivoire",es:"Costa de Marfil",ar:"كوت ديفوار"},url:null,host:null,c:"af"},
 {id:"ls",n:{fr:"Lesotho",en:"Lesotho",es:"Lesoto",ar:"ليسوتو"},url:null,host:null,c:"af"},
 {id:"th",n:{fr:"Thaïlande",en:"Thailand",es:"Tailandia",ar:"تايلاند"},url:"https://www.thaievisa.go.th",host:"thaievisa.go.th",c:"as"},
 {id:"vu",n:{fr:"Vanuatu",en:"Vanuatu",es:"Vanuatu",ar:"فانواتو"},url:null,host:null,c:"oc"},
 {id:"tr",n:{fr:"Turquie",en:"Türkiye",es:"Turquía",ar:"تركيا"},url:"https://www.evisa.gov.tr",host:"evisa.gov.tr",c:"eu"}
];
EVNEW.forEach(function(c){c.only=true;c.intro=null;c.notes=null;c.type="evisa";EVCONT[c.id]=c.c;EV.push(c)});
var EVORI={
 ma:{af:["evisa",""],al:["evisa","90d"],ag:["evisa",""],am:["evisa","120d"],au:["evisa",""],bs:["evisa","3m"],bh:["mixed","14d"],bt:["evisa","90d"],bo:["evisa","30d"],bw:["evisa","3m"],bi:["mixed","1m"],kh:["mixed","30d"],cm:["evisa",""],ca:["cond",""],cv:["eta","90d"],td:["evisa",""],cu:["evisa","90d"],cd:["evisa","7d"],dj:["evisa","90d"],gq:["evisa",""],et:["mixed","90d"],fj:["evisa",""],gh:["eta","90d"],gy:["evisa",""],"in":["evisa","30d"],id:["mixed","30d"],ir:["evisa","30d"],iq:["evisa","30d"],il:["check",""],jp:["cond",""],jo:["mixed",""],kg:["evisa","60d"],la:["mixed","30d"],ly:["evisa",""],mg:["mixed","90d"],mw:["evisa","90d"],mr:["evisa","30d"],mz:["mixed","30d"],mm:["evisa","28d"],na:["evisa","3m"],np:["mixed","90d"],ni:["evisa",""],ng:["evisa","30d"],pk:["evisa","3m"],pg:["evisa","60d"],qa:["evisa",""],kn:["evisa","30d"],rs:["evisa","90d"],sc:["eta","3m"],sl:["mixed","3m"],so:["evisa","30d"],za:["evisa",""],ss:["evisa",""],kr:["eta","90d"],lk:["eta","30d"],sr:["cond","90d"],tj:["cond","60d"],tz:["mixed","90d"],tt:["evisa","90d"],ug:["evisa","3m"],ae:["check",""],uz:["evisa","30d"],ve:["evisa",""],ye:["cond",""],zw:["evisa","1m"],ai:["evisa",""],ms:["evisa",""]},
 dz:{af:["evisa",""],al:["evisa",""],ag:["evisa","30d"],am:["evisa","120d"],az:["evisa","30d"],au:["evisa",""],bs:["evisa",""],bh:["mixed","14d"],bt:["evisa","90d"],bo:["mixed","30d"],bw:["evisa","3m"],bf:["evisa",""],kh:["mixed","30d"],cm:["evisa",""],td:["evisa",""],co:["evisa",""],cd:["evisa","7d"],ci:["evisa","3m"],cu:["evisa","90d"],dj:["evisa","90d"],gq:["evisa",""],et:["mixed","90d"],fj:["evisa",""],ga:["evisa","90d"],ge:["evisa","30d"],ir:["mixed","30d"],iq:["evisa","30d"],jo:["mixed","30d"],jp:["cond",""],kz:["evisa",""],kg:["evisa","60d"],ls:["evisa","14d"],lr:["evisa",""],mg:["mixed","60d"],mw:["evisa","90d"],md:["evisa",""],mz:["mixed","30d"],mm:["evisa","28d"],na:["evisa",""],np:["mixed","90d"],ng:["evisa","90d"],pk:["evisa","30d"],pg:["evisa","60d"],qa:["evisa",""],kn:["evisa",""],st:["evisa",""],sc:["eta","3m"],sl:["evisa","3m"],so:["evisa","30d"],za:["evisa",""],ss:["evisa",""],lk:["eta","30d"],sr:["cond","90d"],tj:["mixed","60d"],tz:["mixed","90d"],th:["evisa","60d"],tg:["evisa","15d"],tt:["evisa",""],tr:["cond",""],ug:["evisa","3m"],ae:["check",""],uz:["evisa","30d"],vu:["evisa",""],ve:["evisa",""],vn:["evisa","90d"],zm:["evisa","90d"],zw:["mixed","3m"],ms:["evisa",""]}
};
var EVADJ={ma:{fr:"marocains",en:"Moroccan",es:"marroquíes",ar:"المغربي",src:"Moroccan"},dz:{fr:"algériens",en:"Algerian",es:"argelinos",ar:"الجزائري",src:"Algerian"}};
var EVTO={
 ma:{
  fr:{listTitle:"Choisissez votre pays",listSub:"Voyez les règles de l'e-Visa et le portail officiel de chaque destination, classées par ordre alphabétique.",
   listWarn:"Liste établie d'après Wikipedia (« Visa requirements for Moroccan citizens », 2026) et des sources publiques, consultées le 8 novembre 2026. Les règles changent souvent : confirmez toujours sur le portail officiel avant de payer.",
   notListed:"Cette liste ne reprend que les pays où une e-visa ou une autorisation en ligne est possible pour un passeport marocain. Ailleurs, le visa se demande au consulat ou dans un centre de dépôt.",
   confirmBox:"Statut à confirmer : nos sources ne sont pas assez claires pour les passeports marocains. Vérifiez sur le portail officiel avant de payer ou d'acheter un billet.",
   srcNote:"Statuts d'après Wikipedia (« Visa requirements for Moroccan citizens », 2026) et des sources publiques consultées le 8 novembre 2026. CheckMyVisa n'est pas un site officiel et ne dépose pas la demande à votre place."},
  en:{listTitle:"Choose your country",listSub:"See the e-visa rules and the official portal for each destination, in alphabetical order.",
   listWarn:"List compiled from Wikipedia (\"Visa requirements for Moroccan citizens\", 2026) and public sources, checked on 8 November 2026. Rules change often: always confirm on the official portal before paying.",
   notListed:"This list only covers countries where an e-visa or an online authorisation is possible for a Moroccan passport. Elsewhere, the visa is requested at the consulate or an application centre.",
   confirmBox:"Status to confirm: our sources are not clear enough for Moroccan passports. Verify on the official portal before paying or buying a ticket.",
   srcNote:"Statuses based on Wikipedia (\"Visa requirements for Moroccan citizens\", 2026) and public sources checked on 8 November 2026. CheckMyVisa is not an official website and does not file the application for you."},es:{listTitle:"Elija su país",listSub:"Consulte las normas del e-visado y el portal oficial de cada destino, ordenados alfabéticamente.",
   listWarn:"Lista elaborada a partir de Wikipedia («Visa requirements for Moroccan citizens», 2026) y de fuentes públicas, consultadas el 8 de noviembre de 2026. Las normas cambian con frecuencia: confirme siempre en el portal oficial antes de pagar.",
   notListed:"Esta lista solo recoge los países en los que es posible un e-visado o una autorización en línea para un pasaporte marroquí. En los demás, el visado se solicita en el consulado o en un centro de presentación.",
   confirmBox:"Estatus por confirmar: nuestras fuentes no son lo bastante claras para los pasaportes marroquíes. Compruebe en el portal oficial antes de pagar o de comprar un billete.",
   srcNote:"Estatus según Wikipedia («Visa requirements for Moroccan citizens», 2026) y fuentes públicas consultadas el 8 de noviembre de 2026. CheckMyVisa no es un sitio oficial y no presenta la solicitud en su lugar."},
  ar:{listTitle:"اختر وجهتك",listSub:"اطّلع على شروط التأشيرة الإلكترونية والبوابة الرسمية لكل وجهة، بالترتيب الأبجدي.",
   listWarn:"القائمة مبنية على ويكيبيديا (Visa requirements for Moroccan citizens، 2026) ومصادر عامة اطُّلع عليها في 8 نوفمبر 2026. القواعد تتغير كثيرًا: تأكد دائمًا من البوابة الرسمية قبل الدفع.",
   notListed:"تضم هذه القائمة فقط الدول التي تتيح تأشيرة إلكترونية أو إذنًا عبر الإنترنت لحاملي جواز السفر المغربي. في غيرها تُطلب التأشيرة لدى القنصلية أو مركز الإيداع.",
   confirmBox:"الوضع يحتاج إلى تأكيد: مصادرنا غير واضحة بما يكفي بخصوص جوازات السفر المغربية. تحقق من البوابة الرسمية قبل الدفع أو شراء تذكرة.",
   srcNote:"الأوضاع مبنية على ويكيبيديا (Visa requirements for Moroccan citizens، 2026) ومصادر عامة اطُّلع عليها في 8 نوفمبر 2026. CheckMyVisa ليس موقعًا رسميًا ولا يقدّم الطلب بدلًا عنك."}
 },
 dz:{
  fr:{listTitle:"Choisissez votre pays",listSub:"Voyez les règles de l'e-Visa et le portail officiel de chaque destination, classées par ordre alphabétique.",
   listWarn:"Liste établie d'après Wikipedia (« Visa requirements for Algerian citizens », 2026) et des sources publiques, consultées le 8 novembre 2026. Les règles changent souvent : confirmez toujours sur le portail officiel avant de payer.",
   notListed:"Cette liste ne reprend que les pays où une e-visa ou une autorisation en ligne est possible pour un passeport algérien. Ailleurs, le visa se demande au consulat ou dans un centre de dépôt. Quelques démarches en ligne très ciblées ne sont pas reprises (par exemple pour des résidents de certains pays) : Koweït, Philippines, Singapour.",
   confirmBox:"Statut à confirmer : nos sources ne sont pas assez claires pour les passeports algériens. Vérifiez sur le portail officiel avant de payer ou d'acheter un billet.",
   srcNote:"Statuts d'après Wikipedia (« Visa requirements for Algerian citizens », 2026) et des sources publiques consultées le 8 novembre 2026. CheckMyVisa n'est pas un site officiel et ne dépose pas la demande à votre place."},
  en:{listTitle:"Choose your country",listSub:"See the e-visa rules and the official portal for each destination, in alphabetical order.",
   listWarn:"List compiled from Wikipedia (\"Visa requirements for Algerian citizens\", 2026) and public sources, checked on 8 November 2026. Rules change often: always confirm on the official portal before paying.",
   notListed:"This list only covers countries where an e-visa or an online authorisation is possible for an Algerian passport. Elsewhere, the visa is requested at the consulate or an application centre. A few very targeted online procedures are left out (for example for residents of certain countries): Kuwait, the Philippines, Singapore.",
   confirmBox:"Status to confirm: our sources are not clear enough for Algerian passports. Verify on the official portal before paying or buying a ticket.",
   srcNote:"Statuses based on Wikipedia (\"Visa requirements for Algerian citizens\", 2026) and public sources checked on 8 November 2026. CheckMyVisa is not an official website and does not file the application for you."},es:{listTitle:"Elija su país",listSub:"Consulte las normas del e-visado y el portal oficial de cada destino, ordenados alfabéticamente.",
   listWarn:"Lista elaborada a partir de Wikipedia («Visa requirements for Algerian citizens», 2026) y de fuentes públicas, consultadas el 8 de noviembre de 2026. Las normas cambian con frecuencia: confirme siempre en el portal oficial antes de pagar.",
   notListed:"Esta lista solo recoge los países en los que es posible un e-visado o una autorización en línea para un pasaporte argelino. En los demás, el visado se solicita en el consulado o en un centro de presentación. No se recogen algunos trámites en línea muy específicos (por ejemplo, para residentes de ciertos países): Kuwait, Filipinas, Singapur.",
   confirmBox:"Estatus por confirmar: nuestras fuentes no son lo bastante claras para los pasaportes argelinos. Compruebe en el portal oficial antes de pagar o de comprar un billete.",
   srcNote:"Estatus según Wikipedia («Visa requirements for Algerian citizens», 2026) y fuentes públicas consultadas el 8 de noviembre de 2026. CheckMyVisa no es un sitio oficial y no presenta la solicitud en su lugar."},
  ar:{listTitle:"اختر وجهتك",listSub:"اطّلع على شروط التأشيرة الإلكترونية والبوابة الرسمية لكل وجهة، بالترتيب الأبجدي.",
   listWarn:"القائمة مبنية على ويكيبيديا (Visa requirements for Algerian citizens، 2026) ومصادر عامة اطُّلع عليها في 8 نوفمبر 2026. القواعد تتغير كثيرًا: تأكد دائمًا من البوابة الرسمية قبل الدفع.",
   notListed:"تضم هذه القائمة فقط الدول التي تتيح تأشيرة إلكترونية أو إذنًا عبر الإنترنت لحاملي جواز السفر الجزائري. في غيرها تُطلب التأشيرة لدى القنصلية أو مركز الإيداع. لم تُدرج بعض الإجراءات الإلكترونية المحدودة جدًا (مثل المخصصة لمقيمي دول معينة): الكويت والفلبين وسنغافورة.",
   confirmBox:"الوضع يحتاج إلى تأكيد: مصادرنا غير واضحة بما يكفي بخصوص جوازات السفر الجزائرية. تحقق من البوابة الرسمية قبل الدفع أو شراء تذكرة.",
   srcNote:"الأوضاع مبنية على ويكيبيديا (Visa requirements for Algerian citizens، 2026) ومصادر عامة اطُّلع عليها في 8 نوفمبر 2026. CheckMyVisa ليس موقعًا رسميًا ولا يقدّم الطلب بدلًا عنك."}
 }
};
/* Remarques propres à un pays et à un passeport : clé "origine:pays". */
var EVEXTRA={
 "ma:ca":{fr:["Ce n'est pas une e-visa : c'est une autorisation de voyage électronique (AVE), réservée aux voyageurs par avion qui ont eu un visa canadien ces 10 dernières années ou qui ont un visa américain de non-immigrant valide. Sinon, le visa se demande de la façon habituelle."],en:["This is not an e-visa: it is an electronic travel authorisation (eTA), only for people travelling by air who held a Canadian visa in the last 10 years or hold a valid US non-immigrant visa. Otherwise, the visa is requested the usual way."],es:["No es un e-visado: es una autorización de viaje electrónica (AVE), reservada a los viajeros por avión que han tenido un visado canadiense en los últimos 10 años o que tienen un visado estadounidense de no inmigrante válido. En caso contrario, el visado se solicita de la forma habitual."],ar:["هذه ليست تأشيرة إلكترونية بل إذن سفر إلكتروني (eTA) خاص بالمسافرين جوًا ممن حصلوا على تأشيرة كندية خلال آخر 10 سنوات أو يحملون تأشيرة أمريكية سارية لغير المهاجرين. وإلا تُطلب التأشيرة بالطريقة المعتادة."]},
 "ma:jp":{fr:["E-visa pour un court séjour touristique, ouverte seulement aux personnes qui résident dans certains pays figurant sur le site officiel. Sinon, le visa se demande à l'ambassade."],en:["E-visa for a short tourist stay, only for people who live in certain countries listed on the official website. Otherwise, apply at the embassy."],es:["E-visado para una estancia turística corta, abierto solo a las personas que residen en ciertos países que figuran en el sitio oficial. En caso contrario, el visado se solicita en la embajada."],ar:["تأشيرة إلكترونية لإقامة سياحية قصيرة، مخصصة فقط لمن يقيمون في دول معينة مذكورة على الموقع الرسمي. وإلا قدّم الطلب لدى السفارة."]},
 "dz:jp":{fr:["E-visa pour un court séjour, ouverte seulement aux personnes qui résident dans certains pays figurant sur le site officiel. Sinon, le visa se demande à l'ambassade."],en:["E-visa for a short stay, only for people who live in certain countries listed on the official website. Otherwise, apply at the embassy."],es:["E-visado para una estancia corta, abierto solo a las personas que residen en ciertos países que figuran en el sitio oficial. En caso contrario, el visado se solicita en la embajada."],ar:["تأشيرة إلكترونية لإقامة قصيرة، مخصصة فقط لمن يقيمون في دول معينة مذكورة على الموقع الرسمي. وإلا قدّم الطلب لدى السفارة."]},
 "ma:ye":{fr:["Selon notre source, l'e-visa n'est ouverte qu'à des cas précis : groupes d'au moins 10 personnes, voyages d'affaires et transit. Vérifiez la situation de sécurité avant tout projet de voyage."],en:["According to our source, the e-visa is only open to specific cases: groups of 10 or more, business trips and transit. Check the security situation before planning any trip."],es:["Según nuestra fuente, el e-visado solo está abierto en casos concretos: grupos de al menos 10 personas, viajes de negocios y tránsito. Compruebe la situación de seguridad antes de cualquier proyecto de viaje."],ar:["حسب مصدرنا، التأشيرة الإلكترونية مخصصة لحالات محددة: المجموعات من 10 أشخاص فأكثر والرحلات التجارية والعبور. تحقق من الوضع الأمني قبل التخطيط لأي سفر."]},
 "ma:sr":{fr:["Selon notre source, le passeport marocain n'a pas besoin de visa, mais il faut payer en ligne, avant l'arrivée, un droit d'entrée de 50 USD ou EUR. Une e-visa à entrées multiples existe aussi."],en:["According to our source, Moroccan passports need no visa, but an entrance fee of USD or EUR 50 must be paid online before arrival. A multiple-entry e-visa also exists."],es:["Según nuestra fuente, el pasaporte marroquí no necesita visado, pero hay que pagar en línea, antes de la llegada, una tasa de entrada de 50 USD o EUR. También existe un e-visado de entradas múltiples."],ar:["حسب مصدرنا، لا يحتاج حامل الجواز المغربي إلى تأشيرة، لكن يجب دفع رسم دخول قدره 50 دولارًا أو يورو عبر الإنترنت قبل الوصول. وتوجد أيضًا تأشيرة إلكترونية متعددة الدخول."]},
 "dz:sr":{fr:["Selon notre source, le passeport algérien n'a pas besoin de visa, mais il faut payer en ligne, avant l'arrivée, un droit d'entrée de 50 USD ou EUR. Une e-visa à entrées multiples existe aussi."],en:["According to our source, Algerian passports need no visa, but an entrance fee of USD or EUR 50 must be paid online before arrival. A multiple-entry e-visa also exists."],es:["Según nuestra fuente, el pasaporte argelino no necesita visado, pero hay que pagar en línea, antes de la llegada, una tasa de entrada de 50 USD o EUR. También existe un e-visado de entradas múltiples."],ar:["حسب مصدرنا، لا يحتاج حامل الجواز الجزائري إلى تأشيرة، لكن يجب دفع رسم دخول قدره 50 دولارًا أو يورو عبر الإنترنت قبل الوصول. وتوجد أيضًا تأشيرة إلكترونية متعددة الدخول."]},
 "ma:tj":{fr:["Selon notre source, l'entrée sans visa de 14 jours ne vaut que pour les titulaires de passeport de 55 ans et plus. Les autres demandent l'e-visa (60 jours)."],en:["According to our source, the 14-day visa-free entry only applies to passport holders aged 55 and over. Everyone else applies for the e-visa (60 days)."],es:["Según nuestra fuente, la entrada sin visado de 14 días solo vale para los titulares de pasaporte de 55 años o más. Los demás solicitan el e-visado (60 días)."],ar:["حسب مصدرنا، الدخول دون تأشيرة لمدة 14 يومًا مخصص لمن بلغ 55 سنة فأكثر. أما الآخرون فيطلبون التأشيرة الإلكترونية (60 يومًا)."]},
 "dz:tr":{fr:["E-visa possible seulement pour certains voyageurs : selon l'âge et s'ils ont un visa ou un titre de séjour Schengen, américain, britannique ou irlandais en cours de validité. Sinon, le visa se demande au consulat."],en:["E-visa only possible for some travellers: depending on age and on holding a valid Schengen, US, UK or Irish visa or residence permit. Otherwise, apply at the consulate."],es:["E-visado posible solo para ciertos viajeros: según la edad y si tienen un visado o un permiso de residencia Schengen, estadounidense, británico o irlandés en vigor. En caso contrario, el visado se solicita en el consulado."],ar:["التأشيرة الإلكترونية متاحة لبعض المسافرين فقط: حسب العمر وحيازة تأشيرة أو إقامة سارية لشنغن أو الولايات المتحدة أو بريطانيا أو أيرلندا. وإلا تُطلب التأشيرة لدى القنصلية."]},
 "ma:td":{fr:["Notre source indique une exemption de visa à partir du 1er janvier 2027 : vérifiez la règle en vigueur avant de payer."],en:["Our source mentions a visa exemption from 1 January 2027: check the rule in force before paying."],es:["Nuestra fuente indica una exención de visado a partir del 1 de enero de 2027: compruebe la norma vigente antes de pagar."],ar:["يشير مصدرنا إلى إعفاء من التأشيرة اعتبارًا من 1 يناير 2027: تحقق من القاعدة السارية قبل الدفع."]},
 "dz:af":{fr:["Notre source précise que l'e-visa n'est valable que si elle est délivrée par une mission approuvée par les autorités actuelles, et que l'arrivée se fait par l'aéroport de Kaboul. Vérifiez les conseils aux voyageurs de votre pays avant tout projet."],en:["Our source says the e-visa is only valid if issued by a mission approved by the current authorities, and that you must arrive at Kabul airport. Check travel advice before planning any trip."],es:["Nuestra fuente precisa que el e-visado solo es válido si lo expide una misión aprobada por las autoridades actuales, y que la llegada se hace por el aeropuerto de Kabul. Compruebe las recomendaciones de viaje de su país antes de cualquier proyecto."],ar:["يذكر مصدرنا أن التأشيرة الإلكترونية لا تصح إلا إذا أصدرتها بعثة معتمدة لدى السلطات الحالية، وأن الوصول يكون عبر مطار كابول. راجع نصائح السفر قبل التخطيط لأي رحلة."]},
 "ma:af":{fr:["Notre source précise que l'arrivée se fait par l'aéroport de Kaboul. Vérifiez les conseils aux voyageurs de votre pays avant tout projet."],en:["Our source says you must arrive at Kabul airport. Check travel advice before planning any trip."],es:["Nuestra fuente precisa que la llegada se hace por el aeropuerto de Kabul. Compruebe las recomendaciones de viaje de su país antes de cualquier proyecto."],ar:["يذكر مصدرنا أن الوصول يكون عبر مطار كابول. راجع نصائح السفر قبل التخطيط لأي رحلة."]},
 "ma:il":{fr:["Notre source mentionne une e-visa, mais nous n'avons pas pu la confirmer sur un portail officiel. Passez par le consulat ou par la page officielle du ministère de l'Intérieur avant tout achat."],en:["Our source mentions an e-visa, but we could not confirm it on an official portal. Check with the consulate or the official page of the Ministry of the Interior before buying anything."],es:["Nuestra fuente menciona un e-visado, pero no hemos podido confirmarlo en un portal oficial. Acuda al consulado o a la página oficial del ministerio del Interior antes de cualquier compra."],ar:["يذكر مصدرنا تأشيرة إلكترونية، لكننا لم نتمكن من تأكيدها على بوابة رسمية. تحقق لدى القنصلية أو من الصفحة الرسمية لوزارة الداخلية قبل أي شراء."]},
 "ma:ae":{fr:["Notre source indique une demande en ligne via les services intelligents, mais les sources ne sont pas d'accord sur les passeports marocains. Utilisez uniquement le portail officiel ICP ou une compagnie aérienne agréée."],en:["Our source mentions an online application through the smart services, but sources disagree for Moroccan passports. Use only the official ICP portal or an approved airline."],es:["Nuestra fuente indica una solicitud en línea a través de los servicios inteligentes, pero las fuentes no coinciden en cuanto a los pasaportes marroquíes. Utilice únicamente el portal oficial ICP o una aerolínea autorizada."],ar:["يذكر مصدرنا طلبًا عبر الإنترنت من خلال الخدمات الذكية، لكن المصادر غير متفقة بخصوص الجواز المغربي. استعمل فقط بوابة الهيئة الاتحادية الرسمية أو شركة طيران معتمدة."]},
 "dz:ae":{fr:["Notre source indique une demande en ligne via les services intelligents, mais les sources ne sont pas d'accord sur les passeports algériens. Utilisez uniquement le portail officiel ICP ou une compagnie aérienne agréée."],en:["Our source mentions an online application through the smart services, but sources disagree for Algerian passports. Use only the official ICP portal or an approved airline."],es:["Nuestra fuente indica una solicitud en línea a través de los servicios inteligentes, pero las fuentes no coinciden en cuanto a los pasaportes argelinos. Utilice únicamente el portal oficial ICP o una aerolínea autorizada."],ar:["يذكر مصدرنا طلبًا عبر الإنترنت من خلال الخدمات الذكية، لكن المصادر غير متفقة بخصوص الجواز الجزائري. استعمل فقط بوابة الهيئة الاتحادية الرسمية أو شركة طيران معتمدة."]},
 "ma:mr":{fr:["Notre source indique une e-visa de 30 jours. Les règles entre pays voisins changent : vérifiez-les avant de payer."],en:["Our source mentions a 30-day e-visa. Rules between neighbouring countries change: check them before paying."],es:["Nuestra fuente indica un e-visado de 30 días. Las normas entre países vecinos cambian: compruébelas antes de pagar."],ar:["يذكر مصدرنا تأشيرة إلكترونية لمدة 30 يومًا. القواعد بين الدول المجاورة تتغير: تحقق منها قبل الدفع."]}
};
function evOri(){return EVORI[S.origin]||null}
function evList(){
  var o=evOri();
  if(!o)return EV.filter(function(c){return !c.only});
  return EV.filter(function(c){return !!o[c.id]});
}
function evType(c){var o=evOri();return o&&o[c.id]?o[c.id][0]:c.type}
function evX(){
  var L=S.lang,b=EVT[L],ov=(EVTO[S.origin]||{})[L];
  if(!ov)return b;
  var r={},k;for(k in b)r[k]=b[k];for(k in ov)r[k]=ov[k];return r;
}
function evStay(code){
  if(!code)return null;
  var n=parseInt(code,10),m=/m$/.test(code);
  return {fr:m?(n+" mois"):(n+" jours"),en:m?(n+(n>1?" months":" month")):(n+" days"),es:m?(n+(n>1?" meses":" mes")):(n+" días"),ar:m?(n===1?"شهر واحد":n+" أشهر"):(n<=10?n+" أيام":n+" يومًا")};
}
function evIntro(c){
  var o=evOri();
  if(!o)return c.intro;
  var a=EVADJ[S.origin],t=o[c.id][0],n=c.n;
  var T={
   evisa:{fr:"e-visa pour les passeports "+a.fr,en:"e-visa for "+a.en+" passports",es:"e-visa para los pasaportes "+a.es,ar:"تأشيرة إلكترونية لجواز السفر "+a.ar},
   mixed:{fr:"e-visa ou visa à l'arrivée pour les passeports "+a.fr,en:"e-visa or visa on arrival for "+a.en+" passports",es:"e-visa o visado a la llegada para los pasaportes "+a.es,ar:"تأشيرة إلكترونية أو عند الوصول لجواز السفر "+a.ar},
   eta:{fr:"autorisation électronique de voyage (ETA) pour les passeports "+a.fr+", qui n'est pas un visa",en:"electronic travel authorisation (ETA) for "+a.en+" passports, which is not a visa",es:"autorización electrónica de viaje (ETA) para los pasaportes "+a.es+", que no es un visado",ar:"إذن سفر إلكتروني (ETA) لجواز السفر "+a.ar+"، وهو ليس تأشيرة"},
   cond:{fr:"démarche en ligne possible sous conditions pour les passeports "+a.fr,en:"online procedure possible under conditions for "+a.en+" passports",es:"trámite en línea posible con condiciones para los pasaportes "+a.es,ar:"إجراء إلكتروني ممكن بشروط لجواز السفر "+a.ar},
   check:{fr:"statut à confirmer pour les passeports "+a.fr,en:"status to confirm for "+a.en+" passports",es:"estado por confirmar para los pasaportes "+a.es,ar:"الوضع يحتاج إلى تأكيد لجواز السفر "+a.ar}
  }[t];
  return {fr:n.fr+" : "+T.fr+" (Wikipedia, novembre 2026).",en:n.en+": "+T.en+" (Wikipedia, November 2026).",es:(n.es||n.en)+": "+T.es+" (Wikipedia, noviembre de 2026).",ar:n.ar+": "+T.ar+" (ويكيبيديا، نوفمبر 2026)."};
}
function evNotes(c){
  var o=evOri();
  if(!o)return c.notes;
  var a=EVADJ[S.origin],st=evStay(o[c.id][1]),ex=EVEXTRA[S.origin+":"+c.id],r={fr:[],en:[],es:[],ar:[]};
  if(c.notes&&c.notes.fr){
    c.notes.fr.forEach(function(s,i){
      if(/tunisi|^S[ée]jour|^Stay/i.test(s))return;
      r.fr.push(s);r.en.push(c.notes.en[i]);r.es.push((c.notes.es||c.notes.en)[i]);r.ar.push(c.notes.ar[i]);
    });
  }
  if(st){
    r.fr.unshift("Séjour indiqué par notre source : "+st.fr+" (indicatif).");
    r.en.unshift("Stay shown by our source: "+st.en+" (indicative).");
    r.es.unshift("Estancia indicada por nuestra fuente: "+st.es+" (orientativo).");
    r.ar.unshift("مدة الإقامة حسب مصدرنا: "+st.ar+" (للاسترشاد).");
  }
  if(ex){r.fr=ex.fr.concat(r.fr);r.en=ex.en.concat(r.en);r.es=(ex.es||ex.en).concat(r.es);r.ar=ex.ar.concat(r.ar)}
  var g={fr:"Ces conditions concernent un passeport "+a.fr.replace(/s$/,"")+". Confirmez les règles et les frais sur le portail officiel avant de payer.",en:"These conditions are for "+(/^[AEIOU]/.test(a.en)?"an ":"a ")+a.en+" passport. Confirm the rules and fees on the official portal before paying.",es:"Estas condiciones se refieren a un pasaporte "+a.es.replace(/íes$/,"í").replace(/s$/,"")+". Confirme las normas y las tasas en el portal oficial antes de pagar.",ar:"هذه الشروط خاصة بجواز السفر "+a.ar+". تأكد من القواعد والرسوم على البوابة الرسمية قبل الدفع."};
  r.fr.push(g.fr);r.en.push(g.en);r.es.push(g.es);r.ar.push(g.ar);
  return r;
}
/* ===== Moteur « Passeport ➔ Destination » =====
   Données : visa-matrix.json (Passport Index, licence MIT), fabriqué par tools/build-matrix.mjs. Chargé seulement à l'ouverture de la section.
   Les fiches tunisiennes, marocaines et algériennes du site (plus récentes) passent avant la matrice, et l'écart est affiché.
   VMLINK, VMDELAY et VMCOND ne contiennent que des informations lues sur des pages officielles (5 déc. 2026) : ne rien ajouter de mémoire. */
var VM=null,VMSTATE="";
var VMDATE="2026-02-17",VMSRC="https://github.com/imorte/passport-index-data";
var VMLINK={us:"https://esta.cbp.dhs.gov",gb:"https://www.gov.uk/eta",ca:"https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta/apply.html",nz:"https://nzeta.immigration.govt.nz",tr:"https://www.evisa.gov.tr"};
var VMDELAY={
 "us:t":{fr:"prévoir 72 heures",en:"allow 72 hours",es:"prever 72 horas",ar:"احسب 72 ساعة",de:"72 Stunden einplanen", zh: "预留 72 小时",pt:"contar com 72 horas"},
 "gb:t":{fr:"souvent quelques minutes ; prévoir 3 jours ouvrables",en:"often minutes; allow 3 working days",es:"a menudo minutos; prever 3 días hábiles",ar:"غالبًا خلال دقائق؛ احسب 3 أيام عمل",de:"oft in Minuten; 3 Werktage einplanen", zh: "通常需要几分钟；建议预留 3 个工作日",pt:"muitas vezes minutos; contar com 3 dias úteis"},
 "ca:t":{fr:"la plupart des demandes en quelques minutes",en:"most applications within minutes",es:"la mayoría en pocos minutos",ar:"معظم الطلبات خلال دقائق",de:"meist innerhalb weniger Minuten", zh: "大多数申请在几分钟内处理完成",pt:"a maioria em poucos minutos"},
 "nz:t":{fr:"jusqu'à 72 heures",en:"up to 72 hours",es:"hasta 72 horas",ar:"حتى 72 ساعة",de:"bis zu 72 Stunden", zh: "最长 72 小时",pt:"até 72 horas"},
 "az:e":{fr:"3 jours ouvrables (urgent : 3 heures)",en:"3 working days (urgent: 3 hours)",es:"3 días hábiles (urgente: 3 horas)",ar:"3 أيام عمل (المستعجل: 3 ساعات)",de:"3 Werktage (eilig: 3 Stunden)", zh: "3 个工作日（加急：3 小时）",pt:"3 dias úteis (urgente: 3 horas)"}
};
var VMCOND={
 mx:{url:"https://consulmex.sre.gob.mx/toronto/index.php/en/servicesforeigners/visas",only:"v",t:{
  fr:"Pas besoin de visa mexicain (tourisme, affaires, transit) avec un visa valide des États-Unis, du Canada, du Japon, du Royaume-Uni ou d'un pays Schengen.",
  en:"No Mexican visa needed (tourism, business, transit) with a valid visa from the United States, Canada, Japan, the United Kingdom or a Schengen country.",
  es:"No se necesita visado mexicano (turismo, negocios, tránsito) con un visado válido de Estados Unidos, Canadá, Japón, Reino Unido o un país Schengen.",
  ar:"لا حاجة إلى تأشيرة مكسيكية (سياحة، أعمال، عبور) لمن يحمل تأشيرة سارية من الولايات المتحدة أو كندا أو اليابان أو المملكة المتحدة أو إحدى دول شنغن.",
  de:"Kein mexikanisches Visum nötig (Tourismus, Geschäft, Transit) mit gültigem Visum der USA, Kanadas, Japans, des Vereinigten Königreichs oder eines Schengen-Staats.", zh: "持有美国、加拿大、日本、英国或申根国家有效签证的旅客，无需申请墨西哥签证（旅游、商务、过境）。",
  pt:"Não é preciso visto mexicano (turismo, negócios, trânsito) com visto válido dos Estados Unidos, Canadá, Japão, Reino Unido ou de um país Schengen."}},
 "dz>tr":{url:"https://www.mfa.gov.tr/visa-information-for-foreigners.en.mfa",t:{
  fr:"Sans visa avant 15 ans et après 50 ans (90 jours sur 180). De 15 à 50 ans : visa requis. E-visa d'un mois, une entrée, pour les 15-18 ans et 35-50 ans avec un visa ou titre de séjour Schengen, américain, britannique ou irlandais valide.",
  en:"Visa-free under 15 and over 50 (90 days in 180). Ages 15 to 50: visa required. One-month single-entry e-Visa for ages 15-18 and 35-50 holding a valid Schengen, US, UK or Irish visa or residence permit.",
  es:"Sin visado antes de los 15 años y después de los 50 (90 días de 180). De 15 a 50: se exige visado. E-visado de un mes, una entrada, para 15-18 y 35-50 años con visado o permiso de residencia Schengen, estadounidense, británico o irlandés válido.",
  ar:"بدون تأشيرة لمن هم دون 15 سنة أو فوق 50 سنة (90 يومًا خلال 180). من 15 إلى 50 سنة: التأشيرة مطلوبة. تأشيرة إلكترونية لشهر ودخول واحد للفئتين 15-18 و35-50 سنة مع تأشيرة أو إقامة سارية لشنغن أو أمريكية أو بريطانية أو أيرلندية.",
  de:"Visumfrei unter 15 und über 50 Jahren (90 Tage in 180). Von 15 bis 50: Visum nötig. E-Visum für einen Monat, einmalige Einreise, für 15–18 und 35–50 Jahre mit gültigem Visum oder Aufenthaltstitel (Schengen, USA, Großbritannien oder Irland).", zh: "15 岁以下和 50 岁以上免签（180 天内停留 90 天）。15 至 50 岁：需要签证。持有有效申根、美国、英国或爱尔兰签证或居留许可的 15–18 岁及 35–50 岁申请人，可申请有效期一个月的单次入境电子签证。",
  pt:"Sem visto antes dos 15 e depois dos 50 anos (90 dias em 180). Dos 15 aos 50: visto obrigatório. E-visto de um mês, uma entrada, para 15-18 e 35-50 anos com visto ou título de residência Schengen, dos EUA, Reino Unido ou Irlanda válido."}}
};
var VMX={
 fr:{pass:"Passeport de départ",dest:"Pays de destination",sel:"Choisir un pays",load:"Chargement des données…",err:"Impossible de charger les données. Réessayez.",retry:"Réessayer",same:"C'est le pays du passeport.",f:"Sans visa",e:"e-Visa obligatoire en ligne",t:"Autorisation électronique (eTA / ESTA)",a:"Visa à l'arrivée",v:"Visa consulaire classique",n:"Entrée refusée",m:"e-Visa ou visa à l'arrivée",q:"Statut non renseigné",stay:"Durée autorisée",days:"{n} jours",delay:"Délai moyen",nodelay:"à vérifier sur le portail officiel",df:"Aucune demande de visa avant le départ. Vérifiez la validité du passeport exigée.",de:"Demande à faire en ligne avant le départ, sur le portail du gouvernement.",dt:"Dispense de visa, mais enregistrement en ligne obligatoire avant le départ.",da:"Visa payable directement à l'aéroport d'arrivée.",dv:"Dossier papier à déposer à l'ambassade ou au centre agréé.",dn:"Ce passeport n'est pas admis, selon la source.",dm:"Démarche en ligne ou à l'arrivée, selon le cas.",cond:"Condition",portal:"Portail officiel ↗",find:"Chercher le site officiel ↗",rule:"Voir la règle officielle ↗",sheet:"Voir la fiche détaillée",diff:"Notre fiche (Wikipedia, 2026) diffère de Passport Index, qui indique : {s}. À confirmer avant tout paiement.",check:"Statut à confirmer : nos sources ne concordent pas.",src:"Source : Passport Index (données ouvertes, mise à jour du {d}). Indicatif : les règles changent, confirmez auprès des autorités du pays."},
 en:{pass:"Departure passport",dest:"Destination country",sel:"Choose a country",load:"Loading data…",err:"Could not load the data. Try again.",retry:"Try again",same:"This is the passport country.",f:"Visa-free",e:"e-Visa required online",t:"Electronic authorisation (eTA / ESTA)",a:"Visa on arrival",v:"Consular visa",n:"No admission",m:"e-Visa or visa on arrival",q:"No status recorded",stay:"Permitted stay",days:"{n} days",delay:"Average processing time",nodelay:"check the official portal",df:"No visa application before departure. Check the passport validity required.",de:"Apply online before departure, on the government portal.",dt:"No visa needed, but online registration is required before departure.",da:"Visa paid directly at the arrival airport.",dv:"Paper file to submit at the embassy or an approved centre.",dn:"This passport is not admitted, according to the source.",dm:"Online or on arrival, depending on the case.",cond:"Condition",portal:"Official portal ↗",find:"Search for the official site ↗",rule:"Read the official rule ↗",sheet:"Open the detailed sheet",diff:"Our sheet (Wikipedia, 2026) differs from Passport Index, which shows: {s}. Confirm before paying anything.",check:"Status to confirm: our sources do not agree.",src:"Source: Passport Index (open data, updated {d}). Indicative: rules change, confirm with the country's authorities."},
 es:{pass:"Pasaporte de salida",dest:"País de destino",sel:"Elegir un país",load:"Cargando datos…",err:"No se pudieron cargar los datos. Inténtelo de nuevo.",retry:"Reintentar",same:"Es el país del pasaporte.",f:"Sin visado",e:"E-visado obligatorio en línea",t:"Autorización electrónica (eTA / ESTA)",a:"Visado a la llegada",v:"Visado consular",n:"Entrada denegada",m:"E-visado o visado a la llegada",q:"Sin información",stay:"Estancia permitida",days:"{n} días",delay:"Plazo medio",nodelay:"consultar el portal oficial",df:"No hay que pedir visado antes de salir. Compruebe la validez exigida del pasaporte.",de:"Se solicita en línea antes de salir, en el portal del gobierno.",dt:"Exento de visado, pero con registro en línea obligatorio antes de salir.",da:"Visado pagado en el aeropuerto de llegada.",dv:"Expediente en papel en la embajada o centro autorizado.",dn:"Este pasaporte no es admitido, según la fuente.",dm:"En línea o a la llegada, según el caso.",cond:"Condición",portal:"Portal oficial ↗",find:"Buscar el sitio oficial ↗",rule:"Ver la norma oficial ↗",sheet:"Ver la ficha detallada",diff:"Nuestra ficha (Wikipedia, 2026) difiere de Passport Index, que indica: {s}. Confirme antes de pagar.",check:"Estado por confirmar: nuestras fuentes no coinciden.",src:"Fuente: Passport Index (datos abiertos, actualización del {d}). Orientativo: las normas cambian, confirme con las autoridades del país."},
 ar:{pass:"جواز سفر المغادرة",dest:"بلد الوجهة",sel:"اختر بلدًا",load:"جارٍ تحميل البيانات…",err:"تعذر تحميل البيانات. حاول من جديد.",retry:"إعادة المحاولة",same:"هذا بلد جواز السفر.",f:"بدون تأشيرة",e:"تأشيرة إلكترونية إلزامية",t:"إذن سفر إلكتروني (eTA / ESTA)",a:"تأشيرة عند الوصول",v:"تأشيرة قنصلية",n:"الدخول مرفوض",m:"تأشيرة إلكترونية أو عند الوصول",q:"لا توجد معلومة",stay:"مدة الإقامة المسموحة",days:"{n} يومًا",delay:"متوسط المهلة",nodelay:"راجع البوابة الرسمية",df:"لا حاجة لطلب تأشيرة قبل السفر. تحقق من مدة صلاحية الجواز المطلوبة.",de:"يقدم الطلب عبر الإنترنت قبل السفر على البوابة الحكومية.",dt:"معفى من التأشيرة لكن التسجيل الإلكتروني إلزامي قبل السفر.",da:"تدفع التأشيرة مباشرة في مطار الوصول.",dv:"ملف ورقي يودع في السفارة أو المركز المعتمد.",dn:"هذا الجواز غير مقبول حسب المصدر.",dm:"عبر الإنترنت أو عند الوصول حسب الحالة.",cond:"شرط",portal:"البوابة الرسمية ↗",find:"ابحث عن الموقع الرسمي ↗",rule:"اطلع على القاعدة الرسمية ↗",sheet:"عرض البطاقة المفصلة",diff:"بطاقتنا (ويكيبيديا 2026) تختلف عن Passport Index الذي يذكر: {s}. تأكد قبل أي دفع.",check:"الوضع يحتاج إلى تأكيد: مصادرنا غير متطابقة.",src:"المصدر: Passport Index (بيانات مفتوحة، تحديث {d}). للاسترشاد: القواعد تتغير، تأكد لدى سلطات البلد."},
 de:{pass:"Reisepass (Ausstellungsland)",dest:"Reiseziel",sel:"Land wählen",load:"Daten werden geladen…",err:"Die Daten konnten nicht geladen werden. Bitte erneut versuchen.",retry:"Erneut versuchen",same:"Das ist das Land des Reisepasses.",f:"Visumfrei",e:"E-Visum (online) erforderlich",t:"Elektronische Reisegenehmigung (eTA / ESTA)",a:"Visum bei Ankunft",v:"Reguläres Visum (Botschaft)",n:"Einreise verweigert",m:"E-Visum oder Visum bei Ankunft",q:"Keine Angabe",stay:"Erlaubter Aufenthalt",days:"{n} Tage",delay:"Durchschnittliche Dauer",nodelay:"auf dem amtlichen Portal prüfen",df:"Kein Visumantrag vor der Abreise. Prüfen Sie die verlangte Gültigkeit des Reisepasses.",de:"Vor der Abreise online auf dem Regierungsportal beantragen.",dt:"Kein Visum, aber Online-Registrierung vor der Abreise Pflicht.",da:"Visum wird direkt am Ankunftsflughafen bezahlt.",dv:"Unterlagen bei der Botschaft oder einem zugelassenen Zentrum einreichen.",dn:"Dieser Reisepass wird laut Quelle nicht zugelassen.",dm:"Online oder bei Ankunft, je nach Fall.",cond:"Bedingung",portal:"Amtliches Portal ↗",find:"Offizielle Website suchen ↗",rule:"Offizielle Regel lesen ↗",sheet:"Ausführliches Infoblatt öffnen",diff:"Unser Infoblatt (Wikipedia, 2026) weicht von Passport Index ab, dort steht: {s}. Vor jeder Zahlung bestätigen lassen.",check:"Status bitte prüfen: unsere Quellen stimmen nicht überein.",src:"Quelle: Passport Index (offene Daten, Stand {d}). Ohne Gewähr: Regeln ändern sich, bitte bei den Behörden des Landes bestätigen."}, zh: {pass:"出发护照",dest:"目的地国家",sel:"选择一个国家",load:"正在加载数据……",err:"无法加载数据。请重试。",retry:"重试",same:"这是护照所属国家。",f:"免签",e:"需要在线申请电子签证",t:"电子旅行授权（eTA / ESTA）",a:"落地签",v:"领事签证",n:"禁止入境",m:"电子签证或落地签",q:"未记录状态",stay:"允许停留时间",days:"{n} 天",delay:"平均处理时间",nodelay:"请查看官方门户网站",df:"出发前无需申请签证。请核实所需的护照有效期。",de:"出发前请通过政府门户网站在线申请。",dt:"无需签证，但出发前必须在线登记。",da:"在抵达机场直接支付签证费用。",dv:"需向使馆或获批准的签证中心提交纸质申请材料。",dn:"根据该来源，此护照持有人不允许入境。",dm:"根据具体情况，可在线申请或抵达时办理。",cond:"条件",portal:"官方门户网站 ↗",find:"搜索官方网站 ↗",rule:"阅读官方规定 ↗",sheet:"打开详细信息页",diff:"我们的信息页（Wikipedia，2026）与 Passport Index 的信息不同，后者显示：{s}。请在支付任何费用前确认。",check:"状态有待确认：我们的来源信息不一致。",src:"来源：Passport Index（开放数据，更新于 {d}）。仅供参考：规定可能发生变化，请向该国主管机关确认。"},
 pt:{pass:"Passaporte de partida",dest:"País de destino",sel:"Escolher um país",load:"A carregar os dados…",err:"Não foi possível carregar os dados. Tente novamente.",retry:"Tentar novamente",same:"É o país do passaporte.",f:"Sem visto",e:"E-visto obrigatório online",t:"Autorização eletrónica (eTA / ESTA)",a:"Visto à chegada",v:"Visto consular",n:"Entrada recusada",m:"E-visto ou visto à chegada",q:"Sem informação",stay:"Estadia permitida",days:"{n} dias",delay:"Prazo médio",nodelay:"consultar o portal oficial",df:"Sem pedido de visto antes da partida. Verifique a validade exigida do passaporte.",de:"Pedido online antes da partida, no portal do governo.",dt:"Isento de visto, mas com registo online obrigatório antes da partida.",da:"Visto pago diretamente no aeroporto de chegada.",dv:"Processo em papel a entregar na embaixada ou centro autorizado.",dn:"Este passaporte não é admitido, segundo a fonte.",dm:"Online ou à chegada, conforme o caso.",cond:"Condição",portal:"Portal oficial ↗",find:"Procurar o site oficial ↗",rule:"Ver a regra oficial ↗",sheet:"Ver a ficha detalhada",diff:"A nossa ficha (Wikipedia, 2026) difere do Passport Index, que indica: {s}. Confirme antes de pagar.",check:"Estado por confirmar: as nossas fontes não coincidem.",src:"Fonte: Passport Index (dados abertos, atualização de {d}). Indicativo: as regras mudam, confirme junto das autoridades do país."}
};
function vmLang(){var p=typeof PREF!=="undefined"?PREF:"";return VMX[p]?p:(VMX[S.lang]?S.lang:"en")}
var VMNAMES={};
function vmName(code,L){
  try{if(!VMNAMES[L])VMNAMES[L]=new Intl.DisplayNames([L],{type:"region"});return VMNAMES[L].of(code.toUpperCase())||code.toUpperCase()}catch(e){return code.toUpperCase()}
}
function vmLoad(){
  if(VM||VMSTATE==="load"||typeof fetch!=="function")return;
  VMSTATE="load";
  fetch("./visa-matrix.json").then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(j){VM=j;VMSTATE="";render()}).catch(function(){VMSTATE="err";render()});
}
function vmPick(id,v){
  v=/^[A-Z]{2}$/.test(v)?v:"";
  if(id==="vm-d"){S.pd=v;return}
  S.pp=v;
  var o=v.toLowerCase();
  if(["tn","ma","dz"].indexOf(o)>=0&&o!==S.origin){S.origin=o;S.country="fr";applyOrigin();evk=""}
}
function vmCell(p,d){
  var i=VM.codes.indexOf(d);
  return i<0||!VM.rows[p]?"?":VM.rows[p].split(",")[i];
}
/* Statut affiché : {k:f|e|t|a|v|n|m|q, days, other:statut de la matrice s'il diffère de notre fiche, check, sheet} */
function vmStatus(p,d){
  var c=vmCell(p,d),k=/^\d+$/.test(c)?"f":("etavnf".indexOf(c)>=0&&c.length===1?c:"q"),r={k:k,days:/^\d+$/.test(c)?c:""};
  var o=p.toLowerCase(),id=d.toLowerCase();
  if(["tn","ma","dz"].indexOf(o)<0||o!==S.origin||!evList().some(function(x){return x.id===id}))return r;
  r.sheet=id;
  var ty=evType(evFind(id)),want={evisa:"e",eta:"t",mixed:"m"}[ty];
  if(ty==="check"){r.check=true;return r}
  if(!want||want===k||(want==="m"&&(k==="e"||k==="a"))){if(want==="m")r.k="m";return r}
  return {k:want,days:"",other:k,sheet:id};
}
function vmResult(p,d,L){
  var T=VMX[L];
  if(p===d)return '<p class="ag-sub">'+T.same+'</p>';
  var r=vmStatus(p,d),id=d.toLowerCase(),name=vmName(d,L);
  var h='<div class="panel evdetail vmres" role="status"><div class="evhead"><span class="flag">'+flag(id)+'</span><div class="evhd"><b class="evname">'+name+'</b><span class="vmtag" data-s="'+r.k+'">'+T[r.k]+'</span></div></div>';
  if(T["d"+r.k])h+='<p class="evintro">'+T["d"+r.k]+'</p>';
  h+='<dl class="vmfacts">';
  if(r.days)h+='<div><dt>'+T.stay+'</dt><dd>'+T.days.replace("{n}",r.days)+'</dd></div>';
  var delay=VMDELAY[id+":"+r.k];
  if(r.k==="e"||r.k==="t"||r.k==="m")h+='<div><dt>'+T.delay+'</dt><dd>'+(delay?delay[L]:T.nodelay)+'</dd></div>';
  h+='</dl>';
  var cond=[],rule="",x=VMCOND[p.toLowerCase()+">"+id]||VMCOND[id];
  if(x&&(!x.only||x.only===r.k)){cond.push(x.t[L]);rule=x.url}
  else if(r.sheet){
    var ex=EVEXTRA[S.origin+":"+id],N=evNotes(evFind(id)),lg=N[L]?L:"en",FR=N.fr;
    FR.forEach(function(s,i){if(/Schengen|Royaume-Uni|États-Unis|américain|britannique/.test(s)&&N[lg][i])cond.push(N[lg][i])});
    if(ex&&!cond.length)cond=(ex[lg]||ex.en).slice();
  }
  if(cond.length)h+='<div class="vmcond"><b>'+T.cond+'</b>'+cond.map(function(s){return '<p>'+s+'</p>'}).join("")+'</div>';
  if(r.other)h+='<div class="book"><p>'+T.diff.replace("{s}",T[r.other])+'</p></div>';
  if(r.check)h+='<div class="book"><p>'+T.check+'</p></div>';
  if(r.k==="e"||r.k==="t"||r.k==="m"){
    var url=VMLINK[id]||vmUrl(id);
    var q="https://www.google.com/search?q="+encodeURIComponent("official "+(r.k==="t"?"electronic travel authorisation ":"e-visa ")+vmName(d,"en")+" government");
    h+='<a class="pay wide" href="'+(url||q)+'" target="_blank" rel="noopener noreferrer">'+(url?T.portal:T.find)+'</a>';
    if(url)h+='<p class="evaddr"><span class="evhost" dir="ltr">'+url.replace(/^https:\/\//,"").split("/")[0]+'</span></p>';
  }
  if(rule)h+='<p><a href="'+rule+'" target="_blank" rel="noopener noreferrer">'+T.rule+'</a></p>';
  if(r.sheet)h+='<button type="button" class="evrow" data-ev="'+r.sheet+'"><span class="cn">'+T.sheet+'</span>'+EVARROW+'</button>';
  return h+'</div>';
}
function vmUrl(id){var c=EV.filter(function(x){return x.id===id})[0]||evFind(id);return c&&c.url||""}
function vmHtml(){
  var L=vmLang(),T=VMX[L];
  if(!VM){
    vmLoad();
    return '<div class="vmbox"><p class="ag-sub">'+(VMSTATE==="err"?T.err+' <button type="button" class="evrow" id="vm-retry"><span class="cn">'+T.retry+'</span></button>':T.load)+'</p></div>';
  }
  var p=S.pp||S.origin.toUpperCase(),d=S.pd||"";
  var list=VM.codes.map(function(c){return [c,vmName(c,L)]}).sort(function(a,b){return a[1].localeCompare(b[1],L)});
  var sel=function(id,label,val,empty){
    return '<div class="field"><label class="q-label" for="'+id+'">'+label+'</label><select class="sel" id="'+id+'">'+(empty?'<option value="">'+T.sel+'</option>':'')+list.map(function(c){return '<option value="'+c[0]+'"'+(c[0]===val?' selected':'')+'>'+c[1]+'</option>'}).join("")+'</select></div>';
  };
  var date=VMDATE;
  try{date=new Date((VM.updated||VMDATE)+"T12:00:00Z").toLocaleDateString(L,{day:"numeric",month:"long",year:"numeric"})}catch(e){}
  return '<div class="vmbox">'+sel("vm-p",T.pass,p,false)+'<div class="vmarrow" aria-hidden="true">↓</div>'+sel("vm-d",T.dest,d,true)+(d?vmResult(p,d,L):'')+'<p class="rf-sub">'+T.src.replace("{d}",'<a href="'+VMSRC+'" target="_blank" rel="noopener noreferrer">'+date+'</a>')+'</p></div>';
}
function evListHtml(){
  var x=evX(),L=S.lang,X=EVCX[L],EVL=evList();
  var h='<div class="evwrap"><div class="book"><p>'+x.listWarn+'</p></div>';
  h+=vmHtml();
  if(!evk||!EVCN[L][evk]){
    var SH={fr:{eu:"Europe",af:"Afrique",na:"Amérique du Nord",sa:"Amérique du Sud",as:"Asie",oc:"Océanie"},en:{eu:"Europe",af:"Africa",na:"North America",sa:"South America",as:"Asia",oc:"Oceania"},es:{eu:"Europa",af:"África",na:"Norteamérica",sa:"Sudamérica",as:"Asia",oc:"Oceanía"},ar:{eu:"أوروبا",af:"أفريقيا",na:"أمريكا الشمالية",sa:"أمريكا الجنوبية",as:"آسيا",oc:"أوقيانوسيا"}};
    var tot=EVL.length;
    h+='<p class="ag-sub c">'+X.pick+'<br><b>'+vmName(S.origin,vmLang())+'</b></p><div class="cring" role="group" aria-label="'+x.cardTitle+'"><div class="chub"><b>'+x.cardTitle+'</b><small>'+tot+' '+X.n[tot>1?1:0]+'</small></div>';
    ["eu","af","na","sa","as","oc"].forEach(function(k,i){
      var n=EVL.filter(function(c){return EVCONT[c.id]===k}).length;
      h+='<button type="button" class="cring-b" data-evk="'+k+'" data-k="'+k+'" style="--i:'+i+'" aria-label="'+EVCN[L][k]+(n?', '+n+' '+X.n[n>1?1:0]:'')+'"><svg viewBox="0 0 24 24" aria-hidden="true">'+EVCI[k]+'</svg><span>'+SH[L][k]+'</span>'+(n?'<i class="cbadge">'+n+'</i>':'')+'</button>';
    });
    return h+'</div><p class="ag-note">'+x.notListed+'</p></div>';
  }
  var list=EVL.filter(function(c){return EVCONT[c.id]===evk}).sort(function(a,b){return evKey(a,L).localeCompare(evKey(b,L),L)});
  h+='<p><button type="button" class="evrow" data-evk="" style="max-width:100%"><span class="cn">'+X.back+'</span></button></p>';
  h+='<h2 style="margin:14px 0 8px;font-size:1.1rem">'+EVCN[L][evk]+'</h2>';
  if(!list.length)return h+'<p class="ag-sub">'+X.soon+'</p><p class="ag-note">'+x.notListed+'</p></div>';
  h+='<ul class="evlist">';
  list.forEach(function(c){h+='<li><button type="button" class="evrow" data-ev="'+c.id+'"><span class="flag">'+evFlag(c.id)+'</span><span class="cn">'+c.n[L]+'</span><span class="evtag'+(evType(c)==="check"?' warn':'')+'">'+x.type[evType(c)]+'</span>'+EVARROW+'</button></li>'});
  return h+'</ul><p class="ag-note">'+x.notListed+'</p></div>';
}
function evDetailHtml(t){
  var x=evX(),L=S.lang,c=evFind(S.evc),ty=evType(c);
  var h='<div class="evwrap"><div class="panel evdetail"><div class="evhead"><span class="flag">'+evFlag(c.id)+'</span><div class="evhd"><b class="evname">'+c.n[L]+'</b><span class="evtag'+(ty==="check"?' warn':'')+'">'+x.type[ty]+'</span></div></div>';
  h+='<p class="evintro">'+evIntro(c)[L]+'</p>';
  if(ty==="check")h+='<div class="book"><p>'+x.confirmBox+'</p></div>';
  var evu=c.url||('https://www.google.com/search?q='+encodeURIComponent('site officiel e-visa '+c.n.fr+' gouvernement'));
  h+='<a class="pay wide" href="'+evu+'" target="_blank" rel="noopener noreferrer">'+(c.url?x.portalBtn:x.portalSearch)+'</a>';
  h+=(c.host?'<p class="evaddr">'+x.portalAddr+' <span class="evhost" dir="ltr">'+c.host+'</span></p><p class="rf-sub">'+x.portalWarn+'</p>':'')+'</div>';
  h+='<section class="group"><h2>'+x.notesTitle+'</h2><ul class="adv">'+evNotes(c)[L].map(function(n){return '<li>'+n+'</li>'}).join("")+'</ul></section>';
  h+=needsHtml(t);
  h+='<section class="group"><h2>'+x.prepTitle+'</h2><p class="ag-sub">'+x.prepSub+'</p>';
  x.prep.forEach(function(p){var on=!!S.done[p[0]];h+='<label class="item'+(on?' on':'')+'"><input type="checkbox" data-id="'+p[0]+'"'+(on?' checked':'')+'><span class="i-body"><span class="i-title">'+p[1]+'</span><span class="i-note">'+p[2]+'</span></span></label>'});
  h+='</section><section class="group"><h2>'+x.pitTitle+'</h2><ul class="adv">'+x.pits.map(function(n){return '<li>'+n+'</li>'}).join("")+'</ul></section>';
  return h+'<p class="ag-note">'+x.srcNote+'</p></div>';
}
function evTitle(){var c=evFind(S.evc);return c?c.n[S.lang]+" · e-Visa":""}
/* ===== Mise à jour ciblée du DOM =====
   render() continue de produire du HTML, mais patchHTML() compare le résultat au DOM existant et ne modifie que les
   nœuds texte et les attributs qui changent : le focus, la sélection, le défilement et les saisies ne sont plus perdus.
   Les éléments portant data-id / data-c / data-agent / id servent de clés pour réutiliser les bons nœuds dans les listes. */
var KEEP_CLS={rv:1,"in":1};
function keyOf(n){return n.nodeType===1?(n.getAttribute("data-id")||n.getAttribute("data-c")||n.getAttribute("data-agent")||n.id||null):null}
function sameNode(a,b){
  if(a.nodeType!==b.nodeType)return false;
  if(a.nodeType!==1)return true;
  if(a.nodeName!==b.nodeName)return false;
  var ka=keyOf(a),kb=keyOf(b);
  return ka===kb||(!ka&&!kb);
}
function syncAttrs(a,b){
  var i,n,v,reveal=a.hasAttribute("data-rv"),cur=a.getAttribute("class")||"",keep=[];
  if(reveal)cur.split(/\s+/).forEach(function(c){if(KEEP_CLS[c])keep.push(c)});
  var want=((b.getAttribute("class")||"")+(keep.length?" "+keep.join(" "):"")).trim();
  if(cur!==want){if(want)a.setAttribute("class",want);else a.removeAttribute("class")}
  for(i=0;i<b.attributes.length;i++){
    n=b.attributes[i].name;v=b.attributes[i].value;
    if(n==="class"||(n==="style"&&reveal))continue;
    if(a.getAttribute(n)!==v)a.setAttribute(n,v);
  }
  for(i=a.attributes.length-1;i>=0;i--){
    n=a.attributes[i].name;
    if(n==="class"||n==="data-rv"||(n==="style"&&reveal))continue;
    if(!b.hasAttribute(n))a.removeAttribute(n);
  }
}
function syncControl(a,b){
  var t=a.nodeName,focus=document.activeElement===a,v;
  if(t==="INPUT"){
    if(a.type==="checkbox"||a.type==="radio"){v=b.hasAttribute("checked");if(a.checked!==v)a.checked=v}
    else if(!focus){v=b.getAttribute("value")||"";if(a.value!==v)a.value=v}
  }else if(t==="TEXTAREA"){
    if(!focus){v=b.textContent;if(a.value!==v)a.value=v}
  }else if(t==="SELECT"){
    var opts=b.querySelectorAll("option"),want=-1,i;
    for(i=0;i<opts.length;i++){if(opts[i].hasAttribute("selected")){want=i;break}}
    if(want<0)want=0;
    if(a.selectedIndex!==want)a.selectedIndex=want;
  }
}
function morphNode(a,b){
  if(a.nodeType!==1){if(a.nodeValue!==b.nodeValue)a.nodeValue=b.nodeValue;return}
  syncAttrs(a,b);
  if(a.nodeName!=="TEXTAREA")morphChildren(a,b);
  if(a.nodeName==="INPUT"||a.nodeName==="TEXTAREA"||a.nodeName==="SELECT")syncControl(a,b);
}
function morphChildren(from,to){
  var live={},i,n=to.childNodes.length;
  for(i=0;i<from.childNodes.length;i++){var k0=keyOf(from.childNodes[i]);if(k0&&!live[k0])live[k0]=from.childNodes[i]}
  for(i=0;i<n;i++){
    var nb=to.childNodes[i],na=from.childNodes[i],k=keyOf(nb);
    if(k&&live[k]&&live[k]!==na){from.insertBefore(live[k],na||null);na=live[k]}
    if(!na){from.appendChild(nb.cloneNode(true));continue}
    if(!sameNode(na,nb)){from.replaceChild(nb.cloneNode(true),na);continue}
    morphNode(na,nb);
  }
  while(from.childNodes.length>n)from.removeChild(from.lastChild);
}
function patchHTML(el,html){var t=document.createElement("template");t.innerHTML=html;morphChildren(el,t.content)}
/* Les conteneurs de rendu reçoivent un « innerHTML » qui applique patchHTML : le reste du code n'a pas à changer. */
(function(){
  var d=Object.getOwnPropertyDescriptor(Element.prototype,"innerHTML");
  ["h1","stepper","home","mode","dest","panel","req","tools","evisa","list","refus","sponsors","dock","nav","links","legal"].forEach(function(id){
    var el=document.getElementById(id);if(!el)return;
    Object.defineProperty(el,"innerHTML",{configurable:true,get:function(){return d.get.call(el)},set:function(h){patchHTML(el,String(h))}});
  });
})();

/* ===== API publique d'éligibilité passeport ===== */
var VISA_API_BASE="https://visa-proxy.rabehfly.workers.dev";
var VISA_RULES_URL=VISA_API_BASE+"/v1/rules";
var VISA_CHECK_URL=VISA_API_BASE+"/v1/check";
var VISA_RULES=null,VISA_RULES_STATE="loading";
var VISA_SCHENGEN=["fr","de","it","es","be","nl","ch","at","dk","fi","pt","gr","pl","cz","hu","se","mt","lu","hr","si","sk","lt","lv","ee","is","li","bg","ro"];
var VCEL={nationality:S.origin||"tn",departureDate:"",returnDate:"",passportIssueDate:"",passportExpiry:"",blankPages:"2",busy:false,result:null,error:""};
/* Libellés des points à revoir renvoyés par l'API d'éligibilité (codes techniques -> phrases FR/EN/AR). Code inconnu : affiché tel quel. */
var VCE_ISSUES={
 dates_invalid:{fr:"Dates de voyage manquantes ou incohérentes (le retour doit suivre le départ).",en:"Travel dates missing or inconsistent (return must be after departure).",es:"Fechas de viaje ausentes o incoherentes (el regreso debe ser posterior a la salida).",ar:"تواريخ السفر ناقصة أو غير متناسقة (يجب أن يكون الرجوع بعد الذهاب)."},
 passport_expiry_missing_or_invalid:{fr:"Date d'expiration du passeport manquante ou invalide.",en:"Passport expiry date missing or invalid.",es:"Fecha de caducidad del pasaporte ausente o no válida.",ar:"تاريخ انتهاء جواز السفر ناقص أو غير صالح."},
 passport_issue_date_missing_or_invalid:{fr:"Date de délivrance du passeport manquante ou invalide.",en:"Passport issue date missing or invalid.",es:"Fecha de expedición del pasaporte ausente o no válida.",ar:"تاريخ إصدار جواز السفر ناقص أو غير صالح."},
 passport_validity_below_destination_rule:{fr:"Le passeport doit rester valable au moins 3 mois après la date de retour.",en:"The passport must remain valid for at least 3 months after the return date.",es:"El pasaporte debe seguir siendo válido al menos 3 meses después de la fecha de regreso.",ar:"يجب أن يبقى جواز السفر صالحاً 3 أشهر على الأقل بعد تاريخ الرجوع."},
 passport_issued_more_than_10_years_before_travel:{fr:"Le passeport a été délivré il y a 10 ans ou plus à la date du voyage : il doit avoir été délivré depuis moins de 10 ans.",en:"The passport was issued more than 10 years before the travel date.",es:"El pasaporte se expidió hace más de 10 años en la fecha del viaje.",ar:"صدر جواز السفر منذ أكثر من 10 سنوات عند تاريخ السفر."},
 blank_pages_missing_or_invalid:{fr:"Nombre de pages vierges manquant ou invalide.",en:"Number of blank pages missing or invalid.",es:"Número de páginas en blanco ausente o no válido.",ar:"عدد الصفحات الفارغة ناقص أو غير صالح."},
 insufficient_blank_pages:{fr:"Pas assez de pages vierges (2 au minimum).",en:"Not enough blank pages (at least 2).",es:"No hay suficientes páginas en blanco (2 como mínimo).",ar:"عدد الصفحات الفارغة غير كافٍ (صفحتان على الأقل)."}
};
var VCE_TX={
 fr:{title:"Contrôle indicatif du passeport",sub:"Vérifiez le besoin de visa et quelques conditions de validité du passeport. Aucun numéro ni scan de passeport n'est demandé.",nat:"Nationalité du passeport",dep:"Date de départ",ret:"Date de retour",issue:"Date de délivrance du passeport",expiry:"Date d'expiration du passeport",pages:"Pages vierges disponibles",run:"Vérifier mon passeport",loading:"Connexion au moteur de règles…",rulesOk:"Moteur de règles connecté",rulesErr:"Règles momentanément indisponibles. Vous pouvez quand même lancer la vérification.",unsupported:"Cette destination n'est pas encore couverte par le moteur. Consultez les sources officielles avant le départ.",required:"Complétez les quatre dates et le nombre de pages vierges.",checking:"Vérification en cours…",visa:"Besoin de visa",passport:"Contrôle du passeport",ok:"Contrôles de base satisfaits",review:"Vérification nécessaire",unknown:"À confirmer",source:"Source officielle",disclaimer:"Résultat indicatif uniquement. Les règles peuvent changer et seule l'autorité compétente décide de l'entrée ou de la délivrance du visa.",failed:"Impossible de joindre le moteur. Réessayez plus tard."},
 en:{title:"Indicative passport check",sub:"Check visa requirements and basic passport validity. No passport number or scan is requested.",nat:"Passport nationality",dep:"Departure date",ret:"Return date",issue:"Passport issue date",expiry:"Passport expiry date",pages:"Available blank pages",run:"Check my passport",loading:"Connecting to rules engine…",rulesOk:"Rules engine connected",rulesErr:"Rules temporarily unavailable. You can still try the check.",unsupported:"This destination is not yet covered by the engine. Check official sources before travelling.",required:"Complete all four dates and the number of blank pages.",checking:"Checking…",visa:"Visa requirement",passport:"Passport assessment",ok:"Basic checks passed",review:"Review required",unknown:"To confirm",source:"Official source",disclaimer:"Indicative result only. Rules can change; only the competent authority decides entry or visa issuance.",failed:"Could not reach the engine. Try again later."},es:{title:"Control orientativo del pasaporte",sub:"Compruebe si necesita visado y algunas condiciones de validez del pasaporte. No se pide ningún número ni escaneado de pasaporte.",nat:"Nacionalidad del pasaporte",dep:"Fecha de salida",ret:"Fecha de regreso",issue:"Fecha de expedición del pasaporte",expiry:"Fecha de caducidad del pasaporte",pages:"Páginas en blanco disponibles",run:"Verificar mi pasaporte",loading:"Conectando con el motor de reglas…",rulesOk:"Motor de reglas conectado",rulesErr:"Reglas no disponibles momentáneamente. Aun así puede iniciar la verificación.",unsupported:"Este destino todavía no está cubierto por el motor. Consulte las fuentes oficiales antes de la salida.",required:"Complete las cuatro fechas y el número de páginas en blanco.",checking:"Verificando…",visa:"Necesidad de visado",passport:"Control del pasaporte",ok:"Controles básicos superados",review:"Verificación necesaria",unknown:"Por confirmar",source:"Fuente oficial",disclaimer:"Resultado solo orientativo. Las normas pueden cambiar y solo la autoridad competente decide sobre la entrada o la expedición del visado.",failed:"No se puede contactar con el motor. Inténtelo más tarde."},
 ar:{title:"فحص إرشادي لجواز السفر",sub:"تحقق من شرط التأشيرة وبعض شروط صلاحية الجواز. لا نطلب رقم الجواز أو صورة منه.",nat:"جنسية جواز السفر",dep:"تاريخ المغادرة",ret:"تاريخ العودة",issue:"تاريخ إصدار الجواز",expiry:"تاريخ انتهاء الجواز",pages:"عدد الصفحات الفارغة",run:"افحص جواز سفري",loading:"جارٍ الاتصال بمحرك القواعد…",rulesOk:"محرك القواعد متصل",rulesErr:"القواعد غير متاحة مؤقتًا. يمكنك مع ذلك تجربة الفحص.",unsupported:"هذه الوجهة غير مدعومة حاليًا. تحقق من المصادر الرسمية قبل السفر.",required:"أكمل التواريخ الأربعة وعدد الصفحات الفارغة.",checking:"جارٍ الفحص…",visa:"شرط التأشيرة",passport:"تقييم الجواز",ok:"اجتازت الفحوصات الأساسية",review:"يتطلب المراجعة",unknown:"يحتاج إلى تأكيد",source:"المصدر الرسمي",disclaimer:"النتيجة إرشادية فقط. قد تتغير القواعد، والسلطة المختصة وحدها تقرر الدخول أو منح التأشيرة.",failed:"تعذر الاتصال بالمحرك. حاول لاحقًا."}
};
function visaEligibilityHtml(){
 var L=VCE_TX[S.lang]||VCE_TX.fr,cur=curC(),nat=String(VCEL.nationality||S.origin||"tn").toLowerCase();
 var rulesMsg=VISA_RULES_STATE==="ready"?L.rulesOk:(VISA_RULES_STATE==="loading"?L.loading:L.rulesErr);
 var h='<section class="group vc-eligibility" aria-labelledby="vc-eligibility-title"><div class="g-head"><h2 id="vc-eligibility-title">'+L.title+'</h2><span class="evtag">'+(VISA_RULES_STATE==="ready"?"API":"")+'</span></div><p class="ag-sub">'+L.sub+'</p><p class="i-note" role="status">'+rulesMsg+'</p>';
 h+='<div class="f-row"><div class="field"><label class="q-label" for="vc-el-nat">'+L.nat+'</label><select class="sel" id="vc-el-nat" data-vc-field="nationality"><option value="tn"'+(nat==="tn"?" selected":"")+'>Tunisie</option><option value="ma"'+(nat==="ma"?" selected":"")+'>Maroc</option><option value="dz"'+(nat==="dz"?" selected":"")+'>Algérie</option></select></div><div class="field"><span class="q-label">'+(UI[S.lang].s_dest||"Destination")+'</span><div class="sel" aria-readonly="true">'+esc(nm(cur))+'</div></div></div>';
 var fields=[["departureDate",L.dep],["returnDate",L.ret],["passportIssueDate",L.issue],["passportExpiry",L.expiry]];
 h+='<div class="f-row">'+fields.map(function(x){return '<div class="field"><label class="q-label" for="vc-el-'+x[0]+'">'+x[1]+'</label><input class="sel" type="date" id="vc-el-'+x[0]+'" data-vc-field="'+x[0]+'" value="'+escA(VCEL[x[0]])+'" required></div>'}).join("")+'</div>';
 h+='<div class="field"><label class="q-label" for="vc-el-pages">'+L.pages+'</label><input class="sel" id="vc-el-pages" type="number" min="0" max="100" step="1" data-vc-field="blankPages" value="'+escA(VCEL.blankPages)+'" required></div>';
 h+='<p class="ag-err" id="vc-el-error" role="alert">'+esc(VCEL.error||"")+'</p><button type="button" class="pay wide" data-vc-check'+(VCEL.busy?" disabled":"")+'>'+(VCEL.busy?L.checking:L.run)+'</button>';
 h+='<div id="vc-el-result" aria-live="polite">'+visaEligibilityResultHtml()+'</div><p class="ag-note">'+L.disclaimer+'</p></section>';
 return h;
}
function visaEligibilityResultHtml(){
 var r=VCEL.result;if(!r)return "";
 var L=VCE_TX[S.lang]||VCE_TX.fr,pa=r.passportAssessment==="basic_checks_passed"?L.ok:L.review;
 var visaLabel=r.visaRequirement==="visa_required"?({fr:"Visa requis",en:"Visa required",es:"Visado necesario",ar:"التأشيرة مطلوبة"}[S.lang]||"Visa requis"):L.unknown;
 var h='<div class="book"><b>'+L.visa+' : '+visaLabel+'</b><p>'+esc(r.destination&&r.destination.name||"")+' · '+esc(r.nationality&&r.nationality.name||"")+'</p><b>'+L.passport+' : '+esc(pa)+'</b>';
 if(Array.isArray(r.issues)&&r.issues.length)h+='<ul class="adv">'+r.issues.map(function(x){var t=VCE_ISSUES[x];return '<li>'+esc(t?(t[S.lang]||t.fr):String(x).replace(/_/g," "))+'</li>'}).join("")+'</ul>';
 if(r.note)h+='<p>'+esc(r.note)+'</p>';
 if(r.officialSource&&/^https:\/\//i.test(r.officialSource))h+='<p><a href="'+escA(r.officialSource)+'" target="_blank" rel="noopener noreferrer">'+L.source+' ↗</a></p>';
 h+='<p class="ag-note">'+esc(r.disclaimer||L.disclaimer)+'</p></div>';return h;
}
function loadVisaEligibilityRules(){
 fetchJson(VISA_RULES_URL,{method:"GET",headers:{"Accept":"application/json"}},10000).then(function(r){
  if(r.ok&&r.data&&r.data.destinations&&r.data.nationalities){VISA_RULES=r.data;VISA_RULES_STATE="ready"}
  else VISA_RULES_STATE="error";
  if(S.step===3)render();
 });
}
function runVisaEligibilityCheck(){
 var L=VCE_TX[S.lang]||VCE_TX.fr;
 VCEL.error="";VCEL.result=null;
 var pages=Number(VCEL.blankPages),keys=["departureDate","returnDate","passportIssueDate","passportExpiry"];
 if(keys.some(function(k){return !isoOk(VCEL[k])})||!Number.isInteger(pages)||pages<0||pages>100){VCEL.error=L.required;render();return}
 var nat=String(VCEL.nationality||S.origin||"tn").toUpperCase(),dest=String(S.country||"fr").toLowerCase();
 if(VISA_SCHENGEN.indexOf(dest)<0){VCEL.error=L.unsupported;render();return}
 var destination=dest==="fr"?"FR":"SCHENGEN";
 VCEL.busy=true;render();
 fetchJson(VISA_CHECK_URL,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({nationality:nat,destination:destination,departureDate:VCEL.departureDate,returnDate:VCEL.returnDate,passportIssueDate:VCEL.passportIssueDate,passportExpiry:VCEL.passportExpiry,blankPages:pages})},12000).then(function(r){
  VCEL.busy=false;
  if(r.ok&&r.data&&r.data.apiVersion===1){VCEL.result=r.data;VCEL.error=""}
  else VCEL.error=L.failed;
  render();
 });
}

var prevStep;
function focusStepHeading(){
  var d=$("lg");if(d&&d.open)return;
  var h=$("h1");if(!h)return;
  window.scrollTo(0,0);
  try{h.focus({preventScroll:true})}catch(x){h.focus()}
}
function render(){
  applyOrigin();
  var cur=curC(),ready=cur.ready;
  var t=applyCountry(UI[S.lang]);
  if(cur.id!=="fr"&&S.mode==="appeal")S.mode="check";
  if(!ready&&S.step>0&&S.step<6)S.step=0;if(S.step===2||S.step===3)S.step=4;
  if(S.step===7&&!evFind(S.evc))S.step=6;if(S.step>13||S.step<0)S.step=0;if(S.step>=8&&S.step<=10&&(!S.need||S.need==="flight"))S.step=0;
  var st=S.step,e=eff();
  document.documentElement.lang=S.lang;
  document.documentElement.dir=S.lang==="ar"?"rtl":"ltr";renderChrome();
  setLogo(st===8?(S.need==="flight"?"plane":S.need==="hotel"?"bed":"check"):"check");$("stamp").hidden=true;
  if(st===0){$("h1").innerHTML=t.sloganA+'<span class="acc">'+t.sloganB+'</span>'}else{$("h1").textContent=[0,t.modeTitle,t.destTitle,t.pTitle,t.dTitle,S.mode==="appeal"?t.apTitle:t.hTitle,EVT[S.lang].listTitle,evTitle(),rq(8),"","",TLS[S.lang].t11,TLS[S.lang].t12,TLS[S.lang].t13][st]}
  $("sub").textContent=st===0?t.homeSub2:[0,t.modeSub,t.destSub,t.pSub,t.dSub,S.mode==="appeal"?t.apSub:t.hSub,EVT[S.lang].listSub,EVT[S.lang].detailSub,rqs(8),"","",TLS[S.lang].s11,TLS[S.lang].s12,TLS[S.lang].s13][st];document.body.dataset.step=st;
  $("disc").textContent=(st===0||st>=6)?GENDISC[S.lang]:t.disc;renderLegal();renderPtop();renderTrans();$("homeBtn").hidden=st===0;$("homeBtn").setAttribute("aria-label",HOMEL[S.lang]);$("homeBtn").title=HOMEL[S.lang];$("reset").textContent=t.reset;$("reset").hidden=st!==4;
  renderLang();
  $("links").innerHTML=(!ready||st<4||st>5||S.mode==="appeal")?"":'<a href="'+oriLink(cur)+'" target="_blank" rel="noopener noreferrer">'+t.linkFV+'</a>';
  var showSt=st>=4&&st<=5&&!(st===5&&S.mode==="appeal");$("stepper").hidden=!showSt;
  if(showSt){$("stepper").innerHTML='<div class="st-row"><span class="st-num">'+STX[S.lang].step(st-2)+' · '+t.stepNames[st-2]+'</span><span class="pill"><span class="flag">'+flag(cur.id)+'</span>'+nm(cur)+(S.motive==="medical"?' · '+t.motive.medical:'')+'</span></div>'+stepper(st-2,[t.stepNames[0],t.stepNames[2],t.stepNames[3]])}
  $("home").hidden=st!==0;if(st===0){$("home").innerHTML=homeHtml(t)}
  $("mode").hidden=st!==1;if(st===1)$("mode").innerHTML=modeHtml(t);
  $("dest").hidden=st!==2;if(st===2)$("dest").innerHTML=destHtml(t);
  $("panel").hidden=st!==3;if(st===3){$("panel").innerHTML=panelHtml(t);$("panel").insertAdjacentHTML("beforeend",visaEligibilityHtml());}
  $("req").hidden=st!==8;$("tools").hidden=st<11;if(st>=11)$("tools").innerHTML=toolsHtml(t);if(st===8)$("req").innerHTML=pickHtml(t);$("evisa").hidden=st<6||st>7;if(st===6)$("evisa").innerHTML=evListHtml();if(st===7)$("evisa").innerHTML=evDetailHtml(t);
  $("docs").hidden=st!==4;$("help").hidden=st!==5;$("refus").hidden=false;
  if(st===4){
    var vis=(e==="reunion"?RITEMS:ITEMS).filter(function(i){return i.w(Object.assign({},S,{purpose:e}))});
    var req=vis.filter(function(i){return !i.opt}),doneReq=req.filter(function(i){return S.done[i.id]}).length;
    var left=req.length-doneReq;
    var missing=req.filter(function(i){return !S.done[i.id]});
    $("pnum").innerHTML='<bdi dir="ltr">'+doneReq+" / "+req.length+'</bdi>';
    $("pnum").title="";
    $("pmsg").textContent=left===0?t.msgDone:(doneReq===0?t.msg0:t.msgN(left));
    var h="";
    ORDER.forEach(function(g){
      var gi=vis.filter(function(i){return i.g===g});if(!gi.length)return;
      var gd=gi.filter(function(i){return S.done[i.id]}).length;
      h+='<section class="group"><div class="g-head"><h2>'+((g==="purpose"&&e==="medical")?t.gMed:t.groups[g])+'</h2><span class="g-count">'+gd+'/'+gi.length+'</span></div>';
      gi.forEach(function(i){
        var c=i[S.lang],on=!!S.done[i.id],X=STX[S.lang],warn=!on&&!i.opt&&ATTN[i.id]&&c[1];
        h+='<label class="item'+(on?' on':warn?' warn':'')+'"><input type="checkbox" data-id="'+i.id+'"'+(on?' checked':'')+'><span class="i-body">'
          +(on?'<span class="stt ok">\u2713 '+X.ok+'</span>':warn?'<span class="stt warn">\u26A0 '+X.warn+'</span>':'')
          +(i.opt?'<span class="stt rec">'+X.rec+'</span>':'')
          +'<span class="i-title">'+c[0]+'</span>'+(c[1]?'<span class="'+(warn?'i-warn':'i-note')+'">'+c[1]+'</span>':'')+'</span></label>';
      });
      h+='</section>';
    });
    var X=STX[S.lang];
    var legend='<ul class="legend" aria-label="'+X.legend+'"><li><i class="lg ok"></i>'+X.ok+'</li><li><i class="lg warn"></i>'+X.warn+'</li><li><i class="lg todo"></i>'+X.todo+'</li></ul>';
    var missingHtml=missing.length
      ?'<section class="missing-docs" role="status" aria-live="polite"><div class="missing-head"><b>'+X.missingTitle+'</b><span>'+missing.length+'</span></div><ul>'+missing.map(function(i){return '<li>'+i[S.lang][0]+'</li>'}).join('')+'</ul></section>'
      :'<section class="missing-docs is-complete" role="status" aria-live="polite"><b>'+X.allDone+'</b></section>';
    $("list").innerHTML=adaptHtml(t)+missingHtml+legend+h;
    if(cur.id==="us")$("list").innerHTML=usHtml();
  }
  if(st===5){renderRefus(t)}
  renderSponsors(t);$("sponsors").hidden=st>=8;
  $("dock").hidden=!(st===0&&ready);
  if(st===0&&ready)$("dock").innerHTML='<div class="dock-in"><span class="flag">'+flag(S.origin)+'</span><span class="arrow" aria-hidden="true">\u2192</span><span class="flag">'+flag(cur.id)+'</span><span class="dname">'+nm(cur)+'</span><button type="button" class="pay" data-go="1">'+t.start+'</button></div>';
  $("nav").hidden=st===0;
  if(st>0){$("nav").innerHTML='<button type="button" class="reset" data-go="-1">'+t.back+'</button>'+(st===4&&cur.id!=="us"?'<button type="button" class="pay" data-go="1">'+t.next+'</button>':'')}
  if(typeof prevStep==="number"&&prevStep!==S.step)focusStepHeading();
  prevStep=S.step;
  if(S.origin!=="tn"){var sx=$("sponsors");if(sx)sx.hidden=true}
}
function go(n){if(S.step>=11){S.step=0;save();render();window.scrollTo(0,0);try{$("h1").focus({preventScroll:true})}catch(x){}return}if(S.step>=8){S.step=S.back||0;save();render();window.scrollTo(0,0);try{$("h1").focus({preventScroll:true})}catch(x){}return}if(S.step>=6){S.step=S.step===7?6:0;save();render();window.scrollTo(0,0);try{$("h1").focus({preventScroll:true})}catch(x){}return}if(n<0&&S.mode==="appeal"&&S.step===5)n=-4;if(n<0&&S.mode!=="appeal"&&S.step===4)n=-3;S.step=Math.max(0,Math.min(5,S.step+n));save();render();window.scrollTo(0,0);try{$("h1").focus({preventScroll:true})}catch(x){}}
document.addEventListener("click",function(e){
  if(e.target.id==="unlock2"){doUnlock("pack","code2","err2",e.target);return}
  var cb=e.target.closest(".cp");
  if(cb&&cb.dataset.pdf==null){copyLetter(cb);return}
  var nd=e.target.closest("[data-need]");
  if(nd&&nd.dataset.need==="flight"){location.href="./vols.html";return}
  if(nd&&nd.dataset.need==="hotel"&&ownerFlight()){location.href="./hotels.html";return}
  if(nd){S.need=nd.dataset.need;S.back=S.step;S.step=8;save();render();window.scrollTo(0,0);try{$("h1").focus({preventScroll:true})}catch(x){}return}
  
  var gb=e.target.closest("[data-go]");
  if(gb){go(parseInt(gb.dataset.go,10));return}
  if(e.target.closest("#start")){go(1);return}
  if(e.target.closest("#vm-retry")){VMSTATE="";render();return}
  if(e.target.closest("#evbtn")){evk="";S.step=6;save();render();window.scrollTo(0,0);try{$("h1").focus({preventScroll:true})}catch(x){}return}
  var ek=e.target.closest("[data-evk]");
  if(ek){evk=ek.dataset.evk;render();window.scrollTo(0,0);return}
  var evr=e.target.closest(".evrow");
  if(evr){S.evc=evr.dataset.ev;S.step=7;save();render();window.scrollTo(0,0);try{$("h1").focus({preventScroll:true})}catch(x){}return}
  if(e.target.closest("#destbtn")){open=!open;render();$("destbtn").focus();return}
  var cr=e.target.closest(".crow");
  if(cr){S.country=cr.dataset.c;open=false;save();render();$("destbtn").focus();return}
  var md=e.target.closest(".mdcard");
  if(md){S.mode=md.dataset.m;S.step=S.mode==="appeal"?5:4;save();render();window.scrollTo(0,0);try{$("h1").focus({preventScroll:true})}catch(x){}return}
  var mc=e.target.closest(".mcard");
  if(mc){S.motive=mc.dataset.v;save();render();return}
  var c=e.target.closest(".chip");
  if(c){S[c.dataset.q]=c.dataset.v;if(c.dataset.q==="purpose"&&c.dataset.v==="family")S.stay="hosted";save();render();return}
});
document.addEventListener("toggle",function(e){if(e.target.classList&&e.target.classList.contains("adapt"))adaptOpen=e.target.open},true);
document.addEventListener("change",function(e){
  if(e.target.id==="gov"){S.gov=e.target.value;save();render();$("gov").focus();return}
  if(e.target.id==="pgov"){S.pgov=e.target.value;save();render();$("pgov").focus();return}
  var id=e.target.dataset&&e.target.dataset.id;
  if(id){if(e.target.checked)S.done[id]=1;else delete S.done[id];save();render();
    var again=document.querySelector('input[data-id="'+id+'"]');if(again)again.focus()}
});
document.addEventListener("click",function(e){var t=e.target;if(t&&t.tagName==="INPUT"&&t.type==="date"&&typeof t.showPicker==="function"){try{t.showPicker()}catch(x){}}});



/* Événements du contrôle d'éligibilité : seules des dates et le nombre de pages restent en mémoire locale. */
document.addEventListener("input",function(e){var k=e.target&&e.target.dataset&&e.target.dataset.vcField;if(k&&Object.prototype.hasOwnProperty.call(VCEL,k))VCEL[k]=e.target.value});
document.addEventListener("change",function(e){var k=e.target&&e.target.dataset&&e.target.dataset.vcField;if(k&&Object.prototype.hasOwnProperty.call(VCEL,k))VCEL[k]=e.target.value});
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-vc-check]");if(b&&!VCEL.busy){VCEL.nationality=($("vc-el-nat")&&$("vc-el-nat").value)||VCEL.nationality;runVisaEligibilityCheck()}});

/* ===== Pages légales ===== */
/* À COMPLÉTER avant le lancement : laissez vide ce que vous ne voulez pas afficher. */
var SITE={name:"CheckMyVisa",owner:"",status:"",address:"",email:"contact@checkmyvisa.org",phone:"",domain:"checkmyvisa.org",host:"GitHub Pages / Cloudflare"};
var LGL={
fr:{m:"Mentions légales",c:"Confidentialité",x:"Fermer",d:"Dernière mise à jour : octobre 2026. Ce texte est un modèle de bonne foi, pas un avis juridique : faites-le relire par un professionnel avant le lancement.",
 mt:[["Éditeur du site",function(){return L(["Site : "+SITE.name+(SITE.domain?" ("+SITE.domain+")":""),SITE.owner&&"Responsable : "+SITE.owner,SITE.status&&"Statut : "+SITE.status,SITE.address&&"Adresse : "+SITE.address,SITE.email&&"E-mail : "+SITE.email,SITE.phone&&"Téléphone : "+SITE.phone,SITE.host&&"Hébergeur : "+SITE.host])}],
 ["Nature du service","CheckMyVisa est un outil d'aide à la préparation des dossiers de visa. Le site n'est lié à aucune ambassade, à TLScontact ni à France-Visas. Il ne dépose pas de demande de visa et ne garantit jamais l'obtention d'un visa : la décision appartient uniquement aux autorités. Vérifiez toujours les pièces exigées sur les sites officiels."],
 ["Partenaires et liens","Les réservations d'hôtel et autres services sont proposés par des sites partenaires indépendants. Leurs prix, délais et prestations relèvent de leur seule responsabilité ; vous payez directement le site choisi, pas CheckMyVisa. Pour un dossier de visa, demandez uniquement des réservations réellement annulables."],
 ["Liens externes et partenaires","Le site renvoie vers des sites tiers. Certains liens peuvent être des liens partenaires : nous pouvons alors percevoir une commission, sans coût supplémentaire pour vous."],
 ["Propriété intellectuelle","Les noms, logos et marques des tiers cités appartiennent à leurs propriétaires et sont utilisés uniquement pour les identifier. Le contenu et le code du site sont protégés ; toute reprise nécessite notre accord."],
 ["Responsabilité","Les informations sont données à titre indicatif et peuvent évoluer. Nous ne pouvons être tenus responsables d'un refus de visa, d'une erreur de saisie du client ou d'un changement de règle des autorités."]],
 ct:[["Qui est responsable de vos données ?",function(){return "Le responsable est l'éditeur indiqué dans les mentions légales."+(SITE.email?" Contact : "+SITE.email+".":"")}],
 ["Quelles données collectons-nous ?","Si vous retenez un vol via notre service : nom et prénom comme sur le passeport, date de naissance, adresse e-mail et numéro de téléphone. N'envoyez jamais de copie de passeport ni de numéro de carte bancaire."],
 ["Pourquoi ?","Uniquement pour créer la réservation aérienne demandée. Nous ne vendons pas vos données."],
 ["Qui les reçoit ?","Notre fournisseur de réservation aérienne (Duffel) et les services techniques qui acheminent la demande (Cloudflare). Si vous utilisez le générateur de lettre ou l'analyseur, ce que vous saisissez est envoyé à un service d'IA (Google Gemini) pour rédiger le texte ; notre serveur ne le conserve pas."],
 ["Combien de temps ?","Le temps nécessaire au traitement de votre demande et à nos obligations légales, puis suppression. Vous pouvez demander la suppression plus tôt."],
 ["Stockage sur votre appareil et services tiers","Le site n'utilise pas de cookies publicitaires. Votre progression et, si vous les saisissez, les dates du calculateur Schengen sont enregistrées sur votre appareil (stockage local) et ne sont pas envoyées. Un code de déblocage saisi est vérifié par notre serveur, qui conserve seulement son empreinte chiffrée. Les polices et certaines icônes de partenaires sont chargées depuis des serveurs tiers (par exemple Google), qui voient alors votre adresse IP."],
 ["Vos droits","Vous pouvez demander l'accès, la rectification, la suppression de vos données ou vous opposer à leur traitement en nous écrivant"+" (voir l'e-mail dans les mentions légales). En Tunisie, ces droits sont encadrés par la loi organique n° 2004-63 du 27 juillet 2004 ; vous pouvez aussi saisir l'Instance nationale de protection des données personnelles (INPDP)."]]},
en:{m:"Legal notice",c:"Privacy",x:"Close",d:"Last updated: October 2026. This text is a good-faith template, not legal advice: have a professional review it before launch.",
 mt:[["Site publisher",function(){return L(["Site: "+SITE.name+(SITE.domain?" ("+SITE.domain+")":""),SITE.owner&&"Responsible: "+SITE.owner,SITE.status&&"Status: "+SITE.status,SITE.address&&"Address: "+SITE.address,SITE.email&&"E-mail: "+SITE.email,SITE.phone&&"Phone: "+SITE.phone,SITE.host&&"Host: "+SITE.host])}],
 ["Nature of the service","CheckMyVisa is a tool that helps you prepare visa files. The site is not affiliated with any embassy, TLScontact or France-Visas. It does not submit visa applications and never guarantees a visa: the decision belongs solely to the authorities. Always check the required documents on official websites."],
 ["Partners and links","Hotel bookings and other services are offered by independent partner sites. Their prices, delays and services are their sole responsibility; you pay the chosen site directly, not CheckMyVisa. For a visa file, only ask for genuinely cancellable bookings."],
 ["External and partner links","The site links to third-party sites. Some links may be partner links: we may then earn a commission at no extra cost to you."],
 ["Intellectual property","Third-party names, logos and trademarks belong to their owners and are used only to identify them. The site's content and code are protected; any reuse needs our consent."],
 ["Liability","Information is indicative and may change. We cannot be held responsible for a visa refusal, a data-entry error by the client, or a rule change by the authorities."]],
 ct:[["Who is responsible for your data?",function(){return "The controller is the publisher named in the legal notice."+(SITE.email?" Contact: "+SITE.email+".":"")}],
 ["What data do we collect?","If you hold a flight through our service: first and last name as in your passport, date of birth, e-mail and phone number. Never send a passport copy or card number."],
 ["Why?","Only to create the flight reservation you asked for. We do not sell your data."],
 ["Who receives it?","Our flight booking provider (Duffel) and the technical services that route the request (Cloudflare). If you use the letter generator or the analyser, what you type is sent to an AI service (Google Gemini) to write the text; our server does not keep it."],
 ["How long?","As long as needed to process your request and meet our legal duties, then deletion. You can ask for earlier deletion."],
 ["Storage on your device and third-party services","The site uses no advertising cookies. Your progress and, if you enter them, the Schengen calculator dates are saved on your device (local storage) and are never sent. An unlock code you enter is checked by our server, which keeps only its encrypted fingerprint. Fonts and some partner icons load from third-party servers (for example Google), which then see your IP address."],
 ["Your rights","You can ask for access, correction or deletion of your data, or object to its processing, by writing to us (see the e-mail in the legal notice). In Tunisia these rights are governed by Organic Law No. 2004-63 of 27 July 2004; you may also contact the national personal data protection authority (INPDP)."]]},
es:{m:"Aviso legal",c:"Privacidad",x:"Cerrar",d:"Última actualización: octubre de 2026. Este texto es una plantilla de buena fe, no un asesoramiento jurídico: haga que lo revise un profesional antes del lanzamiento.",
 mt:[["Editor del sitio",function(){return L(["Sitio: "+SITE.name+(SITE.domain?" ("+SITE.domain+")":""),SITE.owner&&"Responsable: "+SITE.owner,SITE.status&&"Condición: "+SITE.status,SITE.address&&"Dirección: "+SITE.address,SITE.email&&"Correo electrónico: "+SITE.email,SITE.phone&&"Teléfono: "+SITE.phone,SITE.host&&"Alojamiento: "+SITE.host])}],
 ["Naturaleza del servicio","CheckMyVisa es una herramienta que ayuda a preparar expedientes de visado. El sitio no está vinculado a ninguna embajada, a TLScontact ni a France-Visas. No presenta solicitudes de visado y nunca garantiza su obtención: la decisión corresponde únicamente a las autoridades. Compruebe siempre los documentos exigidos en los sitios oficiales."],
 ["Socios y enlaces","Las reservas de hotel y otros servicios las ofrecen sitios asociados independientes. Sus precios, plazos y servicios son de su exclusiva responsabilidad; usted paga directamente al sitio elegido, no a CheckMyVisa. Para un expediente de visado, pida únicamente reservas realmente cancelables."],
 ["Enlaces externos y de socios","El sitio contiene enlaces a sitios de terceros. Algunos enlaces pueden ser de socios: en ese caso podemos percibir una comisión sin coste adicional para usted."],
 ["Propiedad intelectual","Los nombres, logotipos y marcas de terceros pertenecen a sus propietarios y se utilizan únicamente para identificarlos. El contenido y el código del sitio están protegidos; cualquier reutilización requiere nuestro consentimiento."],
 ["Responsabilidad","La información es orientativa y puede cambiar. No podemos ser considerados responsables de una denegación de visado, de un error de introducción de datos del cliente ni de un cambio de normas de las autoridades."]],
 ct:[["Quién es el responsable de sus datos?",function(){return "El responsable es el editor indicado en el aviso legal."+(SITE.email?" Contacto: "+SITE.email+".":"")}],
 ["Qué datos recopilamos?","Si reserva un vuelo a través de nuestro servicio: nombre y apellidos tal como figuran en el pasaporte, fecha de nacimiento, dirección de correo electrónico y número de teléfono. No envíe nunca una copia del pasaporte ni un número de tarjeta bancaria."],
 ["Para qué?","Únicamente para crear la reserva aérea solicitada. No vendemos sus datos."],
 ["Quién los recibe?","Nuestro proveedor de reservas aéreas (Duffel) y los servicios técnicos que transmiten la solicitud (Cloudflare). Si utiliza el generador de cartas o el analizador, lo que escriba se envía a un servicio de IA (Google Gemini) para redactar el texto; nuestro servidor no lo conserva."],
 ["Durante cuánto tiempo?","El tiempo necesario para tramitar su solicitud y cumplir nuestras obligaciones legales, y después se suprimen. Puede pedir la supresión antes."],
 ["Almacenamiento en su dispositivo y servicios de terceros","El sitio no utiliza cookies publicitarias. Su progreso y, si los introduce, las fechas de la calculadora Schengen se guardan en su dispositivo (almacenamiento local) y no se envían. Nuestro servidor verifica un código de desbloqueo introducido y solo conserva su huella cifrada. Las fuentes y algunos iconos de socios se cargan desde servidores de terceros (por ejemplo, Google), que entonces ven su dirección IP."],
 ["Sus derechos","Puede solicitar el acceso, la rectificación o la supresión de sus datos, u oponerse a su tratamiento, escribiéndonos (véase el correo electrónico en el aviso legal). En Túnez, estos derechos están regulados por la Ley Orgánica n.º 2004-63 de 27 de julio de 2004; también puede acudir a la Autoridad nacional de protección de datos personales (INPDP)."]]},
ar:{m:"الإشعار القانوني",c:"الخصوصية",x:"إغلاق",d:"آخر تحديث: أكتوبر 2026. هذا النص نموذج بحسن نية وليس استشارة قانونية: اطلب من مختص مراجعته قبل الإطلاق.",
 mt:[["ناشر الموقع",function(){return L(["الموقع: "+SITE.name+(SITE.domain?" ("+SITE.domain+")":""),SITE.owner&&"المسؤول: "+SITE.owner,SITE.status&&"الصفة: "+SITE.status,SITE.address&&"العنوان: "+SITE.address,SITE.email&&"البريد الإلكتروني: "+SITE.email,SITE.phone&&"الهاتف: "+SITE.phone,SITE.host&&"الاستضافة: "+SITE.host])}],
 ["طبيعة الخدمة","CheckMyVisa أداة تساعد على تحضير ملفات التأشيرة. الموقع غير تابع لأي سفارة أو TLScontact أو France-Visas. لا يقدّم طلبات التأشيرة ولا يضمن الحصول عليها أبدًا: القرار للسلطات وحدها. تحقق دائمًا من الوثائق المطلوبة في المواقع الرسمية."],
 ["الشركاء والروابط","تُقدَّم حجوزات الفنادق وغيرها من الخدمات من طرف مواقع شريكة مستقلة. الأسعار والآجال والخدمات من مسؤوليتها وحدها؛ تدفع للموقع المختار مباشرة وليس لـ CheckMyVisa. في ملف التأشيرة اطلب فقط حجوزات قابلة للإلغاء فعلًا."],
 ["الروابط الخارجية والشركاء","يحيل الموقع إلى مواقع أخرى. قد تكون بعض الروابط روابط شراكة، وقد نحصل على عمولة دون أي تكلفة إضافية عليك."],
 ["الملكية الفكرية","أسماء الجهات الأخرى وشعاراتها وعلاماتها ملك لأصحابها وتُستعمل للتعريف بها فقط. محتوى الموقع وشيفرته محميان، وأي استعمال يتطلب موافقتنا."],
 ["المسؤولية","المعلومات إرشادية وقد تتغير. لا نتحمل مسؤولية رفض التأشيرة أو خطأ في إدخال بيانات العميل أو تغيير القواعد من السلطات."]],
 ct:[["من المسؤول عن بياناتك؟",function(){return "المسؤول هو ناشر الموقع المذكور في الإشعار القانوني."+(SITE.email?" للتواصل: "+SITE.email+".":"")}],
 ["ما البيانات التي نجمعها؟","إذا حجزت رحلة عبر خدمتنا: الاسم واللقب كما في جواز السفر، وتاريخ الميلاد، والبريد الإلكتروني ورقم الهاتف. لا ترسل أبدًا نسخة من جواز السفر أو رقم بطاقة بنكية."],
 ["لماذا؟","فقط لإنشاء حجز الطيران الذي طلبته. لا نبيع بياناتك."],
 ["من يستلمها؟","مزوّد حجوزات الطيران لدينا (Duffel) والخدمات التقنية التي تنقل الطلب (Cloudflare). إذا استعملت مولّد الرسائل أو المحلّل فما تكتبه يُرسل إلى خدمة ذكاء اصطناعي (Google Gemini) لكتابة النص؛ خادمنا لا يحتفظ به."],
 ["كم المدة؟","المدة اللازمة لمعالجة طلبك وللوفاء بالتزاماتنا القانونية، ثم تُحذف. يمكنك طلب الحذف قبل ذلك."],
 ["التخزين على جهازك والخدمات الخارجية","لا يستعمل الموقع ملفات تعريف ارتباط إعلانية. يُحفظ تقدّمك وتواريخ حاسبة شنغن (إن أدخلتها) على جهازك (التخزين المحلي) ولا تُرسل أبداً. يتحقق خادمنا من رمز الفتح الذي تدخله ولا يحتفظ إلا ببصمته المشفّرة. تُحمَّل الخطوط وبعض أيقونات الشركاء من خوادم خارجية (مثل Google) ترى عنوان IP الخاص بك."],
 ["حقوقك","يمكنك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها أو الاعتراض على معالجتها بمراسلتنا (انظر البريد في الإشعار القانوني). في تونس تنظّم هذه الحقوق القانون الأساسي عدد 63 لسنة 2004 المؤرخ في 27 جويلية 2004، ويمكنك أيضًا اللجوء إلى الهيئة الوطنية لحماية المعطيات الشخصية (INPDP)."]]}
};
var HOMEL={fr:"Accueil",en:"Home",es:"Inicio",ar:"الرئيسية"};
/* Barre du haut, pied de page et libellés fixes de index.html : suivent la langue choisie. */
var CHROME={
 fr:{nav:"Navigation principale",top:"Haut de page",trans:"Traducteurs assermentés",l:{"./?accueil=1":"Accueil","./partenaires.html":"Partenaires","./guide-visa.html":"Guide","./ausbildung-allemagne.html":"Ausbildung","./a-propos.html":"À propos","./faq.html":"FAQ","./contact.html":"Contact","./confidentialite.html":"Confidentialité","./conditions.html":"Conditions d'utilisation","./mentions-legales.html":"Mentions légales","./cookies.html":"Cookies"}},
 en:{nav:"Main navigation",top:"Back to top",trans:"Sworn translators",l:{"./?accueil=1":"Home","./partenaires.html":"Partners","./guide-visa.html":"Guide","./ausbildung-allemagne.html":"Ausbildung","./a-propos.html":"About","./faq.html":"FAQ","./contact.html":"Contact","./confidentialite.html":"Privacy","./conditions.html":"Terms of use","./mentions-legales.html":"Legal notice","./cookies.html":"Cookies"}},es:{nav:"Navegación principal",top:"Inicio de la página",bpn:"Chollos",trans:"Traductores jurados",l:{"./?accueil=1":"Inicio","./partenaires.html":"Socios","./guide-visa.html":"Guía","./ausbildung-allemagne.html":"Ausbildung","./a-propos.html":"Acerca de","./faq.html":"Preguntas frecuentes","./contact.html":"Contacto","./confidentialite.html":"Privacidad","./conditions.html":"Condiciones de uso","./mentions-legales.html":"Aviso legal","./cookies.html":"Cookies"}},
 ar:{nav:"التنقل الرئيسي",top:"أعلى الصفحة",trans:"المترجمون المحلّفون",l:{"./?accueil=1":"الرئيسية","./partenaires.html":"الشركاء","./guide-visa.html":"الدليل","./ausbildung-allemagne.html":"Ausbildung","./a-propos.html":"من نحن","./faq.html":"الأسئلة الشائعة","./contact.html":"اتصل بنا","./confidentialite.html":"الخصوصية","./conditions.html":"شروط الاستخدام","./mentions-legales.html":"إشعار قانوني","./cookies.html":"ملفات تعريف الارتباط"}}
};
function renderChrome(){
  var c=CHROME[S.lang]||CHROME.fr;
  var sn=document.querySelector(".sitenav");if(sn)sn.setAttribute("aria-label",c.nav);
  Array.prototype.forEach.call(document.querySelectorAll(".sitenav li a, footer .links a[href]"),function(a){var t=c.l[a.getAttribute("href")];if(t)a.textContent=t});
  var tt=$("totop");if(tt){tt.setAttribute("aria-label",c.top);tt.title=c.top}
  if($("trans"))$("trans").setAttribute("aria-label",c.trans);
}
document.addEventListener("click",function(e){var h=e.target.closest&&e.target.closest("#homeBtn, .sitenav a.sn-logo, .sitenav a[href=\"./\"], .sitenav a[href=\"./?accueil=1\"]");if(h){if(h.tagName==="A")e.preventDefault();var ov=$("ordv");if(ov&&ov.parentNode)ordClose();S.step=0;S.back=0;save();render();window.scrollTo(0,0);try{$("h1").focus({preventScroll:true})}catch(x){}}});
function L(a){return a.filter(Boolean).join("<br>")}
var lgOpener=null,lgIsOpen=false;
function renderLegal(){
  var g=LGL[S.lang];
  $("legal").innerHTML=["m","c"].map(function(k){
    var on=lgIsOpen&&lgOpener&&lgOpener.dataset&&lgOpener.dataset.legal===k;
    return '<button type="button" data-legal="'+k+'" aria-haspopup="dialog" aria-controls="lg" aria-expanded="'+(on?"true":"false")+'">'+g[k]+'</button>';
  }).join("");
}
/* Fond inerte pendant que la modale est ouverte : masqué aux lecteurs d'écran (aria-hidden) et non focalisable (inert). */
function setBackground(hidden){
  Array.prototype.forEach.call(document.querySelectorAll(".wrap,#dock,.deco"),function(el){
    if(hidden){el.setAttribute("aria-hidden","true");el.inert=true}else{el.removeAttribute("aria-hidden");el.inert=false}
  });
}
function lgFocusables(){
  return Array.prototype.filter.call($("lg").querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'),function(el){return el.getClientRects().length>0});
}
function openLegal(k,opener){
  var g=LGL[S.lang],items=k==="m"?g.mt:g.ct,b="",d=$("lg");
  items.forEach(function(it){var v=typeof it[1]==="function"?it[1]():esc(it[1]);b+="<h3>"+esc(it[0])+"</h3><p>"+v+"</p>"});
  $("lg-t").textContent=k==="m"?g.m:g.c;$("lg-x").textContent=g.x;$("lg-b").innerHTML=b+'<p class="lg-d">'+esc(g.d)+"</p>";
  lgOpener=opener||document.activeElement;lgIsOpen=true;
  if(lgOpener&&lgOpener.setAttribute)lgOpener.setAttribute("aria-expanded","true");
  d.setAttribute("aria-modal","true");d.setAttribute("aria-hidden","false");
  if(d.showModal){if(!d.open)d.showModal()}else d.setAttribute("open","");
  setBackground(true);document.documentElement.classList.add("modal-open");
  d.querySelector(".lg-in").scrollTop=0;$("lg-x").focus();
}
function afterCloseLegal(){
  if(!lgIsOpen)return;
  lgIsOpen=false;
  var d=$("lg"),op=lgOpener;lgOpener=null;
  d.setAttribute("aria-hidden","true");
  setBackground(false);document.documentElement.classList.remove("modal-open");
  if(op&&op.setAttribute){op.setAttribute("aria-expanded","false");try{op.focus()}catch(e){}}
}
function closeLegal(){var d=$("lg");if(d.close&&d.open)d.close();else d.removeAttribute("open");afterCloseLegal()}
(function(){
  var d=$("lg");
  d.setAttribute("aria-hidden","true");
  d.addEventListener("cancel",function(e){e.preventDefault();closeLegal()});     /* touche Échap */
  d.addEventListener("close",afterCloseLegal);                                  /* fermeture native */
  d.addEventListener("keydown",function(e){
    if(e.key==="Escape"||e.key==="Esc"){e.preventDefault();closeLegal();return}
    if(e.key!=="Tab")return;
    var f=lgFocusables();
    if(!f.length){e.preventDefault();return}
    var first=f[0],last=f[f.length-1],act=document.activeElement;
    if(e.shiftKey&&(act===first||!d.contains(act))){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&(act===last||!d.contains(act))){e.preventDefault();first.focus()}
  });
})();
document.addEventListener("click",function(e){
  var b=e.target.closest("[data-legal]");if(b){openLegal(b.dataset.legal,b);return}
  if(e.target.id==="lg-x"||e.target.id==="lg")closeLegal();
});
function printPack(){
  document.querySelectorAll("#refus details").forEach(function(d){d.open=true});
  document.body.classList.add("print-pack");
  var done=function(){document.body.classList.remove("print-pack");window.removeEventListener("afterprint",done)};
  window.addEventListener("afterprint",done);
  window.print();
}
document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-print]"))printPack()});
document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-pkretry]")){PACK_STATE="idle";render();return}});
document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("[data-pdf]");if(!b)return;
  var d=b.closest("details");if(!d)return;
  d.classList.add("pr-one");document.body.classList.add("print-pack","print-one");
  var done=function(){document.body.classList.remove("print-pack","print-one");d.classList.remove("pr-one");window.removeEventListener("afterprint",done)};
  window.addEventListener("afterprint",done);window.print();
});
document.addEventListener("input",function(e){if(e.target.id==="refcase"){S.refus=e.target.value;save()}});
/* Mouvement : décor, apparition au défilement, rejeu à chaque changement d'étape */
(function(){
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
  document.body.insertAdjacentHTML("afterbegin",'<div class="deco" aria-hidden="true"><i></i><i></i><span class="plane">'+ICONS.plane+'</span></div>');
  if(reduce||!("IntersectionObserver" in window))return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.08,rootMargin:"0px 0px -4% 0px"});
  var SEL=".needs,#sponsors>*,.tile,.ag-card,.recap,.item,.partner,.book,.nxt li";
  function scan(){document.querySelectorAll(SEL).forEach(function(el){if(el.dataset.rv)return;el.dataset.rv=1;var sib=Array.prototype.indexOf.call(el.parentNode.children,el);el.style.transitionDelay=Math.min(sib,6)*60+"ms";el.classList.add("rv");io.observe(el)})}
  var tm;new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(scan,30)}).observe(document.body,{childList:true,subtree:true});
  var h=document.querySelector("header"),last=document.body.dataset.step;
  new MutationObserver(function(){var n=document.body.dataset.step;if(n!==last){last=n;h.classList.remove("enter");void h.offsetWidth}}).observe(document.body,{attributes:true,attributeFilter:["data-step"]});
  scan();
})();
/* Menu des destinations : taper A, B, E... saute au premier pays qui commence par cette lettre */
var jumpBuf="",jumpTm;
document.addEventListener("keydown",function(e){
  if(!open||e.ctrlKey||e.metaKey||e.altKey||e.key.length!==1)return;
  if(e.key===" "&&!jumpBuf)return;
  var a=document.activeElement;
  if(!a||!(a.id==="destbtn"||(a.closest&&a.closest(".clist"))))return;
  function nz(v){return String(v).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim()}
  jumpBuf+=e.key;clearTimeout(jumpTm);jumpTm=setTimeout(function(){jumpBuf=""},700);
  var q=nz(jumpBuf);if(!q)return;
  var rows=document.querySelectorAll(".clist .crow");
  for(var i=0;i<rows.length;i++){
    if(nz(rows[i].querySelector(".cn").textContent).indexOf(q)===0){
      rows[i].focus();rows[i].scrollIntoView({block:"nearest"});e.preventDefault();break;
    }
  }
});
function renderLang(){var b=$("langBox");if(!b||!window.CMVLang)return;var cur=(/^(pt|zh|de)$/.test(PREF))&&!UI[PREF]?PREF:S.lang;if(b.getAttribute("data-cur")===cur)return;b.setAttribute("data-cur",cur);b.innerHTML="";b.appendChild(CMVLang.build(cur,function(l){if(l!==cur&&(/^(pt|zh|de)$/.test(l)||/^(pt|zh|de)$/.test(PREF)||(CMVLang.home&&CMVLang.home()))){CMVLang.reload(l);return}PREF=l;S.lang=UI[l]?l:"en";save();render();var m=b.querySelector(".cmv-lbtn");if(m)m.focus()}))}
$("reset").onclick=function(){S.done={};save();render()};
loadVisaEligibilityRules();
(function(){var b=document.getElementById("totop");if(!b)return;
  function chk(){b.classList.toggle("on",(window.pageYOffset||document.documentElement.scrollTop)>400)}
  window.addEventListener("scroll",chk,{passive:true});chk();
  b.addEventListener("click",function(){var r=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;window.scrollTo({top:0,behavior:r?"auto":"smooth"})});
})();
render();
window.__vcCtx=function(){try{var c=curC();return{id:c.id,fr:c.n.fr,name:c.n[S.lang]||c.n.fr,ready:!!c.ready}}catch(e){return null}};
})();
