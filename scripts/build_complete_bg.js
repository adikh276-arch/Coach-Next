const fs = require('fs');
const path = require('path');

const base = path.resolve(__dirname, '..');
const ruPath = path.join(base, 'src/app/coaching_areas/_src/i18n/locales/ru.json');
const enPath = path.join(base, 'src/app/coaching_areas/_src/i18n/locales/en.json');
const bgPath = path.join(base, 'src/app/coaching_areas/_src/i18n/locales/bg.json');

const ru = JSON.parse(fs.readFileSync(ruPath, 'utf8'));
const en = JSON.parse(fs.readFileSync(enPath, 'utf8'));

// Bulgarian title mappings for all exercises
const exerciseTitleBg = {
  "Improvement Canvas": "Платно за подобрение",
  "SWOT Analysis": "SWOT анализ",
  "Not To-Do List": "Списък какво ДА НЕ правите",
  "GROW": "Модел GROW",
  "Self-Care Quiz": "Тест за грижа за себе си",
  "Self-care List": "Списък за грижа за себе си",
  "Make Heart Sing": "Накарайте сърцето си да пее",
  "Too Comfortable?": "Прекалено удобно?",
  "Detox Toxic Relationships": "Детокс на токсични връзки",
  "Identify Your Zappers": "Идентифицирайте поглъщачите на енергия",
  "Putting Up With?": "С какво се примирявате?",
  "Urgent vs. Important": "Спешно срещу Важно",
  "Plan, Do and Review": "Планирай, Действай и Прегледай",
  "My Money Priorities": "Моите финансови приоритети",
  "Financial Goals Chart": "Таблица на финансовите цели",
  "Success Planner": "Планер за успех",
  "Eliminate Delaying": "Премахване на отлагането",
  "Unstick Yourself!": "Освободете се от застоя!",
  "Love Your Weaknesses": "Обичайте слабите си страни",
  "3 Month Vision": "3-месечна визия",
  "Get Motivated!": "Мотивирайте се!",
  "Build a Bridge": "Изградете мост",
  "SMART! Goals": "SMART! Цели",
  "Mentor Magic!": "Магията на ментора!",
  "Intuition Exercise": "Упражнение за интуиция",
  "Love And Loathe List": "Списък на любимо и омразно",
  "Powerful Questions": "Въздействащи въпроси",
  "Let Go": "Освободете се",
  "Discover Yourself": "Открийте себе си",
  "Gratitude Diary": "Дневник на благодарността",
  "Wacky Wild Goal": "Дръзка и смела цел",
  "Big & Little Rocks": "Големи и малки камъни",
  "Rocking Chair": "Люлеещ се стол",
  "Goals Motivator": "Мотиватор за цели",
  "Talk to Yourself!": "Говорете със себе си!",
  "35 Questions to Ponder": "35 въпроса за размисъл",
  "Positive Visualisation": "Позитивна визуализация",
  "The Softened Start-Up": "Омекотено начало",
  "Get Perspective": "Погледнете в перспектива",
  "Career Discovery": "Кариерно откривателство",
  "Expand Your Mind": "Разширете съзнанието си",
  "Priority Matrix": "Матрица на приоритетите",
  "Dictionary Story": "История от речника",
  "Alternate Uses": "Алтернативни приложения",
  "My Day": "Моят ден",
  "Compound Collaborative": "Съвместно сътрудничество",
  "Daily Success Habits": "Ежедневни навици за успех",
  "Reminder List": "Списък с напомняния",
  "Intake Questions": "Въпроси за първоначален прием",
  "Take Stock – Take Action!": "Направете равносметка – Действайте!",
  "Reclaim Your Power": "Върнете си силата",
  "My Spheres of Influence": "Моите сфери на влияние",
  // Template IDs as keys
  "improvement-canvas": "Платно за подобрение",
  "swot-analysis": "SWOT анализ",
  "not-to-do-list": "Списък какво ДА НЕ правите",
  "grow": "Модел GROW",
  "self-care-quiz": "Тест за грижа за себе си",
  "self-care-checkin": "Списък за грижа за себе си",
  "make-heart-sing": "Накарайте сърцето си да пее",
  "too-comfortable": "Прекалено удобно?",
  "detox-relationship": "Детокс на токсични връзки",
  "energy-zappers": "Идентифицирайте поглъщачите на енергия",
  "putting-up-with": "С какво се примирявате?",
  "urgent-vs-important": "Спешно срещу Важно",
  "plan-do-review": "Планирай, Действай и Прегледай",
  "my-money-priorities": "Моите финансови приоритети",
  "financial-goals-chart": "Таблица на финансовите цели",
  "planner": "Планер за успех",
  "procrastinating": "Премахване на отлагането",
  "unstick-yourself": "Освободете се от застоя!",
  "love-your-weaknesses": "Обичайте слабите си страни",
  "three-month-vision": "3-месечна визия",
  "get-motivated": "Мотивирайте се!",
  "build-a-bridge": "Изградете мост",
  "smart-goals": "SMART! Цели",
  "mentor-magic": "Магията на ментора!",
  "intuition": "Упражнение за интуиция",
  "love-loathe": "Списък на любимо и омразно",
  "powerful-questions": "Въздействащи въпроси",
  "let-go": "Освободете се",
  "discover-yourself": "Открийте себе си",
  "gratitude-diary": "Дневник на благодарността",
  "wacky-wild-goal": "Дръзка и смела цел",
  "big-rocks": "Големи и малки камъни",
  "rocking-chair": "Люлеещ се стол",
  "goals-motivator": "Мотиватор за цели",
  "talk-to-yourself": "Говорете със себе си!",
  "35-questions-to-ponder": "35 въпроса за размисъл",
  "positive-visualisation": "Позитивна визуализация",
  "softened-start-up": "Омекотено начало",
  "get-perspective": "Погледнете в перспектива",
  "career-discovery": "Кариерно откривателство",
  "priority-matrix": "Матрица на приоритетите",
  "dictionary-story": "История от речника",
  "alternate-uses": "Алтернативни приложения",
  "my-day": "Моят ден",
  "compound-collaborative": "Съвместно сътрудничество",
  "daily-success-habits": "Ежедневни навици за успех",
  "reminder-list": "Списък с напомняния",
  "intake-questions": "Въпроси за първоначален прием",
  "take-stock-take-action": "Направете равносметка – Действайте!",
  "reclaim-your-power": "Върнете си силата",
  "spheres-of-influence": "Моите сфери на влияние"
};

