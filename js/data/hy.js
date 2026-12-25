// Page content, Armenian. Same structure as en.js. Rules: documents/ARMENIAN_RULES.md.
const DATA_HY = {
  title: "Սիրակ Գրիգորյան — armspace-ի ստեղծողը",
  // Search results and link previews.
  metaDescription: "Ով է ստեղծում armspace-ը․ հավելվածներ, որոնք օգնում են աշխատանքում, և խաղեր՝ հաճույքի համար։ Armlytic, Armstock, TarBar։",

  ui: {
    projectsNote: "Իմ անձնական նախագծերը՝ սկզբից մինչև վերջ",
    open: "բացել",
    statusLabel: "կարգավիճակ",
    usedByLabel: "օգտատերեր",
    city: "Երևան",
    notFound: { message: "Այս էջը գոյություն չունի, բայց armspace-ը կա։", back: "Վերադառնալ գլխավոր էջ" },
    boot: [
      "Միացվում է /ideas",
      "Բեռնվում են նախագծերը՝ armlytic, tarbar, armstock",
      "Գործարկվում է games.service",
      "Գործարկվում է sirak.service",
    ],
    shell: {
      title: "bash — ինտերակտիվ",
      openProject: "բացեք նախագիծ՝",
      try: "փորձեք՝",
      hint: "Գրեք `help` և սեղմեք Enter։",
      helpHeader: "Հասանելի հրամաններ՝",
      commands: {
        help: "ցույց տալ այս ցանկը",
        whoami: "իմ մասին",
        story: "ինչու է ստեղծվել armspace-ը",
        projects: "իմ նախագծերը",
        next: "ինչ է սպասվում",
        neofetch: "armspace-ը՝ համառոտ",
        contact: "ինչպես կապվել ինձ հետ",
        lang: "lang hy | ru | en՝ փոխել լեզուն",
        theme: "theme github | darcula | dracula | light | matrix",
        clear: "մաքրել էկրանը",
        sudo: "բացել նախագիծ՝ play tarbar | use armlytic | review armlytic | visit armspace",
      },
      notFound: "հրամանը չի գտնվել՝ {cmd}։ Գրեք `help`։",
      langDone: "լեզու՝ {lang}",
      langUsage: "օգտագործում՝ lang hy | ru | en",
      themeDone: "թեմա՝ {theme}",
      themeUsage: "օգտագործում՝ theme github | darcula | dracula | light | matrix",
      sudoPassword: "[sudo] գաղտնաբառ guest-ի համար՝",
      sudoGranted: "Թույլտվությունը տրված է։ Բացում եմ {name}-ը…",
      sudoDenied: "guest-ը sudoers ցանկում չէ։ Այս միջադեպի մասին կզեկուցվի։",
      rmrf: "Լավ փորձ էր։ Այս էջը միայն կարդալու համար է։",
      exit: "Ելք չկա։ Բայց խաղ կա՝ `sudo play tarbar`",
      contactTitle: "Կոնտակտներ՝",
    },
    sections: {
      summary: "Իմ մասին",
      story: "Պատմություն",
      projects: "Նախագծեր",
      next: "Ինչ է սպասվում",
      about: "armspace-ը՝ համառոտ",
    },
    // Shown while `story` or `next` below has no items.
    empty: {
      story: "Պատմությունը դեռ գրված չէ։ Շուտով կլինի այստեղ։",
      next: "Ցանկը դեռ դատարկ է։ Շուտով կլինի այստեղ։",
    },
  },

  name: "Սիրակ Գրիգորյան",
  role: "armspace-ի ստեղծողը",
  location: "Երևան, Հայաստան",
  summary: "Բարև, ես Սիրակն եմ։ armspace-ն այն տեղն է, որտեղ իմ գաղափարները դառնում են իրական․ հավելվածներ, որոնք օգնում են աշխատանքում, և խաղեր՝ հաճույքի համար։",

  // Paragraphs of the story.
  story: [
    "armspace-ը սկսվեց մի պարզ ցանկությունից՝ ստեղծել հավելվածներ և խաղեր, որոնք մարդկանց իսկապես պետք են։",
    "Սովորել եմ ֆիզիկա և մաթեմատիկա, հետո անցել եմ ծրագրավորման։ Ամենից շատ սիրում եմ այն պահը, երբ գաղափարը դառնում է իրական և մարդիկ սկսում են օգտվել դրանից։",
    "Այդպես ստեղծվեցին Armlytic-ը, Armstock-ը և TarBar-ը․ մեկն օգնում է լսել հաճախորդներին և կատարելագործել բիզնեսը, մյուսը՝ վարել պահեստի հաշվառումը, իսկ երրորդը պարզապես հաճելի խաղ է։",
    "armspace-ն այն տեղն է, որտեղ այս ամենը հավաքված է, և որտեղ կհայտնվեն իմ հաջորդ գաղափարները։",
  ],

  projects: [
    {
      name: "Armspace",
      url: "https://armspace.am",
      logo: "/images/projects/armspace.svg",
      links: [],
      status: "ակտիվ",
      usedBy: null,
      description: "Հավելվածների և խաղերի տուն Հայաստանից․ Armlytic-ը, TarBar-ը և Armstock-ը՝ մեկ տեղում։",
    },
    {
      name: "Armlytic",
      url: "https://armlytic.am",
      logo: "/images/projects/armlytic.svg",
      links: [],
      status: "ակտիվ",
      usedBy: "իրական հաճախորդներ",
      description: "Հարցումներ բիզնեսի համար․ ընկերությունը ստեղծում է հարցում երեք լեզվով, տարածում հղումով, QR կոդով, էլ․ փոստով կամ սոցցանցերում և տեսնում արդյունքներն իրական ժամանակում։",
    },
    {
      name: "TarBar",
      url: "https://tarbar.armspace.am",
      logo: "/images/projects/tarbar.svg",
      links: [{ label: "Խաղալ Telegram-ում", url: "https://t.me/TarBarBot/tarbar" }],
      status: "ակտիվ",
      usedBy: "իրական խաղացողներ",
      description: "Բառային խաղ երեք լեզվով։ Կարող եք խաղալ բրաուզերում կամ հենց Telegram-ում։",
    },
    {
      name: "Armstock",
      url: "https://stock.armspace.am",
      logo: "/images/projects/armstock.svg",
      links: [],
      status: "ակտիվ",
      usedBy: "իրական հաճախորդներ",
      description: "Պահեստի հաշվառում բիզնեսի համար․ ինչ է ստացվել, ինչ է դուրս գրվել և ինչ է մնացել։ Նաև հաշվում է, թե բաղադրատոմսի համար ինչքան մթերք է պետք՝ ըստ մարդկանց քանակի։",
    },
  ],

  // Lines of the "coming next" list.
  next: [
    "Անվճար առցանց գործիքներ",
    "Նոր խաղեր",
    "Նոր հավելվածներ, որոնց մասին դեռ վաղ է խոսել",
  ],

  // Rows of the neofetch card.
  about: [
    { label: "Ստեղծող", value: "Սիրակ Գրիգորյան" },
    { label: "Քաղաք", value: "Երևան" },
    { label: "Հավելվածներ", value: "Armlytic, Armstock" },
    { label: "Խաղեր", value: "TarBar" },
    { label: "Լեզուներ", value: "հայերեն, ռուսերեն, անգլերեն" },
  ],
};
