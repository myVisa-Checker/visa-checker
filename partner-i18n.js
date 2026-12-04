/* Page « Partenaires » : traduction français / anglais / arabe.
   La langue est celle choisie à l'accueil (enregistrée dans le navigateur par le site) ; à défaut, celle du navigateur.
   Le français est la langue source : chaque texte français sert de clé. Les valeurs envoyées à l'équipe (options, oui/non)
   restent en français : seuls les textes affichés sont traduits. */
(function () {
  "use strict";
  var LANGS = ["fr", "en", "es", "ar", "pt", "de"];

  function pick() {
    var l = "";
    try {
      var m = /[?&]lang=(fr|en|es|ar|pt|de)\b/.exec(location.search || "");
      if (m) l = m[1];
    } catch (e) {}
    if (!l) {
      try {
        var saved = localStorage.getItem("vc_lang");
        if (["fr", "en", "es", "ar", "pt", "de"].indexOf(saved) >= 0) l = saved;
      } catch (e) {}
    }
    if (!l) {
      try {
        var raw = localStorage.getItem("dossier-schengen-v2");
        var o = raw ? JSON.parse(raw) : null;
        if (o && o.d && LANGS.indexOf(o.d.lang) >= 0) l = o.d.lang;
      } catch (e) {}
    }
    if (!l) {
      try {
        var nav = String((navigator.languages && navigator.languages[0]) || navigator.language || "").slice(0, 2).toLowerCase();
        if (LANGS.indexOf(nav) >= 0) l = nav;
      } catch (e) {}
    }
    return l || "fr";
  }

  var D = {
    de: {
      "Partenaires | CheckMyVisa": "Partner | CheckMyVisa",
      "Devenez partenaire de CheckMyVisa : agences de voyages, hôtels, transport, assurance et services utiles aux voyageurs. Remplissez votre demande en quelques minutes.": "Werden Sie Partner von CheckMyVisa: Reisebüros, Hotels, Transportunternehmen, Versicherungen und nützliche Dienstleistungen für Reisende. Füllen Sie Ihren Antrag in wenigen Minuten aus.",
      "Navigation principale": "Hauptnavigation",
      "Accueil": "Startseite",
      "Partenaires": "Partner",
      "Contact": "Kontakt",
      "Confidentialité": "Datenschutz",
      "À propos": "Über uns",
      "Conditions d'utilisation": "Nutzungsbedingungen",
      "Réseau professionnel": "Geschäftliches Netzwerk",
      "Construisons un meilleur parcours voyageur.": "Gestalten wir gemeinsam ein besseres Reiseerlebnis.",
      "Nous développons un réseau de professionnels fiables pour aider les voyageurs à préparer leur séjour : agences de voyages, hôtels, transporteurs, assurances et services numériques.": "Wir bauen ein Netzwerk zuverlässiger Fachleute auf, um Reisende bei der Vorbereitung ihres Aufenthalts zu unterstützen: Reisebüros, Hotels, Transportunternehmen, Versicherungen und digitale Dienstleistungen.",
      "Devenir partenaire": "Partner werden",
      "Vous représentez une entreprise utile aux voyageurs ? Choisissez votre profil, puis remplissez votre demande : elle nous parvient par e-mail et chaque proposition est examinée avant toute publication. Aucun partenariat ni avantage commercial n'est présumé.": "Vertreten Sie ein Unternehmen, dessen Angebote für Reisende nützlich sind? Wählen Sie Ihr Profil aus und füllen Sie anschließend Ihren Antrag aus: Er wird uns per E-Mail zugesandt und jedes Angebot wird vor einer Veröffentlichung geprüft. Eine Partnerschaft oder ein kommerzieller Vorteil wird nicht vorausgesetzt.",
      "Les étapes": "Die Schritte",
      "Choisissez votre profil": "Wählen Sie Ihr Profil aus",
      "Remplissez la demande": "Füllen Sie den Antrag aus",
      "Nous vous répondons par e-mail": "Wir antworten Ihnen per E-Mail",
      "Agence de voyages": "Reisebüro",
      "Billets, réservations et accompagnement voyage.": "Flugtickets, Buchungen und Reisebegleitung.",
      "Hôtel et hébergement": "Hotel und Unterkunft",
      "Hôtels, résidences, maisons d'hôtes et riads.": "Hotels, Residenzen, Gästehäuser und Riads.",
      "Transport et mobilité": "Transport und Mobilität",
      "Transferts aéroport, location de véhicules, chauffeurs.": "Flughafentransfers, Fahrzeugvermietung, Chauffeurdienste.",
      "Assurance et services digitaux": "Versicherungen und digitale Dienstleistungen",
      "Assurance voyage, eSIM, transfert d'argent, cartes.": "Reiseversicherung, eSIM, Geldtransfer, Karten.",
      "Autre activité": "Sonstige Tätigkeit",
      "Un autre service utile aux voyageurs ? Présentez-le-nous.": "Bieten Sie eine andere nützliche Dienstleistung für Reisende an? Stellen Sie sie uns vor.",
      "Continuer": "Weiter",
      "Mentions légales": "Impressum",
      "Avertissement : CheckMyVisa est une plateforme privée et indépendante d'aide à la préparation administrative. Nous ne sommes affiliés à aucun gouvernement, ambassade, consulat, ni à aucun prestataire externe officiel (TLScontact, VFS Global, BLS International, etc.).": "Haftungsausschluss: CheckMyVisa ist eine private, unabhängige Plattform zur Unterstützung bei der administrativen Vorbereitung. Wir sind weder mit einer Regierung, einer Botschaft oder einem Konsulat noch mit einem offiziellen externen Dienstleister (TLScontact, VFS Global, BLS International usw.) verbunden.",
      "Les partenaires restent responsables de leurs prestations, tarifs et conditions.": "Die Partner sind selbst für ihre Dienstleistungen, Preise und Bedingungen verantwortlich.",
      "CheckMyVisa est un service d'information indépendant. Les partenaires restent responsables de leurs prestations, tarifs et conditions.": "CheckMyVisa ist ein unabhängiger Informationsdienst. Die Partner sind selbst für ihre Dienstleistungen, Preise und Bedingungen verantwortlich.",
      "Demande de partenariat": "Partnerschaftsanfrage",
      "Fermer la fenêtre": "Fenster schließen",
      "Annuler": "Abbrechen",
      "Envoyer ma demande": "Meine Anfrage senden",
      "Tunisie": "Tunesien",
      "Maroc": "Marokko",
      "Algérie": "Algerien",
      "France": "Frankreich",
      "Autre pays": "Anderes Land",
      "Référencement gratuit sur le site": "Kostenloser Eintrag auf der Website",
      "Bon plan ou réduction pour les voyageurs": "Sonderangebot oder Rabatt für Reisende",
      "Lien partenaire avec commission": "Partnerlink mit Provision",
      "Autre, à discuter": "Sonstiges, nach Absprache",
      "Licence ou numéro d'enregistrement": "Lizenz oder Registrierungsnummer",
      "Registre du commerce, licence d'agence de voyages ou IATA.": "Handelsregistereintrag, Reisebürolizenz oder IATA-Nummer.",
      "Services proposés": "Angebotene Dienstleistungen",
      "Billets d'avion": "Flugtickets",
      "Réservations d'hôtel": "Hotelbuchungen",
      "Assurance voyage": "Reiseversicherung",
      "Accompagnement du dossier de voyage": "Unterstützung bei Reiseunterlagen",
      "Voyages organisés": "Pauschalreisen",
      "Transferts et location de voiture": "Transfers und Mietwagen",
      "Réservations annulables pour un dossier de visa ?": "Stornierbare Buchungen für Visumanträge?",
      "Villes ou pays où vous intervenez": "Städte oder Länder, in denen Sie tätig sind",
      "Type d'établissement": "Art der Unterkunft",
      "Hôtel": "Hotel",
      "Résidence ou appart-hôtel": "Residenz oder Aparthotel",
      "Maison d'hôtes ou riad": "Gästehaus oder Riad",
      "Auberge": "Hostel",
      "Autre": "Andere",
      "Classement": "Klassifizierung",
      "Non classé": "Nicht klassifiziert",
      "1 étoile": "1 Stern",
      "2 étoiles": "2 Sterne",
      "3 étoiles": "3 Sterne",
      "4 étoiles": "4 Sterne",
      "5 étoiles": "5 Sterne",
      "Adresse de l'établissement": "Adresse der Unterkunft",
      "Lien Google Maps ou Booking": "Google-Maps- oder Booking-Link",
      "Annulation gratuite possible (réservation pour visa) ?": "Kostenlose Stornierung möglich (Buchung für einen Visumantrag)?",
      "Tarif à partir de (par nuit)": "Preis ab (pro Nacht)",
      "Ex. 120 DT": "Bsp. 120 DT",
      "Type de service": "Art der Dienstleistung",
      "Transferts aéroport": "Flughafentransfers",
      "Location de voitures": "Autovermietung",
      "Chauffeur privé": "Privater Chauffeur",
      "Transport interurbain": "Überlandverkehr",
      "Villes ou aéroports desservis": "Bediente Städte oder Flughäfen",
      "Taille de la flotte": "Größe des Fuhrparks",
      "Ex. 12 véhicules": "Bsp. 12 Fahrzeuge",
      "eSIM ou internet voyage": "eSIM oder Internet auf Reisen",
      "Transfert d'argent": "Geldtransfer",
      "Carte bancaire ou paiement voyage": "Bankkarte oder Zahlungsmittel für Reisen",
      "Agrément ou licence": "Zulassung oder Lizenz",
      "Assureur, banque, opérateur ou établissement de paiement agréé.": "Zugelassener Versicherer, Bank, Telekommunikationsanbieter oder Zahlungsdienstleister.",
      "Pays couverts": "Abgedeckte Länder",
      "Votre type d'activité": "Art Ihrer Geschäftstätigkeit",
      "Nom de l'entreprise": "Unternehmensname",
      "Pays": "Land",
      "Ville": "Stadt",
      "Site web": "Website",
      "Si vous en avez un.": "Falls vorhanden.",
      "Présentez votre activité": "Stellen Sie Ihr Unternehmen vor",
      "Ce que vous proposez, depuis quand, pour quels voyageurs (20 caractères minimum).": "Was Sie anbieten, seit wann und für welche Reisenden (mindestens 20 Zeichen).",
      "Avantage proposé aux voyageurs": "Angebotener Vorteil für Reisende",
      "Ex. -10 % avec un code, tarif négocié, service offert": "Bsp. -10 % mit einem Code, ausgehandelter Tarif, kostenlose Dienstleistung",
      "Facultatif.": "Optional.",
      "Type de collaboration souhaité": "Gewünschte Art der Zusammenarbeit",
      "Nom et prénom": "Vor- und Nachname",
      "Fonction": "Position",
      "E-mail": "E-Mail",
      "Téléphone ou WhatsApp": "Telefon oder WhatsApp",
      "Votre entreprise": "Ihr Unternehmen",
      "Présence en ligne": "Online-Präsenz",
      "Ajoutez ceux que vous avez : cela accélère la vérification de votre entreprise.": "Fügen Sie die vorhandenen Angaben hinzu: So können wir Ihr Unternehmen schneller überprüfen.",
      "Votre logo": "Ihr Logo",
      "Retirer": "Entfernen",
      "Aperçu du logo": "Logovorschau",
      "PNG, JPG ou WebP, fond transparent de préférence, 5 Mo maximum : le logo est réduit automatiquement (512 px). Le SVG n'est pas accepté ; exportez-le en PNG.": "PNG, JPG oder WebP, vorzugsweise mit transparentem Hintergrund, maximal 5 MB: Das Logo wird automatisch verkleinert (512 px). SVG wird nicht unterstützt; exportieren Sie die Datei als PNG.",
      "Votre activité": "Ihre Geschäftstätigkeit",
      "Votre proposition": "Ihr Angebot",
      "Votre contact": "Ihre Kontaktdaten",
      "J'accepte que CheckMyVisa me contacte au sujet de cette demande et, après validation et accord écrit, publie le nom et le logo de mon entreprise.": "Ich bin damit einverstanden, dass CheckMyVisa mich bezüglich dieser Anfrage kontaktiert und nach Prüfung und schriftlicher Zustimmung den Namen und das Logo meines Unternehmens veröffentlicht.",
      "Ne pas remplir": "Nicht ausfüllen",
      "Champ obligatoire.": "Pflichtfeld.",
      "Adresse de site invalide (ex. https://www.exemple.com).": "Ungültige Website-Adresse (z. B. https://www.example.com).",
      "Lien ou identifiant invalide.": "Ungültiger Link oder Benutzername.",
      "Choisissez au moins une option.": "Wählen Sie mindestens eine Option aus.",
      "Adresse invalide.": "Ungültige Adresse.",
      "Décrivez votre activité en 20 caractères au moins.": "Beschreiben Sie Ihre Geschäftstätigkeit mit mindestens 20 Zeichen.",
      "Adresse e-mail invalide.": "Ungültige E-Mail-Adresse.",
      "Numéro invalide (ex. +216 20 000 000).": "Ungültige Telefonnummer (z. B. +216 20 000 000).",
      "Votre accord est nécessaire pour envoyer la demande.": "Ihre Zustimmung ist erforderlich, um die Anfrage zu senden.",
      "Le logo n'est pas prêt, choisissez-le à nouveau.": "Das Logo ist noch nicht bereit. Bitte wählen Sie es erneut aus.",
      "Format non accepté. Utilisez un fichier PNG, JPG ou WebP.": "Nicht unterstütztes Format. Verwenden Sie eine PNG-, JPG- oder WebP-Datei.",
      "Fichier trop lourd (5 Mo maximum).": "Datei zu groß (maximal 5 MB).",
      "Image illisible. Essayez un autre fichier.": "Bild nicht lesbar. Bitte versuchen Sie es mit einer anderen Datei.",
      "Image illisible.": "Bild nicht lesbar.",
      "Logo trop lourd même après réduction. Choisissez une image plus simple.": "Logo auch nach der Verkleinerung zu groß. Wählen Sie ein einfacheres Bild.",
      "Un champ est à corriger.": "Ein Feld muss korrigiert werden.",
      "{0} champs sont à corriger.": "{0} Felder müssen korrigiert werden.",
      "Envoi en cours…": "Upload läuft…",
      "Choisir…": "Auswählen …",
      "Oui": "Ja",
      "Non": "Nein",
      "Demande envoyée": "Anfrage gesendet",
      "Merci {0} ! Nous examinons chaque demande et vous répondons à {1}. Aucun partenariat n'est présumé tant que vous n'avez pas reçu notre confirmation écrite.": "Vielen Dank, {0}! Wir prüfen jede Anfrage und antworten Ihnen unter {1}. Eine Partnerschaft gilt erst dann als vereinbart, wenn Sie unsere schriftliche Bestätigung erhalten haben.",
      "Fermer": "Schließen",
      "Trop de demandes": "Zu viele Anfragen",
      "Veuillez réessayer dans une heure, ou écrivez-nous à {0}.": "Bitte versuchen Sie es in einer Stunde erneut oder schreiben Sie uns an {0}.",
      "Dernière étape : envoyez par e-mail": "Letzter Schritt: per E-Mail senden",
      "L'envoi automatique n'est pas disponible pour le moment. Votre demande est prête : ouvrez votre messagerie puis envoyez-la à {0}.": "Der automatische Versand ist derzeit nicht verfügbar. Ihre Anfrage ist vorbereitet: Öffnen Sie Ihr E-Mail-Programm und senden Sie sie an {0}.",
      "L'envoi automatique n'est pas disponible pour le moment. Votre demande est prête : ouvrez votre messagerie, <b>joignez votre logo</b> puis envoyez-la à {0}.": "Der automatische Versand ist derzeit nicht verfügbar. Ihre Anfrage ist vorbereitet: Öffnen Sie Ihr E-Mail-Programm, <b>fügen Sie Ihr Logo als Anhang hinzu</b> und senden Sie sie anschließend an {0}.",
      "Ouvrir ma messagerie": "Mein E-Mail-Programm öffnen",
      "Copier la demande": "Anfrage kopieren",
      "Texte de la demande": "Anfragetext",
      "Modifier ma demande": "Meine Anfrage bearbeiten",
      "Demande copiée. Collez-la dans votre e-mail.": "Anfrage kopiert. Fügen Sie sie in Ihre E-Mail ein.",
      "Copie impossible : sélectionnez le texte ci-dessous.": "Kopieren nicht möglich: Markieren Sie den untenstehenden Text.",
      "@votrecompte ou lien": "@IhrBenutzername oder Link",
      "WhatsApp Business ou Telegram": "WhatsApp Business oder Telegram",
      "+216 ... ou @compte": "+216 ... oder @Benutzername",
      "Autre lien (YouTube, X, Google Maps...)": "Anderer Link (YouTube, X, Google Maps ...)"
    },
    es: {
      "Partenaires | CheckMyVisa": "Socios | CheckMyVisa",
      "Devenez partenaire de CheckMyVisa : agences de voyages, hôtels, transport, assurance et services utiles aux voyageurs. Remplissez votre demande en quelques minutes.": "Conviértase en socio de CheckMyVisa: agencias de viajes, hoteles, transporte, seguros y servicios útiles para los viajeros. Envíe su solicitud en unos minutos.",
      "Navigation principale": "Navegación principal", "Accueil": "Inicio", "Partenaires": "Socios", "Contact": "Contacto", "Confidentialité": "Privacidad", "À propos": "Quiénes somos", "Conditions d'utilisation": "Condiciones de uso",
      "Réseau professionnel": "Red profesional", "Construisons un meilleur parcours voyageur.": "Construyamos una mejor experiencia para los viajeros.",
      "Nous développons un réseau de professionnels fiables pour aider les voyageurs à préparer leur séjour : agences de voyages, hôtels, transporteurs, assurances et services numériques.": "Estamos creando una red de profesionales de confianza para ayudar a los viajeros a preparar su estancia: agencias de viajes, hoteles, transportistas, aseguradoras y servicios digitales.",
      "Devenir partenaire": "Convertirse en socio", "Vous représentez une entreprise utile aux voyageurs ? Choisissez votre profil, puis remplissez votre demande : elle nous parvient par e-mail et chaque proposition est examinée avant toute publication. Aucun partenariat ni avantage commercial n'est présumé.": "Representa a una empresa que ofrece servicios útiles a los viajeros? Elija su perfil y complete la solicitud: la recibiremos por correo electrónico y revisaremos cada propuesta antes de publicarla. No se presupone ninguna asociación ni ventaja comercial.",
      "Les étapes": "Cómo funciona", "Choisissez votre profil": "Elija su perfil", "Remplissez la demande": "Complete la solicitud", "Nous vous répondons par e-mail": "Le responderemos por correo electrónico",
      "Agence de voyages": "Agencia de viajes", "Billets, réservations et accompagnement voyage.": "Billetes, reservas y asistencia para viajes.",
      "Hôtel et hébergement": "Hotel y alojamiento", "Hôtels, résidences, maisons d'hôtes et riads.": "Hoteles, residencias, casas de huéspedes y riads.",
      "Transport et mobilité": "Transporte y movilidad", "Transferts aéroport, location de véhicules, chauffeurs.": "Traslados al aeropuerto, alquiler de vehículos y conductores.",
      "Assurance et services digitaux": "Seguros y servicios digitales", "Assurance voyage, eSIM, transfert d'argent, cartes.": "Seguro de viaje, eSIM, transferencias de dinero y tarjetas.",
      "Autre activité": "Otra actividad", "Un autre service utile aux voyageurs ? Présentez-le-nous.": "Ofrece otro servicio útil para los viajeros? Cuéntenoslo.",
      "Continuer": "Continuar", "Mentions légales": "Aviso legal",
      "Avertissement : CheckMyVisa est une plateforme privée et indépendante d'aide à la préparation administrative. Nous ne sommes affiliés à aucun gouvernement, ambassade, consulat, ni à aucun prestataire externe officiel (TLScontact, VFS Global, BLS International, etc.).": "Aviso: CheckMyVisa es una plataforma privada e independiente de ayuda para la preparación administrativa. No estamos afiliados a ningún gobierno, embajada, consulado ni proveedor externo oficial (TLScontact, VFS Global, BLS International, etc.).",
      "Les partenaires restent responsables de leurs prestations, tarifs et conditions.": "Los socios siguen siendo responsables de sus servicios, tarifas y condiciones.",
      "CheckMyVisa est un service d'information indépendant. Les partenaires restent responsables de leurs prestations, tarifs et conditions.": "CheckMyVisa es un servicio de información independiente. Los socios siguen siendo responsables de sus servicios, tarifas y condiciones.",
      "Demande de partenariat": "Solicitud de colaboración", "Fermer la fenêtre": "Cerrar ventana", "Annuler": "Cancelar", "Envoyer ma demande": "Enviar mi solicitud",
      "Tunisie": "Túnez", "Maroc": "Marruecos", "Algérie": "Argelia", "France": "Francia", "Autre pays": "Otro país",
      "Référencement gratuit sur le site": "Inclusión gratuita en el sitio", "Bon plan ou réduction pour les voyageurs": "Oferta o descuento para viajeros", "Lien partenaire avec commission": "Enlace de socio con comisión", "Autre, à discuter": "Otro, por acordar",
      "Licence ou numéro d'enregistrement": "Licencia o número de registro", "Registre du commerce, licence d'agence de voyages ou IATA.": "Registro mercantil, licencia de agencia de viajes o código IATA.",
      "Services proposés": "Servicios ofrecidos", "Billets d'avion": "Billetes de avión", "Réservations d'hôtel": "Reservas de hotel", "Assurance voyage": "Seguro de viaje", "Accompagnement du dossier de voyage": "Asistencia con la documentación del viaje", "Voyages organisés": "Viajes organizados", "Transferts et location de voiture": "Traslados y alquiler de coches",
      "Réservations annulables pour un dossier de visa ?": "Reservas cancelables para un expediente de visado?", "Villes ou pays où vous intervenez": "Ciudades o países donde opera",
      "Type d'établissement": "Tipo de establecimiento", "Hôtel": "Hotel", "Résidence ou appart-hôtel": "Residencia o apartahotel", "Maison d'hôtes ou riad": "Casa de huéspedes o riad", "Auberge": "Albergue", "Autre": "Otro",
      "Classement": "Categoría", "Non classé": "Sin categoría", "1 étoile": "1 estrella", "2 étoiles": "2 estrellas", "3 étoiles": "3 estrellas", "4 étoiles": "4 estrellas", "5 étoiles": "5 estrellas",
      "Adresse de l'établissement": "Dirección del establecimiento", "Lien Google Maps ou Booking": "Enlace de Google Maps o Booking",
      "Annulation gratuite possible (réservation pour visa) ?": "Es posible cancelar gratis (reserva para visado)?", "Tarif à partir de (par nuit)": "Precio desde (por noche)", "Ex. 120 DT": "Ej.: 120 TND",
      "Type de service": "Tipo de servicio", "Transferts aéroport": "Traslados al aeropuerto", "Location de voitures": "Alquiler de coches", "Chauffeur privé": "Conductor privado", "Transport interurbain": "Transporte interurbano",
      "Villes ou aéroports desservis": "Ciudades o aeropuertos atendidos", "Taille de la flotte": "Tamaño de la flota", "Ex. 12 véhicules": "Ej.: 12 vehículos",
      "eSIM ou internet voyage": "eSIM o internet para viajes", "Transfert d'argent": "Transferencia de dinero", "Carte bancaire ou paiement voyage": "Tarjeta bancaria o pago para viajes",
      "Agrément ou licence": "Autorización o licencia", "Assureur, banque, opérateur ou établissement de paiement agréé.": "Aseguradora, banco, operador o entidad de pago autorizada.", "Pays couverts": "Países cubiertos",
      "Votre type d'activité": "Tipo de actividad", "Nom de l'entreprise": "Nombre de la empresa", "Pays": "País", "Ville": "Ciudad", "Site web": "Sitio web", "https://www.votre-site.com": "https://www.su-sitio.com", "Si vous en avez un.": "Si dispone de uno.",
      "Présentez votre activité": "Describa su actividad", "Ce que vous proposez, depuis quand, pour quels voyageurs (20 caractères minimum).": "Qué ofrece, desde cuándo y para qué tipo de viajeros (mínimo 20 caracteres).",
      "Avantage proposé aux voyageurs": "Ventaja para los viajeros", "Ex. -10 % avec un code, tarif négocié, service offert": "Ej.: 10 % de descuento con un código, tarifa negociada o servicio gratuito", "Facultatif.": "Opcional.",
      "Type de collaboration souhaité": "Tipo de colaboración deseada", "Nom et prénom": "Nombre y apellidos", "Fonction": "Cargo", "E-mail": "Correo electrónico", "Téléphone ou WhatsApp": "Teléfono o WhatsApp",
      "Votre entreprise": "Su empresa", "Présence en ligne": "Presencia en línea", "Ajoutez ceux que vous avez : cela accélère la vérification de votre entreprise.": "Añada los datos que tenga: esto agiliza la verificación de su empresa.",
      "Votre logo": "Su logotipo", "Retirer": "Eliminar", "Aperçu du logo": "Vista previa del logotipo",
      "PNG, JPG ou WebP, fond transparent de préférence, 5 Mo maximum : le logo est réduit automatiquement (512 px). Le SVG n'est pas accepté ; exportez-le en PNG.": "PNG, JPG o WebP, preferiblemente con fondo transparente, máximo 5 MB: el logotipo se redimensiona automáticamente (512 px). No se acepta SVG; expórtelo como PNG.",
      "Votre activité": "Su actividad", "Votre proposition": "Su propuesta", "Votre contact": "Sus datos de contacto",
      "J'accepte que CheckMyVisa me contacte au sujet de cette demande et, après validation et accord écrit, publie le nom et le logo de mon entreprise.": "Acepto que CheckMyVisa se ponga en contacto conmigo sobre esta solicitud y que, tras la validación y mi autorización por escrito, publique el nombre y el logotipo de mi empresa.",
      "Ne pas remplir": "No rellenar", "Champ obligatoire.": "Campo obligatorio.", "Adresse de site invalide (ex. https://www.exemple.com).": "Dirección web no válida (ej.: https://www.ejemplo.com).", "Lien ou identifiant invalide.": "Enlace o identificador no válido.",
      "Choisissez au moins une option.": "Seleccione al menos una opción.", "Adresse invalide.": "Dirección no válida.", "Décrivez votre activité en 20 caractères au moins.": "Describa su actividad con al menos 20 caracteres.",
      "Adresse e-mail invalide.": "Dirección de correo electrónico no válida.", "Numéro invalide (ex. +216 20 000 000).": "Número no válido (ej.: +216 20 000 000).", "Votre accord est nécessaire pour envoyer la demande.": "Debe dar su consentimiento para enviar la solicitud.",
      "Le logo n'est pas prêt, choisissez-le à nouveau.": "El logotipo no está listo; selecciónelo de nuevo.", "Format non accepté. Utilisez un fichier PNG, JPG ou WebP.": "Formato no admitido. Utilice un archivo PNG, JPG o WebP.",
      "Fichier trop lourd (5 Mo maximum).": "Archivo demasiado grande (máximo 5 MB).", "Image illisible. Essayez un autre fichier.": "No se puede leer la imagen. Pruebe con otro archivo.", "Image illisible.": "No se puede leer la imagen.",
      "Logo trop lourd même après réduction. Choisissez une image plus simple.": "El logotipo sigue siendo demasiado pesado después de reducirlo. Elija una imagen más sencilla.",
      "Un champ est à corriger.": "Hay un campo que debe corregirse.", "{0} champs sont à corriger.": "Hay {0} campos que deben corregirse.",
      "Envoi en cours…": "Enviando…", "Choisir…": "Seleccionar…", "Oui": "Sí", "Non": "No", "Demande envoyée": "Solicitud enviada",
      "Merci {0} ! Nous examinons chaque demande et vous répondons à {1}. Aucun partenariat n'est présumé tant que vous n'avez pas reçu notre confirmation écrite.": "¡Gracias, {0}! Revisaremos su solicitud y responderemos a {1}. No se considerará formalizada ninguna colaboración hasta que reciba nuestra confirmación por escrito.",
      "Fermer": "Cerrar", "Trop de demandes": "Demasiadas solicitudes", "Veuillez réessayer dans une heure, ou écrivez-nous à {0}.": "Vuelva a intentarlo dentro de una hora o escríbanos a {0}.",
      "Dernière étape : envoyez par e-mail": "Último paso: envíe el correo electrónico",
      "L'envoi automatique n'est pas disponible pour le moment. Votre demande est prête : ouvrez votre messagerie puis envoyez-la à {0}.": "El envío automático no está disponible por el momento. Su solicitud está lista: abra su correo electrónico y envíela a {0}.",
      "L'envoi automatique n'est pas disponible pour le moment. Votre demande est prête : ouvrez votre messagerie, <b>joignez votre logo</b> puis envoyez-la à {0}.": "El envío automático no está disponible por el momento. Su solicitud está lista: abra su correo electrónico, <b>adjunte su logotipo</b> y envíela a {0}.",
      "Ouvrir ma messagerie": "Abrir mi correo", "Copier la demande": "Copiar la solicitud", "Texte de la demande": "Texto de la solicitud", "Modifier ma demande": "Modificar mi solicitud",
      "Demande copiée. Collez-la dans votre e-mail.": "Solicitud copiada. Péguela en su correo electrónico.", "Copie impossible : sélectionnez le texte ci-dessous.": "No se pudo copiar. Seleccione el texto siguiente.",
      "Vous représentez une entreprise utile aux voyageurs ? Choisissez votre profil, puis remplissez votre demande : elle nous parvient par e-mail et chaque proposition est examinée avant toute publication. Aucun partenariat ni avantage commercial n'est présumé.": "Representa a una empresa que ofrece servicios útiles a los viajeros? Elija su perfil y complete la solicitud: la recibiremos por correo electrónico y revisaremos cada propuesta antes de publicarla. No se presupone ninguna colaboración ni ventaja comercial.",
      "facebook.com/votrepage": "facebook.com/supagina",
      "Veuillez réessayer dans une heure, ou écrivez-nous à {0}.": "Vuelva a intentarlo dentro de una hora o escríbanos a {0}.",
      "@votrecompte ou lien": "@su cuenta o enlace",
      "WhatsApp Business ou Telegram": "WhatsApp Business o Telegram",
      "+216 ... ou @compte": "+216 ... o @cuenta",
      "Autre lien (YouTube, X, Google Maps...)": "Otro enlace (YouTube, X, Google Maps...)"
    },
    pt: {
      "Partenaires | CheckMyVisa": "Parceiros | CheckMyVisa",
      "Devenez partenaire de CheckMyVisa : agences de voyages, hôtels, transport, assurance et services utiles aux voyageurs. Remplissez votre demande en quelques minutes.": "Torne-se parceiro da CheckMyVisa: agências de viagens, hotéis, transportes, seguros e serviços úteis para viajantes. Preencha o seu pedido em poucos minutos.",
      "Navigation principale": "Navegação principal", "Accueil": "Início", "Partenaires": "Parceiros", "Contact": "Contacto", "Confidentialité": "Privacidade", "À propos": "Sobre nós", "Conditions d'utilisation": "Termos de utilização",
      "Réseau professionnel": "Rede profissional", "Construisons un meilleur parcours voyageur.": "Vamos construir uma melhor experiência para os viajantes.",
      "Nous développons un réseau de professionnels fiables pour aider les voyageurs à préparer leur séjour : agences de voyages, hôtels, transporteurs, assurances et services numériques.": "Estamos a desenvolver uma rede de profissionais de confiança para ajudar os viajantes a preparar a sua estadia: agências de viagens, hotéis, transportadoras, seguradoras e serviços digitais.",
      "Devenir partenaire": "Tornar-se parceiro", "Vous représentez une entreprise utile aux voyageurs ? Choisissez votre profil, puis remplissez votre demande : elle nous parvient par e-mail et chaque proposition est examinée avant toute publication. Aucun partenariat ni avantage commercial n'est présumé.": "Representa uma empresa que presta serviços úteis aos viajantes? Escolha o seu perfil e preencha o pedido: recebê-lo-emos por e-mail e cada proposta será analisada antes de qualquer publicação. Não é presumida qualquer parceria nem vantagem comercial.",
      "Les étapes": "Etapas", "Choisissez votre profil": "Escolha o seu perfil", "Remplissez la demande": "Preencha o pedido", "Nous vous répondons par e-mail": "Responderemos por e-mail",
      "Agence de voyages": "Agência de viagens", "Billets, réservations et accompagnement voyage.": "Bilhetes, reservas e assistência em viagem.",
      "Hôtel et hébergement": "Hotel e alojamento", "Hôtels, résidences, maisons d'hôtes et riads.": "Hotéis, residências, casas de hóspedes e riads.",
      "Transport et mobilité": "Transportes e mobilidade", "Transferts aéroport, location de véhicules, chauffeurs.": "Transferes de aeroporto, aluguer de viaturas e motoristas.",
      "Assurance et services digitaux": "Seguros e serviços digitais", "Assurance voyage, eSIM, transfert d'argent, cartes.": "Seguro de viagem, eSIM, transferências de dinheiro e cartões.",
      "Autre activité": "Outra atividade", "Un autre service utile aux voyageurs ? Présentez-le-nous.": "Presta outro serviço útil para viajantes? Apresente-no-lo.",
      "Continuer": "Continuar", "Mentions légales": "Aviso legal",
      "Avertissement : CheckMyVisa est une plateforme privée et indépendante d'aide à la préparation administrative. Nous ne sommes affiliés à aucun gouvernement, ambassade, consulat, ni à aucun prestataire externe officiel (TLScontact, VFS Global, BLS International, etc.).": "Aviso: a CheckMyVisa é uma plataforma privada e independente de apoio à preparação administrativa. Não estamos afiliados a qualquer governo, embaixada, consulado ou prestador externo oficial (TLScontact, VFS Global, BLS International, etc.).",
      "Les partenaires restent responsables de leurs prestations, tarifs et conditions.": "Os parceiros continuam a ser responsáveis pelos seus serviços, preços e condições.",
      "CheckMyVisa est un service d'information indépendant. Les partenaires restent responsables de leurs prestations, tarifs et conditions.": "A CheckMyVisa é um serviço de informação independente. Os parceiros continuam a ser responsáveis pelos seus serviços, preços e condições.",
      "Demande de partenariat": "Pedido de parceria", "Fermer la fenêtre": "Fechar a janela", "Annuler": "Cancelar", "Envoyer ma demande": "Enviar o meu pedido",
      "Tunisie": "Tunísia", "Maroc": "Marrocos", "Algérie": "Argélia", "France": "França", "Autre pays": "Outro país",
      "Référencement gratuit sur le site": "Listagem gratuita no site", "Bon plan ou réduction pour les voyageurs": "Oferta especial ou desconto para viajantes", "Lien partenaire avec commission": "Ligação de parceiro com comissão", "Autre, à discuter": "Outro, a combinar",
      "Licence ou numéro d'enregistrement": "Licença ou número de registo", "Registre du commerce, licence d'agence de voyages ou IATA.": "Registo comercial, licença de agência de viagens ou código IATA.",
      "Services proposés": "Serviços disponibilizados", "Billets d'avion": "Bilhetes de avião", "Réservations d'hôtel": "Reservas de hotel", "Assurance voyage": "Seguro de viagem", "Accompagnement du dossier de voyage": "Apoio na preparação do processo de viagem", "Voyages organisés": "Viagens organizadas", "Transferts et location de voiture": "Transferes e aluguer de automóveis",
      "Réservations annulables pour un dossier de visa ?": "Reservas canceláveis para um processo de visto?", "Villes ou pays où vous intervenez": "Cidades ou países onde opera",
      "Type d'établissement": "Tipo de estabelecimento", "Hôtel": "Hotel", "Résidence ou appart-hôtel": "Residência ou apart-hotel", "Maison d'hôtes ou riad": "Casa de hóspedes ou riad", "Auberge": "Hostel", "Autre": "Outro",
      "Classement": "Classificação", "Non classé": "Não classificado", "1 étoile": "1 estrela", "2 étoiles": "2 estrelas", "3 étoiles": "3 estrelas", "4 étoiles": "4 estrelas", "5 étoiles": "5 estrelas",
      "Adresse de l'établissement": "Morada do estabelecimento", "Lien Google Maps ou Booking": "Ligação do Google Maps ou Booking",
      "Annulation gratuite possible (réservation pour visa) ?": "É possível cancelar gratuitamente (reserva para visto)?", "Tarif à partir de (par nuit)": "Preço a partir de (por noite)", "Ex. 120 DT": "Ex.: 120 TND",
      "Type de service": "Tipo de serviço", "Transferts aéroport": "Transferes de aeroporto", "Location de voitures": "Aluguer de automóveis", "Chauffeur privé": "Motorista privado", "Transport interurbain": "Transporte interurbano",
      "Villes ou aéroports desservis": "Cidades ou aeroportos servidos", "Taille de la flotte": "Dimensão da frota", "Ex. 12 véhicules": "Ex.: 12 veículos",
      "eSIM ou internet voyage": "eSIM ou internet em viagem", "Transfert d'argent": "Transferência de dinheiro", "Carte bancaire ou paiement voyage": "Cartão bancário ou pagamento em viagem",
      "Agrément ou licence": "Autorização ou licença", "Assureur, banque, opérateur ou établissement de paiement agréé.": "Seguradora, banco, operador ou instituição de pagamento autorizada.", "Pays couverts": "Países abrangidos",
      "Votre type d'activité": "O seu tipo de atividade", "Nom de l'entreprise": "Nome da empresa", "Pays": "País", "Ville": "Cidade", "Site web": "Site", "https://www.votre-site.com": "https://www.o-seu-site.com", "Si vous en avez un.": "Se tiver.",
      "Présentez votre activité": "Apresente a sua atividade", "Ce que vous proposez, depuis quand, pour quels voyageurs (20 caractères minimum).": "O que oferece, desde quando e a que tipo de viajantes se destina (mínimo de 20 caracteres).",
      "Avantage proposé aux voyageurs": "Vantagem oferecida aos viajantes", "Ex. -10 % avec un code, tarif négocié, service offert": "Ex.: 10% de desconto com um código, preço negociado ou serviço gratuito", "Facultatif.": "Opcional.",
      "Type de collaboration souhaité": "Tipo de colaboração pretendida", "Nom et prénom": "Nome e apelido", "Fonction": "Função", "E-mail": "E-mail", "Téléphone ou WhatsApp": "Telefone ou WhatsApp",
      "Votre entreprise": "A sua empresa", "Présence en ligne": "Presença online", "Ajoutez ceux que vous avez : cela accélère la vérification de votre entreprise.": "Adicione os dados que tiver: isso acelera a verificação da sua empresa.",
      "Votre logo": "O seu logótipo", "Retirer": "Remover", "Aperçu du logo": "Pré-visualização do logótipo",
      "PNG, JPG ou WebP, fond transparent de préférence, 5 Mo maximum : le logo est réduit automatiquement (512 px). Le SVG n'est pas accepté ; exportez-le en PNG.": "PNG, JPG ou WebP, de preferência com fundo transparente, máximo de 5 MB: o logótipo é reduzido automaticamente (512 px). O formato SVG não é aceite; exporte-o em PNG.",
      "Votre activité": "A sua atividade", "Votre proposition": "A sua proposta", "Votre contact": "Os seus contactos",
      "J'accepte que CheckMyVisa me contacte au sujet de cette demande et, après validation et accord écrit, publie le nom et le logo de mon entreprise.": "Aceito que a CheckMyVisa me contacte sobre este pedido e que, após validação e autorização escrita, publique o nome e o logótipo da minha empresa.",
      "Ne pas remplir": "Não preencher", "Champ obligatoire.": "Campo obrigatório.", "Adresse de site invalide (ex. https://www.exemple.com).": "Endereço de site inválido (ex.: https://www.exemplo.com).", "Lien ou identifiant invalide.": "Ligação ou identificador inválido.",
      "Choisissez au moins une option.": "Escolha pelo menos uma opção.", "Adresse invalide.": "Endereço inválido.", "Décrivez votre activité en 20 caractères au moins.": "Descreva a sua atividade em pelo menos 20 caracteres.",
      "Adresse e-mail invalide.": "Endereço de e-mail inválido.", "Numéro invalide (ex. +216 20 000 000).": "Número inválido (ex.: +216 20 000 000).", "Votre accord est nécessaire pour envoyer la demande.": "É necessário dar o seu consentimento para enviar o pedido.",
      "Le logo n'est pas prêt, choisissez-le à nouveau.": "O logótipo ainda não está pronto; selecione-o novamente.", "Format non accepté. Utilisez un fichier PNG, JPG ou WebP.": "Formato não aceite. Utilize um ficheiro PNG, JPG ou WebP.",
      "Fichier trop lourd (5 Mo maximum).": "Ficheiro demasiado grande (máximo de 5 MB).", "Image illisible. Essayez un autre fichier.": "Não foi possível ler a imagem. Experimente outro ficheiro.", "Image illisible.": "Não foi possível ler a imagem.",
      "Logo trop lourd même après réduction. Choisissez une image plus simple.": "O logótipo continua demasiado pesado depois da redução. Escolha uma imagem mais simples.",
      "Un champ est à corriger.": "Há um campo que precisa de ser corrigido.", "{0} champs sont à corriger.": "Há {0} campos que precisam de ser corrigidos.",
      "Envoi en cours…": "A enviar…", "Choisir…": "Escolher…", "Oui": "Sim", "Non": "Não", "Demande envoyée": "Pedido enviado",
      "Merci {0} ! Nous examinons chaque demande et vous répondons à {1}. Aucun partenariat n'est présumé tant que vous n'avez pas reçu notre confirmation écrite.": "Obrigado, {0}! Vamos analisar o seu pedido e responder para {1}. A parceria só será considerada confirmada depois de receber a nossa confirmação por escrito.",
      "Fermer": "Fechar", "Trop de demandes": "Demasiados pedidos", "Veuillez réessayer dans une heure, ou écrivez-nous à {0}.": "Tente novamente dentro de uma hora ou escreva-nos para {0}.",
      "Dernière étape : envoyez par e-mail": "Última etapa: envie por e-mail",
      "L'envoi automatique n'est pas disponible pour le moment. Votre demande est prête : ouvrez votre messagerie puis envoyez-la à {0}.": "O envio automático não está disponível de momento. O seu pedido está pronto: abra o seu e-mail e envie-o para {0}.",
      "L'envoi automatique n'est pas disponible pour le moment. Votre demande est prête : ouvrez votre messagerie, <b>joignez votre logo</b> puis envoyez-la à {0}.": "O envio automático não está disponível de momento. O seu pedido está pronto: abra o seu e-mail, <b>anexe o seu logótipo</b> e envie-o para {0}.",
      "Ouvrir ma messagerie": "Abrir o meu e-mail", "Copier la demande": "Copiar o pedido", "Texte de la demande": "Texto do pedido", "Modifier ma demande": "Editar o meu pedido",
      "Demande copiée. Collez-la dans votre e-mail.": "Pedido copiado. Cole-o no seu e-mail.", "Copie impossible : sélectionnez le texte ci-dessous.": "Não foi possível copiar: selecione o texto abaixo.",
      "Vous représentez une entreprise utile aux voyageurs ? Choisissez votre profil, puis remplissez votre demande : elle nous parvient par e-mail et chaque proposition est examinée avant toute publication. Aucun partenariat ni avantage commercial n'est présumé.": "Representa uma empresa que presta serviços úteis aos viajantes? Escolha o seu perfil e preencha o pedido: recebê-lo-emos por e-mail e cada proposta será analisada antes de qualquer publicação. Não é presumida qualquer parceria nem vantagem comercial.",
      "facebook.com/votrepage": "facebook.com/a-sua-pagina",
      "Veuillez réessayer dans une heure, ou écrivez-nous à {0}.": "Tente novamente dentro de uma hora ou escreva-nos para {0}.",
      "@votrecompte ou lien": "@a-sua-conta ou ligação",
      "WhatsApp Business ou Telegram": "WhatsApp Business ou Telegram",
      "+216 ... ou @compte": "+216 ... ou @conta",
      "Autre lien (YouTube, X, Google Maps...)": "Outra ligação (YouTube, X, Google Maps...)"
    },
    en: {
      "Partenaires | CheckMyVisa": "Partners | CheckMyVisa",
      "Devenez partenaire de CheckMyVisa : agences de voyages, hôtels, transport, assurance et services utiles aux voyageurs. Remplissez votre demande en quelques minutes.": "Become a CheckMyVisa partner: travel agencies, hotels, transport, insurance and services useful to travellers. Fill in your request in a few minutes.",
      "Navigation principale": "Main navigation", "Accueil": "Home", "Partenaires": "Partners", "Contact": "Contact", "Confidentialité": "Privacy", "À propos": "About", "Conditions d'utilisation": "Terms of use",
      "Réseau professionnel": "Professional network",
      "Construisons un meilleur parcours voyageur.": "Let's build a better traveller journey.",
      "Nous développons un réseau de professionnels fiables pour aider les voyageurs à préparer leur séjour : agences de voyages, hôtels, transporteurs, assurances et services numériques.": "We are building a network of reliable professionals to help travellers prepare their trip: travel agencies, hotels, carriers, insurers and digital services.",
      "Devenir partenaire": "Become a partner",
      "Vous représentez une entreprise utile aux voyageurs ? Choisissez votre profil, puis remplissez votre demande : elle nous parvient par e-mail et chaque proposition est examinée avant toute publication. Aucun partenariat ni avantage commercial n'est présumé.": "Do you represent a business that is useful to travellers? Choose your profile, then fill in your request: it reaches us by e-mail and every proposal is reviewed before anything is published. No partnership or commercial advantage is assumed.",
      "Les étapes": "The steps", "Choisissez votre profil": "Choose your profile", "Remplissez la demande": "Fill in the request", "Nous vous répondons par e-mail": "We reply by e-mail",
      "Agence de voyages": "Travel agency", "Billets, réservations et accompagnement voyage.": "Tickets, bookings and travel support.",
      "Hôtel et hébergement": "Hotel and accommodation", "Hôtels, résidences, maisons d'hôtes et riads.": "Hotels, residences, guesthouses and riads.",
      "Transport et mobilité": "Transport and mobility", "Transferts aéroport, location de véhicules, chauffeurs.": "Airport transfers, vehicle rental, drivers.",
      "Assurance et services digitaux": "Insurance and digital services", "Assurance voyage, eSIM, transfert d'argent, cartes.": "Travel insurance, eSIM, money transfer, cards.",
      "Autre activité": "Other activity", "Un autre service utile aux voyageurs ? Présentez-le-nous.": "Another service useful to travellers? Tell us about it.",
      "Continuer": "Continue",
      "Mentions légales": "Legal notice",
      "Avertissement : CheckMyVisa est une plateforme privée et indépendante d'aide à la préparation administrative. Nous ne sommes affiliés à aucun gouvernement, ambassade, consulat, ni à aucun prestataire externe officiel (TLScontact, VFS Global, BLS International, etc.).": "Disclaimer: CheckMyVisa is a private, independent platform that helps with administrative preparation. We are not affiliated with any government, embassy or consulate, nor with any official external service provider (TLScontact, VFS Global, BLS International, etc.).",
      "Les partenaires restent responsables de leurs prestations, tarifs et conditions.": "Partners remain responsible for their services, prices and conditions.",
      "CheckMyVisa est un service d'information indépendant. Les partenaires restent responsables de leurs prestations, tarifs et conditions.": "CheckMyVisa is an independent information service. Partners remain responsible for their services, prices and conditions.",
      "Demande de partenariat": "Partnership request", "Fermer la fenêtre": "Close the window", "Annuler": "Cancel", "Envoyer ma demande": "Send my request",
      "Tunisie": "Tunisia", "Maroc": "Morocco", "Algérie": "Algeria", "France": "France", "Autre pays": "Other country",
      "Référencement gratuit sur le site": "Free listing on the site", "Bon plan ou réduction pour les voyageurs": "Deal or discount for travellers", "Lien partenaire avec commission": "Partner link with commission", "Autre, à discuter": "Other, to be discussed",
      "Licence ou numéro d'enregistrement": "Licence or registration number", "Registre du commerce, licence d'agence de voyages ou IATA.": "Trade register, travel agency licence or IATA.",
      "Services proposés": "Services offered", "Billets d'avion": "Flight tickets", "Réservations d'hôtel": "Hotel bookings", "Assurance voyage": "Travel insurance", "Accompagnement du dossier de voyage": "Help with the travel file", "Voyages organisés": "Organised tours", "Transferts et location de voiture": "Transfers and car rental",
      "Réservations annulables pour un dossier de visa ?": "Cancellable bookings for a visa file?", "Villes ou pays où vous intervenez": "Cities or countries where you operate",
      "Type d'établissement": "Type of establishment", "Hôtel": "Hotel", "Résidence ou appart-hôtel": "Residence or apart-hotel", "Maison d'hôtes ou riad": "Guesthouse or riad", "Auberge": "Hostel", "Autre": "Other",
      "Classement": "Rating", "Non classé": "Unrated", "1 étoile": "1 star", "2 étoiles": "2 stars", "3 étoiles": "3 stars", "4 étoiles": "4 stars", "5 étoiles": "5 stars",
      "Adresse de l'établissement": "Address of the establishment", "Lien Google Maps ou Booking": "Google Maps or Booking link",
      "Annulation gratuite possible (réservation pour visa) ?": "Free cancellation possible (booking for a visa)?", "Tarif à partir de (par nuit)": "Price from (per night)", "Ex. 120 DT": "E.g. 120 TND",
      "Type de service": "Type of service", "Transferts aéroport": "Airport transfers", "Location de voitures": "Car rental", "Chauffeur privé": "Private driver", "Transport interurbain": "Intercity transport",
      "Villes ou aéroports desservis": "Cities or airports served", "Taille de la flotte": "Fleet size", "Ex. 12 véhicules": "E.g. 12 vehicles",
      "eSIM ou internet voyage": "eSIM or travel internet", "Transfert d'argent": "Money transfer", "Carte bancaire ou paiement voyage": "Bank card or travel payment",
      "Agrément ou licence": "Approval or licence", "Assureur, banque, opérateur ou établissement de paiement agréé.": "Authorised insurer, bank, operator or payment institution.", "Pays couverts": "Countries covered",
      "Votre type d'activité": "Your type of activity",
      "facebook.com/votrepage": "facebook.com/yourpage", "@votrecompte ou lien": "@youraccount or link", "WhatsApp Business ou Telegram": "WhatsApp Business or Telegram", "+216 ... ou @compte": "+216 ... or @account", "Autre lien (YouTube, X, Google Maps...)": "Other link (YouTube, X, Google Maps...)",
      "Nom de l'entreprise": "Company name", "Pays": "Country", "Ville": "City", "Site web": "Website", "https://www.votre-site.com": "https://www.your-site.com", "Si vous en avez un.": "If you have one.",
      "Présentez votre activité": "Describe your business", "Ce que vous proposez, depuis quand, pour quels voyageurs (20 caractères minimum).": "What you offer, since when, for which travellers (20 characters minimum).",
      "Avantage proposé aux voyageurs": "Benefit offered to travellers", "Ex. -10 % avec un code, tarif négocié, service offert": "E.g. 10% off with a code, negotiated rate, free service", "Facultatif.": "Optional.",
      "Type de collaboration souhaité": "Preferred type of collaboration",
      "Nom et prénom": "Full name", "Fonction": "Job title", "E-mail": "E-mail", "Téléphone ou WhatsApp": "Phone or WhatsApp",
      "Votre entreprise": "Your company", "Présence en ligne": "Online presence", "Ajoutez ceux que vous avez : cela accélère la vérification de votre entreprise.": "Add the ones you have: it speeds up the verification of your company.",
      "Votre logo": "Your logo", "Retirer": "Remove", "Aperçu du logo": "Logo preview",
      "PNG, JPG ou WebP, fond transparent de préférence, 5 Mo maximum : le logo est réduit automatiquement (512 px). Le SVG n'est pas accepté ; exportez-le en PNG.": "PNG, JPG or WebP, preferably with a transparent background, 5 MB maximum: the logo is resized automatically (512 px). SVG is not accepted; export it as PNG.",
      "Votre activité": "Your business", "Votre proposition": "Your proposal", "Votre contact": "Your contact details",
      "J'accepte que CheckMyVisa me contacte au sujet de cette demande et, après validation et accord écrit, publie le nom et le logo de mon entreprise.": "I agree that CheckMyVisa may contact me about this request and, after validation and written agreement, publish my company's name and logo.",
      "Ne pas remplir": "Do not fill",
      "Champ obligatoire.": "Required field.", "Adresse de site invalide (ex. https://www.exemple.com).": "Invalid website address (e.g. https://www.example.com).", "Lien ou identifiant invalide.": "Invalid link or username.",
      "Choisissez au moins une option.": "Choose at least one option.", "Adresse invalide.": "Invalid address.", "Décrivez votre activité en 20 caractères au moins.": "Describe your business in at least 20 characters.",
      "Adresse e-mail invalide.": "Invalid e-mail address.", "Numéro invalide (ex. +216 20 000 000).": "Invalid number (e.g. +216 20 000 000).", "Votre accord est nécessaire pour envoyer la demande.": "Your agreement is required to send the request.",
      "Le logo n'est pas prêt, choisissez-le à nouveau.": "The logo is not ready, please choose it again.", "Format non accepté. Utilisez un fichier PNG, JPG ou WebP.": "Format not accepted. Use a PNG, JPG or WebP file.",
      "Fichier trop lourd (5 Mo maximum).": "File too large (5 MB maximum).", "Image illisible. Essayez un autre fichier.": "Unreadable image. Try another file.", "Image illisible.": "Unreadable image.",
      "Logo trop lourd même après réduction. Choisissez une image plus simple.": "Logo still too large after resizing. Choose a simpler image.",
      "Un champ est à corriger.": "One field needs to be corrected.", "{0} champs sont à corriger.": "{0} fields need to be corrected.",
      "Envoi en cours…": "Sending…", "Choisir…": "Choose…", "Oui": "Yes", "Non": "No",
      "Demande envoyée": "Request sent",
      "Merci {0} ! Nous examinons chaque demande et vous répondons à {1}. Aucun partenariat n'est présumé tant que vous n'avez pas reçu notre confirmation écrite.": "Thank you {0}! We review every request and will reply to {1}. No partnership is assumed until you have received our written confirmation.",
      "Fermer": "Close", "Trop de demandes": "Too many requests",
      "Veuillez réessayer dans une heure, ou écrivez-nous à {0}.": "Please try again in an hour, or write to us at {0}.",
      "Dernière étape : envoyez par e-mail": "Last step: send by e-mail",
      "L'envoi automatique n'est pas disponible pour le moment. Votre demande est prête : ouvrez votre messagerie puis envoyez-la à {0}.": "Automatic sending is not available at the moment. Your request is ready: open your mail app and send it to {0}.",
      "L'envoi automatique n'est pas disponible pour le moment. Votre demande est prête : ouvrez votre messagerie, <b>joignez votre logo</b> puis envoyez-la à {0}.": "Automatic sending is not available at the moment. Your request is ready: open your mail app, <b>attach your logo</b> and send it to {0}.",
      "Ouvrir ma messagerie": "Open my mail app", "Copier la demande": "Copy the request", "Texte de la demande": "Request text", "Modifier ma demande": "Edit my request",
      "Demande copiée. Collez-la dans votre e-mail.": "Request copied. Paste it into your e-mail.", "Copie impossible : sélectionnez le texte ci-dessous.": "Copy failed: select the text below."
    },
    ar: {
      "Partenaires | CheckMyVisa": "الشركاء | CheckMyVisa",
      "Devenez partenaire de CheckMyVisa : agences de voyages, hôtels, transport, assurance et services utiles aux voyageurs. Remplissez votre demande en quelques minutes.": "كن شريكًا لـ CheckMyVisa: وكالات السفر والفنادق والنقل والتأمين والخدمات المفيدة للمسافرين. املأ طلبك في دقائق قليلة.",
      "Navigation principale": "التنقل الرئيسي", "Accueil": "الرئيسية", "Partenaires": "الشركاء", "Contact": "اتصل بنا", "Confidentialité": "الخصوصية", "À propos": "من نحن", "Conditions d'utilisation": "شروط الاستخدام",
      "Réseau professionnel": "شبكة مهنية",
      "Construisons un meilleur parcours voyageur.": "لنبنِ معًا رحلة أفضل للمسافر.",
      "Nous développons un réseau de professionnels fiables pour aider les voyageurs à préparer leur séjour : agences de voyages, hôtels, transporteurs, assurances et services numériques.": "نعمل على بناء شبكة من المهنيين الموثوقين لمساعدة المسافرين على التحضير لرحلتهم: وكالات السفر والفنادق وشركات النقل وشركات التأمين والخدمات الرقمية.",
      "Devenir partenaire": "كن شريكًا",
      "Vous représentez une entreprise utile aux voyageurs ? Choisissez votre profil, puis remplissez votre demande : elle nous parvient par e-mail et chaque proposition est examinée avant toute publication. Aucun partenariat ni avantage commercial n'est présumé.": "هل تمثّل شركة مفيدة للمسافرين؟ اختر ملفك ثم املأ طلبك: يصلنا عبر البريد الإلكتروني ويُراجَع كل اقتراح قبل أي نشر. لا نفترض وجود أي شراكة أو امتياز تجاري.",
      "Les étapes": "المراحل", "Choisissez votre profil": "اختر ملفك", "Remplissez la demande": "املأ الطلب", "Nous vous répondons par e-mail": "نردّ عليك بالبريد الإلكتروني",
      "Agence de voyages": "وكالة سفر", "Billets, réservations et accompagnement voyage.": "تذاكر وحجوزات ومرافقة في السفر.",
      "Hôtel et hébergement": "فندق وإقامة", "Hôtels, résidences, maisons d'hôtes et riads.": "فنادق وإقامات ودور ضيافة ورياضات.",
      "Transport et mobilité": "النقل والتنقل", "Transferts aéroport, location de véhicules, chauffeurs.": "التوصيل من المطار وإليه وتأجير السيارات والسائقون.",
      "Assurance et services digitaux": "التأمين والخدمات الرقمية", "Assurance voyage, eSIM, transfert d'argent, cartes.": "تأمين السفر وeSIM وتحويل الأموال والبطاقات.",
      "Autre activité": "نشاط آخر", "Un autre service utile aux voyageurs ? Présentez-le-nous.": "خدمة أخرى مفيدة للمسافرين؟ عرّفنا بها.",
      "Continuer": "متابعة",
      "Mentions légales": "إشعار قانوني",
      "Avertissement : CheckMyVisa est une plateforme privée et indépendante d'aide à la préparation administrative. Nous ne sommes affiliés à aucun gouvernement, ambassade, consulat, ni à aucun prestataire externe officiel (TLScontact, VFS Global, BLS International, etc.).": "تنويه: CheckMyVisa منصة خاصة ومستقلة تساعد في الإعداد الإداري. نحن غير تابعين لأي حكومة أو سفارة أو قنصلية، ولا لأي مزوّد خدمات خارجي رسمي (TLScontact وVFS Global وBLS International وغيرها).",
      "Les partenaires restent responsables de leurs prestations, tarifs et conditions.": "يبقى الشركاء مسؤولين عن خدماتهم وأسعارهم وشروطهم.",
      "CheckMyVisa est un service d'information indépendant. Les partenaires restent responsables de leurs prestations, tarifs et conditions.": "CheckMyVisa خدمة معلومات مستقلة. يظل الشركاء مسؤولين عن خدماتهم وأسعارهم وشروطهم.",
      "Demande de partenariat": "طلب شراكة", "Fermer la fenêtre": "إغلاق النافذة", "Annuler": "إلغاء", "Envoyer ma demande": "إرسال طلبي",
      "Tunisie": "تونس", "Maroc": "المغرب", "Algérie": "الجزائر", "France": "فرنسا", "Autre pays": "بلد آخر",
      "Référencement gratuit sur le site": "إدراج مجاني في الموقع", "Bon plan ou réduction pour les voyageurs": "عرض أو تخفيض للمسافرين", "Lien partenaire avec commission": "رابط شريك بعمولة", "Autre, à discuter": "أخرى، قابلة للنقاش",
      "Licence ou numéro d'enregistrement": "الرخصة أو رقم التسجيل", "Registre du commerce, licence d'agence de voyages ou IATA.": "السجل التجاري أو رخصة وكالة السفر أو IATA.",
      "Services proposés": "الخدمات المقدَّمة", "Billets d'avion": "تذاكر الطيران", "Réservations d'hôtel": "حجوزات الفنادق", "Assurance voyage": "تأمين السفر", "Accompagnement du dossier de voyage": "مرافقة ملف السفر", "Voyages organisés": "رحلات منظَّمة", "Transferts et location de voiture": "التوصيل وتأجير السيارات",
      "Réservations annulables pour un dossier de visa ?": "حجوزات قابلة للإلغاء لملف التأشيرة؟", "Villes ou pays où vous intervenez": "المدن أو البلدان التي تعملون فيها",
      "Type d'établissement": "نوع المنشأة", "Hôtel": "فندق", "Résidence ou appart-hôtel": "إقامة أو شقق فندقية", "Maison d'hôtes ou riad": "دار ضيافة أو رياض", "Auberge": "نُزُل", "Autre": "أخرى",
      "Classement": "التصنيف", "Non classé": "غير مصنَّف", "1 étoile": "نجمة واحدة", "2 étoiles": "نجمتان", "3 étoiles": "3 نجوم", "4 étoiles": "4 نجوم", "5 étoiles": "5 نجوم",
      "Adresse de l'établissement": "عنوان المنشأة", "Lien Google Maps ou Booking": "رابط Google Maps أو Booking",
      "Annulation gratuite possible (réservation pour visa) ?": "هل الإلغاء المجاني ممكن (حجز لأجل التأشيرة)؟", "Tarif à partir de (par nuit)": "السعر ابتداءً من (لليلة)", "Ex. 120 DT": "مثال: 120 دينارًا",
      "Type de service": "نوع الخدمة", "Transferts aéroport": "التوصيل من المطار وإليه", "Location de voitures": "تأجير السيارات", "Chauffeur privé": "سائق خاص", "Transport interurbain": "النقل بين المدن",
      "Villes ou aéroports desservis": "المدن أو المطارات المخدومة", "Taille de la flotte": "حجم الأسطول", "Ex. 12 véhicules": "مثال: 12 مركبة",
      "eSIM ou internet voyage": "eSIM أو إنترنت السفر", "Transfert d'argent": "تحويل الأموال", "Carte bancaire ou paiement voyage": "بطاقة مصرفية أو دفع للسفر",
      "Agrément ou licence": "الاعتماد أو الترخيص", "Assureur, banque, opérateur ou établissement de paiement agréé.": "شركة تأمين أو مصرف أو مشغِّل أو مؤسسة دفع معتمدة.", "Pays couverts": "البلدان المشمولة",
      "Votre type d'activité": "نوع نشاطك",
      "facebook.com/votrepage": "facebook.com/yourpage", "@votrecompte ou lien": "@حسابك أو رابط", "WhatsApp Business ou Telegram": "WhatsApp Business أو Telegram", "+216 ... ou @compte": "+216 ... أو @الحساب", "Autre lien (YouTube, X, Google Maps...)": "رابط آخر (YouTube وX وGoogle Maps...)",
      "Nom de l'entreprise": "اسم الشركة", "Pays": "البلد", "Ville": "المدينة", "Site web": "الموقع الإلكتروني", "https://www.votre-site.com": "https://www.your-site.com", "Si vous en avez un.": "إن وُجد.",
      "Présentez votre activité": "عرِّف بنشاطك", "Ce que vous proposez, depuis quand, pour quels voyageurs (20 caractères minimum).": "ما تقدّمه، ومنذ متى، ولأي مسافرين (20 حرفًا على الأقل).",
      "Avantage proposé aux voyageurs": "الميزة المعروضة للمسافرين", "Ex. -10 % avec un code, tarif négocié, service offert": "مثال: خصم 10٪ برمز، سعر تفاوضي، خدمة مجانية", "Facultatif.": "اختياري.",
      "Type de collaboration souhaité": "نوع التعاون المرغوب",
      "Nom et prénom": "الاسم الكامل", "Fonction": "الوظيفة", "E-mail": "البريد الإلكتروني", "Téléphone ou WhatsApp": "الهاتف أو واتساب",
      "Votre entreprise": "شركتك", "Présence en ligne": "الحضور على الإنترنت", "Ajoutez ceux que vous avez : cela accélère la vérification de votre entreprise.": "أضف ما لديك: ذلك يسرّع التحقق من شركتك.",
      "Votre logo": "شعارك", "Retirer": "إزالة", "Aperçu du logo": "معاينة الشعار",
      "PNG, JPG ou WebP, fond transparent de préférence, 5 Mo maximum : le logo est réduit automatiquement (512 px). Le SVG n'est pas accepté ; exportez-le en PNG.": "PNG أو JPG أو WebP، يُفضَّل بخلفية شفافة، 5 ميغابايت كحد أقصى: يُصغَّر الشعار تلقائيًا (512 بكسل). لا يُقبل SVG؛ صدِّره بصيغة PNG.",
      "Votre activité": "نشاطك", "Votre proposition": "اقتراحك", "Votre contact": "بيانات الاتصال",
      "J'accepte que CheckMyVisa me contacte au sujet de cette demande et, après validation et accord écrit, publie le nom et le logo de mon entreprise.": "أوافق على أن تتصل بي CheckMyVisa بخصوص هذا الطلب، وبعد المراجعة والموافقة الكتابية أن تنشر اسم شركتي وشعارها.",
      "Ne pas remplir": "لا تملأ",
      "Champ obligatoire.": "حقل إلزامي.", "Adresse de site invalide (ex. https://www.exemple.com).": "عنوان موقع غير صالح (مثال: https://www.example.com).", "Lien ou identifiant invalide.": "رابط أو معرّف غير صالح.",
      "Choisissez au moins une option.": "اختر خيارًا واحدًا على الأقل.", "Adresse invalide.": "عنوان غير صالح.", "Décrivez votre activité en 20 caractères au moins.": "صِف نشاطك في 20 حرفًا على الأقل.",
      "Adresse e-mail invalide.": "عنوان بريد إلكتروني غير صالح.", "Numéro invalide (ex. +216 20 000 000).": "رقم غير صالح (مثال: +216 20 000 000).", "Votre accord est nécessaire pour envoyer la demande.": "موافقتك ضرورية لإرسال الطلب.",
      "Le logo n'est pas prêt, choisissez-le à nouveau.": "الشعار غير جاهز، يرجى اختياره من جديد.", "Format non accepté. Utilisez un fichier PNG, JPG ou WebP.": "صيغة غير مقبولة. استخدم ملف PNG أو JPG أو WebP.",
      "Fichier trop lourd (5 Mo maximum).": "الملف كبير جدًا (5 ميغابايت كحد أقصى).", "Image illisible. Essayez un autre fichier.": "الصورة غير قابلة للقراءة. جرّب ملفًا آخر.", "Image illisible.": "الصورة غير قابلة للقراءة.",
      "Logo trop lourd même après réduction. Choisissez une image plus simple.": "الشعار ما زال كبيرًا بعد التصغير. اختر صورة أبسط.",
      "Un champ est à corriger.": "هناك حقل واحد يحتاج إلى تصحيح.", "{0} champs sont à corriger.": "هناك {0} حقول تحتاج إلى تصحيح.",
      "Envoi en cours…": "جارٍ الإرسال…", "Choisir…": "اختر…", "Oui": "نعم", "Non": "لا",
      "Demande envoyée": "تم إرسال الطلب",
      "Merci {0} ! Nous examinons chaque demande et vous répondons à {1}. Aucun partenariat n'est présumé tant que vous n'avez pas reçu notre confirmation écrite.": "شكرًا {0}! نراجع كل طلب وسنردّ عليك على {1}. لا نفترض وجود أي شراكة ما لم تتلقَّ تأكيدنا الكتابي.",
      "Fermer": "إغلاق", "Trop de demandes": "طلبات كثيرة جدًا",
      "Veuillez réessayer dans une heure, ou écrivez-nous à {0}.": "يرجى المحاولة بعد ساعة، أو راسلنا على {0}.",
      "Dernière étape : envoyez par e-mail": "الخطوة الأخيرة: أرسل الطلب بالبريد الإلكتروني",
      "L'envoi automatique n'est pas disponible pour le moment. Votre demande est prête : ouvrez votre messagerie puis envoyez-la à {0}.": "الإرسال التلقائي غير متاح حاليًا. طلبك جاهز: افتح بريدك الإلكتروني ثم أرسله إلى {0}.",
      "L'envoi automatique n'est pas disponible pour le moment. Votre demande est prête : ouvrez votre messagerie, <b>joignez votre logo</b> puis envoyez-la à {0}.": "الإرسال التلقائي غير متاح حاليًا. طلبك جاهز: افتح بريدك الإلكتروني و<b>أرفِق شعارك</b> ثم أرسله إلى {0}.",
      "Ouvrir ma messagerie": "افتح بريدي الإلكتروني", "Copier la demande": "انسخ الطلب", "Texte de la demande": "نص الطلب", "Modifier ma demande": "تعديل طلبي",
      "Demande copiée. Collez-la dans votre e-mail.": "تم نسخ الطلب. الصقه في رسالتك الإلكترونية.", "Copie impossible : sélectionnez le texte ci-dessous.": "تعذّر النسخ: حدّد النص أدناه."
    }
  };

  var lang = pick();
  var dict = D[lang] || null;

  function t(s) { if (!dict || s == null) return s; var k = String(s); return Object.prototype.hasOwnProperty.call(dict, k) ? dict[k] : s; }
  /* Texte à trous : {0}, {1}… sont remplacés (les valeurs sont déjà échappées par l'appelant). */
  function f(s, args) {
    var out = t(s);
    for (var i = 0; i < (args || []).length; i++) out = out.split("{" + i + "}").join(args[i]);
    return out;
  }
  /* Traduit une phrase, ou chacune de ses parties séparées par « · » (ex. « Votre activité · Agence de voyages »). */
  function tp(s) {
    if (!dict) return s;
    var k = String(s).trim();
    if (!k) return s;
    if (Object.prototype.hasOwnProperty.call(dict, k)) return dict[k];
    if (k.indexOf(" · ") > 0) return k.split(" · ").map(function (x) { return t(x); }).join(" · ");
    return s;
  }
  function keepSpaces(orig, tr) {
    var a = /^\s*/.exec(orig)[0], b = /\s*$/.exec(orig)[0];
    return a + tr + b;
  }

  var ATTRS = ["placeholder", "aria-label", "alt", "title", "content"];
  function apply(root) {
    if (!dict) return;
    root = root || document.body;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, nodes = [];
    while ((n = w.nextNode())) {
      var p = n.parentNode && n.parentNode.nodeName;
      if (p === "SCRIPT" || p === "STYLE") continue;
      nodes.push(n);
    }
    nodes.forEach(function (x) {
      var v = x.nodeValue, tr = tp(v);
      if (tr !== v && String(v).trim()) x.nodeValue = keepSpaces(v, String(tr).trim());
    });
    var els = root.querySelectorAll ? root.querySelectorAll("*") : [];
    Array.prototype.forEach.call(els, function (el) {
      ATTRS.forEach(function (a) {
        if (a === "content" && el.nodeName !== "META") return;
        if (!el.hasAttribute(a)) return;
        if (el.nodeName === "META" && el.getAttribute("name") !== "description") return;
        var v = el.getAttribute(a), tr = tp(v);
        if (tr !== v) el.setAttribute(a, tr);
      });
    });
  }

  function init() {
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    if (!dict) return;
    document.title = t(document.title);
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t(meta.getAttribute("content")));
    apply(document.body);
  }

  window.PF = { lang: lang, dir: lang === "ar" ? "rtl" : "ltr", t: t, f: f, tp: tp, apply: apply, init: init };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