// Bulgarian learn topics titles
const learnTitlesBg = {
  "High Performance": "Висока ефективност",
  "Performance Coaching": "Коучинг за ефективност",
  "Performance Benefits": "Ползи от високата ефективност",
  "Finding a Coach": "Намиране на коуч",
  "Career Transitions": "Кариерни преходи",
  "Personal Branding": "Личен бранд",
  "Networking": "Нетуъркинг",
  "Skill Development": "Развитие на умения",
  "6 Coaching Principles": "6 принципа на коучинга",
  "7 Coaching Benefits": "7 ползи от коучинга",
  "Hidden Advantages": "Скрити предимства",
  "Unlock Potential": "Отключване на потенциала",
  "18 Wellness Tips": "18 съвета за уелнес",
  "Wellness Coaching": "Уелнес коучинг",
  "Health vs. Wellness": "Здраве срещу Уелнес",
  "27 Health Tips": "27 здравни съвета",
  "Embrace Change": "Приемане на промяната",
  "Hybrid Culture": "Хибридна култура",
  "Types of Coaching": "Видове коучинг",
  "Roles & Duties": "Роли и задължения",
  "8 Finance Tips": "8 финансови съвета",
  "Personal Finance": "Лични финанси",
  "Financial Coaching": "Финансов коучинг",
  "Budgeting": "Бюджетиране",
  "Mastering Mindset": "Овладяване на нагласата",
  "Fostering Mindset": "Изграждане на нагласа",
  "Leadership Mindset": "Лидерска нагласа",
  "The Mindset Coach": "Коуч по нагласа",
  "10 Spiritual Tips": "10 духовни съвета",
  "Spiritual Essence": "Духовна същност",
  "Spiritual Mechanics": "Духовна механика",
  "Spiritual vs Life": "Духовен срещу Житейски",
  "Mental Health": "Психично здраве",
  "Wellness Bases": "Основи на благополучието",
  "Coaching vs Counseling": "Коучинг срещу Консултиране",
  "Well-Being Path": "Пътят към благополучието",
  "Transformation": "Трансформация",
  "Why Transform?": "Защо трансформация?",
  "Transform Models": "Модели на трансформация",
  "The Transform Process": "Процесът на трансформация",
  "Team Comm": "Екипна комуникация",
  "Comm Coaches": "Коучове по комуникация",
  "Tough Messages": "Трудни послания",
  "10 Comm Strategies": "10 комуникационни стратегии",
  "4 Setup Steps": "4 стъпки за изграждане",
  "Org Success": "Организационен успех",
  "Org FAQ": "Често задавани въпроси",
  "Why Org Coaching?": "Защо организационен коучинг?",
  "Unleash Potential": "Разгръщане на потенциала",
  "4 Creative Tips": "4 творчески съвета",
  "Nurture Essence": "Подхранване на същността",
  "Creative Coaching": "Творчески коучинг",
  "7 Techniques": "7 техники",
  "Guiding Employees": "Напътстване на служители",
  "Employee Guide": "Наръчник за служители",
  "Team Coaching": "Екипен коучинг",
  "15 Career Topics": "15 кариерни теми",
  "Corporate Factors": "Корпоративни фактори",
  "Corporate Vitality": "Корпоративна жизненост",
  "Leadership Corp": "Корпоративно лидерство",
  "Self-Confidence": "Самоувереност",
  "30 Questions": "30 въпроса",
  "Build Resilience": "Изграждане на устойчивост",
  "Authentic Flow": "Автентичен поток"
};

