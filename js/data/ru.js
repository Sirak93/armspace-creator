// Page content, Russian. Same structure as en.js.
const DATA_RU = {
  title: "Сирак Григорян — создатель armspace",
  // Search results and link previews.
  metaDescription: "Кто создаёт armspace: приложения, которые помогают в работе, и игры для удовольствия. Armlytic, Armstock, TarBar.",

  ui: {
    projectsNote: "Мои личные проекты — от начала до конца",
    open: "открыть",
    statusLabel: "статус",
    usedByLabel: "пользователи",
    city: "Ереван",
    notFound: { message: "Такой страницы нет, а armspace — есть.", back: "Вернуться на главную" },
    boot: [
      "Монтирование /ideas",
      "Загрузка проектов: armlytic, tarbar, armstock",
      "Запуск games.service",
      "Запуск sirak.service",
    ],
    shell: {
      title: "bash — интерактивный режим",
      openProject: "откройте проект:",
      try: "попробуйте:",
      hint: "Введите `help` и нажмите Enter.",
      helpHeader: "Доступные команды:",
      commands: {
        help: "показать этот список",
        whoami: "обо мне",
        story: "зачем нужен armspace",
        projects: "мои проекты",
        next: "что будет дальше",
        neofetch: "armspace вкратце",
        contact: "как со мной связаться",
        lang: "lang hy | ru | en: сменить язык",
        theme: "theme github | darcula | dracula | light | matrix",
        clear: "очистить экран",
        sudo: "открыть проект: play tarbar | use armlytic | review armlytic | visit armspace",
      },
      notFound: "команда не найдена: {cmd}. Введите `help`.",
      langDone: "язык: {lang}",
      langUsage: "использование: lang hy | ru | en",
      themeDone: "тема: {theme}",
      themeUsage: "использование: theme github | darcula | dracula | light | matrix",
      sudoPassword: "[sudo] пароль для guest:",
      sudoGranted: "Доступ разрешён. Открываю {name}…",
      sudoDenied: "guest не входит в список sudoers. Об этом инциденте будет сообщено.",
      rmrf: "Хорошая попытка. Эта страница только для чтения.",
      exit: "Выхода нет. Зато есть игра: `sudo play tarbar`",
      contactTitle: "Контакты:",
    },
    sections: {
      summary: "Обо мне",
      story: "История",
      projects: "Проекты",
      next: "Что дальше",
      about: "armspace вкратце",
    },
    // Shown while `story` or `next` below has no items.
    empty: {
      story: "История ещё не написана. Скоро появится здесь.",
      next: "Список пока пуст. Скоро появится здесь.",
    },
  },

  name: "Сирак Григорян",
  role: "Создатель armspace",
  location: "Ереван, Армения",
  summary: "Привет, я Сирак. armspace — это место, где мои идеи становятся реальными: приложения, которые помогают в работе, и игры для удовольствия.",

  // Paragraphs of the story.
  story: [
    "armspace начался с простого желания — создавать приложения и игры, которые действительно нужны людям.",
    "Я изучал физику и математику, потом перешёл в программирование. Больше всего люблю момент, когда идея становится реальной и люди начинают ею пользоваться.",
    "Так появились Armlytic, Armstock и TarBar: один помогает слышать клиентов и улучшать бизнес, другой — вести складской учёт, а третий — просто приятная игра.",
    "armspace — это место, где всё это собрано и где появятся мои следующие идеи.",
  ],

  projects: [
    {
      name: "Armspace",
      url: "https://armspace.am",
      logo: "/images/projects/armspace.svg",
      links: [],
      status: "активен",
      usedBy: null,
      description: "Дом приложений и игр из Армении: Armlytic, TarBar и Armstock в одном месте.",
    },
    {
      name: "Armlytic",
      url: "https://armlytic.am",
      logo: "/images/projects/armlytic.svg",
      links: [],
      status: "активен",
      usedBy: "реальные клиенты",
      description: "Опросы для бизнеса: компания создаёт опрос на трёх языках, делится им по ссылке, QR-коду, email или в соцсетях и видит результаты в реальном времени.",
    },
    {
      name: "TarBar",
      url: "https://tarbar.armspace.am",
      logo: "/images/projects/tarbar.svg",
      links: [{ label: "Играть в Telegram", url: "https://t.me/TarBarBot/tarbar" }],
      status: "активен",
      usedBy: "реальные игроки",
      description: "Словесная игра на трёх языках. Играть можно в браузере или прямо в Telegram.",
    },
    {
      name: "Armstock",
      url: "https://stock.armspace.am",
      logo: "/images/projects/armstock.svg",
      links: [],
      status: "активен",
      usedBy: "реальные клиенты",
      description: "Складской учёт для бизнеса: что пришло, что списано и что осталось. Ещё считает, сколько продуктов нужно по рецепту на любое количество человек.",
    },
  ],

  // Lines of the "coming next" list.
  next: [
    "Бесплатные онлайн-инструменты",
    "Новые игры",
    "Новые приложения, о которых пока рано говорить",
  ],

  // Rows of the neofetch card.
  about: [
    { label: "Создатель", value: "Сирак Григорян" },
    { label: "Город", value: "Ереван" },
    { label: "Приложения", value: "Armlytic, Armstock" },
    { label: "Игры", value: "TarBar" },
    { label: "Языки", value: "армянский, русский, английский" },
  ],
};
