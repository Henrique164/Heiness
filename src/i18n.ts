import type { GenreKey, Language } from './types';

export interface TranslationDict {
  nav: {
    store: string;
    betas: string;
    settings: string;
  };
  header: {
    installApp: string;
    installGuide: string;
  };
  store: {
    featuredKicker: string;
    viewDetails: string;
    playNow: string;
    searchPlaceholder: string;
    clearSearch: string;
    catalogTitle: string;
    gamesFound: (count: number) => string;
    emptyTitle: string;
    emptySubtitle: string;
    resetFilters: string;
    genres: Record<GenreKey, string>;
  };
  detail: {
    gallery: string;
    about: string;
    highlights: string;
    platforms: string;
    size: string;
    age: string;
    players: string;
    downloadOrPlay: string;
    launchPreparing: string;
    downloadStarted: string;
    share: string;
    copiedLink: string;
    choosePlatform: string;
    close: string;
  };
  betas: {
    title: string;
    subtitle: string;
    registeredCount: (count: number) => string;
    statusOpen: string;
    statusLimited: string;
    statusSoon: string;
    registerBtn: string;
    notifyBtn: string;
    registeredBtn: string;
    testFocusLabel: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    osLabel: string;
    submitBtn: string;
    cancelBtn: string;
    nameError: string;
    emailError: string;
    successTitle: string;
    successSubtitle: string;
    confirmationCodeLabel: string;
    registeredForLabel: string;
    doneBtn: string;
    cancelRegistrationBtn: string;
    alreadyRegisteredNote: string;
  };
  settings: {
    title: string;
    subtitle: string;
    sectionAppearance: string;
    darkMode: string;
    darkModeDesc: string;
    lightModeDesc: string;
    notifications: string;
    notificationsOn: string;
    notificationsOff: string;
    notificationsToastOn: string;
    notificationsToastOff: string;
    language: string;
    sectionPwa: string;
    installNow: string;
    installNowDesc: string;
    installedLabel: string;
    installedDesc: string;
    howToInstall: string;
    howToInstallDesc: string;
    sectionAbout: string;
    aboutTitle: string;
    aboutTagline: string;
    aboutBody: string;
    foundedLabel: string;
    locationLabel: string;
    catalogLabel: string;
    versionLabel: string;
    offlineNotice: string;
  };
  installGuide: {
    title: string;
    subtitle: string;
    iosTab: string;
    androidTab: string;
    iosSteps: { title: string; desc: string }[];
    androidSteps: { title: string; desc: string }[];
    directInstallBtn: string;
    gotIt: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDict> = {
  pt: {
    nav: {
      store: 'Loja',
      betas: 'Betas',
      settings: 'Ajustes',
    },
    header: {
      installApp: 'Instalar App',
      installGuide: 'Instalar',
    },
    store: {
      featuredKicker: 'Lançamento em destaque',
      viewDetails: 'Ver detalhes / Jogar',
      playNow: 'Ver detalhes',
      searchPlaceholder: 'Buscar jogos, gêneros ou títulos...',
      clearSearch: 'Limpar busca',
      catalogTitle: 'Catálogo Heiness',
      gamesFound: (count) => (count === 1 ? '1 jogo disponível' : `${count} jogos disponíveis`),
      emptyTitle: 'Nenhum jogo encontrado',
      emptySubtitle: 'Tente buscar por outro título ou selecione todos os gêneros.',
      resetFilters: 'Limpar filtros',
      genres: {
        all: 'Todos',
        action: 'Ação',
        adventure: 'Aventura',
        racing: 'Corrida',
        strategy: 'Estratégia',
        casual: 'Casual',
      },
    },
    detail: {
      gallery: 'Galeria do jogo',
      about: 'Sobre o jogo',
      highlights: 'Destaques',
      platforms: 'Plataformas',
      size: 'Tamanho',
      age: 'Classificação',
      players: 'Modo',
      downloadOrPlay: 'Baixar / Jogar',
      launchPreparing: 'Preparando acesso...',
      downloadStarted: 'Pacote pronto! Acesso liberado para o seu dispositivo.',
      share: 'Compartilhar',
      copiedLink: 'Link copiado para a área de transferência',
      choosePlatform: 'Selecione sua plataforma para iniciar',
      close: 'Fechar',
    },
    betas: {
      title: 'Inscrições Betas',
      subtitle: 'Teste os próximos jogos da Heiness Company antes do lançamento oficial e envie seu feedback direto para o estúdio.',
      registeredCount: (count) =>
        count === 0
          ? 'Nenhuma inscrição ativa'
          : count === 1
            ? '1 inscrição salva neste dispositivo'
            : `${count} inscrições salvas neste dispositivo`,
      statusOpen: 'Vagas Abertas',
      statusLimited: 'Últimas Vagas',
      statusSoon: 'Em breve',
      registerBtn: 'Inscrever-se',
      notifyBtn: 'Avise-me',
      registeredBtn: 'Inscrito',
      testFocusLabel: 'Foco do teste',
      formTitle: 'Inscrição no Teste Beta',
      formSubtitle: 'Preencha seus dados para receber o convite e o link de instalação do teste.',
      nameLabel: 'Nome completo',
      namePlaceholder: 'Ex: Lucas Andrade',
      emailLabel: 'E-mail',
      emailPlaceholder: 'voce@exemplo.com',
      osLabel: 'Sistema Operacional',
      submitBtn: 'Confirmar inscrição',
      cancelBtn: 'Cancelar',
      nameError: 'Informe seu nome para continuar.',
      emailError: 'Digite um endereço de e-mail válido.',
      successTitle: 'Inscrição salva com sucesso!',
      successSubtitle: 'Sua vaga foi registrada. Enviaremos as instruções de acesso assim que a próxima onda for liberada.',
      confirmationCodeLabel: 'Código da inscrição',
      registeredForLabel: 'Registrado para',
      doneBtn: 'Concluir',
      cancelRegistrationBtn: 'Cancelar inscrição',
      alreadyRegisteredNote: 'Você já possui uma inscrição salva para este beta.',
    },
    settings: {
      title: 'Ajustes',
      subtitle: 'Personalize sua experiência no App Web da Heiness Company.',
      sectionAppearance: 'Aparência e Preferências',
      darkMode: 'Tema Escuro',
      darkModeDesc: 'Ativado — visual ideal para baixa luminosidade',
      lightModeDesc: 'Desativado — tema claro de alto contraste',
      notifications: 'Notificações de novos jogos',
      notificationsOn: 'Alertas ativados para lançamentos e betas',
      notificationsOff: 'Receba avisos quando novos jogos chegarem',
      notificationsToastOn: 'Notificações de novos jogos ativadas',
      notificationsToastOff: 'Notificações desativadas',
      language: 'Idioma',
      sectionPwa: 'Aplicativo Web (PWA)',
      installNow: 'Instalar na tela inicial',
      installNowDesc: 'Adicione o app da Heiness Company ao seu aparelho',
      installedLabel: 'App instalado',
      installedDesc: 'Executando em modo aplicativo independente',
      howToInstall: 'Como instalar na tela inicial (Android e iOS)',
      howToInstallDesc: 'Veja o passo a passo para iPhone e Android',
      sectionAbout: 'Sobre a Heiness Company',
      aboutTitle: 'Heiness Company',
      aboutTagline: 'Estúdio independente de jogos multiplataforma.',
      aboutBody:
        'A Heiness Company desenvolve jogos autorais pensados para oferecer desempenho fluido, direção de arte marcante e jogabilidade memorável em celulares, tablets e computadores.',
      foundedLabel: 'Fundação',
      locationLabel: 'Sede',
      catalogLabel: 'Títulos ativos',
      versionLabel: 'Versão do App',
      offlineNotice: 'Modo offline — exibindo catálogo salvo no dispositivo.',
    },
    installGuide: {
      title: 'Instalar na Tela Inicial',
      subtitle: 'Tenha a Heiness Company com ícone próprio, tela cheia e carregamento instantâneo.',
      iosTab: 'iPhone / iPad (iOS)',
      androidTab: 'Android (Chrome)',
      iosSteps: [
        {
          title: 'Abra no Safari',
          desc: 'Certifique-se de estar acessando este App Web pelo navegador Safari no seu iPhone ou iPad.',
        },
        {
          title: 'Toque em Compartilhar',
          desc: 'Na barra inferior do Safari, toque no ícone de compartilhamento (quadrado com seta para cima).',
        },
        {
          title: 'Adicionar à Tela de Início',
          desc: 'Role o menu para baixo, toque em "Adicionar à Tela de Início" e confirme tocando em "Adicionar".',
        },
      ],
      androidSteps: [
        {
          title: 'Abra o menu do Chrome',
          desc: 'Toque nos três pontinhos (⋮) no canto superior direito do navegador Google Chrome.',
        },
        {
          title: 'Toque em "Instalar aplicativo"',
          desc: 'Selecione "Instalar aplicativo" ou "Adicionar à tela inicial" na lista de opções.',
        },
        {
          title: 'Confirme a instalação',
          desc: 'Toque em "Instalar". Em poucos segundos, o ícone da Heiness Company aparecerá na sua tela inicial.',
        },
      ],
      directInstallBtn: 'Instalar agora neste dispositivo',
      gotIt: 'Entendi',
    },
  },
  en: {
    nav: {
      store: 'Store',
      betas: 'Betas',
      settings: 'Settings',
    },
    header: {
      installApp: 'Install App',
      installGuide: 'Install',
    },
    store: {
      featuredKicker: 'Featured launch',
      viewDetails: 'View details / Play',
      playNow: 'View details',
      searchPlaceholder: 'Search games, genres, or titles...',
      clearSearch: 'Clear search',
      catalogTitle: 'Heiness Catalog',
      gamesFound: (count) => (count === 1 ? '1 game available' : `${count} games available`),
      emptyTitle: 'No games found',
      emptySubtitle: 'Try another search term or switch back to all genres.',
      resetFilters: 'Reset filters',
      genres: {
        all: 'All',
        action: 'Action',
        adventure: 'Adventure',
        racing: 'Racing',
        strategy: 'Strategy',
        casual: 'Casual',
      },
    },
    detail: {
      gallery: 'Game gallery',
      about: 'About this game',
      highlights: 'Highlights',
      platforms: 'Platforms',
      size: 'Download size',
      age: 'Rating',
      players: 'Mode',
      downloadOrPlay: 'Download / Play',
      launchPreparing: 'Preparing access...',
      downloadStarted: 'Package ready! Access unlocked for your device.',
      share: 'Share',
      copiedLink: 'Link copied to clipboard',
      choosePlatform: 'Choose your platform to start',
      close: 'Close',
    },
    betas: {
      title: 'Beta Sign-ups',
      subtitle: 'Playtest upcoming Heiness Company releases before launch and send direct feedback to our studio.',
      registeredCount: (count) =>
        count === 0
          ? 'No active sign-ups'
          : count === 1
            ? '1 sign-up saved on this device'
            : `${count} sign-ups saved on this device`,
      statusOpen: 'Spots Open',
      statusLimited: 'Limited Spots',
      statusSoon: 'Coming Soon',
      registerBtn: 'Sign Up',
      notifyBtn: 'Notify Me',
      registeredBtn: 'Signed Up',
      testFocusLabel: 'Test focus',
      formTitle: 'Beta Program Registration',
      formSubtitle: 'Enter your details to receive your invite and build download link.',
      nameLabel: 'Full name',
      namePlaceholder: 'e.g. Alex Morgan',
      emailLabel: 'Email',
      emailPlaceholder: 'you@example.com',
      osLabel: 'Operating System',
      submitBtn: 'Confirm registration',
      cancelBtn: 'Cancel',
      nameError: 'Please enter your name.',
      emailError: 'Please enter a valid email address.',
      successTitle: 'Registration saved!',
      successSubtitle: 'Your spot is reserved. We will send access details as soon as the next test wave opens.',
      confirmationCodeLabel: 'Confirmation code',
      registeredForLabel: 'Registered for',
      doneBtn: 'Done',
      cancelRegistrationBtn: 'Cancel sign-up',
      alreadyRegisteredNote: 'You already have a saved registration for this beta.',
    },
    settings: {
      title: 'Settings',
      subtitle: 'Customize your Heiness Company Web App experience.',
      sectionAppearance: 'Appearance & Preferences',
      darkMode: 'Dark Mode',
      darkModeDesc: 'Enabled — refined low-light studio theme',
      lightModeDesc: 'Disabled — crisp high-contrast light theme',
      notifications: 'New game notifications',
      notificationsOn: 'Alerts active for launches and beta waves',
      notificationsOff: 'Get notified when new releases drop',
      notificationsToastOn: 'New game notifications enabled',
      notificationsToastOff: 'Notifications turned off',
      language: 'Language',
      sectionPwa: 'Web App (PWA)',
      installNow: 'Install to Home Screen',
      installNowDesc: 'Add the Heiness Company app to your device',
      installedLabel: 'App installed',
      installedDesc: 'Running in standalone app mode',
      howToInstall: 'How to install on Home Screen (Android & iOS)',
      howToInstallDesc: 'Step-by-step instructions for iPhone and Android',
      sectionAbout: 'About Heiness Company',
      aboutTitle: 'Heiness Company',
      aboutTagline: 'Independent cross-platform game studio.',
      aboutBody:
        'Heiness Company crafts original titles built for smooth performance, bold art direction, and memorable gameplay across smartphones, tablets, and desktops.',
      foundedLabel: 'Founded',
      locationLabel: 'Studio HQ',
      catalogLabel: 'Active titles',
      versionLabel: 'App version',
      offlineNotice: 'Offline mode — showing cached catalog data.',
    },
    installGuide: {
      title: 'Install to Home Screen',
      subtitle: 'Enjoy Heiness Company with a native icon, fullscreen view, and instant launch.',
      iosTab: 'iPhone / iPad (iOS)',
      androidTab: 'Android (Chrome)',
      iosSteps: [
        {
          title: 'Open in Safari',
          desc: 'Make sure you are viewing this Web App in Safari on your iPhone or iPad.',
        },
        {
          title: 'Tap the Share icon',
          desc: 'In Safari’s bottom toolbar, tap the Share button (square with an upward arrow).',
        },
        {
          title: 'Add to Home Screen',
          desc: 'Scroll down, tap "Add to Home Screen", and confirm by tapping "Add".',
        },
      ],
      androidSteps: [
        {
          title: 'Open Chrome menu',
          desc: 'Tap the three dots (⋮) in the upper-right corner of Google Chrome.',
        },
        {
          title: 'Tap "Install app"',
          desc: 'Select "Install app" or "Add to Home screen" from the menu.',
        },
        {
          title: 'Confirm installation',
          desc: 'Tap "Install". The Heiness Company icon will appear on your home screen right away.',
        },
      ],
      directInstallBtn: 'Install now on this device',
      gotIt: 'Got it',
    },
  },
  es: {
    nav: {
      store: 'Tienda',
      betas: 'Betas',
      settings: 'Ajustes',
    },
    header: {
      installApp: 'Instalar App',
      installGuide: 'Instalar',
    },
    store: {
      featuredKicker: 'Lanzamiento destacado',
      viewDetails: 'Ver detalles / Jugar',
      playNow: 'Ver detalles',
      searchPlaceholder: 'Buscar juegos, géneros o títulos...',
      clearSearch: 'Limpiar búsqueda',
      catalogTitle: 'Catálogo Heiness',
      gamesFound: (count) => (count === 1 ? '1 juego disponible' : `${count} juegos disponibles`),
      emptyTitle: 'No se encontraron juegos',
      emptySubtitle: 'Prueba con otro término o selecciona todos los géneros.',
      resetFilters: 'Restablecer filtros',
      genres: {
        all: 'Todos',
        action: 'Acción',
        adventure: 'Aventura',
        racing: 'Carreras',
        strategy: 'Estrategia',
        casual: 'Casual',
      },
    },
    detail: {
      gallery: 'Galería del juego',
      about: 'Acerca del juego',
      highlights: 'Características',
      platforms: 'Plataformas',
      size: 'Tamaño',
      age: 'Clasificación',
      players: 'Modo',
      downloadOrPlay: 'Descargar / Jugar',
      launchPreparing: 'Preparando acceso...',
      downloadStarted: '¡Paquete listo! Acceso habilitado para tu dispositivo.',
      share: 'Compartir',
      copiedLink: 'Enlace copiado al portapapeles',
      choosePlatform: 'Elige tu plataforma para comenzar',
      close: 'Cerrar',
    },
    betas: {
      title: 'Inscripciones Betas',
      subtitle: 'Prueba los próximos títulos de Heiness Company antes de su lanzamiento oficial y comparte tu opinión.',
      registeredCount: (count) =>
        count === 0
          ? 'Sin inscripciones activas'
          : count === 1
            ? '1 inscripción guardada en este dispositivo'
            : `${count} inscripciones guardadas en este dispositivo`,
      statusOpen: 'Plazas Abiertas',
      statusLimited: 'Últimas Plazas',
      statusSoon: 'Próximamente',
      registerBtn: 'Inscribirse',
      notifyBtn: 'Avísame',
      registeredBtn: 'Inscrito',
      testFocusLabel: 'Enfoque de prueba',
      formTitle: 'Registro en Prueba Beta',
      formSubtitle: 'Completa tus datos para recibir la invitación y el enlace de descarga.',
      nameLabel: 'Nombre completo',
      namePlaceholder: 'Ej: Sofía Ramírez',
      emailLabel: 'Correo electrónico',
      emailPlaceholder: 'tu@ejemplo.com',
      osLabel: 'Sistema Operativo',
      submitBtn: 'Confirmar inscripción',
      cancelBtn: 'Cancelar',
      nameError: 'Ingresa tu nombre para continuar.',
      emailError: 'Ingresa un correo electrónico válido.',
      successTitle: '¡Inscripción guardada!',
      successSubtitle: 'Tu plaza quedó registrada. Te enviaremos los detalles cuando abra la próxima oleada.',
      confirmationCodeLabel: 'Código de registro',
      registeredForLabel: 'Registrado para',
      doneBtn: 'Listo',
      cancelRegistrationBtn: 'Cancelar registro',
      alreadyRegisteredNote: 'Ya tienes una inscripción guardada para esta beta.',
    },
    settings: {
      title: 'Ajustes',
      subtitle: 'Personaliza tu experiencia en la App Web de Heiness Company.',
      sectionAppearance: 'Apariencia y Preferencias',
      darkMode: 'Modo Oscuro',
      darkModeDesc: 'Activado — estilo ideal para poca luz',
      lightModeDesc: 'Desactivado — tema claro de alto contraste',
      notifications: 'Notificaciones de nuevos juegos',
      notificationsOn: 'Alertas activadas para lanzamientos y betas',
      notificationsOff: 'Recibe avisos cuando lleguen nuevos títulos',
      notificationsToastOn: 'Notificaciones de nuevos juegos activadas',
      notificationsToastOff: 'Notificaciones desactivadas',
      language: 'Idioma',
      sectionPwa: 'Aplicación Web (PWA)',
      installNow: 'Instalar en pantalla de inicio',
      installNowDesc: 'Añade la app de Heiness Company a tu dispositivo',
      installedLabel: 'App instalada',
      installedDesc: 'Ejecutándose en modo aplicación independiente',
      howToInstall: 'Cómo instalar en pantalla de inicio (Android e iOS)',
      howToInstallDesc: 'Guía paso a paso para iPhone y Android',
      sectionAbout: 'Acerca de Heiness Company',
      aboutTitle: 'Heiness Company',
      aboutTagline: 'Estudio independiente de videojuegos multiplataforma.',
      aboutBody:
        'Heiness Company diseña videojuegos originales con rendimiento fluido, dirección de arte cuidada y jugabilidad memorable en móviles, tabletas y PC.',
      foundedLabel: 'Fundación',
      locationLabel: 'Sede',
      catalogLabel: 'Títulos activos',
      versionLabel: 'Versión de la App',
      offlineNotice: 'Modo sin conexión — mostrando catálogo guardado.',
    },
    installGuide: {
      title: 'Instalar en Pantalla de Inicio',
      subtitle: 'Usa Heiness Company con icono propio, pantalla completa y carga rápida.',
      iosTab: 'iPhone / iPad (iOS)',
      androidTab: 'Android (Chrome)',
      iosSteps: [
        {
          title: 'Abre en Safari',
          desc: 'Asegúrate de abrir esta App Web desde el navegador Safari en tu iPhone o iPad.',
        },
        {
          title: 'Toca Compartir',
          desc: 'En la barra inferior de Safari, pulsa el icono de compartir (cuadrado con flecha hacia arriba).',
        },
        {
          title: 'Añadir a pantalla de inicio',
          desc: 'Desliza hacia abajo, pulsa "Añadir a pantalla de inicio" y confirma con "Añadir".',
        },
      ],
      androidSteps: [
        {
          title: 'Abre el menú de Chrome',
          desc: 'Toca los tres puntos (⋮) en la esquina superior derecha de Google Chrome.',
        },
        {
          title: 'Pulsa "Instalar aplicación"',
          desc: 'Selecciona "Instalar aplicación" o "Añadir a pantalla de inicio" en el menú.',
        },
        {
          title: 'Confirma la instalación',
          desc: 'Pulsa "Instalar". El icono de Heiness Company aparecerá en tu pantalla de inicio.',
        },
      ],
      directInstallBtn: 'Instalar ahora en este dispositivo',
      gotIt: 'Entendido',
    },
  },
};
