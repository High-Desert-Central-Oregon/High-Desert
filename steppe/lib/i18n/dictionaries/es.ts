import type { Dictionary } from "./en";

/**
 * Spanish strings. Typed as `Dictionary`, so it must match `en.ts` key-for-key.
 * Placeholders like {email} / {name} / {version} must be preserved verbatim.
 *
 * ⚠️ DRAFT — pending native-speaker review. These translations were drafted to
 * ship en+es together from day one (invariant 9), but agent translation is NOT
 * launch-ready: a community Spanish speaker should review the register and word
 * choices before the beta, the same way the Terms await Oregon legal review.
 * See DECISIONS.md (2026-06-09).
 */
export const es: Dictionary = {
  app: {
    name: "Steppe",
    descriptor: "un bien común cívico del alto desierto",
    tagline:
      "Infraestructura cívica de propiedad comunitaria para Redmond, Oregón.",
    place: "Redmond, Oregón",
  },

  common: {
    characters: "caracteres",
    loadFailed: "No se pudo cargar esta página. Inténtalo de nuevo.",
    retry: "Intentar de nuevo",
    loading: "Cargando…",
    languageLabel: "Idioma",
    english: "English",
    spanish: "Español",
    somethingWrong: "Lo sentimos, algo salió mal.",
    cancel: "Cancelar",
    sealAlt: "Sello Strata de Steppe, Redmond, Oregón",
    isomimoAlt:
      "Emblema de engranaje de Steppe con un paisaje de alto desierto",
  },

  nav: {
    home: "Inicio",
    signIn: "Iniciar sesión",
    signOut: "Cerrar sesión",
    skipToContent: "Saltar al contenido principal",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    verifyLink: "Verificar",
    reviewLink: "Revisiones",
    neighborhoodLink: "Vecindario",
    eventsLink: "Eventos",
    groupsLink: "Grupos",
    governanceLink: "Gobernanza",
    exchangeLink: "Intercambio",
    appealsLink: "Apelaciones",
    invitesLink: "Invitaciones",
    accountLink: "Tú",
    searchLabel: "Buscar",
    messagesLabel: "Mensajes",
    confirmDiscard: "¿Descartar lo que escribiste?",
  },

  // Canjear una invitación (/invite y /invite/<token>, migración 0027).
  // Todos los fallos del código comparten UNA sola frase a propósito: no
  // existe, caducado, agotado y revocado son indistinguibles en el texto
  // porque lo son en la respuesta de la base de datos.
  // ⚠ Traducción pendiente de revisión por un hablante nativo — no
  // autocertificada (nota vigente del proyecto).
  invite: {
    title: "Canjea tu invitación",
    subtitle:
      "Escribe el código de tu tarjeta y el correo que quieras usar. Te enviaremos un código de un solo uso para terminar de entrar.",
    tokenLabel: "Código de invitación",
    tokenHint: "32 caracteres, de la tarjeta o del enlace que recibiste.",
    emailLabel: "Correo electrónico",
    submit: "Canjear y enviarme un código",
    submitting: "Comprobando…",
    errorRefused:
      "Esa invitación no se puede usar. Revisa el código o pregúntale a quien te lo dio.",
    errorRateLimited:
      "Demasiados intentos desde esta conexión por ahora. Espera un momento.",
    errorSendFailed:
      "Tu invitación funcionó, pero no pudimos enviar el código de acceso. Intenta iniciar sesión con este correo.",
    errorNetwork:
      "No pudimos conectar con Steppe. Revisa tu conexión e inténtalo de nuevo.",
    privacyNote:
      "Usamos tu correo solo para que inicies sesión. No hay anuncios ni rastreadores, y nunca vendemos tu información.",
    alreadyMember: "¿Ya tienes cuenta?",
    signInLink: "Iniciar sesión",
  },

  // Crear y revocar invitaciones (/protected/invites). Solo moderadores.
  // ⚠ Traducción pendiente de revisión por un hablante nativo.
  invites: {
    title: "Invitaciones",
    lead: "Una invitación es un código que permite a un número determinado de personas poner su correo en la lista. Imprímelo en una tarjeta, repártelo y revócalo cuando termine la tanda.",
    mintTitle: "Crear una invitación",
    capLabel: "Cuántas personas",
    capHint:
      "El máximo que este código puede admitir. También lo que te cuesta si alguien fotografía la tarjeta.",
    daysLabel: "Días hasta que caduque",
    daysHint:
      "Toda invitación caduca. Elige una fecha con la que estés cómodo viéndola impresa.",
    labelLabel: "¿Para qué es?",
    labelPlaceholder: "Tarjetas de mostrador, Fred Meyer",
    placeLabel: "Vecindario (opcional)",
    placeNone: "Cualquier lugar (uso general)",
    placeHint:
      "Déjalo así para tarjetas de mostrador y prensa. Elige un vecindario y la página de compromisos se rellena sola.",
    mint: "Crear la invitación",
    minting: "Creando…",
    mintedTitle: "Lista. Este es el enlace para imprimir:",
    mintedCode: "Código: {code}",
    mintInvalid: "Revisa el número de personas y el número de días.",
    mintForbidden: "Solo los moderadores pueden crear invitaciones.",
    mintFailed: "No pudimos crear esa invitación. Inténtalo de nuevo.",
    copyUrl: "Copiar enlace",
    copied: "Copiado",
    listTitle: "Invitaciones hasta ahora",
    empty: "Todavía no hay invitaciones.",
    unlabeled: "Invitación sin título",
    generalPurpose: "Uso general",
    rowUses: "{used} de {cap} usadas",
    rowExpires: "caduca el {date}",
    stateLive: "Activa",
    stateRevoked: "Revocada",
    stateExpired: "Caducada",
    stateExhausted: "Agotada",
    revoke: "Revocar",
    revokeConfirm: "¿Revocar esta invitación? Nadie más podrá usar el código.",
    revokeNotRetroactive:
      "Quienes ya la usaron conservan su lugar en la lista, y quien ya creó una cuenta la conserva. Revocar cierra la puerta; no deshace lo que ya pasó por ella.",
    revokeConfirmButton: "Sí, revocarla",
    revoking: "Revocando…",
    revokeFailed: "No pudimos revocar esa invitación. Inténtalo de nuevo.",
    cancel: "Conservarla",
  },

  auth: {
    title: "Inicia sesión en Steppe",
    subtitle:
      "Por ahora Steppe es solo por invitación. Si tu correo fue invitado, este formulario te da acceso y crea tu cuenta la primera vez. Te enviamos un código de 6 dígitos de un solo uso y un enlace de acceso, así no hay contraseña que recordar ni que se pueda filtrar.",
    emailLabel: "Correo electrónico",
    emailPlaceholder: "tu@ejemplo.com",
    submit: "Envíenme un código para entrar",
    submitting: "Enviando…",
    checkEmailTitle: "Revisa tu correo",
    checkEmailBody:
      "Si esa dirección puede unirse, enviamos un código de 6 dígitos a {email}. Escríbelo abajo. El código y el enlace de acceso funcionan una sola vez y caducan pronto.",
    codeLabel: "Código de 6 dígitos",
    codeVerify: "Entrar con el código",
    codeVerifying: "Comprobando…",
    codeInvalid:
      "Eso no parece un código de 6 dígitos. Revisa el correo e inténtalo de nuevo.",
    codeExpired:
      "El código no coincide o ya caducó. Solicita uno nuevo e inténtalo otra vez.",
    codeError: "No pudimos comprobar ese código. Inténtalo de nuevo.",
    codeResend: "Envíenme un código nuevo",
    codeResent: "Código nuevo enviado. Revisa tu correo otra vez.",
    orTapLink: "O toca el enlace de acceso en el mismo correo.",
    sendAnother: "Usar otro correo",
    errorGeneric:
      "No pudimos enviar el enlace. Revisa la dirección e inténtalo de nuevo.",
    privacyNote:
      "Usamos tu correo solo para iniciar tu sesión. Verás los Términos y la Privacidad al continuar.",
    errorBody:
      "Algo salió mal al iniciar tu sesión. Por favor intenta el enlace de nuevo.",
    errorCode: "Código de error: {code}",
    backToSignIn: "Volver a iniciar sesión",
  },

  welcome: {
    title: "Antes de participar",
    intro:
      "Estos son los Términos de Membresía y la Política de Privacidad de Steppe. Son breves y están escritos en lenguaje claro. Léelos y luego confirma al final para continuar.",
    draftNotice:
      "Borrador para revisión: pendiente de revisión legal en Oregón. La redacción final puede cambiar antes del lanzamiento público.",
    signedInAs: "Sesión iniciada como {email}.",
    notYou: "¿No eres tú?",
    scrollHint: "Desplázate hasta el final de ambos documentos para continuar.",
    reachedEnd: "Gracias por leer hasta el final.",
    agreeLabel:
      "He leído y acepto los Términos de Membresía y la Política de Privacidad.",
    confirm: "Aceptar y continuar",
    confirming: "Guardando…",
    mustFinish: "Por favor lee hasta el final y marca la casilla primero.",
    errorGeneric: "No pudimos guardar tu aceptación. Inténtalo de nuevo.",
    versionLine: "Versión {version}",
  },

  home: {
    title: "Bienvenido a Steppe",
    greeting: "Hola, {name}.",
    consentRecorded:
      "Tu aceptación de los Términos y la Privacidad actuales está registrada. Gracias.",
    nextTitle: "Qué sigue",
    nextBody:
      "Verifica que vives en Redmond para participar en los eventos del vecindario y la votación comunitaria.",
    readyKicker: "Listo para participar",
    readyTitle: "El tablón de tu comunidad está abierto",
    readyBody:
      "Lee lo que comparten tus vecinos, ofrece lo que puedas o publica lo que necesites. Todo aparece de más nuevo a más antiguo.",
    readyCta: "Abrir el Intercambio",
    statusVerified: "Residente verificado",
    statusUnverified: "Aún no verificado",
    statusLabel: "Estado de membresía",
    verifyCta: "Verifica tu residencia",
    neighborhoodLabel: "Vecindario",
    noNeighborhood: "No establecido",
    neighborhoodCta: "Elige tu vecindario",
    changeCta: "Cambiar",
  },

  install: {
    eyebrow: "Añadir a la pantalla de inicio",
    why: "Abre Steppe como una aplicación. No necesitas descargarla ni usar una tienda de aplicaciones.",
    installCta: "Instalar",
    // En palabras a propósito — nunca depender de un ícono de compartir dibujado.
    iosHow: "Toca el botón Compartir y luego 'Añadir a pantalla de inicio'.",
    dismiss: "Ahora no",
    rowLabel: "Añadir a la pantalla de inicio",
  },

  neighborhoods: {
    pickerView: "Elige Mapa o Lista",
    mapOption: "Mapa",
    listOption: "Lista",
    filterLabel: "Buscar nombres o etiquetas del mapa",
    filterCount: "Mostrando {count} de {total} nombres",
    selectedChoice: "Seleccionado: {name}",
    map: {
      searchLocale: "es",
      addressLabel: "Encuentra tu dirección en el mapa",
      addressPlaceholder: "Dirección o lugar",
      searchAddress: "Buscar dirección",
      searching: "Buscando…",
      addressPrivacy:
        "Las sugerencias aparecen después de tres caracteres y una pausa al escribir. Las direcciones se buscan en los datos del condado de Deschutes. Los lugares y las direcciones sin coincidencia se buscan con Photon (OpenStreetMap). Estos servicios reciben lo que escribes; Steppe no lo guarda ni solicita la ubicación de tu dispositivo.",
      pickAddress:
        "Elige un resultado para abrir el mapa de contornos del condado.",
      noAddress:
        "No se encontró una dirección en el área de Redmond. Añade el nombre de la calle y Redmond, o usa Lista.",
      addressError:
        "La búsqueda de direcciones no está disponible. Puedes explorar el mapa o usar Lista.",
      addressLocated:
        "Dirección seleccionada. Revisa los contornos y los nombres del condado alrededor del marcador.",
      addressOutside:
        "Esta dirección está fuera del área del mapa. Elige un vecindario en Lista o pide ayuda con «Ninguno encaja».",
      addressHint:
        "Un nombre cercano es una pista, no confirma los límites. Elige el vecindario que consideras tu hogar y guarda.",
      clearAddress: "Borrar dirección",

      overview: "Volver a la vista general",
      title: "Encuentra tu vecindario en un mapa",
      intro:
        "Explora los nombres de las subdivisiones de Redmond y las calles cercanas, luego elige tu vecindario abajo.",
      date: "Mapa aéreo de referencia · 3 de abril de 2019",
      coverage:
        "Los contornos muestran planos de subdivisiones registrados en el área de crecimiento urbano de Redmond, consultados el 1 de octubre de 2026. Las fases y los planos revisados pueden superponerse y los nombres de vecindarios más amplios pueden diferir. La imagen aérea sigue siendo de 2019. Si tienes dudas, elige «Ninguno encaja» abajo.",
      alt: "Mapa aéreo de subdivisiones de Redmond de 2019, con nombres de vecindarios, calles y límites de la ciudad.",
      explore: "Abrir mapa de calles",
      loading: "Cargando mapa…",
      error:
        "No se pudo cargar el mapa interactivo. Usa la vista general o abre el mapa original abajo.",
      original: "Abrir mapa original (PDF, 3,2 MB)",
      credits: "Fuentes y créditos del mapa",
      source:
        "Preparado el 3 de abril de 2019 para Western Title Company por Fidelity National Title. Fuentes de datos: condado de Deschutes, estado de Oregón, Esri. Se omiten algunas subdivisiones. El mapa original no es un levantamiento topográfico.",
      find: "Encuentra un vecindario en el mapa",
      wholeMap: "Todo Redmond",
      layers: "Vista del mapa",
      aerial: "Vista aérea de 2019",
      streets: "Mapa de calles",
      compare: "Comparar",
      help: "Arrastra para mover el mapa o usa las flechas del teclado cuando tenga el foco. Usa los botones de zoom o las teclas + y − para ver los nombres. En el teléfono, pellizca para acercar.",
      located:
        "Mostrando {name}. El marcador indica su nombre impreso, no sus límites.",
      missing:
        "No hay un contorno del condado ni un nombre en el mapa histórico para {name}. Aún puedes elegirlo abajo.",
      streetPrivacy:
        "El mapa de calles carga mosaicos de OpenStreetMap debajo de los contornos del condado. Usa la vista general o Contornos del condado para consumir menos datos. No se solicita la ubicación de tu dispositivo.",
      streetError:
        "No se pudieron cargar algunas imágenes de calles. Los contornos, la vista aérea de 2019 y Lista siguen disponibles.",
      region: "Mapa interactivo de referencia de los vecindarios de Redmond",
      navigation: "Navegación del mapa",
      zoomIn: "Acercar",
      zoomOut: "Alejar",
      reset: "Ver todo el mapa",
      aerialCredit:
        "Vista aérea de 2019: Western Title / Fidelity National Title; Esri y colaboradores de imágenes.",
      contributors: "colaboradores",
      selectionHint:
        "Elige un nombre para cambiar tu selección sin guardar y pulsa Guardar vecindario. Explorar el mapa o buscar una dirección no cambia tu perfil.",
      countyDate:
        "Contornos de subdivisiones del condado · consultados el {date}",
      countyAlt:
        "Contornos de subdivisiones de Redmond del condado de Deschutes, consultados el 1 de octubre de 2026.",
      outlines: "Contornos del condado",
      countyCredit:
        "Contornos: oficina del agrimensor del condado de Deschutes",
      countyLocated:
        "Mostrando {name} en los contornos de planos del condado. Revisa el mapa y elígelo si es tu vecindario.",
      platCount:
        "{count} contornos de planos registrados. Las fases y los planos revisados pueden superponerse.",
      chooseFocused: "Elegir {name}",
      choiceUnavailable:
        "Este nombre aún no está en la lista seleccionable. Usa «Ninguno encaja» para pedir ayuda.",
      outlineError:
        "No se pudieron cargar los contornos. Usa Lista, la vista general o la vista aérea de 2019.",
      aerialError:
        "No se pudo cargar la imagen aérea de 2019. Los contornos y Lista siguen disponibles.",
      atMarker:
        "Planos del condado en este marcador: revisa un nombre para ver sus contornos:",
      noOutlineAtMarker:
        "Ningún contorno de este conjunto de datos cubre el marcador. Explora el mapa o usa Lista; un nombre cercano no confirma tu vecindario.",
    },
    title: "Tu vecindario",
    intro:
      "Elige el vecindario de Redmond que consideras tu hogar. Puedes cambiarlo en cualquier momento.",
    legend: "Elige tu vecindario",
    noneOptionLabel: "Ninguno encaja",
    noneOptionHint:
      "Elige esta opción si tu parte de Redmond no aparece en la lista, incluida un área más amplia, una zona rural o una comunidad fuera de los límites de la ciudad. Un vecino del equipo te contactará para ayudarte.",
    noneNoteLabel: "¿Dónde vives? (opcional)",
    noneNotePlaceholder:
      "p. ej. el centro de Redmond, o una zona rural fuera de los vecindarios listados",
    save: "Guardar vecindario",
    saving: "Guardando…",
    saved: "Vecindario guardado.",
    noneConfirmTitle: "Te contactaremos",
    noneConfirmBody:
      "Tu respuesta ha sido registrada. Un vecino del equipo se comunicará contigo para ayudarte a encontrar tu vecindario. Tienes acceso completo mientras tanto.",
    openRequestNotice:
      "Nos has dicho que ninguno de los vecindarios listados encaja. Un vecino del equipo te contactará para ayudarte a ubicarte. Aún puedes elegir un vecindario aquí en cualquier momento.",
    backHome: "Volver al inicio",
    errorGeneric: "No pudimos guardar eso. Inténtalo de nuevo.",
  },

  exchange: {
    edit: "Editar publicación",
    save: "Guardar cambios",
    delete: "Eliminar publicación",
    deleteConfirm: "¿Eliminar esta publicación? No se puede deshacer.",
    keep: "Conservar publicación",
    deleted: "Publicación eliminada.",
    saved: "Cambios guardados.",
    tagsHint:
      "Elige una o más etiquetas. Los eventos tienen su propio formulario.",
    allowMessages: "Permitir mensajes sobre esta publicación",
    allowMessagesHelp:
      "Los vecinos verificados que puedan ver esta publicación podrán contactarte en privado dentro de Steppe. Al desactivarlo, se impide el contacto a través de esta publicación; las conversaciones existentes siguen abiertas. Puedes bloquear o denunciar a alguien en Mensajes.",
    messagesOn:
      "Los mensajes están activados para esta publicación. Cámbialo en Editar publicación.",
    messagesOff: "Los mensajes están desactivados para esta publicación.",
    descriptions: {
      need: "Pide algo que necesites, como ayuda, una habilidad o un artículo.",
      offer:
        "Comparte algo que puedas ofrecer: tiempo, una habilidad o un artículo.",
      aid: "Coordina apoyo práctico para un vecino o la comunidad.",
      job: "Comparte trabajo remunerado o una oportunidad laboral.",
      goods:
        "Ofrece o solicita artículos. Coordina el intercambio directamente.",
    },
    // El Intercambio (X1) — cadenas del bundle (spec §2); G-6: "el consejo"
    // se normaliza al vocabulario de moderación (DECISIONS.md 2026-07-12).
    title: "El Intercambio",
    dateline: "De los miembros · Sin anuncios",
    voice:
      "Publicado por vecinos verificados · lo más nuevo primero · nada ordenado por clics.",
    all: "Todo",
    cats: {
      need: "Pido",
      offer: "Ofrezco",
      event: "Evento",
      aid: "Ayuda mutua",
      job: "Empleo",
      goods: "Cosas",
    },
    pinned: "Fijado por la moderación",
    verified: "Vecino verificado",
    postNew: "Publicar",
    post: "Publicar",
    searchPh: "Buscar en el Intercambio",
    searchSubmit: "Buscar",
    emptyTitle: "No hay publicaciones en esta categoría",
    emptySub:
      "Aún no hay nada en este filtro. Vuelve luego, o publica el primero.",
    categoryField: "Etiquetas",
    titleField: "Título",
    titlePh: "Un título breve y claro",
    bodyField: "Detalles",
    bodyPh: "Agrega lo que un vecino querría saber.",
    hoodField: "Barrio",
    composeToPrefix: "A ",
    toastPosted: "Publicado · lo más nuevo primero",
    toastPostedGroup: "Publicado en ",
    pull: "Desliza para actualizar",
    release: "Suelta para actualizar",
    updating: "Actualizando…",
    updated: "Actualizado ahora",
    segBoard: "Tablón",
    titleRequired: "Agrega un título, por favor.",
    bodyRequired: "Agrega los detalles, por favor.",
    errorGeneric: "Algo salió mal. Inténtalo de nuevo.",
    gateTitle: "Verifícate para leer y publicar en el Intercambio",
    gateBody:
      "El Intercambio es el tablón comunitario para residentes verificados de Redmond. Verifica tu residencia para leerlo y publicar.",
    gateCta: "Verifica tu residencia",
    backToBoard: "Volver al Intercambio",
    newTitle: "Publicar",
    newIntro:
      "Las publicaciones aparecen de más nueva a más antigua para cada miembro verificado. Nada se ordena por clics.",
    eventChipHint:
      "Los eventos tienen su propio formulario: fechas, lugar y RSVP.",
    segUpcoming: "Próximos",
    upcomingEmpty:
      "Aún no hay nada en el calendario. Publica el primer encuentro.",
  },

  events: {
    manage: "Administrar tu evento",
    edit: "Editar evento",
    backToEvent: "Volver al evento",
    save: "Guardar cambios",
    saving: "Guardando…",
    saved: "Cambios del evento guardados.",
    editNotice:
      "Se conservarán las confirmaciones de asistencia. Si cambia la hora o el lugar, avisa a los asistentes.",
    delete: "Eliminar evento",
    keep: "Conservar evento",
    deleteConfirm:
      "¿Eliminar este evento y todas sus confirmaciones de asistencia? Esta acción no se puede deshacer.",
    calendarNotice:
      "El evento se eliminará de Steppe. Las suscripciones se actualizan cuando la aplicación de calendario se sincroniza; las copias importadas pueden requerir eliminación manual.",
    deleted: "Evento eliminado.",
    deleteError:
      "No se pudo eliminar el evento. Actualiza la página e inténtalo de nuevo.",
    updateError:
      "No se pudieron guardar los cambios. Actualiza la página e inténtalo de nuevo.",
    capacityInvalid:
      "Introduce un número entero entre 1 y 10 000, o deja el campo vacío.",

    usedBefore: "Usado en Steppe",
    publicPlace: "Lugar público",
    searching: "Buscando lugares…",
    locationUnavailable:
      "La búsqueda pública no está disponible. Puedes escribir el lugar y la dirección.",
    locationManual: "Sin sugerencias. Puedes escribir el lugar y la dirección.",
    locationPrivacy:
      "La búsqueda pública usa Photon; solo se comparte el texto de búsqueda.",
    timeZone:
      "Hora del Pacífico (Redmond, Oregón). El horario de verano se ajusta automáticamente.",
    copyField: "Copiar",
    fieldCopied: "Copiado",
    copyDetails: "Copiar detalles del evento",
    copied: "Detalles del evento copiados.",
    copyFailed: "Selecciona y copia el texto de abajo.",
    endLabel: "Finaliza",
    fieldEnd: "Fecha y hora de finalización (opcional)",
    locationHelp:
      "Incluye el nombre del lugar, la dirección y el punto de encuentro.",
    noAutoRsvp:
      "Crear un evento no confirma tu asistencia. Elige tu respuesta en la página del evento.",
    tooLong: "Uno o más campos superan el límite de caracteres.",
    dateline: "Encuentros del vecindario · Los más próximos primero",
    voice: "Encuentros reales de vecinos verificados. Confirma con un toque.",
    listTitle: "Eventos del vecindario",
    listIntro:
      "Próximos encuentros, los más cercanos primero. Los eventos de tu vecindario aparecen primero, luego el resto de Redmond.",
    create: "Crear evento",
    inYourNeighborhood: "En tu vecindario",
    acrossRedmond: "En todo Redmond",
    upcomingTitle: "Próximos eventos",
    empty: "Aún no hay eventos próximos. Sé quien cree el primero.",
    allRedmond: "Todo Redmond",
    chipEvent: "Evento",
    addCal: "Añadir al calendario",
    icsNote: "Añádelo a tu calendario o copia estos datos",
    icsDescription:
      "Un evento comunitario de Steppe. Los RSVP se quedan en Steppe.",
    hostedBy: "Organizado por {name}",
    whenLabel: "Cuándo",
    whereLabel: "Dónde",
    capacityLabel: "Cupos limitados",
    capacityValue: { one: "{count} cupo", other: "{count} cupos" },
    noLocation: "Lugar por anunciar",
    backToEvents: "← Todos los eventos",
    newTitle: "Crear un evento",
    newIntro:
      "Organiza un encuentro del vecindario. Hazlo sencillo: un título, cuándo y dónde.",
    fieldTitle: "Título",
    fieldTitlePlaceholder: "p. ej. Limpieza de la cuadra en el parque",
    fieldWhen: "Fecha y hora",
    fieldWhere: "Lugar",
    fieldWherePlaceholder: "p. ej. Parque Sam Johnson, refugio principal",
    fieldNeighborhood: "Vecindario",
    fieldCapacity: "¿Limitar cuántos pueden asistir? (opcional)",
    fieldCapacityPlaceholder: "Sin límite",
    fieldDetails: "Detalles (opcional)",
    fieldDetailsPlaceholder:
      "Qué esperar, qué llevar, cómo encontrar al grupo…",
    submit: "Crear evento",
    submitting: "Creando…",
    titleRequired: "Por favor añade un título.",
    whenRequired:
      "Elige una fecha y hora válida del Pacífico. El fin debe ser posterior al inicio; no se puede usar la hora omitida al adelantar el reloj.",
    errorGeneric: "No pudimos crear el evento. Inténtalo de nuevo.",
    gateTitle: "Verifícate para participar en los eventos del vecindario",
    gateBody:
      "Los eventos del vecindario son para residentes verificados de Redmond. Verifica tu residencia para ver y crear encuentros.",
    gateCta: "Verifica tu residencia",
  },

  messages: {
    title: "Mensajes",
    dateline: "Vecinos verificados · Privado entre ustedes dos",
    voice:
      "Los mensajes se quedan en Steppe. Nunca se envían por SMS ni por correo, y nadie más puede leerlos.",
    msgInside: "Los mensajes se quedan en Steppe",
    composePrivacy:
      "Tu contacto se queda en Steppe. Los vecinos te encuentran aquí, nunca por SMS ni por correo.",
    rowSub: "Tus conversaciones",
    emptyTitle: "Aún no hay mensajes",
    emptySub:
      "Saluda desde una publicación que permita mensajes o un grupo con mensajes activados.",
    messageAuthor: "Mensaje a {name}",
    openConversation: "Abrir conversación",
    composerHint:
      "En una conversación nueva, tu primer mensaje es una solicitud. Los siguientes esperan a que sea aceptada.",
    placeholder: "Escribe un mensaje…",
    send: "Enviar",
    starting: "Enviando…",
    sent: "Mensaje enviado · se queda en Steppe",
    error: "No pudimos enviarlo. Inténtalo de nuevo.",
    draftError:
      "No pudimos confirmar el envío de tu mensaje. Tu borrador sigue aquí. Inténtalo de nuevo.",
    reportDraftError:
      "No pudimos confirmar el envío de tu reporte. Tu texto sigue aquí. Inténtalo de nuevo.",
    reachError: "No se puede contactar a este vecino por ahora.",
    reAbout: "Sobre: {title}",
    reGone: "Sobre una publicación que ya no está",
    replyPlaceholder: "Escribe un mensaje…",
    sentTag: "Enviado",
    formerMember: "Miembro anterior",
    backToMessages: "← Mensajes",
    backAria: "Volver a mensajes",
    unavailable:
      "Los mensajes no están disponibles temporalmente. Abre tu bandeja para volver a intentarlo.",
    unread: "Sin leer",
    youPrefix: "Tú",
    conversation: "Conversación",
    menuMore: "Opciones de la conversación",
    mute: "Silenciar esta conversación",
    unmute: "Reactivar esta conversación",
    muted: "Silenciado. No recibirás avisos.",
    leave: "Salir de la conversación",
    block: "Bloquear vecino",
    blockConfirm:
      "¿Bloquear a este vecino? No podrá escribirte, y tú no le escribirás. No se le avisa.",
    blockCta: "Bloquear",
    reportThread: "Reportar a la moderación",
    reportThreadConfirm:
      "¿Enviar esta conversación a la moderación? Solo verán los mensajes que cites aquí.",
    reportThreadLabel: "¿Qué debería saber la moderación?",
    reportThreadCta: "Enviar reporte",
    reportThreadSent: "Enviado a la moderación, en privado.",
    cancel: "Cancelar",
  },

  calendar: {
    title: "Mi calendario",
    rowSub: "Tus RSVP y los eventos de tus grupos",
    dateline: "Tus grupos · Tus RSVP",
    voice:
      "Tus encuentros en una columna: tus respuestas y los grupos a los que perteneces.",
    maybeTag: "Quizá",
    segAgenda: "Agenda",
    segMonth: "Mes",
    prevMonth: "Mes anterior",
    nextMonth: "Mes siguiente",
    hasEvents: "eventos programados",
    emptyTitle: "Aún no hay nada en tu calendario",
    emptySub: "Confirma tu asistencia a un evento, o únete a un grupo.",
    gateTitle: "Verifícate para ver tu calendario",
    gateBody:
      "Tu calendario se llena con tus confirmaciones y tus grupos. Ambos requieren verificación.",
    gateCta: "Verifica tu residencia",
    connectHeading: "Conecta tu calendario",
    connectBody:
      "Un enlace privado que consulta tu app de calendario. Cualquiera que tenga el enlace puede leer ese calendario, así que trátalo como una llave. Puedes reemplazarlo o quitarlo cuando quieras.",
    createLink: "Crear enlace de calendario",
    pasteLabel: "Pégalo en tu app de calendario",
    lastRead: "Última lectura {when}",
    neverRead: "Sin lecturas",
    rotate: "Reemplazar enlace",
    rotateConfirm:
      "¿Reemplazar este enlace? Las apps que usan el anterior dejarán de actualizarse hasta que pegues el nuevo.",
    rotateCta: "Reemplazarlo",
    remove: "Quitar",
    removeConfirm:
      "¿Quitar este enlace? Las apps que lo usan dejarán de actualizarse.",
    removeCta: "Quitarlo",
    groupConnect: "Conecta con tu calendario",
    feedError:
      "No pudimos actualizar tus enlaces de calendario. Inténtalo de nuevo.",
  },

  groups: {
    dateline: "Círculos del barrio · De los miembros",
    voice:
      "Grupos pequeños de vecinos verificados. Únete libremente y sal cuando quieras.",
    title: "Grupos",
    intro:
      "Los grupos de la comunidad tienen tableros, calendarios y eventos. Explora por categoría o busca por nombre.",
    create: "Crear grupo",
    searchLabel: "Buscar",
    searchPlaceholder: "Busca grupos por nombre",
    categoryLabel: "Categoría",
    allCategories: "Todas las categorías",
    searchSubmit: "Buscar",
    empty: "Ningún grupo coincide. Prueba otra búsqueda o crea uno.",
    visibilityPublic: "Público",
    visibilityMembersOnly: "Solo miembros",
    upcomingSection: "Próximos",
    memberCount: { one: "{count} miembro", other: "{count} miembros" },
    everyoneMembers: "Todos los miembros verificados",
    // Controles de membresía
    join: "Unirse",
    requestToJoin: "Solicitar unirse",
    inviteOnly: "Solo por invitación",
    pending: "Solicitud pendiente",
    invited: "Invitado",
    member: "Miembro",
    manage: "Gestionar",
    joining: "Uniéndose…",
    joinError: "No pudimos completar eso. Inténtalo de nuevo.",
    leave: "Salir del grupo",
    leaving: "Saliendo…",
    confirmLeave:
      "¿Salir de este grupo? Perderás el acceso a sus publicaciones y eventos solo para miembros.",
    leaveError: "No pudimos salir del grupo. Inténtalo de nuevo.",
    leaveLastMaintainer:
      "Eres el único responsable. Nombra a otro responsable antes de salir.",
    // Página del grupo
    aboutTitle: "Acerca de",
    noDescription: "Aún no hay descripción.",
    lockedAbout:
      "Este es un grupo solo para miembros. Únete para ver su contenido y miembros.",
    membersTitle: "Miembros",
    membersLockedNote: "Los miembros se ven una vez que te unes.",
    membersEmpty: "Aún no hay miembros.",
    roleMaintainer: "Responsable",
    // Crear grupo
    backToGroups: "← Todos los grupos",
    newTitle: "Crear un grupo",
    newIntro:
      "Inicia un grupo para tu vecindario, interés o necesidad. Serás su primer responsable.",
    fieldName: "Nombre",
    fieldNamePlaceholder:
      "p. ej. Biblioteca de herramientas de Canyon Crossing",
    fieldDescription: "Descripción (opcional)",
    fieldDescriptionPlaceholder: "¿Para qué es este grupo? ¿Para quién es?",
    fieldCategory: "Categoría",
    noCategory: "Sin categoría",
    suggestLabel: "Sugerir una nueva categoría",
    suggestPlaceholder: "Sugerir una nueva categoría",
    suggestAdd: "Añadir",
    suggesting: "Añadiendo…",
    suggestError: "No pudimos añadir esa categoría. Inténtalo de nuevo.",
    fieldPreset: "¿Quién puede verlo y unirse?",
    presetPublicBoard: "Tablero público",
    presetPublicBoardHint: "Cualquiera puede verlo y unirse al instante.",
    presetCurated: "Curado",
    presetCuratedHint:
      "Cualquiera puede verlo; un responsable aprueba cada ingreso.",
    presetPrivate: "Privado",
    presetPrivateHint: "Solo miembros; se ingresa por invitación.",
    presetAdvanced: "Avanzado",
    presetAdvancedHint:
      "Define la visibilidad y la política de ingreso por separado.",
    fieldVisibility: "Visibilidad",
    fieldJoinPolicy: "Política de ingreso",
    joinOpen: "Abierto: únete al instante",
    joinRequest: "Solicitud: un responsable aprueba",
    joinLocked: "Cerrado: solo por invitación",
    creating: "Creando…",
    createSubmit: "Crear grupo",
    nameRequired: "Añade un nombre de grupo.",
    nameTaken: "Ese nombre ya está en uso. Elige otro.",
    errorGeneric: "No pudimos crear el grupo. Inténtalo de nuevo.",
    // Consola de responsable
    backToGroup: "← Volver al grupo",
    manageTitle: "Gestionar grupo",
    manageIntro:
      "Edita la configuración y gestiona los miembros. Eres responsable aquí.",
    settingsTitle: "Configuración",
    saveSettings: "Guardar configuración",
    saving: "Guardando…",
    settingsSaved: "Configuración guardada.",
    settingsError: "No pudimos guardar la configuración. Inténtalo de nuevo.",
    pendingTitle: "Solicitudes de ingreso",
    pendingIntro: "Personas esperando para unirse, por orden de solicitud.",
    pendingEmpty: "No hay solicitudes pendientes.",
    approve: "Aprobar",
    deny: "Rechazar",
    activeTitle: "Miembros",
    remove: "Quitar",
    makeMaintainer: "Hacer responsable",
    makeMember: "Hacer miembro",
    confirmRemove: "¿Quitar a este miembro del grupo?",
    confirmDemote: "¿Bajar a este responsable a miembro normal?",
    addTitle: "Añadir un miembro",
    addIntro:
      "Añade directamente a un miembro verificado. Esta opción sirve para grupos por invitación.",
    addEmpty: "Ningún miembro verificado coincide con ese nombre.",
    addSearchHint: "Busca por nombre para añadir un miembro verificado.",
    addSearching: "Buscando…",
    addSelectLabel: "Busca miembros verificados para añadir",
    addSelectPlaceholder: "Busca miembros por nombre…",
    addButton: "Añadir",
    lastMaintainerError:
      "Un grupo necesita al menos un responsable. Añade otro antes de este cambio.",
    manageError: "No pudimos completar eso. Inténtalo de nuevo.",
    gateTitle: "Verifícate para unirte a grupos",
    gateBody:
      "Los grupos de la comunidad son para residentes verificados de Redmond. Verifica tu residencia para explorar, unirte y crear grupos.",
    gateCta: "Verifica tu residencia",
  },

  rsvp: {
    cancelled: "Asistencia cancelada.",
    notSaved: "Aún no has confirmado. Elige Voy o Tal vez y guarda.",
    tagGoing: "Tu respuesta: Voy",
    tagMaybe: "Tu respuesta: Tal vez",
    formHeading: "¿Asistirás?",
    statusGoing: "Voy a ir",
    statusMaybe: "Tal vez",
    bringingLabel: "¿Llevarás algo? (opcional)",
    bringingPlaceholder: "p. ej. sillas plegables, una bandeja de verduras",
    submit: "Confirmar asistencia",
    update: "Actualizar asistencia",
    saving: "Guardando…",
    saved: "Tu asistencia está registrada.",
    cancel: "Cancelar mi asistencia",
    cancelling: "Cancelando…",
    errorGeneric: "No pudimos guardar tu asistencia. Inténtalo de nuevo.",
    heading: "Quién asistirá",
    goingCount: "Asisten ({count})",
    maybeCount: "Tal vez ({count})",
    noneYet: "Aún no hay confirmaciones. Sé quien confirme primero.",
    spotsTaken: {
      one: "{going} de {count} cupo ocupado",
      other: "{going} de {count} cupos ocupados",
    },
    bringingTag: "lleva {item}",
  },

  verify: {
    title: "Verifica que vives en Redmond",
    intro:
      "Los eventos del vecindario y la votación comunitaria son para residentes verificados de Redmond. Elige una forma de mostrar que vives aquí, y un vecino del equipo de revisión la comprueba a mano.",
    forget:
      "Borramos tu documento en cuanto una persona toma la decisión. Solo conservamos el resultado, la fecha y el método. Nunca guardamos el documento.",
    methodLegend: "¿Cómo te gustaría verificarte?",
    fileLabel: "Sube tu documento",
    fileHint: "Una foto clara o un PDF, hasta 10 MB.",
    submit: "Enviar para revisión",
    submitting: "Enviando…",
    postcardSubmit: "Solicitar un código por correo",
    fileRequired: "Por favor elige un archivo para subir.",
    tooLarge: "Ese archivo supera los 10 MB. Por favor elige uno más pequeño.",
    badType: "Por favor sube una imagen (JPG, PNG, WEBP, HEIC) o un PDF.",
    errorGeneric: "No pudimos enviarlo. Inténtalo de nuevo.",
    pendingTitle: "Tu verificación está en revisión",
    pendingBody:
      "Una persona la revisará pronto. Tendrás acceso completo en cuanto se apruebe. Puedes cerrar esta página.",
    verifiedTitle: "Eres residente verificado",
    verifiedBody:
      "Gracias. Tienes acceso completo a los eventos del vecindario y a la votación comunitaria.",
    expiredNote: "Venció el plazo para revisar tu documento. Puedes enviar una nueva solicitud abajo.",
    reviewPeriod: "El equipo tiene 14 días para revisar tu documento. Después se cierra el acceso y el archivo queda en la cola de eliminación.",
    rejectedNote:
      "Tu último envío no fue aprobado. Puedes intentarlo de nuevo abajo con otro documento o con la opción del código por correo.",
    methods: {
      id: "Identificación oficial",
      utility_bill: "Factura de servicios",
      voter_reg: "Registro electoral",
      property_record: "Registro de propiedad",
      postcard_code: "Código por correo postal",
    },
    methodHints: {
      id: "Una licencia de conducir o identificación estatal que muestre tu dirección en Redmond.",
      utility_bill:
        "Una factura reciente de agua, luz, gas o internet a tu nombre.",
      voter_reg: "Tu registro electoral de Oregón que muestre tu dirección.",
      property_record:
        "Un recibo de impuestos sobre la propiedad o escritura de tu casa en Redmond.",
      postcard_code:
        "No se necesita documento. Enviamos un código de un solo uso a tu dirección en Redmond y una persona lo confirma contigo. Esta opción sirve para quienes usan un apartado postal o no tienen documentación estándar.",
    },
  },

  review: {
    title: "Revisiones de verificación",
    intro:
      "Comprobaciones de residencia pendientes, las más antiguas primero. Una persona decide cada una. Aprobar otorga el estado de verificado e inicia la antigüedad del miembro. El archivo de evidencia se elimina en cualquier caso.",
    empty: "No hay verificaciones en espera por ahora.",
    viewEvidence: "Ver evidencia",
    opening: "Abriendo…",
    noEvidence: "Sin archivo (solicitud de código por correo)",
    evidenceError:
      "No se pudo abrir la evidencia. El enlace puede haber caducado. Inténtalo de nuevo.",
    approve: "Aprobar",
    reject: "Rechazar",
    deciding: "Guardando…",
    decideError: "No se pudo registrar esa decisión. Inténtalo de nuevo.",
    confirmReject: "¿Rechazar esta solicitud de verificación?",
    requestsTitle: "Solicitudes de ayuda con el vecindario",
    requestsIntro:
      "Miembros que dijeron que ninguno de los vecindarios listados encaja, las más antiguas primero. Contáctalos para ayudarlos a ubicarse y luego marca la solicitud como resuelta.",
    requestsEmpty: "No hay solicitudes de ayuda con el vecindario abiertas.",
    requestNote: "Dónde viven:",
    requestNoNote: "Sin nota.",
    memberSince: "Miembro desde {date}",
    requestedOn: "Solicitado {date}",
    markResolved: "Marcar como resuelta",
    resolving: "Guardando…",
    resolveError: "No se pudo actualizar. Inténtalo de nuevo.",
  },

  governance: {
    dateline: "El registro público · Todos empiezan en 1×",
    voice:
      "Votos secretos. Todos empiezan en 1× y el peso crece con la antigüedad (1×–3×, modificable por los miembros).",
    segProposals: "Propuestas",
    segRecord: "Registro",
    listTitle: "Propuestas y votaciones",
    listIntro:
      "Propuestas de la comunidad y sus periodos de votación: primero las abiertas, luego las próximas y después las cerradas. Tu voto es secreto hasta que la votación cierra; los resultados aparecen solo después.",
    create: "Nueva propuesta",
    empty: "Aún no hay propuestas.",
    openSection: "Abiertas a votación",
    upcomingSection: "Próximas",
    closedSection: "Cerradas",
    windowOpenUntil: "Votación abierta hasta {date}",
    windowOpensAt: "La votación abre {date}",
    windowClosedAt: "Votación cerrada {date}",
    proposedBy: "Propuesta por {name}",
    opensLabel: "Abre la votación",
    closesLabel: "Cierra la votación",
    backToList: "← Todas las propuestas",
    kinds: {
      minor: "Menor",
      major: "Mayor",
      immutable: "Fundacional",
    },
    states: {
      upcoming: "Próxima",
      open: "Abierta",
      closed: "Cerrada",
    },
    gateTitle: "Verifícate para participar en la gobernanza",
    gateBody:
      "Las propuestas y la votación son para residentes verificados de Redmond. Verifica tu residencia para leer y votar propuestas.",
    gateCta: "Verifica tu residencia",
    newTitle: "Nueva propuesta",
    newIntro:
      "Lleva una decisión a la comunidad. Indica cuándo abre y cierra la votación: ambas en hora de Redmond.",
    fieldTitle: "Título",
    fieldTitlePlaceholder: "p. ej. Adoptar el plan del jardín comunitario",
    fieldKind: "Tipo de decisión",
    fieldKindHint:
      "Las decisiones más grandes necesitan más acuerdo para aprobarse. La comunidad decide exactamente cuánto.",
    fieldBody: "Detalles",
    fieldBodyPlaceholder: "Explica qué se decide y por qué…",
    fieldOpens: "Abre la votación",
    fieldCloses: "Cierra la votación",
    submit: "Crear propuesta",
    submitting: "Creando…",
    titleRequired: "Por favor añade un título.",
    windowRequired: "Por favor indica horas de apertura y cierre válidas.",
    windowOrder: "La votación debe cerrar después de abrir.",
    closesPast: "La hora de cierre debe estar en el futuro.",
    foundationalNotice:
      "Una propuesta fundacional debe publicarse al menos 30 días antes de que abra la votación.",
    errorGeneric: "No pudimos crear la propuesta. Inténtalo de nuevo.",
    voteHeading: "Tu voto",
    voteSecrecyNote:
      "Tu voto es secreto: solo tú puedes verlo. Puedes cambiarlo en cualquier momento hasta que cierre la votación. No se muestran resultados hasta entonces.",
    choices: {
      yes: "Sí",
      no: "No",
      abstain: "Abstención",
    },
    voteSubmit: "Emitir mi voto",
    voteChange: "Cambiar mi voto",
    voteSubmitting: "Guardando…",
    voteSaved: "Tu voto quedó registrado.",
    voteError: "No pudimos registrar tu voto. Inténtalo de nuevo.",
    votingOpensNote:
      "La votación abre {date}. Vuelve entonces para emitir tu voto.",
    resultsHeading: "Resultado",
    resultsNote:
      "Totales ponderados por antigüedad, solo en conjunto: nunca se muestran los votos individuales.",
    turnout: { one: "{count} voto emitido", other: "{count} votos emitidos" },
    noResult: "No hay resultado disponible para esta propuesta.",
    resultsTooLowTurnout:
      "Votaron muy pocas personas para mostrar el desglose sin revelar cómo votó cada quien. Solo se muestra la participación indicada arriba.",
    outcomes: {
      passed: "Aprobada",
      failed: "No aprobada",
      insufficient_turnout:
        "No vinculante: no se alcanzó la participación requerida",
    },
    participationRule:
      "Se requieren {required} votos de {eligible} miembros elegibles",
    approvalRule:
      "{approval}% de aprobación entre los votos ponderados sí/no · se requiere {required}%",
    noDecisiveVotes: "No se emitieron votos ponderados de sí o no.",
    closeHint:
      "La votación terminó. Registrar el cierre escribe el resultado oficial en el registro de auditoría público.",
    recordClose: "Registrar cierre oficial",
    recording: "Guardando…",
    closeError: "No se pudo registrar el cierre. Inténtalo de nuevo.",
  },

  moderation: {
    removedTitleEvent: "Un moderador eliminó este evento.",
    removedTitleProposal: "Un moderador eliminó esta propuesta.",
    removedTitlePost: "Un moderador retiró esta publicación.",
    removedReason: "Motivo",
    appealable: "Si tú lo publicaste, puedes apelar.",
    controlHeading: "Herramientas de moderación",
    reasonLabel:
      "Motivo (obligatorio: visible para el miembro y en el registro público)",
    reasonPlaceholder: "¿Por qué se elimina o se restaura?",
    removeConfirm:
      "¿Eliminar este contenido? El motivo será visible para el miembro y en el registro público de transparencia.",
    removeSubmit: "Eliminar",
    restoreSubmit: "Restaurar",
    reportButton: "Reportar",
    reportLabel: "¿Qué debería saber la moderación?",
    reportPlaceholder: "Cuenta qué pasa, con claridad.",
    reportPrivacyNote: "Solo la moderación ve esto",
    reportSubmit: "Enviar reporte",
    reportSent: "Enviado a la moderación, en privado.",
    reportError: "No pudimos enviarlo. Inténtalo de nuevo.",
    reportsTitle: "Reportes de miembros",
    reportsIntro:
      "Lo que los vecinos señalaron, lo más antiguo primero. Actúa sobre el contenido desde su página y luego resuelve el reporte.",
    reportsEmpty: "No hay reportes abiertos.",
    reportBy: "De {name} · {date}",
    reportTargetGone: "Contenido ya no disponible",
    reportActioned: "Resolver: atendido",
    reportDismissed: "Resolver: descartado",
    reportOnThread: "Una conversación",
    reportExcerptLabel: "Citado por quien reporta (eligió qué compartir):",
    appealsQueueTitle: "Apelaciones",
    working: "Guardando…",
    reasonRequired: "Por favor escribe un motivo.",
    error: "No pudimos registrar eso. Inténtalo de nuevo.",
    noticesTitle: "Avisos de moderación",
    noticeEventRemoved: 'Un moderador eliminó tu evento "{title}".',
    noticePostRemoved: 'Un moderador retiró tu publicación "{title}".',
    noticeProposalRemoved: 'Un moderador eliminó tu propuesta "{title}".',
    noticeView: "Ver detalles y apelar",
    appealHeading: "Apelar esta eliminación",
    appealPlaceholder: "Explica por qué debería restaurarse…",
    appealSubmit: "Enviar apelación",
    appealSubmitting: "Enviando…",
    appealError: "No pudimos enviar tu apelación. Inténtalo de nuevo.",
    appealStatusOpen: "Otro moderador está revisando tu apelación.",
    appealStatusUpheld: "Tras la revisión, se mantuvo la eliminación.",
    appealStatusOverturned:
      "Tras la revisión, se revocó la eliminación y se restauró el contenido.",
    appealsTitle: "Apelaciones",
    appealsIntro:
      "Apelaciones abiertas de los miembros, las más antiguas primero. No puedes resolver la apelación de tu propia acción: debe hacerlo otro moderador.",
    appealsEmpty: "No hay apelaciones abiertas.",
    appealOnEvent: "Eliminación de un evento",
    appealOnPost: "Apelación sobre una publicación retirada",
    appealOnProposal: "Eliminación de una propuesta",
    appealRemovalReason: "Motivo de la eliminación",
    appealBy: "Apelación de {name}",
    ownActionNote:
      "Tú tomaste esta acción, así que otro moderador debe resolver esta apelación.",
    resolveReasonLabel: "Motivo de tu decisión (obligatorio, se registra)",
    resolveReasonPlaceholder: "Explica tu decisión…",
    uphold: "Mantener eliminación",
    overturn: "Revocar y restaurar",
    resolving: "Guardando…",
    resolveError: "No pudimos registrar eso. Inténtalo de nuevo.",
  },

  transparency: {
    title: "Transparencia",
    intro:
      "Un registro público de lo que han hecho los moderadores y por qué, incluido cómo terminaron las apelaciones, para que la moderación esté a la vista de todos.",
    empty: "Aún no hay actividad de moderación.",
    actionRemoveEvent: "Se eliminó un evento",
    actionRemoveProposal: "Se eliminó una propuesta",
    actionRemoveGeneric: "Se eliminó contenido",
    actionRestoreEvent: "Se restauró un evento",
    actionRestoreProposal: "Se restauró una propuesta",
    actionRestoreGeneric: "Se restauró contenido",
    appealUpheld: "Apelación revisada: se mantiene la eliminación",
    appealOverturned: "Apelación revisada: se restauró el contenido",
    reason: "Motivo",
    byModerator: "por {name}",
    byModeratorUnknown: "por un moderador",
    viewContent: "Ver",
  },
  account: {
    saveChanges: "Guardar cambios",
    unsaved: "Cambios sin guardar",
    visibilitySaved: "Visibilidad guardada.",
    voice: "Tu perfil empieza privado. Tú eliges qué ven los vecinos.",
    title: "Tu cuenta",
    intro:
      "Tus datos son tuyos. Llévate una copia cuando quieras, o cierra tu cuenta y vete.",
    exportHeading: "Exporta tus datos",
    exportBody:
      "Descarga en un solo archivo todo lo que contiene tu cuenta: tu perfil, tus confirmaciones de asistencia, propuestas, tus propios votos y más. Los documentos de verificación nunca se guardan.",
    exportButton: "Descargar mis datos",
    deleteHeading: "Elimina tu cuenta",
    deleteBody:
      "Esto cierra tu cuenta de forma permanente y borra tu información personal. No se puede deshacer.",
    deleteKept:
      "Se conserva, pero ya no vinculado a ti: tus votos anteriores, cualquier registro de moderación y los términos que aceptaste permanecen en el registro permanente de la comunidad como «Miembro anterior», para no reescribir nunca resultados ni acuerdos ya cerrados.",
    deleteErased:
      "Se borra para siempre: tu perfil, tus confirmaciones de asistencia, los eventos que creaste, tus enlaces de calendario, tus reportes, los mensajes que enviaste, tu estado de verificación y tu vecindario. También se eliminan los hilos de conversación que ya no tengan mensajes.",
    deleteIrreversible:
      "No hay forma de deshacerlo ni de volver a iniciar sesión después.",
    deleteConfirmLabel: "Escribe {word} para confirmar",
    deleteConfirmWord: "ELIMINAR",
    deleteButton: "Eliminar mi cuenta",
    deleting: "Eliminando…",
    deletePending:
      "Tu cuenta está desactivada. La eliminación de documentos y del acceso sigue pendiente. Inténtalo de nuevo para terminar; un administrador también puede reintentarlo.",
    deleteError: "No pudimos eliminar tu cuenta. Inténtalo de nuevo.",
    // Editor de perfil (Y1) — el nombre y la visibilidad por campo en "Tú".
    profileRow: "Editar perfil",
    profileRowSub: "Tu nombre y lo que ven los vecinos",
    verifiedMeta: "Verificada y luego olvidada",
    unverifiedMeta: "Verificación pendiente",
    verifiedPrivacyNote:
      "Tu identidad se verificó una vez y luego se olvidó. Los vecinos ven solo lo que elijas abajo.",
    unverifiedPrivacyNote:
      "Tu perfil empieza privado. Verifica cuando quieras entrar a los espacios exclusivos para miembros.",
    editPublic: "Editar lo público",
    verifyRowSub: "Confirma que vives en Redmond",
    groupsRow: "Tus grupos",
    groupsRowSub: "Explora, únete y administra tus grupos",
    governanceRow: "Tu gobernanza",
    governanceRowSub: "Tu participación y tus votos son privados",
    neighborhoodRowSub: "Tu vecindario de Redmond",
    dataRow: "Tus datos",
    dataRowSub: "Descarga una copia cuando quieras",
    profileTitle: "Tu perfil",
    profileIntro:
      "Tu perfil empieza privado. Pon tu nombre y elige qué campos pueden ver todos los miembros.",
    nameLabel: "Nombre visible",
    nameHelp:
      "El nombre que ven los vecinos. No tiene que ser tu nombre legal.",
    nameSave: "Guardar nombre",
    nameSaved: "Nombre guardado.",
    nameRequired: "Escribe un nombre.",
    nameTooLong: "Ese nombre es demasiado largo.",
    profileSaveError: "No pudimos guardarlo. Inténtalo de nuevo.",
    visibilityHeading: "Lo que pueden ver los vecinos",
    visibilityIntro:
      "Cada campo empieza oculto. Elige qué campos pueden ver todos los miembros y cuáles siguen privados.",
    fieldNeighborhood: "Vecindario",
    fieldNeighborhoodNone: "Sin definir",
    visHidden: "Oculto",
    visMembers: "Visible para miembros",
    visStateHidden: "Oculto para otros miembros",
    visStateMembers: "Visible para todos los miembros",
    visSaved: "Guardado.",
  },
  notFound: {
    title: "No encontramos esa página",
    body: "Puede que el enlace sea antiguo o que la página se haya movido. Te llevamos de vuelta a terreno conocido.",
    back: "Volver a Steppe",
  },
  error: {
    title: "Algo salió mal de nuestro lado",
    body: "Es cosa nuestra, no tuya. Inténtalo de nuevo y, si sigue pasando, vale la pena avisarnos.",
    retry: "Intentar de nuevo",
    back: "Volver a Steppe",
  },
};