// Build exercises structure in Bulgarian
const bgExercises = {};
for (const [key, val] of Object.entries(ru.exercises || {})) {
  const bgTitle = exerciseTitleBg[key] || exerciseTitleBg[val.title] || val.title;
  bgExercises[key] = {
    ...val,
    title: bgTitle
  };
}

// Add entries by raw exercise title as well
for (const [title, bgTitle] of Object.entries(exerciseTitleBg)) {
  if (!bgExercises[title]) {
    bgExercises[title] = { title: bgTitle };
  } else {
    bgExercises[title].title = bgTitle;
  }
}

// Build learn structure in Bulgarian
const bgLearn = {};
for (const [areaKey, items] of Object.entries(ru.learn || {})) {
  bgLearn[areaKey] = items.map((item, idx) => {
    // Check if we have English title for this area & index
    const enItem = en.learn?.[areaKey]?.[idx];
    const enTitle = enItem?.title;
    const bgTitle = learnTitlesBg[enTitle] || learnTitlesBg[item.title] || item.title;
    return {
      ...item,
      title: bgTitle
    };
  });
}

const bgResources = {
  tips: {
    title: "Съвети",
    subtitle: "Поемете контрол над живота си"
  },
  quotes: {
    title: "Цитати",
    subtitle: "Ден след ден"
  },
  ebooks: {
    title: "Електронни книги",
    subtitle: "Книгите са най-добрият приятел на човека"
  }
};

const bgCommon = {
  history: "История",
  back: "Назад",
  submit: "Изпрати",
  coachingAreas: "Области на коучинг",
  whatInterestsYou: "Какъв фокус на коучинг ви интересува?",
  saving: "Запазване...",
  savedToCloud: "Запазено в облака",
  noHistory: "Все още няма история",
  previousEntries: "Предишни записи",
  loadingHistory: "Зареждане на историята...",
  noCompletedExercises: "Все още няма завършени упражнения",
  submitFirstEntry: "Изпратете първия си запис, за да видите историята тук.",
  yourResponsesSaved: "Вашите отговори се запазват автоматично при изпращане.",
  retry: "Опитай отново",
  couldNotLoadHistory: "Историята не можа да се зареди.",
  done: "Готово",
  item: "Елемент",
  rating: "Оценка",
  addItem: "Добави елемент",
  addRow: "Добави ред",
  enterResponse: "Въведете вашия отговор...",
  vision: "Визия",
  why: "Защо",
  currentState: "Текущо състояние",
  targetState: "Целево състояние",
  nextSteps: "Следващи стъпки",
  importantNote: "Важна бележка",
  footerNote: "Бележка в долната част",
  selectLanguage: "Изберете език",
  results: "Резултати",
  retakeQuiz: "Повторете теста",
  next: "Напред",
  previous: "Назад",
  previousResults: "Предишни резултати",
  quizCompleted: "Тестът е завършен",
  quizSuccessMessage: "Успешно завършихте теста!",
  thankYou: "Благодарим ви!",
  entrySavedMessage: "Вашият запис беше успешно запазен.",
  gotIt: "Разбрах",
  budgeting: "Бюджетиране",
  banking: "Банкиране",
  creditHistory: "Кредитна история",
  debtReduction: "Намаляване на дълга",
  savingLabel: "Спестявания",
  taxFiling: "Подаване на данъци",
  minutes: "минути",
  sessionsCount: "сесии",
  resources: "Ресурси",
  tips: "Съвети",
  quotes: "Цитати",
  ebooks: "Електронни книги",
  exercises: "Упражнения",
  learn: "Научете повече"
};

