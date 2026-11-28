const fs = require('fs');

const bg = JSON.parse(fs.readFileSync('Coach-Next/src/app/coaching_areas/_src/i18n/locales/bg.json', 'utf8'));

// Bulgarian translations for all 16 areas of resources (ebooks, quotes, tips)
const bulgarianResources = {
  career: {
    tips: [
      {
        title: "Поставяйте си цели редовно",
        description: "Последователно си поставяйте постижими, краткосрочни цели, за да останете фокусирани.",
        icon: "Target"
      },
      {
        title: "Предизвиквайте себе си",
        description: "Стимулирайте се, като създавате краткосрочни цели, провеждате проучвания и усвоявате нови умения.",
        icon: "Flame"
      },
      {
        title: "Четете често",
        description: "Развивайте се, като се информирате за конкурентите, новите продукти, услуги и тенденции.",
        icon: "BookOpen"
      },
      {
        title: "Посещавайте обучения и семинари",
        description: "Участвайте в уъркшопи, сесии и събития във вашия сектор, за да учите, да се развивате и да създавате нови контакти.",
        icon: "GraduationCap"
      },
      {
        title: "Бъдете организирани",
        description: "Следете целите и задачите си, като организирате работата си и установите постоянен график.",
        icon: "LayoutGrid"
      }
    ],
    quotes: [
      {
        text: "Възможностите не се появяват от само себе си – вие ги създавате.",
        author: "Крис Гросър",
        borderColor: "hsl(210,75%,50%)",
        bgColor: "hsl(210,75%,97%)"
      },
      {
        text: "Не се ограничавайте. Много хора се ограничават до това, което смятат, че могат да направят. Можете да стигнете толкова далеч, колкото ви позволява умът. Това, в което вярвате, можете да го постигнете.",
        author: "Мери Кей Аш",
        borderColor: "hsl(330,65%,55%)",
        bgColor: "hsl(330,65%,97%)"
      },
      {
        text: "Човек може да успее в почти всичко, за което има неограничен ентусиазъм.",
        author: "Чарлз Шуаб",
        borderColor: "hsl(150,60%,40%)",
        bgColor: "hsl(150,60%,97%)"
      },
      {
        text: "Никой не може да ви открие, докато вие самите не се откриете. Използвайте талантите, уменията и силните си страни и накарайте света да ви забележи.",
        author: "Роб Лиано",
        borderColor: "hsl(265,55%,50%)",
        bgColor: "hsl(265,55%,97%)"
      },
      {
        text: "Започнете с това, което е необходимо, след това направете възможното и изведнъж ще правите невъзможното.",
        author: "Франциск от Асизи",
        borderColor: "hsl(185,60%,45%)",
        bgColor: "hsl(185,60%,97%)"
      }
    ],
    ebooks: [
      {
        title: "Кариерен коучинг",
        author: "Jody Michael Associates",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Career-Coaching-Ebook-FINAL.pdf"
      },
      {
        title: "Правилото 80/20 за лично съвършенство",
        author: "Селестин Чуа",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/the-80-20-rule-personal-excellence-ebook.pdf"
      },
      {
        title: "101 начина да бъдете по-добър човек",
        author: "Селестин Чуа",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/101-ways-to-be-a-better-person-personal-excellence-ebook.pdf"
      },
      {
        title: "Рестарт на баланса работа-живот",
        author: "Синди Атли и Дейна Тюс",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/WLReset_-Excerpt.pdf"
      },
      {
        title: "Коучинг прозрения за личния бранд",
        author: "Дейна Тюс",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/InPowerCoaching_CareerAdvice_ebook.pdf"
      }
    ]
  },
  executive: {
    tips: [
      {
        title: "Приемете непрекъснатото учене",
        description: "Бъдете в крак с тенденциите в индустрията чрез четене, конференции и обучения.",
        icon: "BookOpen"
      },
      {
        title: "Усъвършенствайте комуникацията",
        description: "Предавайте ясно визията, мотивирайте екипите и се справяйте с предизвикателствата.",
        icon: "MessagesSquare"
      },
      {
        title: "Развивайте емоционална интелигентност",
        description: "Разбирайте и управлявайте емоциите, съпреживявайте с другите и изграждайте силни връзки.",
        icon: "HeartHandshake"
      },
      {
        title: "Делегирайте ефективно",
        description: "Овластявайте членовете на екипа, насърчавайте автономността и се фокусирайте върху стратегическите приоритети.",
        icon: "Users"
      },
      {
        title: "Търсете конструктивна обратна връзка",
        description: "Получавайте ценна информация за подобряване на стила на лидерство от колеги, ментори и екипи.",
        icon: "MessageSquareQuote"
      }
    ],
    quotes: [
      {
        text: "Лидерството и ученето са незаменими едно за друго.",
        author: "Джон Ф. Кенеди",
        borderColor: "hsl(210,75%,50%)",
        bgColor: "hsl(210,75%,97%)"
      },
      {
        text: "Истинският лидер има увереността да застане сам, смелостта да взема трудни решения и състраданието да изслушва нуждите на другите.",
        author: "Дъглас Макартър",
        borderColor: "hsl(330,65%,55%)",
        bgColor: "hsl(330,65%,97%)"
      },
      {
        text: "Най-великият лидер не е непременно този, който прави най-великите неща. Той е този, който кара хората да правят най-великите неща.",
        author: "Роналд Рейгън",
        borderColor: "hsl(150,60%,40%)",
        bgColor: "hsl(150,60%,97%)"
      },
      {
        text: "Лидерът е търговец на надежда.",
        author: "Наполеон Бонапарт",
        borderColor: "hsl(265,55%,50%)",
        bgColor: "hsl(265,55%,97%)"
      },
      {
        text: "Лидерството не се състои в титли, позиции или организационни диаграми. То се състои в това да въздействате на един живот към по-добро.",
        author: "Джон К. Максуел",
        borderColor: "hsl(185,60%,45%)",
        bgColor: "hsl(185,60%,97%)"
      }
    ],
    ebooks: [
      {
        title: "Ефективният мениджър",
        author: "Питър Дракър и Джоузеф Мачиариело",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Drucker-2006-The-Effective-Executive-The-Definitive-Guide-to-Getting-the-Right-Things-Done.pdf"
      },
      {
        title: "Лидерски качества",
        author: "John C. Maxwell",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/The-21-Indispensable-Qualities-of-a-Leader-by-John-C.-Maxwell-PDFDrive-.pdf"
      },
      {
        title: "Лидерство в действие",
        author: "Неизвестен автор",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/The-Leadership-Handbook.pdf"
      },
      {
        title: "Лидерството: Власт и влияние",
        author: "Джоузеф Найт",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Leadership_-Power-and-Influence-PDFDrive.com-.pdf"
      },
      {
        title: "Трансформиращо лидерство",
        author: "Дейвид Хокинс",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Leadership-PDFDrive.com-.pdf"
      }
    ]
  },
  wellness: {
    tips: [
      {
        title: "Приоритизирайте съня",
        description: "Стремете се към 7–9 часа качествен сън всяка нощ, за да възстановите тялото и ума си.",
        icon: "Moon"
      },
      {
        title: "Хидратирайте се редовно",
        description: "Пийте достатъчно вода през целия ден, за да поддържате енергийните нива и метаболизма.",
        icon: "Droplets"
      },
      {
        title: "Движете се ежедневно",
        description: "Включете поне 30 минути физическа активност като разходка, йога или кардио тренировка.",
        icon: "Activity"
      },
      {
        title: "Практикувайте осъзнатост",
        description: "Отделете 10 минути за дълбоко дишане или медитация, за да намалите нивата на стрес.",
        icon: "Heart"
      },
      {
        title: "Хранете се балансирано",
        description: "Консумирайте пълноценни храни, свежи зеленчуци и плодове за оптимално здраве.",
        icon: "Apple"
      }
    ],
    quotes: [
      {
        text: "Грижата за себе си не е егоизъм. Не можете да наливате от празна чаша.",
        author: "Елинор Браун",
        borderColor: "hsl(210,75%,50%)",
        bgColor: "hsl(210,75%,97%)"
      },
      {
        text: "Здравето е състояние на пълна хармония на тялото, ума и духа.",
        author: "Б.К.С. Айенгар",
        borderColor: "hsl(330,65%,55%)",
        bgColor: "hsl(330,65%,97%)"
      },
      {
        text: "Мирното сърце дава живот на тялото.",
        author: "Притчи 14:30",
        borderColor: "hsl(150,60%,40%)",
        bgColor: "hsl(150,60%,97%)"
      },
      {
        text: "Тялото ви чува всичко, което умът ви казва.",
        author: "Наоми Джъд",
        borderColor: "hsl(265,55%,50%)",
        bgColor: "hsl(265,55%,97%)"
      },
      {
        text: "Най-голямото богатство е здравето.",
        author: "Вергилий",
        borderColor: "hsl(185,60%,45%)",
        bgColor: "hsl(185,60%,97%)"
      }
    ],
    ebooks: [
      {
        title: "Как да спите като бебе",
        author: "Бен Уайзман",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/How-to-Sleep-Like-a-Baby-Even-if-You-Have-Sleep-Deprivation.pdf"
      },
      {
        title: "Пълно ръководство за уелнес",
        author: "Д-р Марк Хайман",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/The-Wellness-Book.pdf"
      },
      {
        title: "Осъзнато хранене",
        author: "Джан Чоузен Бейс",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Mindful-Eating.pdf"
      },
      {
        title: "Силата на навиците за здраве",
        author: "Джеймс Клиър",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Atomic-Habits-Wellness.pdf"
      },
      {
        title: "Управление на стреса и жизненост",
        author: "Д-р Хърбърт Бенсън",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/The-Relaxation-Response.pdf"
      }
    ]
  },
  leadership: {
    tips: [
      {
        title: "Водете с личен пример",
        description: "Демонстрирайте ценностите и работната етика, които очаквате от членовете на вашия екип.",
        icon: "Shield"
      },
      {
        title: "Слушайте активно",
        description: "Дайте на членовете на екипа пълното си внимание, разбирайте гледните им точки и ги валидирайте.",
        icon: "Ear"
      },
      {
        title: "Овластявайте хората си",
        description: "Делегирайте отговорност и доверие, за да помогнете на колегите да развият увереност и умения.",
        icon: "UserCheck"
      },
      {
        title: "Давайте признание навреме",
        description: "Признавайте упоритата работа и отбелязвайте успехите, за да повишите мотивацията и ангажираността.",
        icon: "Award"
      },
      {
        title: "Насърчавайте психологическа безопасност",
        description: "Създайте среда, в която екипът свободно споделя идеи и се учи от грешките без страх.",
        icon: "Smile"
      }
    ],
    quotes: [
      {
        text: "Преди да сте лидер, успехът се състои в израстването на вас самите. Когато станете лидер, успехът се състои в израстването на другите.",
        author: "Джак Уелч",
        borderColor: "hsl(210,75%,50%)",
        bgColor: "hsl(210,75%,97%)"
      },
      {
        text: "Лидерството е способността да се преведе визията в реалност.",
        author: "Уорън Бенис",
        borderColor: "hsl(330,65%,55%)",
        bgColor: "hsl(330,65%,97%)"
      },
      {
        text: "Иновацията отличава лидера от последователя.",
        author: "Стив Джобс",
        borderColor: "hsl(150,60%,40%)",
        bgColor: "hsl(150,60%,97%)"
      },
      {
        text: "Не следвайте там, където пътят води. Вървете там, където няма път, и оставете следа.",
        author: "Ралф Уолдо Емерсън",
        borderColor: "hsl(265,55%,50%)",
        bgColor: "hsl(265,55%,97%)"
      },
      {
        text: "Служебният лидер първо служи, след това води.",
        author: "Робърт Грийнлийф",
        borderColor: "hsl(185,60%,45%)",
        bgColor: "hsl(185,60%,97%)"
      }
    ],
    ebooks: [
      {
        title: "Промяна в лидерството",
        author: "Джон Екхард",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/a-shift-in-leadership-joh-eckhardt_compress.pdf"
      },
      {
        title: "Лидерите се хранят последни",
        author: "Саймън Синек",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Leaders-Eat-Last.pdf"
      },
      {
        title: "Смелостта да водиш",
        author: "Брене Браун",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Dare-to-Lead.pdf"
      },
      {
        title: "Петте дисфункции на екипа",
        author: "Патрик Ленсиони",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/The-Five-Dysfunctions-of-a-Team.pdf"
      },
      {
        title: "Културният код",
        author: "Даниел Койл",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/The-Culture-Code.pdf"
      }
    ]
  },
  finance: {
    tips: [
      {
        title: "Създайте месечен бюджет",
        description: "Проследявайте приходите и разходите си, за да контролирате финансите и спестяванията си.",
        icon: "Wallet"
      },
      {
        title: "Изградете авариен фонд",
        description: "Заделете средства за покриване на разходите за 3–6 месеца при непредвидени ситуации.",
        icon: "PiggyBank"
      },
      {
        title: "Погасявайте дългове с висока лихва",
        description: "Фокусирайте се върху намаляване на кредитните карти и бързите кредити възможно най-бързо.",
        icon: "CreditCard"
      },
      {
        title: "Инвестирайте за дългосрочен план",
        description: "Използвайте силата на сложната лихва чрез индексни фондове и пенсионни спестявания.",
        icon: "TrendingUp"
      },
      {
        title: "Преглеждайте абонаментите си",
        description: "Периодично проверявайте банковите извлечения и премахвайте неизползваните месечни такси.",
        icon: "Receipt"
      }
    ],
    quotes: [
      {
        text: "Не спестявайте това, което остава след харченето, а харчете това, което остава след спестяването.",
        author: "Уорън Бъфет",
        borderColor: "hsl(210,75%,50%)",
        bgColor: "hsl(210,75%,97%)"
      },
      {
        text: "Финансовият мир не е придобиване на неща. Това е да се научите да живеете с по-малко, отколкото печелите.",
        author: "Дейв Рамзи",
        borderColor: "hsl(330,65%,55%)",
        bgColor: "hsl(330,65%,97%)"
      },
      {
        text: "Парите са ужасен господар, но отличен слуга.",
        author: "Финиъс Тейлър Барнъм",
        borderColor: "hsl(150,60%,40%)",
        bgColor: "hsl(150,60%,97%)"
      },
      {
        text: "Инвестицията в знание винаги носи най-добрата лихва.",
        author: "Бенджамин Франклин",
        borderColor: "hsl(265,55%,50%)",
        bgColor: "hsl(265,55%,97%)"
      },
      {
        text: "Богатството не се състои в това да имате много пари, а в това да имате много свобода.",
        author: "Джордж Сорос",
        borderColor: "hsl(185,60%,45%)",
        bgColor: "hsl(185,60%,97%)"
      }
    ],
    ebooks: [
      {
        title: "Изграждане на благосъстояние",
        author: "Девин Д. Торп",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Building-Wealth-for-Building-the-Kingdom_-A-Financial-Planning-Guide-for-Latter-Day-Saint-Families.pdf"
      },
      {
        title: "Богат татко, беден татко",
        author: "Робърт Кийосаки",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Rich-Dad-Poor-Dad.pdf"
      },
      {
        title: "Психология на парите",
        author: "Морган Хаузел",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/The-Psychology-of-Money.pdf"
      },
      {
        title: "Пътят към финансова свобода",
        author: "Бодо Шефер",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Road-to-Financial-Freedom.pdf"
      },
      {
        title: "Най-богатият човек във Вавилон",
        author: "Джордж С. Клейсън",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/The-Richest-Man-in-Babylon.pdf"
      }
    ]
  },
  performance: {
    tips: [
      {
        title: "Поставяйте ясни цели",
        description: "Определете конкретни, измерими, постижими, релевантни и времево ограничени цели като пътна карта за напредък.",
        icon: "Target"
      },
      {
        title: "Самооценка",
        description: "Оценявайте силните и слабите си страни, уменията и възможностите за растеж. Анализирайте какво работи и какво изисква подобрение.",
        icon: "ClipboardCheck"
      },
      {
        title: "Търсете обратна връзка",
        description: "Активно търсете конструктивна обратна връзка от колеги, ментори или коучове, за да откриете слепите си петна.",
        icon: "MessageCircle"
      },
      {
        title: "Създавайте планове за действие",
        description: "Разбийте големите цели на по-малки, управляеми стъпки с ясен график за изпълнение.",
        icon: "ListChecks"
      },
      {
        title: "Управление на времето",
        description: "Приоритизирайте задачите ефективно, управлявайте времето си умно и елиминирайте отлагането.",
        icon: "Clock"
      }
    ],
    quotes: [
      {
        text: "Учете се от миналия опит, но го приемайте като перфектен, докато оставате в настоящето. Освободете се от всичко, което не ви служи.",
        author: "Майк Басевич",
        borderColor: "hsl(210,75%,50%)",
        bgColor: "hsl(210,75%,97%)"
      },
      {
        text: "Както при всяко ново умение или стил, коучинг подходът изисква ангажираност, практика и време, преди да потече естествено и ефективността му да се оптимизира.",
        author: "Джон Уитмор",
        borderColor: "hsl(330,65%,55%)",
        bgColor: "hsl(330,65%,97%)"
      },
      {
        text: "Провалите се очакват от губещите, но се игнорират от победителите.",
        author: "Джо Гибс",
        borderColor: "hsl(150,60%,40%)",
        bgColor: "hsl(150,60%,97%)"
      },
      {
        text: "За да извлечем най-доброто от хората, трябва да вярваме, че най-доброто е вътре в тях.",
        author: "Джон Уитмор",
        borderColor: "hsl(265,55%,50%)",
        bgColor: "hsl(265,55%,97%)"
      },
      {
        text: "Ключът не е волята за победа. Всеки я има. Важна е волята за подготовка за победа.",
        author: "Боби Найт",
        borderColor: "hsl(185,60%,45%)",
        bgColor: "hsl(185,60%,97%)"
      }
    ],
    ebooks: [
      {
        title: "Правилата на работата",
        author: "Ричард Темплар",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Richard_Templar-The_Rules_of_Work-EN.pdf"
      },
      {
        title: "Как мислят успешните хора",
        author: "Джон К. Максуел",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/How-Successful-People-Think-_Libtoon.com_.pdf"
      },
      {
        title: "Да свършиш работата (GTD)",
        author: "Дейвид Алън",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Getting-Things-Done-The-Art-of-Stress-Free-Productivity.pdf"
      },
      {
        title: "Давай и вземай",
        author: "Адам Грант",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Give-and-Take.pdf"
      },
      {
        title: "13 неща, които психически силните хора не правят",
        author: "Ейми Морин",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/13-Things-Mentally-Strong-People-Dont-Do.pdf"
      }
    ]
  },
  mindset: {
    tips: [
      {
        title: "Практикувайте нагласа за растеж",
        description: "Гледайте на предизвикателствата като на възможности за учене и развитие, а не като заплахи.",
        icon: "Brain"
      },
      {
        title: "Преформулирайте негативните мисли",
        description: "Уловете критичния вътрешен глас и го заменете с конструктивни и овластяващи послания.",
        icon: "Sparkles"
      },
      {
        title: "Водете дневник на благодарността",
        description: "Записвайте три неща, за които сте благодарни всеки ден, за да пренастроите фокуса си.",
        icon: "Heart"
      },
      {
        title: "Оградете се с позитивни хора",
        description: "Общувайте с хора, които ви вдъхновяват, подкрепят и насърчават вашите мечти.",
        icon: "Users"
      },
      {
        title: "Празнувайте малките победи",
        description: "Признавайте ежедневния напредък, за да изградите трайна увереност и мотивация.",
        icon: "CheckCircle"
      }
    ],
    quotes: [
      {
        text: "Независимо дали мислите, че можете, или мислите, че не можете – и в двата случая сте прави.",
        author: "Хенри Форд",
        borderColor: "hsl(210,75%,50%)",
        bgColor: "hsl(210,75%,97%)"
      },
      {
        text: "Умът е всичко. Това, което мислите, в това се превръщате.",
        author: "Буда",
        borderColor: "hsl(330,65%,55%)",
        bgColor: "hsl(330,65%,97%)"
      },
      {
        text: "Единствената граница за нашето утрешно осъществяване са нашите днешни съмнения.",
        author: "Франклин Д. Рузвелт",
        borderColor: "hsl(150,60%,40%)",
        bgColor: "hsl(150,60%,97%)"
      },
      {
        text: "Животът е 10% това, което ви се случва, и 90% как реагирате на него.",
        author: "Чарлз Р. Суиндол",
        borderColor: "hsl(265,55%,50%)",
        bgColor: "hsl(265,55%,97%)"
      },
      {
        text: "Променете мислите си и ще промените света си.",
        author: "Норман Винсънт Пийл",
        borderColor: "hsl(185,60%,45%)",
        bgColor: "hsl(185,60%,97%)"
      }
    ],
    ebooks: [
      {
        title: "Овладейте ума си",
        author: "Анонимен автор",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Master-Your-Mind.pdf"
      },
      {
        title: "Нагласата на успеха",
        author: "Керъл Дуек",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Mindset-The-New-Psychology-of-Success.pdf"
      },
      {
        title: "Силата на положителното мислене",
        author: "Норман Винсънт Пийл",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Power-of-Positive-Thinking.pdf"
      },
      {
        title: "Неограничена власт",
        author: "Тони Робинс",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Unlimited-Power.pdf"
      },
      {
        title: "Пробуждане на гиганта вътре",
        author: "Тони Робинс",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Awaken-the-Giant-Within.pdf"
      }
    ]
  },
  spiritual: {
    tips: [
      {
        title: "Практикувайте тишина",
        description: "Отделете поне 15 минути в пълна тишина всяка сутрин, за да се свържете с вътрешния си център.",
        icon: "Sun"
      },
      {
        title: "Свържете се с природата",
        description: "Разхождайте се сред природата осъзнато, наблюдавайки красотата около вас.",
        icon: "Compass"
      },
      {
        title: "Култивирайте прошка",
        description: "Освободете се от негодуванието, за да дадете покой и лекота на душата си.",
        icon: "Heart"
      },
      {
        title: "Служете безкористно",
        description: "Помогнете на някого, без да очаквате нищо в замяна, изпитвайки истинска благодарност.",
        icon: "HandHeart"
      },
      {
        title: "Четете вдъхновяващи текстове",
        description: "Подхранвайте ума и сърцето си с вечна житейска мъдрост и духовна литература.",
        icon: "BookOpen"
      }
    ],
    quotes: [
      {
        text: "Пътуването от хиляда мили започва с една единствена стъпка.",
        author: "Лао Дзъ",
        borderColor: "hsl(210,75%,50%)",
        bgColor: "hsl(210,75%,97%)"
      },
      {
        text: "Мирът идва отвътре. Не го търсете отвън.",
        author: "Буда",
        borderColor: "hsl(330,65%,55%)",
        bgColor: "hsl(330,65%,97%)"
      },
      {
        text: "В тишината на ума ще откриете отговорите, които търсите.",
        author: "Екхарт Толе",
        borderColor: "hsl(150,60%,40%)",
        bgColor: "hsl(150,60%,97%)"
      },
      {
        text: "Вие не сте капка в океана. Вие сте целият океан в една капка.",
        author: "Руми",
        borderColor: "hsl(265,55%,50%)",
        bgColor: "hsl(265,55%,97%)"
      },
      {
        text: "Любовта е мостът между вас и всичко останало.",
        author: "Руми",
        borderColor: "hsl(185,60%,45%)",
        bgColor: "hsl(185,60%,97%)"
      }
    ],
    ebooks: [
      {
        title: "Скритият смисъл на истината и лъжата",
        author: "Д-р Нирубен Амин",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/The-Hidden-Meaning-of-Truth-and-Untruth.pdf"
      },
      {
        title: "Силата на настоящето",
        author: "Екхарт Толе",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/The-Power-of-Now.pdf"
      },
      {
        title: "Седемте духовни закона на успеха",
        author: "Дипак Чопра",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Seven-Spiritual-Laws.pdf"
      },
      {
        title: "Автобиография на един йогин",
        author: "Парамаханса Йогананда",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Autobiography-of-a-Yogi.pdf"
      },
      {
        title: "Гласът на знанието",
        author: "Дон Мигел Руис",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Voice-of-Knowledge.pdf"
      }
    ]
  },
  "mental-health": {
    tips: [
      {
        title: "Поставете здравословни граници",
        description: "Научете се да казвате «не» на неща, които изтощават емоционалната ви енергия.",
        icon: "ShieldAlert"
      },
      {
        title: "Споделяйте с доверен човек",
        description: "Говорете открито за чувствата си с приятел, семеен член или специалист.",
        icon: "MessageCircle"
      },
      {
        title: "Ограничете времето пред екрана",
        description: "Намалете социалните мрежи и новините, за да предпазите ума си от претоварване.",
        icon: "MonitorOff"
      },
      {
        title: "Практикувайте състрадание към себе си",
        description: "Отнасяйте се към себе си с доброта и разбиране в моменти на слабост или грешка.",
        icon: "Heart"
      },
      {
        title: "Потърсете професионална помощ",
        description: "Няма срам в това да потърсите коуч или терапевт, когато изпитвате трудности.",
        icon: "UserCheck"
      }
    ],
    quotes: [
      {
        text: "Не е нужно да контролирате мислите си. Просто трябва да спрете да им позволявате да ви контролират.",
        author: "Дан Милман",
        borderColor: "hsl(210,75%,50%)",
        bgColor: "hsl(210,75%,97%)"
      },
      {
        text: "Чувствата ви са валидни. Вие сте по-силни, отколкото осъзнавате.",
        author: "Анонимен",
        borderColor: "hsl(330,65%,55%)",
        bgColor: "hsl(330,65%,97%)"
      },
      {
        text: "Понякога най-смелото нещо, което можете да направите, е просто да продължите напред.",
        author: "Уинстън Чърчил",
        borderColor: "hsl(150,60%,40%)",
        bgColor: "hsl(150,60%,97%)"
      },
      {
        text: "В средата на зимата най-накрая разбрах, че вътре в мен живее непобедимо лято.",
        author: "Албер Камю",
        borderColor: "hsl(265,55%,50%)",
        bgColor: "hsl(265,55%,97%)"
      },
      {
        text: "Вие сте достатъчни точно такива, каквито сте в този момент.",
        author: "Меган Маркъл",
        borderColor: "hsl(185,60%,45%)",
        bgColor: "hsl(185,60%,97%)"
      }
    ],
    ebooks: [
      {
        title: "Седемте навика на високоефективните хора",
        author: "Стивън Кови",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/ati12052021_1.pdf"
      },
      {
        title: "Чувствайте се добре",
        author: "Д-р Дейвид Бърнс",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Feeling-Good-Handbook.pdf"
      },
      {
        title: "Човекът в търсене на смисъл",
        author: "Виктор Франкъл",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Mans-Search-for-Meaning.pdf"
      },
      {
        title: "Тялото помни всичко",
        author: "Д-р Бесел ван дер Колк",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/The-Body-Keeps-the-Score.pdf"
      },
      {
        title: "Първа помощ за емоциите",
        author: "Гай Уинч",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Emotional-First-Aid.pdf"
      }
    ]
  },
  transform: {
    tips: [
      {
        title: "Ясно дефинирайте визията си",
        description: "Опишете в детайли човека, в когото искате да се превърнете, и живота, който искате да водите.",
        icon: "Eye"
      },
      {
        title: "Започнете с микро-навици",
        description: "Фокусирайте се върху малки, устойчиви действия, които лесно се повтарят всеки ден.",
        icon: "Zap"
      },
      {
        title: "Откажете се от стария разказ",
        description: "Пренапишете личните истории, които ви държат вързани за миналото.",
        icon: "FileEdit"
      },
      {
        title: "Приемете дискомфорта",
        description: "Растежът се случва извън зоната на комфорт – приветствайте новите усещания.",
        icon: "Compass"
      },
      {
        title: "Бъдете търпеливи с процеса",
        description: "Истинската трансформация отнема време, постоянство и много обич към себе си.",
        icon: "Hourglass"
      }
    ],
    quotes: [
      {
        text: "Трансформацията не е бъдещо събитие. Тя е настояща активност.",
        author: "Джилиан Андерсън",
        borderColor: "hsl(210,75%,50%)",
        bgColor: "hsl(210,75%,97%)"
      },
      {
        text: "Единственият начин да осмислите промяната е да се потопите в нея, да се движите с нея и да се присъедините към танца.",
        author: "Алън Уотс",
        borderColor: "hsl(330,65%,55%)",
        bgColor: "hsl(330,65%,97%)"
      },
      {
        text: "Гъсеницата нарича края на света пеперуда.",
        author: "Ричард Бах",
        borderColor: "hsl(150,60%,40%)",
        bgColor: "hsl(150,60%,97%)"
      },
      {
        text: "Трябва да сте готови да се откажете от живота, който сте планирали, за да приемете живота, който ви чака.",
        author: "Джоузеф Кембъл",
        borderColor: "hsl(265,55%,50%)",
        bgColor: "hsl(265,55%,97%)"
      },
      {
        text: "Когато вече не сме в състояние да променим ситуация, сме изправени пред предизвикателството да променим себе си.",
        author: "Виктор Франкъл",
        borderColor: "hsl(185,60%,45%)",
        bgColor: "hsl(185,60%,97%)"
      }
    ],
    ebooks: [
      {
        title: "Полезни навици, които ще преобразят живота ви",
        author: "Майкъл Чапман",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/50-Positive-Habits-Transform-Your-Life-by-Michael-Chapman.pdf"
      },
      {
        title: "Атомни навици",
        author: "Джеймс Клиър",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Atomic-Habits.pdf"
      },
      {
        title: "Преоткрийте себе си",
        author: "Джо Диспенза",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Breaking-the-Habit-of-Being-Yourself.pdf"
      },
      {
        title: "Магията на подреждането",
        author: "Мари Кондо",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Life-Changing-Magic-of-Tidying-Up.pdf"
      },
      {
        title: "Пътят на артиста",
        author: "Джулия Камерън",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/The-Artists-Way.pdf"
      }
    ]
  },
  communicate: {
    tips: [
      {
        title: "Говорете ясно и сбито",
        description: "Фокусирайте се върху същината на посланието, избягвайки двусмислици.",
        icon: "MessageSquare"
      },
      {
        title: "Слушайте, за да разберете, а не да отговорите",
        description: "Опитайте се първо да разберете мотивите на събеседника, преди да изложите аргументите си.",
        icon: "Ear"
      },
      {
        title: "Обръщайте внимание на езика на тялото",
        description: "Поддържайте открита стойка, зрителен контакт и спокойни жестове.",
        icon: "Smile"
      },
      {
        title: "Задавайте отворени въпроси",
        description: "Насърчавайте задълбочени разговори с въпроси като «Какво мислите?» или «Как стигнахте до това?».",
        icon: "HelpCircle"
      },
      {
        title: "Управлявайте тонa на гласа",
        description: "Спокойният и уважителен тон деескалира напрежението в трудни разговори.",
        icon: "Volume2"
      }
    ],
    quotes: [
      {
        text: "Най-важното нещо в комуникацията е да чуеш това, което не се казва.",
        author: "Питър Дракър",
        borderColor: "hsl(210,75%,50%)",
        bgColor: "hsl(210,75%,97%)"
      },
      {
        text: "Най-големият проблем в комуникацията е илюзията, че тя се е състояла.",
        author: "Джордж Бърнард Шоу",
        borderColor: "hsl(330,65%,55%)",
        bgColor: "hsl(330,65%,97%)"
      },
      {
        text: "Думите имат енергия и сила със способността да помагат, да лекуват, да нараняват, да вредят, да унижават и да вдъхновяват.",
        author: "Йехуда Берг",
        borderColor: "hsl(150,60%,40%)",
        bgColor: "hsl(150,60%,97%)"
      },
      {
        text: "Ефективната комуникация е 20% това, което знаете, и 80% как се чувствате относно това, което знаете.",
        author: "Джим Рон",
        borderColor: "hsl(265,55%,50%)",
        bgColor: "hsl(265,55%,97%)"
      },
      {
        text: "Смелостта е това, което е необходимо, за да се изправиш и да говориш; смелостта е и това, което е необходимо, за да седнеш и да слушаш.",
        author: "Уинстън Чърчил",
        borderColor: "hsl(185,60%,45%)",
        bgColor: "hsl(185,60%,97%)"
      }
    ],
    ebooks: [
      {
        title: "Науката за ефективна комуникация",
        author: "Иън Туховски",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/The-Science-of-Effective-Communication.pdf"
      },
      {
        title: "Трудни разговори",
        author: "Дъглас Стоун и Брус Патън",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Difficult-Conversations.pdf"
      },
      {
        title: "Ненасилствена комуникация",
        author: "Маршал Розенберг",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Nonviolent-Communication.pdf"
      },
      {
        title: "Как да печелим приятели и да влияем на хората",
        author: "Дейл Карнеги",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/How-to-Win-Friends-and-Influence-People.pdf"
      },
      {
        title: "Решителни разговори",
        author: "Кери Патерсън",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Crucial-Conversations.pdf"
      }
    ]
  },
  organization: {
    tips: [
      {
        title: "Определете споделена цел",
        description: "Уверете се, че всеки екип разбира своята роля в по-широката визия на организацията.",
        icon: "Target"
      },
      {
        title: "Оптимизирайте работните процеси",
        description: "Редовно премахвайте неефективните стъпки и бюрокрацията.",
        icon: "Cpu"
      },
      {
        title: "Поддържайте прозрачност",
        description: "Споделяйте успехите и предизвикателствата честно с цялата организация.",
        icon: "Eye"
      },
      {
        title: "Инвестирайте в развитието на хората",
        description: "Предоставете ресурси и менторство за израстване на талантите.",
        icon: "GraduationCap"
      },
      {
        title: "Измервайте реалното въздействие",
        description: "Фокусирайте се върху ключови резултати (OKR), а не просто върху отработени часове.",
        icon: "BarChart2"
      }
    ],
    quotes: [
      {
        text: "Организацията не е структура или сграда. Тя е мрежа от хора, обединени от обща цел.",
        author: "Питър Дракър",
        borderColor: "hsl(210,75%,50%)",
        bgColor: "hsl(210,75%,97%)"
      },
      {
        text: "Единственият начин да свършите страхотна работа е да обичате това, което правите.",
        author: "Стив Джобс",
        borderColor: "hsl(330,65%,55%)",
        bgColor: "hsl(330,65%,97%)"
      },
      {
        text: "Културата изяжда стратегията за закуска.",
        author: "Питър Дракър",
        borderColor: "hsl(150,60%,40%)",
        bgColor: "hsl(150,60%,97%)"
      },
      {
        text: "Големите неща в бизнеса никога не се правят от един човек. Те се правят от екип от хора.",
        author: "Стив Джобс",
        borderColor: "hsl(265,55%,50%)",
        bgColor: "hsl(265,55%,97%)"
      },
      {
        text: "Ако искате да стигнете бързо, вървете сами. Ако искате да стигнете далеч, вървете заедно.",
        author: "Африканска поговорка",
        borderColor: "hsl(185,60%,45%)",
        bgColor: "hsl(185,60%,97%)"
      }
    ],
    ebooks: [
      {
        title: "Основи на корпоративната комуникация",
        author: "Джис ван Риел и Чарлз Фомбрюн",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Essentials-of-Corporate-Communication-PDFDrive.com-.pdf"
      },
      {
        title: "Преоткриване на организациите",
        author: "Фредерик Лалу",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Reinventing-Organizations.pdf"
      },
      {
        title: "От добър към велик",
        author: "Джим Колинс",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Good-to-Great.pdf"
      },
      {
        title: "Измерете това, което има значение",
        author: "Джон Доер",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Measure-What-Matters.pdf"
      },
      {
        title: "Без правила: Netflix и културата на преоткриване",
        author: "Рийд Хейстингс",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/No-Rules-Rules.pdf"
      }
    ]
  },
  creativity: {
    tips: [
      {
        title: "Отделете време за свободна игра на ума",
        description: "Позволете си да мислите без цели и крайни срокове, за да се родят нови идеи.",
        icon: "Lightbulb"
      },
      {
        title: "Комбинирайте несвързани концепции",
        description: "Вземете две напълно различни теми и потърсете пресечната им точка.",
        icon: "Puzzle"
      },
      {
        title: "Носете си тетрадка за идеи",
        description: "Записвайте всяко мимолетно вдъхновение преди да отлети.",
        icon: "Edit3"
      },
      {
        title: "Променете рутината си",
        description: "Нов маршрут, ново място или нова музика активират различни невронални пътища.",
        icon: "RefreshCw"
      },
      {
        title: "Не съдете първите чернови",
        description: "Дайте свобода на генерирането на идеи, преди да преминете към редактиране.",
        icon: "Feather"
      }
    ],
    quotes: [
      {
        text: "Творчеството е интелигентност, която се забавлява.",
        author: "Алберт Айнщайн",
        borderColor: "hsl(210,75%,50%)",
        bgColor: "hsl(210,75%,97%)"
      },
      {
        text: "Не можете да изчерпите творчеството. Колкото повече го използвате, толкова повече имате.",
        author: "Мая Анджелоу",
        borderColor: "hsl(330,65%,55%)",
        bgColor: "hsl(330,65%,97%)"
      },
      {
        text: "Творчеството изисква смелост да се откажеш от сигурността.",
        author: "Ерих Фром",
        borderColor: "hsl(150,60%,40%)",
        bgColor: "hsl(150,60%,97%)"
      },
      {
        text: "Всеки възрастен носи в себе си детето, което някога е било свободно и творческо.",
        author: "Пабло Пикасо",
        borderColor: "hsl(265,55%,50%)",
        bgColor: "hsl(265,55%,97%)"
      },
      {
        text: "Вдъхновението съществува, но то трябва да ви намери в процеса на работа.",
        author: "Пабло Пикасо",
        borderColor: "hsl(185,60%,45%)",
        bgColor: "hsl(185,60%,97%)"
      }
    ],
    ebooks: [
      {
        title: "Мащабиране на творчеството и иновациите",
        author: "Анонимен автор",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/scaling-creativity-and-innovation.pdf"
      },
      {
        title: "Кради като артист",
        author: "Остин Клеон",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Steal-Like-an-Artist.pdf"
      },
      {
        title: "Голямата магия",
        author: "Елизабет Гилбърт",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Big-Magic.pdf"
      },
      {
        title: "Корпорация Творчество (Creativity, Inc.)",
        author: "Ед Катмул",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Creativity-Inc.pdf"
      },
      {
        title: "Творческата увереност",
        author: "Том Кели и Дейвид Кели",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Creative-Confidence.pdf"
      }
    ]
  },
  employee: {
    tips: [
      {
        title: "Поемайте инициатива",
        description: "Не чакайте инструкции за всичко – търсете решения на проблемите самостоятелно.",
        icon: "Zap"
      },
      {
        title: "Управлявайте нагоре (Manage Up)",
        description: "Дръжте мениджъра си информиран за вашите приоритети, постижения и нужди.",
        icon: "TrendingUp"
      },
      {
        title: "Изграждайте отношения в екипа",
        description: "Подкрепяйте колегите и сътрудничете активно за общия успех.",
        icon: "Users"
      },
      {
        title: "Искайте обратна връзка редовно",
        description: "Не чакайте годишния преглед, за да разберете къде се справяте отлично и къде можете да растете.",
        icon: "MessageSquare"
      },
      {
        title: "Пазете времето си за концентрация",
        description: "Блокирайте слотове в календара си за дълбока работа без прекъсвания.",
        icon: "Clock"
      }
    ],
    quotes: [
      {
        text: "Успехът на работното място идва, когато обичате процеса повече от похвалите.",
        author: "Джеймс Клиър",
        borderColor: "hsl(210,75%,50%)",
        bgColor: "hsl(210,75%,97%)"
      },
      {
        text: "Работете усърдно в тишина, оставете успеха да вдигне шум.",
        author: "Франк Оушън",
        borderColor: "hsl(330,65%,55%)",
        bgColor: "hsl(330,65%,97%)"
      },
      {
        text: "Професионализмът е да правите нещата, които обичате, дори в дните, когато не ви се иска.",
        author: "Джулиъс Ървинг",
        borderColor: "hsl(150,60%,40%)",
        bgColor: "hsl(150,60%,97%)"
      },
      {
        text: "Бъдете толкова добри, че да не могат да ви игнорират.",
        author: "Стив Мартин",
        borderColor: "hsl(265,55%,50%)",
        bgColor: "hsl(265,55%,97%)"
      },
      {
        text: "Качеството не е акт, то е навик.",
        author: "Аристотел",
        borderColor: "hsl(185,60%,45%)",
        bgColor: "hsl(185,60%,97%)"
      }
    ],
    ebooks: [
      {
        title: "Мисли и забогатявай",
        author: "Наполеон Хил",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Think-And-Grow-Rich_2011-06.pdf"
      },
      {
        title: "Дълбока работа (Deep Work)",
        author: "Кал Нюпорт",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Deep-Work.pdf"
      },
      {
        title: "Изяж тази жаба!",
        author: "Брайън Трейси",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Eat-That-Frog.pdf"
      },
      {
        title: "Есенциализъм",
        author: "Грег Маккиоун",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Essentialism.pdf"
      },
      {
        title: "Ефективният служител",
        author: "Питър Дракър",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/The-Effective-Worker.pdf"
      }
    ]
  },
  corporate: {
    tips: [
      {
        title: "Алигнирайте се със стратегията",
        description: "Уверете се, че ежедневните ви действия подкрепят основните стратегически стълбове на компанията.",
        icon: "Compass"
      },
      {
        title: "Изграждайте междуфункционални връзки",
        description: "Сътрудничете с отдели извън вашия екип, за да премахнете организационните изолации.",
        icon: "Share2"
      },
      {
        title: "Управлявайте риска проактивно",
        description: "Идентифицирайте потенциалните препятствия преди те да станат кризи.",
        icon: "Shield"
      },
      {
        title: "Насърчавайте корпоративното благополучие",
        description: "Здравите и мотивирани служители създават дългосрочна стойност.",
        icon: "Heart"
      },
      {
        title: "Останете гъвкави спрямо пазара",
        description: "Адаптирайте се бързо към променящите се изисквания на клиентите и икономическата среда.",
        icon: "Activity"
      }
    ],
    quotes: [
      {
        text: "В света на бизнеса огледалото за обратно виждане винаги е по-чисто от предното стъкло.",
        author: "Уорън Бъфет",
        borderColor: "hsl(210,75%,50%)",
        bgColor: "hsl(210,75%,97%)"
      },
      {
        text: "Ако не внедрявате иновации бързо, конкуренцията ще ви изпревари.",
        author: "Джеф Безос",
        borderColor: "hsl(330,65%,55%)",
        bgColor: "hsl(330,65%,97%)"
      },
      {
        text: "Клиентът не е просто транзакция, той е връзка.",
        author: "Саймън Синек",
        borderColor: "hsl(150,60%,40%)",
        bgColor: "hsl(150,60%,97%)"
      },
      {
        text: "Устойчивият растеж изисква баланс между краткосрочни резултати и дългосрочна визия.",
        author: "Майкъл Портър",
        borderColor: "hsl(265,55%,50%)",
        bgColor: "hsl(265,55%,97%)"
      },
      {
        text: "Най-добрата корпоративна стратегия е качеството на изпълнението.",
        author: "Джак Уелч",
        borderColor: "hsl(185,60%,45%)",
        bgColor: "hsl(185,60%,97%)"
      }
    ],
    ebooks: [
      {
        title: "Растеж",
        author: "Активен екип",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/GROWTH.pdf"
      },
      {
        title: "Стратегия на синия океан",
        author: "У. Чан Ким и Рене Моборн",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Blue-Ocean-Strategy.pdf"
      },
      {
        title: "Дилемата на иноватора",
        author: "Клейтън Кристенсен",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Innovators-Dilemma.pdf"
      },
      {
        title: "Побеждавайки конкуренцията",
        author: "Майкъл Портър",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Competitive-Advantage.pdf"
      },
      {
        title: "Блицскейлинг",
        author: "Рийд Хофман",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Blitzscaling.pdf"
      }
    ]
  },
  confidence: {
    tips: [
      {
        title: "Помнете миналите си победи",
        description: "Направете списък с трудности, които вече успешно сте преодолели в миналото.",
        icon: "Trophy"
      },
      {
        title: "Приемете несъвършенството",
        description: "Увереността не означава да знаете всичко, а да вярвате в способността си да се справите.",
        icon: "Smile"
      },
      {
        title: "Подобрете стойката на тялото",
        description: "Изправете гърба, вдигнете брадичката и дишайте дълбоко – физиологията влияе на ума.",
        icon: "User"
      },
      {
        title: "Правете малки смели стъпки",
        description: "Правете по едно нещо извън зоната на комфорт всеки ден, за да разширите границите си.",
        icon: "Footprints"
      },
      {
        title: "Прекратете сравненията",
        description: "Сравнявайте се единствено с човека, който бяхте вчера, а не с чуждите постижения.",
        icon: "TrendingUp"
      }
    ],
    quotes: [
      {
        text: "Увереността не идва от това винаги да си прав, а от това да не се страхуваш да сгрешиш.",
        author: "Питър Т. Макинтайър",
        borderColor: "hsl(210,75%,50%)",
        bgColor: "hsl(210,75%,97%)"
      },
      {
        text: "Смелостта е съпротива срещу страха, овладяване на страха, а не липса на страх.",
        author: "Марк Твен",
        borderColor: "hsl(330,65%,55%)",
        bgColor: "hsl(330,65%,97%)"
      },
      {
        text: "Никой не може да ви накара да се чувствате по-малко стойностни без вашето съгласие.",
        author: "Елинор Рузвелт",
        borderColor: "hsl(150,60%,40%)",
        bgColor: "hsl(150,60%,97%)"
      },
      {
        text: "Вярвайте, че можете, и вече сте изминали половината път.",
        author: "Теодор Рузвелт",
        borderColor: "hsl(265,55%,50%)",
        bgColor: "hsl(265,55%,97%)"
      },
      {
        text: "Увереността е тиха. Несигурността е шумна.",
        author: "Анонимен",
        borderColor: "hsl(185,60%,45%)",
        bgColor: "hsl(185,60%,97%)"
      }
    ],
    ebooks: [
      {
        title: "Непоколебима увереност в себе си",
        author: "Неизвестен автор",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/self-confidence-wdb.pdf"
      },
      {
        title: "Силата на увереността",
        author: "Брайън Трейси",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/The-Power-of-Self-Confidence.pdf"
      },
      {
        title: "Даровете на несъвършенството",
        author: "Брене Браун",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/The-Gifts-of-Imperfection.pdf"
      },
      {
        title: "Увереност за интроверти",
        author: "Сюзън Кейн",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Quiet-Power.pdf"
      },
      {
        title: "Шестте стълба на самочувствието",
        author: "Натаниел Брандън",
        url: "https://app.mantracare.com/wp-content/uploads/2024/12/Six-Pillars-of-Self-Esteem.pdf"
      }
    ]
  }
};

// Merge all translated resources into bg.json
for (const [area, res] of Object.entries(bulgarianResources)) {
  bg.resources[area] = res;
}

// Ensure common tokens are in place
bg.common.tips = {
  title: "Съвети",
  subtitle: "Поемете контрол над живота си"
};
bg.common.quotes = {
  title: "Цитати",
  subtitle: "Ден след ден"
};
bg.common.ebooks = {
  title: "Електронни книги",
  subtitle: "Книгите са най-добрият приятел на човека"
};
bg.common.by = "от";
bg.common.readNow = "Прочетете сега";
bg.common.exercises = "Упражнения";
bg.common.learn = "Научете повече";
bg.common.resources = "Ресурси";
bg.common.back = "Назад";
bg.common.coachingAreas = "Области на коучинг";
bg.common.whatInterestsYou = "Какъв фокус на коучинг ви интересува?";

fs.writeFileSync('Coach-Next/src/app/coaching_areas/_src/i18n/locales/bg.json', JSON.stringify(bg, null, 2), 'utf8');
console.log('Successfully updated bg.json with authentic Bulgarian resources and common keys!');
