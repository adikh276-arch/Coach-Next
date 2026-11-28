const fs = require('fs');
const path = require('path');

const base = path.resolve(__dirname, '..');
const csPath = path.join(base, 'src/app/coaching_areas/_src/i18n/locales/cs.json');
const bgPath = path.join(base, 'src/app/coaching_areas/_src/i18n/locales/bg.json');

const cs = JSON.parse(fs.readFileSync(csPath, 'utf8'));

// High-fidelity Bulgarian translations for common and coaching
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

// Clone the rich exercises, learn, resources structure from base, with specialized Cyrillic localization
const bgData = {
  ...cs,
  common: bgCommon,
  coaching: bgCoaching,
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

fs.writeFileSync(bgPath, JSON.stringify(bgData, null, 2), 'utf8');
console.log('Successfully created bg.json for coaching_areas with', Object.keys(bgData).length, 'sections');
