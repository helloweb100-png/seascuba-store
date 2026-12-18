/* ==========================================================================
   SEA SCUBA STORE · i18n.js — Español (por defecto) / English
   El HTML queda en español. Este archivo guarda el texto original de cada
   elemento y, si el visitante elige EN, lo cambia por su traducción.
   Si algo no tiene traducción, se queda en español (no se rompe nada).
   Se puede abrir directo en inglés con  ?lang=en
   ========================================================================== */
(function () {
  "use strict";

  var STORE = "seascuba-lang";

  /* Español → English. La llave es el texto en español tal como está en la página. */
  var EN = {
    /* cargador, medidor, accesos */
    "Preparando tu inmersión": "Getting ready for your dive",
    "PROF.": "DEPTH",
    "Superficie": "Surface",
    "Aguas claras": "Clear water",
    "Arrecife": "Reef",
    "Azul profundo": "Deep blue",
    "Ascenso": "Ascent",
    "Saltar al contenido": "Skip to content",
    "Sea Scuba Store, inicio": "Sea Scuba Store, home",
    "Principal": "Main",
    "Menú móvil": "Mobile menu",
    "Abrir menú": "Open menu",
    "Cerrar menú": "Close menu",
    "Reservar por WhatsApp": "Book on WhatsApp",
    "¿Zarpamos? Escríbenos": "Ready to set sail? Message us",

    /* navegación */
    "Ruta": "Route",
    "Lanchas": "Boats",
    "Principiantes": "Beginners",
    "Galería": "Gallery",
    "Preguntas": "FAQ",
    "Reservar mi lugar": "Book my spot",

    /* hero */
    "Snorkel y buceo · Cozumel, Q. Roo · Desde 1994": "Snorkel and diving · Cozumel, Q. Roo · Since 1994",
    "Cozumel se ve": "Cozumel looks",
    "distinto": "different",
    "desde el agua.": "from the water.",
    "Tours de snorkel y buceo, privados o en grupo, en lanchas rápidas con guía, chalecos y aro flotador. Con los permisos del Parque Marino Arrecifes de Cozumel, desde 1994.": "Snorkel and diving tours, private or in a group, on fast boats with a guide, life jackets and a life ring. With the permits of the Cozumel Reefs Marine Park, since 1994.",
    "Quiero mi tour": "I want my tour",
    "Ver los tours": "See the tours",
    "Reservaciones 24 h por WhatsApp": "Bookings 24 h by WhatsApp",
    "Lancha Sea Master anclada en aguas turquesa de Cozumel": "Sea Master boat anchored in the turquoise waters of Cozumel",
    "SEA SCUBA · COZUMEL · DESDE 1994 ·": "SEA SCUBA · COZUMEL · SINCE 1994 ·",
    "4 h · tour de snorkel": "4 h · snorkel tour",
    "3 lugares + El Cielito": "3 spots + El Cielito",
    "Lanchas de 12 y 16 pax": "Boats for 12 and 16 pax",
    "Guía + chalecos": "Guide + life jackets",
    "Desciende": "Descend",

    /* cinta */
    "Qué hacemos": "What we do",
    "Buceo certificado": "Certified diving",
    "Buceo para principiantes": "Beginner diving",
    "Tours privados y grupales": "Private and group tours",
    "Desde 1994": "Since 1994",

    /* historia */
    "Nuestra historia": "Our story",
    "Desde 1994 conocemos este mar como la palma de la mano": "Since 1994 we have known this sea like the back of our hand",
    "Desde 1994, Cozumel, Quintana Roo": "Since 1994, Cozumel, Quintana Roo",
    "Desde": "Since",
    "Quiero conocer el arrecife": "I want to see the reef",
    "Guía y niña con snorkel en la escalera de la lancha, listas para entrar al agua": "Guide and girl with snorkel on the boat ladder, ready to enter the water",

    /* tours */
    "Elige cómo mojarte": "Choose how to get wet",
    "Tres formas de vivir el arrecife": "Three ways to experience the reef",
    "Privados o en grupo, tú decides el ritmo.": "Private or in a group, you set the pace.",
    "Tour de snorkel · 4 horas": "Snorkel tour · 4 hours",
    "Recorre en lancha rápida tres lugares de la barrera coralina de Palancar, Colombia y las estrellas marinas, y haz una parada de una hora en El Cielito, el arenal de aguas turquesa. Botanas, aguas, refrescos y cervezas a bordo.": "Ride a fast boat to three spots along the Palancar coral barrier, Colombia and the starfish, and make a one-hour stop at El Cielito, the turquoise-water sandbar. Snacks, water, soft drinks and beer on board.",
    "3 lugares + 1 h en El Cielito": "3 spots + 1 h at El Cielito",
    "Privado o grupal": "Private or group",
    "Quiero mi tour de snorkel": "I want my snorkel tour",
    "Personas flotando en inflables sobre aguas turquesa durante el tour de snorkel": "People floating on inflatables over turquoise water during the snorkel tour",
    "Buceo certificado · 2 inmersiones": "Certified diving · 2 dives",
    "¿Ya tienes tu certificación? Reserva el tour de dos inmersiones y vuelve a los arrecifes de Cozumel con guía.": "Already certified? Book the two-dive tour and head back to the Cozumel reefs with a guide.",
    "2 inmersiones": "2 dives",
    "Buzos certificados": "Certified divers",
    "Quiero mis 2 inmersiones": "I want my 2 dives",
    "Tortuga marina nadando sobre el fondo del arrecife en Cozumel": "Sea turtle swimming over the reef floor in Cozumel",
    "Nunca lo has hecho, y justo por eso es el mejor día para empezar: te damos la instrucción y vas acompañado.": "You have never done it, and that is exactly why today is the best day to start: we give you the instruction and you go accompanied.",
    "Desde cero": "From scratch",
    "Con instrucción": "With instruction",
    "Quiero mi primera inmersión": "I want my first dive",
    "Niño preparando su equipo de buceo antes de su primera inmersión": "Boy getting his diving gear ready before his first dive",

    /* ruta */
    "Snorkel · 4 horas": "Snorkel · 4 hours",
    "Cuatro paradas. Cero prisa.": "Four stops. No rush.",
    "Esta es la ruta del tour de snorkel: tres lugares sobre la barrera coralina y una hora completa en el arenal de El Cielito.": "This is the snorkel tour route: three spots along the coral barrier and a full hour at the El Cielito sandbar.",
    "Parada": "Stop",
    "Parada 1/4": "Stop 1/4",
    "Parada 2/4": "Stop 2/4",
    "Parada 3/4": "Stop 3/4",
    "Parada 4/4": "Stop 4/4",
    "Barrera coralina de Palancar": "Palancar coral barrier",
    "Una de las barreras coralinas más famosas de la isla, vista desde la superficie.": "One of the island's most famous coral barriers, seen from the surface.",
    "Seguimos el arrecife para flotar sobre más jardines de coral.": "We follow the reef to float over more coral gardens.",
    "Las estrellas marinas": "The starfish",
    "Un encuentro cercano con estrellas de mar.": "A close encounter with starfish.",
    "El Cielito · 1 hora": "El Cielito · 1 hour",
    "El arenal de aguas bajas y turquesa donde paramos una hora completa para nadar, flotar y disfrutar.": "The shallow, turquoise sandbar where we stop for a full hour to swim, float and enjoy.",
    "Gente en aguas bajas y turquesa de El Cielito, con una raya bajo el agua": "People in the shallow turquoise waters of El Cielito, with a ray underwater",
    "Quiero recorrer esta ruta": "I want to take this route",

    /* lanchas */
    "LANCHAS": "BOATS",
    "Lancha Sea Maiden amarrada y lista para salir a navegar": "Sea Maiden boat moored and ready to set sail",
    "Se abre la bahía": "The bay opens up",
    "Lanchas rápidas de 12 y 16 pasajeros": "Fast boats for 12 and 16 passengers",
    "Con los permisos del Parque Marino Arrecifes de Cozumel": "With the permits of the Cozumel Reefs Marine Park",
    "Guía, chalecos y aro flotador, como recomienda la Capitanía de Puerto": "Guide, life jackets and life ring, as recommended by the Harbor Master",
    "Tour privado o en grupo": "Private or group tour",
    "Proa de la lancha Sea Maiden con el distintivo de operador autorizado": "Bow of the Sea Maiden boat with the authorized operator badge",
    "Distintivo de operador autorizado a bordo de Sea Maiden": "Authorized operator badge aboard Sea Maiden",
    "pasajeros · lancha rápida": "passengers · fast boat",
    "Dos tamaños de lancha para que tu grupo navegue cómodo. Elige un tour privado para ir solo con los tuyos, o súmate a uno grupal.": "Two boat sizes so your group sails in comfort. Choose a private tour to go with your own people only, or join a group one.",
    "Quiero un tour privado": "I want a private tour",

    /* a bordo */
    "A bordo": "On board",
    "Todo a bordo, nada de estrés.": "Everything on board, zero stress.",
    "Las lanchas llevan guía, chalecos y aro flotador; en el tour de snorkel te ofrecemos botanas, aguas, refrescos y cervezas.": "The boats carry a guide, life jackets and a life ring; on the snorkel tour we offer snacks, water, soft drinks and beer.",
    "Grupo con chalecos salvavidas a bordo de la lancha, sonriendo": "Group in life jackets aboard the boat, smiling",
    "Guía a bordo": "Guide on board",
    "Alguien que conoce el mar va contigo en cada salida.": "Someone who knows the sea goes with you on every trip.",
    "Chalecos salvavidas": "Life jackets",
    "Cada pasajero navega con su chaleco, como recomienda la Capitanía de Puerto.": "Every passenger sails wearing a life jacket, as recommended by the Harbor Master.",
    "Aro flotador": "Life ring",
    "Siempre a la mano en cada lancha.": "Always within reach on every boat.",
    "Botanas, aguas, refrescos y cervezas": "Snacks, water, soft drinks and beer",
    "A bordo del tour de snorkel, para que solo te ocupes de disfrutar.": "On board the snorkel tour, so all you have to do is enjoy.",
    "Operamos con permisos y con la tranquilidad de navegar estas aguas desde 1994.": "We operate with permits and the peace of mind of sailing these waters since 1994.",
    "Quiero mi lugar a bordo": "I want my spot on board",

    /* nivel */
    "Tu nivel": "Your level",
    "¿Primera vez o ya eres buzo?": "First time or already a diver?",
    "Elige tu nivel": "Choose your level",
    "Soy principiante": "I'm a beginner",
    "Ya estoy certificado": "I'm already certified",
    "Tu primera vez bajo el agua, bien acompañado.": "Your first time underwater, in good company.",
    "Si nunca has buceado, empezamos por la instrucción para principiantes. Sin prisa y con guía.": "If you have never dived, we start with beginner instruction. No rush, with a guide.",
    "Pensado para quien nunca lo ha hecho": "Designed for people who have never done it",
    "Instrucción antes de entrar al agua": "Instruction before entering the water",
    "Privado o en grupo": "Private or in a group",
    "Niño preparando su equipo antes de la primera inmersión": "Boy getting his gear ready before his first dive",
    "Dos inmersiones para buzos certificados.": "Two dives for certified divers.",
    "Ya tienes tu certificación: reserva el tour de 2 inmersiones y vuelve al arrecife.": "You are already certified: book the 2-dive tour and get back to the reef.",
    "2 inmersiones por tour": "2 dives per tour",
    "Para buzos certificados": "For certified divers",
    "Buzos entrando al mar desde la costa por una escalera de roca": "Divers entering the sea from the shore down a rock ladder",

    /* galería */
    "Momentos que se quedan": "Moments that stay with you",
    "Fotos de los tours, desliza para ver más": "Tour photos, swipe to see more",
    "Pausa para flotar en aguas turquesa": "A pause to float in turquoise water",
    "Abrir foto: Pausa para flotar en aguas turquesa": "Open photo: A pause to float in turquoise water",
    "La lancha Sea Master, anclada en aguas turquesa": "The Sea Master boat, anchored in turquoise water",
    "Abrir foto: La lancha Sea Master anclada": "Open photo: The Sea Master boat anchored",
    "Máscara, snorkel y muchas ganas": "Mask, snorkel and lots of excitement",
    "Abrir foto: Máscara, snorkel y muchas ganas": "Open photo: Mask, snorkel and lots of excitement",
    "Niña con máscara y snorkel junto a la guía en la escalera de la lancha": "Girl with mask and snorkel next to the guide on the boat ladder",
    "A bordo, con chalecos y sonrisas": "On board, with life jackets and smiles",
    "Abrir foto: A bordo, con chalecos y sonrisas": "Open photo: On board, with life jackets and smiles",
    "Grupo con chalecos salvavidas a bordo de la lancha": "Group in life jackets aboard the boat",
    "Preparando el equipo antes de la primera inmersión": "Getting the gear ready before the first dive",
    "Abrir foto: Preparando el equipo": "Open photo: Getting the gear ready",
    "Niño preparando su equipo de buceo antes de la primera inmersión": "Boy getting his diving gear ready before the first dive",
    "Una tortuga marina nada sobre el fondo": "A sea turtle swims over the seabed",
    "Abrir foto: Una tortuga marina nada sobre el fondo": "Open photo: A sea turtle swims over the seabed",
    "Una tortuga marina nada sobre el fondo del arrecife": "A sea turtle swims over the reef floor",
    "Sea Maiden, lista para zarpar": "Sea Maiden, ready to set sail",
    "Abrir foto: Sea Maiden, lista para zarpar": "Open photo: Sea Maiden, ready to set sail",
    "Proa de la lancha Sea Maiden lista para zarpar": "Bow of the Sea Maiden boat, ready to set sail",
    "Aguas bajas, cristalinas y una visita bajo el agua": "Shallow, crystal-clear water and a visitor underwater",
    "Abrir foto: Aguas bajas, cristalinas": "Open photo: Shallow, crystal-clear water",
    "Aguas bajas y cristalinas con una raya bajo el agua": "Shallow, crystal-clear water with a ray underwater",
    "Buzos entrando al mar desde la costa": "Divers entering the sea from the shore",
    "Abrir foto: Buzos entrando al mar desde la costa": "Open photo: Divers entering the sea from the shore",
    "Familias a bordo rumbo al arrecife": "Families on board heading to the reef",
    "Abrir foto: Familias a bordo rumbo al arrecife": "Open photo: Families on board heading to the reef",
    "Familias a bordo de la lancha rumbo al arrecife": "Families aboard the boat heading to the reef",
    "Sea Maiden, amarrada y preparada": "Sea Maiden, moored and prepared",
    "Abrir foto: Sea Maiden, amarrada y preparada": "Open photo: Sea Maiden, moored and prepared",
    "La lancha Sea Maiden amarrada y preparada para navegar": "The Sea Maiden boat moored and ready to sail",
    "Buzos posando bajo el agua": "Divers posing underwater",
    "Abrir foto: Buzos posando bajo el agua": "Open photo: Divers posing underwater",
    "Cuatro buzos posando juntos bajo el agua, haciendo señas con las manos": "Four divers posing together underwater, making hand signals",
    "Un caracol sobre el coral del arrecife": "A conch shell on the reef coral",
    "Abrir foto: Un caracol sobre el coral del arrecife": "Open photo: A conch shell on the reef coral",
    "Caracol anaranjado sobre el coral del arrecife, con peces nadando alrededor": "Orange conch shell on the reef coral, with fish swimming around",
    "Snorkel sobre estrellas de mar": "Snorkeling over sea stars",
    "Abrir foto: Snorkel sobre estrellas de mar": "Open photo: Snorkeling over sea stars",
    "Personas haciendo snorkel sobre el fondo de arena con estrellas de mar": "People snorkeling over the sandy bottom with sea stars",
    "Dos jóvenes buzos bajo el agua": "Two young divers underwater",
    "Abrir foto: Dos jóvenes buzos bajo el agua": "Open photo: Two young divers underwater",
    "Dos jóvenes buzos con su equipo posando bajo el agua": "Two young divers with their gear posing underwater",
    "Botana de fruta en aguas turquesa": "A fruit snack in turquoise water",
    "Abrir foto: Botana de fruta en aguas turquesa": "Open photo: A fruit snack in turquoise water",
    "Grupo de personas posando en aguas turquesa con una charola de fruta": "Group of people posing in turquoise water with a tray of fruit",
    "Una anémona en el arrecife": "An anemone on the reef",
    "Abrir foto: Una anémona en el arrecife": "Open photo: An anemone on the reef",
    "Anémona de tentáculos rosados sobre el arrecife": "Pink-tentacled anemone on the reef",
    "La lancha Sea Master con sus pasajeros en aguas bajas": "The Sea Master boat with its passengers in shallow water",
    "Abrir foto: La lancha Sea Master con sus pasajeros": "Open photo: The Sea Master boat with its passengers",
    "Lancha Sea Master anclada en aguas bajas con pasajeros en el agua": "Sea Master boat anchored in shallow water with passengers in the water",
    "La próxima foto puede ser tuya.": "The next photo could be yours.",
    "Quiero estar en la próxima foto": "I want to be in the next photo",
    "Visor de fotos": "Photo viewer",
    "Cerrar visor": "Close viewer",
    "Foto anterior": "Previous photo",
    "Foto siguiente": "Next photo",

    /* preguntas */
    "Antes de zarpar": "Before setting sail",
    "Antes de zarpar, resuelve tus dudas": "Before setting sail, get your questions answered",
    "Lo esencial de los tours, claro y sin letras chiquitas.": "The essentials about the tours, clear and with no fine print.",
    "¿Sigues con dudas? Escríbenos": "Still have questions? Message us",
    "¿Cuánto dura el tour de snorkel?": "How long is the snorkel tour?",
    "Dura 4 horas.": "It lasts 4 hours.",
    "¿Qué lugares visito?": "Which places will I visit?",
    "Recorremos tres lugares de los arrecifes de la barrera coralina de Palancar, Colombia y las estrellas marinas, y paramos una hora en El Cielito, el arenal.": "We visit three spots on the reefs of the Palancar coral barrier, Colombia and the starfish, and stop for one hour at El Cielito, the sandbar.",
    "¿Qué incluye?": "What is included?",
    "Las lanchas cuentan con guía, chalecos y aro flotador. En el snorkel te ofrecemos botanas, aguas, refrescos y cervezas.": "The boats come with a guide, life jackets and a life ring. On the snorkel tour we offer snacks, water, soft drinks and beer.",
    "¿Los tours son privados o en grupo?": "Are the tours private or group?",
    "Ambos: nos especializamos en tours privados y grupales.": "Both: we specialize in private and group tours.",
    "¿De qué tamaño son las lanchas?": "How big are the boats?",
    "Lanchas rápidas de 12 y 16 pasajeros, avaladas por los permisos del Parque Marino Arrecifes de Cozumel.": "Fast boats for 12 and 16 passengers, backed by the permits of the Cozumel Reefs Marine Park.",
    "Nunca he buceado, ¿puedo ir?": "I have never dived, can I come?",
    "Sí. Tenemos instrucción para principiantes y tour de buceo certificado de 2 inmersiones para quienes ya tienen su certificación.": "Yes. We offer beginner instruction and a certified 2-dive tour for those who already hold a certification.",
    "¿Cómo reservo?": "How do I book?",
    "Por WhatsApp al 987 876 0668 las 24 horas, o por correo a seascuba@prodigy.net.mx. La oficina atiende de 8:00 a 20:00 h.": "By WhatsApp at +52 987 876 0668, 24 hours a day, or by email at seascuba@prodigy.net.mx. The office is open from 8:00 to 20:00.",

    /* reserva */
    "De vuelta a la superficie": "Back to the surface",
    "Tu lugar en el arrecife te está esperando": "Your spot on the reef is waiting for you",
    "Cuéntanos cuándo y cuántos son; te respondemos por WhatsApp.": "Tell us when and how many of you; we will reply on WhatsApp.",
    "Correo": "Email",
    "Horario": "Hours",
    "Ubicación": "Location",
    "Oficina 8:00–20:00 h · Reservaciones 24 h por WhatsApp o correo": "Office 8:00–20:00 · Bookings 24 h by WhatsApp or email",
    "Isla de Cozumel, Quintana Roo, México · C.P. 77600": "Cozumel Island, Quintana Roo, Mexico · Postal code 77600",
    "Nombre *": "Name *",
    "Fecha deseada": "Preferred date",
    "Personas": "People",
    "Menos personas": "Fewer people",
    "Más personas": "More people",
    "Tour de snorkel · 4 h": "Snorkel tour · 4 h",
    "Aún no lo sé, ayúdenme a elegir": "Not sure yet, help me choose",
    "Tipo de tour": "Tour type",
    "Privado": "Private",
    "Grupal": "Group",
    "Me da igual": "No preference",
    "Mensaje (opcional)": "Message (optional)",
    "Estoy listo: abrir WhatsApp": "I'm ready: open WhatsApp",
    "¿Prefieres correo?": "Prefer email?",
    "Cuéntanos tu nombre para poder atenderte.": "Tell us your name so we can help you.",
    "Por ahora escríbenos por correo: seascuba@prodigy.net.mx": "For now, please email us: seascuba@prodigy.net.mx",
    "¡Listo! Se abrió WhatsApp con tu mensaje": "Done! WhatsApp opened with your message",

    /* pie de página */
    "Emblema Sea Scuba Cozumel": "Sea Scuba Cozumel emblem",
    "Snorkel y buceo en Cozumel desde 1994": "Snorkel and diving in Cozumel since 1994",
    "Pie de página": "Footer",
    "Navegar": "Navigate",
    "Contacto": "Contact",
    "Oficina 8:00–20:00 h": "Office 8:00–20:00",
    "Isla de Cozumel, Q. Roo, C.P. 77600": "Cozumel Island, Q. Roo, Postal code 77600",
    "Hablemos por WhatsApp": "Let's talk on WhatsApp",
    "Sea Scuba Store. Todos los derechos reservados.": "Sea Scuba Store. All rights reserved.",
    "Volver arriba": "Back to top",

    /* mensajes que se mandan por WhatsApp (botones) */
    "Hola Sea Scuba, quiero reservar mi lugar en un tour. ¿Me pueden dar informes?": "Hello Sea Scuba, I'd like to book my spot on a tour. Can you give me some information?",
    "Hola Sea Scuba, quiero información de sus tours de snorkel y buceo.": "Hello Sea Scuba, I'd like information about your snorkel and diving tours.",
    "Hola Sea Scuba, quiero reservar un tour. ¿Qué fechas tienen disponibles?": "Hello Sea Scuba, I'd like to book a tour. What dates do you have available?",
    "Hola Sea Scuba, quiero conocer el arrecife de Cozumel con ustedes. ¿Qué tours tienen?": "Hello Sea Scuba, I'd like to see the Cozumel reef with you. What tours do you offer?",
    "Hola Sea Scuba, quiero reservar el tour de snorkel. ¿Qué fechas tienen disponibles?": "Hello Sea Scuba, I'd like to book the snorkel tour. What dates do you have available?",
    "Hola Sea Scuba, quiero reservar el tour de buceo certificado de 2 inmersiones. ¿Qué fechas tienen disponibles?": "Hello Sea Scuba, I'd like to book the certified 2-dive tour. What dates do you have available?",
    "Hola Sea Scuba, quiero mi primera inmersión (buceo para principiantes). ¿Qué fechas tienen disponibles?": "Hello Sea Scuba, I'd like my first dive (beginner diving). What dates do you have available?",
    "Hola Sea Scuba, quiero recorrer la ruta del tour de snorkel de 4 horas. ¿Qué fechas tienen disponibles?": "Hello Sea Scuba, I'd like to do the route of the 4-hour snorkel tour. What dates do you have available?",
    "Hola Sea Scuba, quiero un tour privado. ¿Qué lancha y fechas tienen disponibles?": "Hello Sea Scuba, I'd like a private tour. Which boat and dates do you have available?",
    "Hola Sea Scuba, quiero mi lugar a bordo. ¿Me comparten fechas disponibles?": "Hello Sea Scuba, I'd like my spot on board. Could you share the available dates?",
    "Hola Sea Scuba, quiero vivir un tour como los de sus fotos. ¿Qué fechas tienen disponibles?": "Hello Sea Scuba, I'd like to experience a tour like the ones in your photos. What dates do you have available?",
    "Hola Sea Scuba, tengo una duda sobre los tours.": "Hello Sea Scuba, I have a question about the tours."
  };

  /* Párrafo grande de «Nuestra historia» (lo anima script.js palabra por palabra) */
  var MANIF_EN = 'Since <mark>1994</mark> we have known this sea like the back of our hand. We are <mark>Sea Scuba Store</mark>, a Cozumel agency that organizes snorkel and diving tours, private or in a group, with fast boats, a guide on board and the permits of the Cozumel Reefs Marine Park. You come to <mark>be amazed</mark>. We make sure you go back with the best story on the island.';

  /* Datos de la cabecera del documento (lo que ven Google y WhatsApp al compartir) */
  var HEAD = [
    ["title", null, "Sea Scuba Cozumel | Snorkel and diving tours in Cozumel, private or group, since 1994"],
    ['meta[name="description"]', "content", "4-hour snorkel tours and certified or beginner diving in Cozumel. Fast boats with a guide, private or in a group. Book on WhatsApp 24 h."],
    ['meta[property="og:locale"]', "content", "en_US"],
    ['meta[property="og:title"]', "content", "Sea Scuba Cozumel | Snorkel and diving tours since 1994"],
    ['meta[property="og:description"]', "content", "4-hour snorkel, certified diving and beginner diving in Cozumel. Fast boats with a guide, private or in a group."],
    ['meta[property="og:image:alt"]', "content", "Sea Master boat anchored in the turquoise waters of Cozumel"],
    ['meta[name="twitter:title"]', "content", "Sea Scuba Cozumel | Snorkel and diving since 1994"],
    ['meta[name="twitter:description"]', "content", "Snorkel and diving tours in Cozumel, private or in a group. Book on WhatsApp 24 h."]
  ];

  var root = document.documentElement;
  var lang = "es";
  var nodes = [];   // textos: { n: nodo de texto, es: texto original }
  var attrs = [];   // atributos: { el, a, es }
  var heads = [];   // cabecera: { el, a, es, en }
  var manifEl = null, manifES = "";

  var norm = function (s) { return String(s).replace(/\s+/g, " ").trim(); };
  var t = function (es) {
    var k = norm(es);
    return lang === "en" && Object.prototype.hasOwnProperty.call(EN, k) ? EN[k] : es;
  };

  var collect = function () {
    manifEl = document.getElementById("manifP");
    manifES = manifEl ? manifEl.innerHTML : "";

    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = walker.nextNode())) {
      var p = n.parentNode;
      if (!p || /^(SCRIPT|STYLE|NOSCRIPT)$/i.test(p.nodeName)) continue;
      if (p.closest && p.closest("#manifP, .lang")) continue;
      var k = norm(n.nodeValue);
      if (k && Object.prototype.hasOwnProperty.call(EN, k)) nodes.push({ n: n, es: n.nodeValue });
    }

    var names = ["alt", "aria-label", "data-wa", "data-cap"];
    Array.prototype.forEach.call(document.querySelectorAll("[alt],[aria-label],[data-wa],[data-cap]"), function (el) {
      names.forEach(function (a) {
        if (!el.hasAttribute(a)) return;
        var v = el.getAttribute(a), k = norm(v);
        if (Object.prototype.hasOwnProperty.call(EN, k)) attrs.push({ el: el, a: a, es: v });
      });
    });

    HEAD.forEach(function (h) {
      var el = document.querySelector(h[0]); if (!el) return;
      heads.push({ el: el, a: h[1], es: h[1] ? el.getAttribute(h[1]) : el.textContent, en: h[2] });
    });
  };

  var apply = function () {
    var en = lang === "en";
    if (manifEl) manifEl.innerHTML = en ? MANIF_EN : manifES;
    nodes.forEach(function (o) {
      var s = o.es;
      if (en) s = s.match(/^\s*/)[0] + EN[norm(o.es)] + s.match(/\s*$/)[0];
      if (o.n.nodeValue !== s) o.n.nodeValue = s;
    });
    attrs.forEach(function (o) { o.el.setAttribute(o.a, en ? EN[norm(o.es)] : o.es); });
    heads.forEach(function (h) {
      var v = en ? h.en : h.es;
      if (h.a) h.el.setAttribute(h.a, v); else h.el.textContent = v;
    });
    root.lang = en ? "en" : "es-MX";
    Array.prototype.forEach.call(document.querySelectorAll(".lang__b"), function (b) {
      var on = b.getAttribute("data-lang") === lang;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", String(on));
    });
  };

  var set = function (l, save) {
    lang = l === "en" ? "en" : "es";
    apply();
    if (save) { try { localStorage.setItem(STORE, lang); } catch (e) { /* sin almacenamiento */ } }
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
  };

  window.SS_I18N = { t: t, set: function (l) { set(l, true); }, get lang() { return lang; } };

  collect();

  Array.prototype.forEach.call(document.querySelectorAll(".lang__b"), function (b) {
    b.addEventListener("click", function () { set(b.getAttribute("data-lang"), true); });
  });

  // Idioma de arranque: ?lang=en  →  el que eligió la última vez  →  español
  var first = "es";
  try {
    var q = new URLSearchParams(window.location.search).get("lang");
    if (q === "en" || q === "es") { first = q; localStorage.setItem(STORE, q); }
    else if (localStorage.getItem(STORE) === "en") first = "en";
  } catch (e) { /* sin almacenamiento */ }
  if (first === "en") set("en", false);
})();