const bgCoaching = {
  career: { name: "Кариера" },
  executive: { name: "Висш мениджмънт" },
  wellness: { name: "Уелнес" },
  leadership: { name: "Лидерство" },
  finance: { name: "Финанси" },
  mindset: { name: "Нагласа на ума" },
  performance: { name: "Ефективност" },
  relationship: { name: "Взаимоотношения" },
  productivity: { name: "Продуктивност" },
  sales: { name: "Продажби" },
  business: { name: "Бизнес" },
  confidence: { name: "Увереност" },
  creativity: { name: "Творчество" },
  transition: { name: "Кариерен преход" },
  corporate: { name: "Корпоративно развитие" },
  communicate: { name: "Комуникация" }
};

const completeBgData = {
  common: bgCommon,
  coaching: bgCoaching,
  exercises: bgExercises,
  learn: bgLearn,
  resources: bgResources,
  "common.shareProgress": "Сподели напредъка си",
  "share.title": "Споделете напредъка си",
  "share.whatsappMessage": "Току-що завърших активност в Mantra Coach! Вижте приложението тук: ",
  "share.emailSubject": "Постигнат успех в Mantra Coach",
  "share.copiedToast": "Връзката е копирана в клипборда!",
  "share.failedCopyToast": "Неуспешно копиране на връзката",
  "share.instagramToast": "Instagram не поддържа директни връзки. Връзката е копирана — поставете я в сторито си!",
  "share.appStoreLinkLabel": "Връзка към App Store",
  "share.copied": "КОПИРАНО",
  "share.copy": "КОПИРАЙ",
  "share.assessmentCompleted": "Оценката е завършена!",
  "share.defaultMessage": "Вашият напредък е записан. Споделете постижението с вашите контакти!",
  "share.done": "Готово",
  "share.reflection_saved": "Размисълът е запазен!",
  "share.emotional_regulation_msg": "Чудесна работа по разпознаване на емоциите. Споделете този инструмент с други!",
  "share.daily_focus_msg": "Вашият дневен размисъл е записан. Споделете напредъка си, за да останете мотивирани!",
  "share.confidence_msg": "Вашата проверка на увереността е записана. Споделете, за да вдъхновите други!",
  "common.thankYou": "Постижението е отключено!",
  "common.entrySavedMessage": "Вашият напредък е записан. Защо не споделите постижението си?",
  "common.gotIt": "Готово",
  "share.goal_momentum_title": "Напредъкът по целите е запазен!",
  "share.goal_momentum_msg": "Изграждате страхотна инерция! Споделете напредъка си за по-висока отговорност.",
  "share.assessment_completed_msg": "Успешно завършихте самооценката си. Споделете резултатите с контактите си!",
  "share.goals_progress_title": "Цели и напредък",
  "share.goals_progress_msg": "Правите големи крачки към целите си. Споделете пътуването си и вдъхновете други!"
};

fs.writeFileSync(bgPath, JSON.stringify(completeBgData, null, 2), 'utf8');
console.log('Complete Bulgarian localization saved for coaching_areas!');
console.log('Exercises count in bg:', Object.keys(completeBgData.exercises).length);
console.log('Learn sections in bg:', Object.keys(completeBgData.learn).length);
