import React, { useState, useEffect, useMemo } from 'react';
import {
  BookOpen,
  Calculator,
  MessageSquare,
  CheckCircle2,
  History,
  BarChart3,
  Settings,
  Handshake,
  Globe,
  Sun,
  Moon,
  Send,
  Sparkles,
  Copy,
  Check,
  Trash2,
  Award,
  Flame,
  Mail,
  Phone,
  Instagram,
  Menu,
  X,
  ArrowRight,
  RotateCcw,
  Layers
} from 'lucide-react';

const LANGUAGES = [
  { code: 'uz', label: "O'zbekcha", flag: '🇺🇿', dir: 'ltr' },
  { code: 'ru', label: 'Русский', flag: '🇷🇺', dir: 'ltr' },
  { code: 'en', label: 'English', flag: '🇺🇸', dir: 'ltr' },
  { code: 'ar', label: 'العربية', flag: '🇸🇦', dir: 'rtl' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪', dir: 'ltr' },
  { code: 'ko', label: '한국어', flag: '🇰🇷', dir: 'ltr' },
  { code: 'tr', label: 'Türkçe', flag: '🇹🇷', dir: 'ltr' }
];

const UI_TEXT = {
  uz: {
    brand: 'BrainSolve AI',
    tagline: 'Understand More. Solve Smarter.',
    nav: {
      home: 'Bosh sahifa',
      dashboard: 'Dashboard',
      solver: 'Masala yechish',
      tutor: 'AI Tutor',
      quiz: 'Testlar',
      subjects: 'Fanlar',
      history: 'Tarix',
      analytics: 'Tahlil',
      settings: 'Sozlamalar',
      partnership: 'Hamkorlik'
    },
    welcome: "Xush kelibsiz, O'quvchi!",
    heroTitle: 'Qiyin masalalarni tushuning va aqlli yeching',
    heroDesc: 'Matematika, fizika, kimyo, informatika va boshqa fanlardan bosqichma-bosqich tushuntirish, shaxsiy AI Tutor, interaktiv testlar va hamkorlik markazi.',
    startSolving: 'Masala yechishni boshlash',
    openTutor: 'AI Tutor bilan suhbat',
    stats: {
      solved: 'Yechilgan masalalar',
      streak: 'Ketma-ket kun',
      accuracy: 'Aniqlik darajasi',
      xp: 'Jami XP ball'
    },
    solverTitle: 'Bosqichma-bosqich Masala Yechuvchi',
    solverPlaceholder: 'Masalan: 2x + 6 = 14 yoki kvadratcha maydonini toping...',
    solveBtn: 'Yechish',
    tutorTitle: 'Shaxsiy AI Tutor',
    tutorPlaceholder: 'Mavzu bo'yicha savol bering...',
    askBtn: 'Yuborish',
    quizTitle: 'Bilimni Sinash Testi',
    checkAnswer: 'Javobni tekshirish',
    nextQuestion: 'Keyingi savol',
    historyTitle: 'Yechilgan Masalalar Tarixi',
    clearHistory: 'Tarixni tozalash',
    noHistory: 'Hali yechilgan masalalar yo'q. Masala yechish bo'limidan boshlang.',
    partnershipTitle: 'Hamkorlik va Aloqa Markazi',
    partnershipDesc: 'Ta'lim loyihalari, maktab/o'quv markazlari, dasturchilar va investorlar bilan hamkorlikka ochiqmiz.',
    copied: 'Nusxalandi!'
  },
  ru: {
    brand: 'BrainSolve AI',
    tagline: 'Understand More. Solve Smarter.',
    nav: {
      home: 'Главная',
      dashboard: 'Дашборд',
      solver: 'Решение задач',
      tutor: 'AI Репетитор',
      quiz: 'Тесты',
      subjects: 'Предметы',
      history: 'История',
      analytics: 'Аналитика',
      settings: 'Настройки',
      partnership: 'Партнёрство'
    },
    welcome: 'С возвращением, Ученик!',
    heroTitle: 'Понимайте сложные задачи и решайте умнее',
    heroDesc: 'Пошаговые объяснения по математике, физике, химии, информатике и другим предметам, личный AI Репетитор, тесты и раздел партнёрства.',
    startSolving: 'Начать решение',
    openTutor: 'Открыть AI Репетитор',
    stats: {
      solved: 'Решено задач',
      streak: 'Дней подряд',
      accuracy: 'Точность',
      xp: 'Всего XP'
    },
    solverTitle: 'Пошаговый Решатель Задач',
    solverPlaceholder: 'Например: 2x + 6 = 14 или найдите площадь...',
    solveBtn: 'Решить',
    tutorTitle: 'Личный AI Репетитор',
    tutorPlaceholder: 'Задайте вопрос по теме...',
    askBtn: 'Отправить',
    quizTitle: 'Проверка Знаний',
    checkAnswer: 'Проверить ответ',
    nextQuestion: 'Следующий вопрос',
    historyTitle: 'История Решений',
    clearHistory: 'Очистить историю',
    noHistory: 'История пока пуста. Решите первую задачу во вкладке решения.',
    partnershipTitle: 'Партнёрство и Контакты',
    partnershipDesc: 'Открыты к сотрудничеству с образовательными центрами, школами, разработчиками и партнёрами.',
    copied: 'Скопировано!'
  },
  en: {
    brand: 'BrainSolve AI',
    tagline: 'Understand More. Solve Smarter.',
    nav: {
      home: 'Home',
      dashboard: 'Dashboard',
      solver: 'Problem Solver',
      tutor: 'AI Tutor',
      quiz: 'Quizzes',
      subjects: 'Subjects',
      history: 'History',
      analytics: 'Analytics',
      settings: 'Settings',
      partnership: 'Partnership'
    },
    welcome: 'Welcome back, Learner!',
    heroTitle: 'Understand hard problems and solve smarter',
    heroDesc: 'Step-by-step explanations across math, physics, chemistry, computer science, personal AI Tutor, quizzes, and partnership hub.',
    startSolving: 'Start Solving',
    openTutor: 'Chat with AI Tutor',
    stats: {
      solved: 'Problems Solved',
      streak: 'Day Streak',
      accuracy: 'Accuracy',
      xp: 'Total XP'
    },
    solverTitle: 'Step-by-Step Problem Solver',
    solverPlaceholder: 'Example: 2x + 6 = 14 or explain photosynthesis...',
    solveBtn: 'Solve',
    tutorTitle: 'Personal AI Tutor',
    tutorPlaceholder: 'Ask anything about your study topic...',
    askBtn: 'Send',
    quizTitle: 'Practice Quiz',
    checkAnswer: 'Check Answer',
    nextQuestion: 'Next Question',
    historyTitle: 'Solved History',
    clearHistory: 'Clear History',
    noHistory: 'No solved problems yet. Start in the Problem Solver tab.',
    partnershipTitle: 'Partnership & Contact',
    partnershipDesc: 'Open to collaboration with schools, learning centers, educators, and technology partners.',
    copied: 'Copied!'
  },
  ar: {
    brand: 'BrainSolve AI',
    tagline: 'Understand More. Solve Smarter.',
    nav: {
      home: 'الرئيسية',
      dashboard: 'لوحة التحكم',
      solver: 'حل المسائل',
      tutor: 'المعلم الذكي',
      quiz: 'الاختبارات',
      subjects: 'المواد',
      history: 'السجل',
      analytics: 'التحليلات',
      settings: 'الإعدادات',
      partnership: 'الشراكة'
    },
    welcome: 'مرحباً بعودتك أيها المتعلم!',
    heroTitle: 'افهم المسائل الصعبة وحلها بذكاء',
    heroDesc: 'شرح خطوة بخطوة في الرياضيات والفيزياء والكيمياء والبرمجة مع معلم ذكي واختبارات وقسم للشراكة.',
    startSolving: 'ابدأ الحل الآن',
    openTutor: 'تحدث مع المعلم الذكي',
    stats: {
      solved: 'المسائل المحلولة',
      streak: 'أيام متتالية',
      accuracy: 'نسبة الدقة',
      xp: 'نقاط الخبرة'
    },
    solverTitle: 'حلال المسائل خطوة بخطوة',
    solverPlaceholder: 'مثال: 2x + 6 = 14 أو اشرح قانون نيوتن...',
    solveBtn: 'حل المسألة',
    tutorTitle: 'المعلم الذكي الشخصي',
    tutorPlaceholder: 'اطرح سؤالك الدراسي هنا...',
    askBtn: 'إرسال',
    quizTitle: 'اختبار التدريب',
    checkAnswer: 'تحقق من الإجابة',
    nextQuestion: 'السؤال التالي',
    historyTitle: 'سجل الحلول',
    clearHistory: 'مسح السجل',
    noHistory: 'لا توجد مسائل محفوظة بعد.',
    partnershipTitle: 'الشراكة والتواصل',
    partnershipDesc: 'نرحب بالتعاون مع المدارس والمراكز التعليمية والمطورين والشركاء.',
    copied: 'تم النسخ!'
  },
  de: {
    brand: 'BrainSolve AI',
    tagline: 'Understand More. Solve Smarter.',
    nav: {
      home: 'Startseite',
      dashboard: 'Dashboard',
      solver: 'Aufgabenlöser',
      tutor: 'KI-Tutor',
      quiz: 'Quiz',
      subjects: 'Fächer',
      history: 'Verlauf',
      analytics: 'Analyse',
      settings: 'Einstellungen',
      partnership: 'Partnerschaft'
    },
    welcome: 'Willkommen zurück!',
    heroTitle: 'Schwierige Aufgaben verstehen und smarter lösen',
    heroDesc: 'Schrittweise Erklärungen in Mathematik, Physik, Chemie, Informatik, KI-Tutor, Quiz und Partnerschaften.',
    startSolving: 'Aufgabe lösen',
    openTutor: 'KI-Tutor öffnen',
    stats: {
      solved: 'Gelöste Aufgaben',
      streak: 'Tage-Serie',
      accuracy: 'Genauigkeit',
      xp: 'Gesamt-XP'
    },
    solverTitle: 'Schritt-für-Schritt Aufgabenlöser',
    solverPlaceholder: 'Beispiel: 2x + 6 = 14 oder erkläre die Fotosynthese...',
    solveBtn: 'Lösen',
    tutorTitle: 'Persönlicher KI-Tutor',
    tutorPlaceholder: 'Stelle eine Frage zum Lernstoff...',
    askBtn: 'Senden',
    quizTitle: 'Übungsquiz',
    checkAnswer: 'Antwort prüfen',
    nextQuestion: 'Nächste Frage',
    historyTitle: 'Lösungsverlauf',
    clearHistory: 'Verlauf löschen',
    noHistory: 'Noch keine gelösten Aufgaben vorhanden.',
    partnershipTitle: 'Partnerschaft & Kontakt',
    partnershipDesc: 'Offen für Kooperationen mit Schulen, Bildungszentren, Lehrkräften und Partnern.',
    copied: 'Kopiert!'
  },
  ko: {
    brand: 'BrainSolve AI',
    tagline: 'Understand More. Solve Smarter.',
    nav: {
      home: '홈',
      dashboard: '대시보드',
      solver: '문제 풀이',
      tutor: 'AI 튜터',
      quiz: '퀴즈',
      subjects: '과목',
      history: '기록',
      analytics: '분석',
      settings: '설정',
      partnership: '파트너십'
    },
    welcome: '다시 오신 것을 환영합니다!',
    heroTitle: '어려운 문제를 이해하고 더 똑똑하게 푸세요',
    heroDesc: '수학, 물리, 화학, 컴퓨터과학 단계별 해설, AI 튜터, 퀴즈 및 파트너십 허브를 제공합니다.',
    startSolving: '문제 풀기 시작',
    openTutor: 'AI 튜터 대화',
    stats: {
      solved: '해결한 문제',
      streak: '연속 학습일',
      accuracy: '정답률',
      xp: '총 XP'
    },
    solverTitle: '단계별 문제 해결기',
    solverPlaceholder: '예: 2x + 6 = 14 또는 피타고라스 정리 설명...',
    solveBtn: '풀이 보기',
    tutorTitle: '개인 맞춤형 AI 튜터',
    tutorPlaceholder: '궁금한 학습 질문을 입력하세요...',
    askBtn: '전송',
    quizTitle: '실력 점검 퀴즈',
    checkAnswer: '정답 확인',
    nextQuestion: '다음 문제',
    historyTitle: '풀이 기록',
    clearHistory: '기록 삭제',
    noHistory: '아직 저장된 문제 풀이가 없습니다.',
    partnershipTitle: '파트너십 및 문의',
    partnershipDesc: '교육기관, 학교, 개발자 및 비즈니스 파트너와의 협력을 환영합니다.',
    copied: '복사됨!'
  },
  tr: {
    brand: 'BrainSolve AI',
    tagline: 'Understand More. Solve Smarter.',
    nav: {
      home: 'Ana Sayfa',
      dashboard: 'Panel',
      solver: 'Soru Çözücü',
      tutor: 'AI Eğitmen',
      quiz: 'Testler',
      subjects: 'Dersler',
      history: 'Geçmiş',
      analytics: 'Analiz',
      settings: 'Ayarlar',
      partnership: 'İş Birliği'
    },
    welcome: 'Tekrar hoş geldin!',
    heroTitle: 'Zor soruları anla ve daha akıllı çöz',
    heroDesc: 'Matematik, fizik, kimya, bilgisayar bilimi adım adım çözümler, AI Eğitmen, testler ve iş birliği alanı.',
    startSolving: 'Çözmeye Başla',
    openTutor: 'AI Eğitmen ile Konuş',
    stats: {
      solved: 'Çözülen Soru',
      streak: 'Gün Serisi',
      accuracy: 'Doğruluk',
      xp: 'Toplam XP'
    },
    solverTitle: 'Adım Adım Soru Çözücü',
    solverPlaceholder: 'Örnek: 2x + 6 = 14 veya Pisagor teoremi...',
    solveBtn: 'Çöz',
    tutorTitle: 'Kişisel AI Eğitmen',
    tutorPlaceholder: 'Konuyla ilgili sorunuzu yazın...',
    askBtn: 'Gönder',
    quizTitle: 'Alıştırma Testi',
    checkAnswer: 'Cevabı Kontrol Et',
    nextQuestion: 'Sonraki Soru',
    historyTitle: 'Çözüm Geçmişi',
    clearHistory: 'Geçmişi Temizle',
    noHistory: 'Henüz çözülmüş soru bulunmuyor.',
    partnershipTitle: 'İş Birliği ve İletişim',
    partnershipDesc: 'Okullar, eğitim kurumları, geliştiriciler ve iş ortaklarıyla iş birliğine açığız.',
    copied: 'Kopyalandı!'
  }
};

const SUBJECT_LIST = [
  { id: 'math', uz: 'Matematika', ru: 'Математика', en: 'Mathematics', descUz: 'Algebra, geometriya, tenglamalar va ehtimollar.' },
  { id: 'physics', uz: 'Fizika', ru: 'Физика', en: 'Physics', descUz: 'Mexanika, elektr, optika va qonunlar.' },
  { id: 'chemistry', uz: 'Kimyo', ru: 'Химия', en: 'Chemistry', descUz: 'Reaksiyalar, davriy jadval va stexiometriya.' },
  { id: 'cs', uz: 'Informatika', ru: 'Информатика', en: 'Computer Science', descUz: 'Algoritmlar, ma'lumotlar tuzilmasi va dasturlash.' },
  { id: 'biology', uz: 'Biologiya', ru: 'Биология', en: 'Biology', descUz: 'Hujayra, genetika, ekologiya va anatomiya.' },
  { id: 'english', uz: 'Ingliz tili', ru: 'Английский язык', en: 'English', descUz: 'Grammatika, so'z boyligi va o'qib tushunish.' }
];

const QUIZ_QUESTIONS = [
  {
    q: {
      uz: "Agar 3x + 9 = 24 bo'lsa, x nechaga teng?",
      ru: 'Если 3x + 9 = 24, чему равен x?',
      en: 'If 3x + 9 = 24, what is x?'
    },
    options: ['3', '5', '7', '9'],
    answer: '5',
    explain: {
      uz: "Avval ikkala tomondan 9 ayiramiz: 3x = 15. Keyin 3 ga bo'lamiz: x = 5.",
      ru: 'Вычитаем 9 из обеих частей: 3x = 15, затем делим на 3: x = 5.',
      en: 'Subtract 9 from both sides: 3x = 15. Then divide by 3: x = 5.'
    }
  },
  {
    q: {
      uz: "Yorug'lik vakuumda taxminan qanday tezlikda harakatlanadi?",
      ru: 'С какой скоростью примерно распространяется свет в вакууме?',
      en: 'Approximately how fast does light travel in a vacuum?'
    },
    options: ['300 000 km/s', '150 000 km/s', '30 000 km/s', '1 080 km/soat'],
    answer: '300 000 km/s',
    explain: {
      uz: "Vakuumda yorug'lik tezligi taxminan c ≈ 3 × 10^8 m/s yoki 300 000 km/s ga teng.",
      ru: 'Скорость света в вакууме составляет примерно c ≈ 300 000 км/с.',
      en: 'The speed of light in a vacuum is approximately 300,000 km/s.'
    }
  },
  {
    q: {
      uz: "Suv formulasida nechta vodorod atomi bor (H2O)?",
      ru: 'Сколько атомов водорода в формуле воды (H2O)?',
      en: 'How many hydrogen atoms are in a water molecule (H2O)?'
    },
    options: ['1 ta', '2 ta', '3 ta', '4 ta'],
    answer: '2 ta',
    explain: {
      uz: "H2O molekulasida 2 ta vodorod (H) va 1 ta kislorod (O) atomi mavjud.",
      ru: 'Молекула H2O содержит 2 атома водорода (H) и 1 атом кислорода (O).',
      en: 'H2O consists of 2 hydrogen (H) atoms and 1 oxygen (O) atom.'
    }
  }
];

function buildSmartSolution(problemText, langCode) {
  const clean = problemText.trim() || '2x + 6 = 14';
  const linearMatch = clean.replace(/\s+/g, '').match(/^(-?\d*)x([+-]\d+)=([+-]?\d+)$/i);

  if (linearMatch) {
    const a = linearMatch[1] === '' || linearMatch[1] === '+' ? 1 : linearMatch[1] === '-' ? -1 : Number(linearMatch[1]);
    const b = Number(linearMatch[2]);
    const c = Number(linearMatch[3]);
    const xVal = (c - b) / a;

    return {
      subject: langCode === 'ru' ? 'Алгебра' : langCode === 'en' ? 'Algebra' : 'Algebra',
      steps:
        langCode === 'ru'
          ? [
              `Исходное уравнение: ${clean}`,
              `Переносим свободный член ${b} в правую часть: ${a}x = ${c - b}`,
              `Делим обе части на ${a}: x = ${xVal}`
            ]
          : langCode === 'en'
          ? [
              `Given equation: ${clean}`,
              `Move constant ${b} to the right side: ${a}x = ${c - b}`,
              `Divide both sides by ${a}: x = ${xVal}`
            ]
          : [
              `Berilgan tenglama: ${clean}`,
              `Ozod had (${b}) ni o'ng tomonga o'tkazamiz: ${a}x = ${c - b}`,
              `Ikkala tomonni ${a} ga bo'lamiz: x = ${xVal}`
            ],
      finalAnswer: `x = ${xVal}`
    };
  }

  return {
    subject: langCode === 'ru' ? 'Универсальный анализ' : langCode === 'en' ? 'General Analysis' : 'Umumiy tahlil',
    steps:
      langCode === 'ru'
        ? [
            `Анализируем условие задачи: «${clean}».`,
            'Определяем известные величины, искомое значение и подходящую формулу или правило.',
            'Выполняем последовательные вычисления и проверяем логичность результата.'
          ]
        : langCode === 'en'
        ? [
            `Analyzing the prompt: "${clean}".`,
            'Identify known values, the target variable, and the relevant rule or formula.',
            'Apply step-by-step reasoning and verify the result.'
          ]
        : [
            `Masala sharti tahlil qilindi: "${clean}".`,
            "Berilgan qiymatlar, topilishi kerak bo'lgan natija va tegishli qoida/formula aniqlanadi.",
            "Ketma-ket amallar bajariladi va javobning mantiqiyligi tekshiriladi."
          ],
    finalAnswer:
      langCode === 'ru'
        ? `Решение по задаче «${clean}» сформировано.`
        : langCode === 'en'
        ? `Solution prepared for "${clean}".`
        : `"${clean}" masalasi bo'yicha bosqichma-bosqich yechim tayyorlandi.`
  };
}

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('brainsolve_lang') || 'uz';
    } catch {
      return 'uz';
    }
  });

  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('brainsolve_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [activeTab, setActiveTab] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [problemInput, setProblemInput] = useState('2x + 6 = 14');
  const [currentSolution, setCurrentSolution] = useState(null);

  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('brainsolve_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [tutorInput, setTutorInput] = useState('');
  const [tutorMessages, setTutorMessages] = useState([
    {
      role: 'assistant',
      text: "Salom! Men BrainSolve AI Tutor. Qaysi mavzu yoki masalani birga tahlil qilamiz?"
    }
  ]);

  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState('');
  const [quizFeedback, setQuizFeedback] = useState(null);
  const [quizScore, setQuizScore] = useState(0);

  const [copiedText, setCopiedText] = useState('');
  const [partnerForm, setPartnerForm] = useState({
    name: '',
    organization: '',
    contact: '',
    message: ''
  });
  const [partnerSent, setPartnerSent] = useState(false);

  const t = UI_TEXT[lang] || UI_TEXT.uz;
  const currentLangObj = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  useEffect(() => {
    try {
      localStorage.setItem('brainsolve_lang', lang);
    } catch {}
    document.documentElement.dir = currentLangObj.dir;
    document.documentElement.lang = lang;
  }, [lang, currentLangObj.dir]);

  useEffect(() => {
    try {
      localStorage.setItem('brainsolve_theme', darkMode ? 'dark' : 'light');
    } catch {}
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem('brainsolve_history', JSON.stringify(history));
    } catch {}
  }, [history]);

  const navItems = useMemo(
    () => [
      { id: 'home', label: t.nav.home, icon: BookOpen },
      { id: 'dashboard', label: t.nav.dashboard, icon: Layers },
      { id: 'solver', label: t.nav.solver, icon: Calculator },
      { id: 'tutor', label: t.nav.tutor, icon: MessageSquare },
      { id: 'quiz', label: t.nav.quiz, icon: CheckCircle2 },
      { id: 'subjects', label: t.nav.subjects, icon: Sparkles },
      { id: 'history', label: t.nav.history, icon: History },
      { id: 'analytics', label: t.nav.analytics, icon: BarChart3 },
      { id: 'settings', label: t.nav.settings, icon: Settings },
      { id: 'partnership', label: t.nav.partnership, icon: Handshake }
    ],
    [t]
  );

  const handleSolve = (e) => {
    if (e) e.preventDefault();
    if (!problemInput.trim()) return;
    const sol = buildSmartSolution(problemInput, lang);
    const entry = {
      id: Date.now(),
      question: problemInput.trim(),
      ...sol,
      createdAt: new Date().toLocaleTimeString()
    };
    setCurrentSolution(entry);
    setHistory((prev) => [entry, ...prev]);
  };

  const handleTutorSend = (e) => {
    e.preventDefault();
    if (!tutorInput.trim()) return;
    const userMsg = tutorInput.trim();
    const reply =
      lang === 'ru'
        ? `По вопросу «${userMsg}»: начнём с основного определения и разберём на простом примере. Какой шаг нужно уточнить?`
        : lang === 'en'
        ? `Regarding "${userMsg}": let's break down the core concept step by step with a clear example. Which part would you like to explore next?`
        : `"${userMsg}" mavzusi bo'yicha: avval asosiy qoidani eslaymiz, keyin sodda misol bilan mustahkamlaymiz. Qaysi qismini chuqurroq ko'raylik?`;

    setTutorMessages((prev) => [
      ...prev,
      { role: 'user', text: userMsg },
      { role: 'assistant', text: reply }
    ]);
    setTutorInput('');
  };

  const handleCheckQuiz = () => {
    if (!selectedOption) return;
    const qObj = QUIZ_QUESTIONS[quizIndex];
    const isCorrect = selectedOption === qObj.answer;
    if (isCorrect && !quizFeedback) {
      setQuizScore((s) => s + 1);
    }
    setQuizFeedback({
      isCorrect,
      explanation: qObj.explain[lang] || qObj.explain.uz
    });
  };

  const handleNextQuiz = () => {
    setSelectedOption('');
    setQuizFeedback(null);
    setQuizIndex((prev) => (prev + 1) % QUIZ_QUESTIONS.length);
  };

  const handleCopy = (val) => {
    navigator.clipboard?.writeText(val);
    setCopiedText(val);
    setTimeout(() => setCopiedText(''), 1800);
  };

  const handlePartnerSubmit = (e) => {
    e.preventDefault();
    if (!partnerForm.name.trim() || !partnerForm.message.trim()) return;
    setPartnerSent(true);
    setPartnerForm({ name: '', organization: '', contact: '', message: '' });
  };

  const accuracyPct = history.length > 0 ? Math.min(100, Math.round(78 + history.length * 2)) : 85;
  const xpPoints = history.length * 25 + quizScore * 30;

  return (
    <div
      className={`min-h-screen transition-colors ${
        darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Top Bar */}
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur ${
          darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/90 border-slate-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <button
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 text-left shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 via-blue-600 to-cyan-400 flex items-center justify-center text-white font-extrabold text-lg shadow">
              B
            </div>
            <div>
              <div className="font-bold leading-tight text-base">{t.brand}</div>
              <div className="text-[11px] opacity-70 hidden sm:block">{t.tagline}</div>
            </div>
          </button>

          {/* Unified Global Language Switcher + Theme + Mobile Menu */}
          <div className="flex items-center gap-2">
            <div
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs sm:text-sm ${
                darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'
              }`}
            >
              <Globe className="w-4 h-4 text-blue-500 shrink-0" />
              <select
                aria-label="Global language selector"
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="bg-transparent font-medium focus:outline-none cursor-pointer"
              >
                {LANGUAGES.map((l) => (
                  <option
                    key={l.code}
                    value={l.code}
                    className={darkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}
                  >
                    {l.flag} {l.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={() => setDarkMode((d) => !d)}
              aria-label="Toggle theme"
              className={`p-2 rounded-xl border ${
                darkMode ? 'bg-slate-800 border-slate-700 text-amber-300' : 'bg-white border-slate-200 text-slate-700'
              }`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen((m) => !m)}
              aria-label="Toggle menu"
              className="lg:hidden p-2 rounded-xl border border-blue-500/30 text-blue-500"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Main Navigation (Hamkorlik at the very end) */}
        <nav
          className={`hidden lg:block border-t ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 flex items-center gap-1 overflow-x-auto py-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                    active
                      ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-sm'
                      : darkMode
                      ? 'text-slate-300 hover:bg-slate-800'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div
            className={`lg:hidden border-t px-4 py-3 space-y-1 ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium ${
                    active
                      ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white'
                      : darkMode
                      ? 'hover:bg-slate-800 text-slate-200'
                      : 'hover:bg-slate-100 text-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'home' && (
          <section className="space-y-8">
            <div
              className={`rounded-3xl p-6 sm:p-10 border ${
                darkMode
                  ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950/60 border-slate-800'
                  : 'bg-gradient-to-br from-white via-blue-50/50 to-violet-50/70 border-slate-200'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-600/15 text-blue-500 mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                7 ta til • Light & Dark • Hamkorlik tayyor
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
                {t.heroTitle}
              </h1>
              <p className="mt-4 text-base sm:text-lg opacity-80 max-w-2xl">{t.heroDesc}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={() => setActiveTab('solver')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold shadow hover:opacity-95"
                >
                  <span>{t.startSolving}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveTab('tutor')}
                  className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold border ${
                    darkMode ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  <MessageSquare className="w-4 h-4 text-blue-500" />
                  <span>{t.openTutor}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {navItems.slice(1, 4).map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`p-5 rounded-2xl border text-left transition hover:border-blue-500 ${
                      darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                    }`}
                  >
                    <Icon className="w-6 h-6 text-blue-500 mb-3" />
                    <div className="font-bold text-lg">{item.label}</div>
                    <div className="text-sm opacity-75 mt-1">
                      {t.tagline}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {activeTab === 'dashboard' && (
          <section className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold">{t.welcome}</h2>
              <p className="opacity-75 text-sm mt-1">{t.tagline}</p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className="text-xs opacity-70">{t.stats.solved}</div>
                <div className="text-2xl font-extrabold mt-1 text-blue-500">{history.length}</div>
              </div>
              <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className="text-xs opacity-70 flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-orange-500" /> {t.stats.streak}
                </div>
                <div className="text-2xl font-extrabold mt-1">4 kun</div>
              </div>
              <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className="text-xs opacity-70">{t.stats.accuracy}</div>
                <div className="text-2xl font-extrabold mt-1 text-emerald-500">{accuracyPct}%</div>
              </div>
              <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className="text-xs opacity-70 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-violet-500" /> {t.stats.xp}
                </div>
                <div className="text-2xl font-extrabold mt-1 text-violet-500">{xpPoints} XP</div>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'solver' && (
          <section className="max-w-3xl space-y-6">
            <h2 className="text-2xl font-bold">{t.solverTitle}</h2>
            <form
              onSubmit={handleSolve}
              className={`p-5 rounded-2xl border space-y-4 ${
                darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <textarea
                rows={3}
                value={problemInput}
                onChange={(e) => setProblemInput(e.target.value)}
                placeholder={t.solverPlaceholder}
                className={`w-full p-3.5 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  darkMode ? 'bg-slate-950 border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
                }`}
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold hover:opacity-95"
              >
                {t.solveBtn}
              </button>
            </form>

            {currentSolution && (
              <div
                className={`p-6 rounded-2xl border space-y-4 ${
                  darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-500/15 text-blue-500">
                    {currentSolution.subject}
                  </span>
                  <button
                    onClick={() => handleCopy(currentSolution.finalAnswer)}
                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700"
                  >
                    {copiedText === currentSolution.finalAnswer ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span>{t.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <ol className="list-decimal list-inside space-y-2 text-sm sm:text-base">
                  {currentSolution.steps.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>

                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 font-bold text-emerald-500">
                  {currentSolution.finalAnswer}
                </div>
              </div>
            )}
          </section>
        )}

        {activeTab === 'tutor' && (
          <section className="max-w-3xl space-y-4">
            <h2 className="text-2xl font-bold">{t.tutorTitle}</h2>
            <div
              className={`p-4 rounded-2xl border h-80 overflow-y-auto space-y-3 ${
                darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              {tutorMessages.map((m, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl max-w-[85%] text-sm ${
                    m.role === 'user'
                      ? 'ml-auto bg-blue-600 text-white'
                      : darkMode
                      ? 'bg-slate-800 text-slate-100'
                      : 'bg-slate-100 text-slate-900'
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>
            <form onSubmit={handleTutorSend} className="flex gap-2">
              <input
                type="text"
                value={tutorInput}
                onChange={(e) => setTutorInput(e.target.value)}
                placeholder={t.tutorPlaceholder}
                className={`flex-1 px-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-300'
                }`}
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-blue-600 text-white font-semibold inline-flex items-center gap-1.5"
              >
                <Send className="w-4 h-4" />
                <span>{t.askBtn}</span>
              </button>
            </form>
          </section>
        )}

        {activeTab === 'quiz' && (
          <section className="max-w-2xl space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">{t.quizTitle}</h2>
              <span className="text-sm font-semibold px-3 py-1 rounded-full bg-violet-500/15 text-violet-500">
                Ball: {quizScore} / {QUIZ_QUESTIONS.length}
              </span>
            </div>

            <div
              className={`p-6 rounded-2xl border space-y-4 ${
                darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="text-xs opacity-60">
                Savol {quizIndex + 1} / {QUIZ_QUESTIONS.length}
              </div>
              <div className="text-lg font-bold">
                {QUIZ_QUESTIONS[quizIndex].q[lang] || QUIZ_QUESTIONS[quizIndex].q.uz}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {QUIZ_QUESTIONS[quizIndex].options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setSelectedOption(opt)}
                    className={`p-3 rounded-xl border text-left font-medium transition ${
                      selectedOption === opt
                        ? 'border-blue-600 bg-blue-600/15 text-blue-500'
                        : darkMode
                        ? 'border-slate-700 hover:bg-slate-800'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={handleCheckQuiz}
                  className="px-4 py-2.5 rounded-xl bg-blue-600 text-white font-semibold"
                >
                  {t.checkAnswer}
                </button>
                <button
                  onClick={handleNextQuiz}
                  className={`px-4 py-2.5 rounded-xl border font-semibold inline-flex items-center gap-1.5 ${
                    darkMode ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{t.nextQuestion}</span>
                </button>
              </div>

              {quizFeedback && (
                <div
                  className={`p-4 rounded-xl border text-sm ${
                    quizFeedback.isCorrect
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500'
                      : 'bg-rose-500/10 border-rose-500/30 text-rose-500'
                  }`}
                >
                  <div className="font-bold mb-1">
                    {quizFeedback.isCorrect ? "To'g'ri javob!" : "Qayta urinib ko'ring"}
                  </div>
                  <div>{quizFeedback.explanation}</div>
                </div>
              )}
            </div>
          </section>
        )}

        {activeTab === 'subjects' && (
          <section className="space-y-6">
            <h2 className="text-2xl font-bold">{t.nav.subjects}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SUBJECT_LIST.map((sub) => (
                <div
                  key={sub.id}
                  className={`p-5 rounded-2xl border space-y-2 ${
                    darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="font-bold text-lg">
                    {lang === 'ru' ? sub.ru : lang === 'en' ? sub.en : sub.uz}
                  </div>
                  <p className="text-sm opacity-75">{sub.descUz}</p>
                  <button
                    onClick={() => setActiveTab('solver')}
                    className="pt-2 inline-flex items-center gap-1 text-sm font-semibold text-blue-500"
                  >
                    <span>{t.startSolving}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'history' && (
          <section className="max-w-3xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">{t.historyTitle}</h2>
              {history.length > 0 && (
                <button
                  onClick={() => setHistory([])}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold bg-rose-500/15 text-rose-500"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>{t.clearHistory}</span>
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <div
                className={`p-8 rounded-2xl border text-center opacity-75 ${
                  darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                {t.noHistory}
              </div>
            ) : (
              <div className="space-y-3">
                {history.map((item) => (
                  <div
                    key={item.id}
                    className={`p-4 rounded-2xl border ${
                      darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs opacity-60 mb-1">
                      <span>{item.subject}</span>
                      <span>{item.createdAt}</span>
                    </div>
                    <div className="font-bold">{item.question}</div>
                    <div className="text-sm text-emerald-500 font-semibold mt-1">{item.finalAnswer}</div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === 'analytics' && (
          <section className="max-w-3xl space-y-5">
            <h2 className="text-2xl font-bold">{t.nav.analytics}</h2>
            <div
              className={`p-6 rounded-2xl border space-y-4 ${
                darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div>
                <div className="flex justify-between text-sm font-semibold mb-1">
                  <span>{t.stats.accuracy}</span>
                  <span>{accuracyPct}%</span>
                </div>
                <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-blue-600" style={{ width: `${accuracyPct}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm font-semibold mb-1">
                  <span>{t.stats.xp}</span>
                  <span>{xpPoints} XP</span>
                </div>
                <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-violet-600" style={{ width: `${Math.min(100, xpPoints)}%` }} />
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'settings' && (
          <section className="max-w-2xl space-y-5">
            <h2 className="text-2xl font-bold">{t.nav.settings}</h2>
            <div
              className={`p-6 rounded-2xl border space-y-4 ${
                darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">Umumiy til / Language</div>
                  <div className="text-xs opacity-70">Butun ilova va javoblar tili</div>
                </div>
                <select
                  value={lang}
                  onChange={(e) => setLang(e.target.value)}
                  className={`px-3 py-2 rounded-xl border text-sm ${
                    darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'
                  }`}
                >
                  {LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.flag} {l.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800">
                <div>
                  <div className="font-semibold">Kunduzgi / Tungi rejim</div>
                  <div className="text-xs opacity-70">Ekran ko'rinishini almashtirish</div>
                </div>
                <button
                  onClick={() => setDarkMode((d) => !d)}
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold"
                >
                  {darkMode ? 'Light Mode' : 'Dark Mode'}
                </button>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'partnership' && (
          <section className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold">{t.partnershipTitle}</h2>
              <p className="opacity-75 text-sm mt-1">{t.partnershipDesc}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className="flex items-center gap-2 font-bold text-sm mb-2">
                  <Mail className="w-4 h-4 text-blue-500" />
                  <span>Email</span>
                </div>
                <div className="text-sm break-all font-medium">maykl200810@gmail.com</div>
                <button
                  onClick={() => handleCopy('maykl200810@gmail.com')}
                  className="mt-3 text-xs text-blue-500 font-semibold"
                >
                  {copiedText === 'maykl200810@gmail.com' ? t.copied : 'Nusxalash'}
                </button>
              </div>

              <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className="flex items-center gap-2 font-bold text-sm mb-2">
                  <Phone className="w-4 h-4 text-emerald-500" />
                  <span>Telefon</span>
                </div>
                <div className="text-sm font-medium">+998772723500</div>
                <button
                  onClick={() => handleCopy('+998772723500')}
                  className="mt-3 text-xs text-blue-500 font-semibold"
                >
                  {copiedText === '+998772723500' ? t.copied : 'Nusxalash'}
                </button>
              </div>

              <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className="flex items-center gap-2 font-bold text-sm mb-2">
                  <Send className="w-4 h-4 text-sky-500" />
                  <span>Telegram</span>
                </div>
                <div className="text-sm font-medium space-y-1">
                  <div>@USD101008</div>
                  <div>@USD272</div>
                </div>
              </div>

              <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className="flex items-center gap-2 font-bold text-sm mb-2">
                  <Instagram className="w-4 h-4 text-pink-500" />
                  <span>Instagram</span>
                </div>
                <div className="text-sm font-medium">@abdulqodir.olimov</div>
              </div>
            </div>

            <form
              onSubmit={handlePartnerSubmit}
              className={`max-w-2xl p-6 rounded-2xl border space-y-4 ${
                darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="font-bold text-lg">Hamkorlik so'rovi yuborish</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={partnerForm.name}
                  onChange={(e) => setPartnerForm({ ...partnerForm, name: e.target.value })}
                  placeholder="Ismingiz"
                  className={`px-3.5 py-2.5 rounded-xl border text-sm ${
                    darkMode ? 'bg-slate-950 border-slate-700' : 'bg-slate-50 border-slate-300'
                  }`}
                />
                <input
                  type="text"
                  value={partnerForm.organization}
                  onChange={(e) => setPartnerForm({ ...partnerForm, organization: e.target.value })}
                  placeholder="Tashkilot / O'quv markazi"
                  className={`px-3.5 py-2.5 rounded-xl border text-sm ${
                    darkMode ? 'bg-slate-950 border-slate-700' : 'bg-slate-50 border-slate-300'
                  }`}
                />
              </div>
              <input
                type="text"
                value={partnerForm.contact}
                onChange={(e) => setPartnerForm({ ...partnerForm, contact: e.target.value })}
                placeholder="Telefon yoki Telegram"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm ${
                  darkMode ? 'bg-slate-950 border-slate-700' : 'bg-slate-50 border-slate-300'
                }`}
              />
              <textarea
                rows={3}
                required
                value={partnerForm.message}
                onChange={(e) => setPartnerForm({ ...partnerForm, message: e.target.value })}
                placeholder="Hamkorlik taklifi..."
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm ${
                  darkMode ? 'bg-slate-950 border-slate-700' : 'bg-slate-50 border-slate-300'
                }`}
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold"
              >
                Yuborish
              </button>
              {partnerSent && (
                <div className="text-sm text-emerald-500 font-semibold">
                  So'rovingiz tayyorlandi! Tezkor aloqa uchun maykl200810@gmail.com yoki +998772723500 ga ham bog'lanishingiz mumkin.
                </div>
              )}
            </form>
          </section>
        )}
      </main>
    </div>
  );
}
