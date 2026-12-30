const fs = require('fs');
const path = 'D:/llcailabs/llcailabs-site/products.json';
const raw = fs.readFileSync(path, 'utf8');
const NL = raw.includes('\r\n') ? '\r\n' : '\n';

const entry = {
  slug: 'kuizku',
  section: 'apps',
  type: 'App',
  category: 'Education',
  name: 'KuizKu',
  packageId: 'com.llcailabs.kuizku',
  playUrl: 'https://play.google.com/store/apps/details?id=com.llcailabs.kuizku',
  status: 'live',
  tagline: 'Practise school subjects, prepare for exams, and track your learning progress.',
  intro: 'KuizKu is a study app for primary and secondary school learners in Malaysia. Pick a subject and level, practise from the published question bank, sit a timed mock exam, then review each answer with its explanation and see where your accuracy is slipping. Core practice runs on your device and needs no account.',
  applicationCategory: 'EducationalApplication',
  minAndroid: 'Android 7.0 or later',
  banner: '/assets/products/kuizku/banner-kuizku.png',
  bannerWidth: 1024,
  bannerHeight: 500,
  screens: [
    { file: 'shot-1.webp', w: 720, h: 1280, alt: 'KuizKu cover graphic: the home screen with recent score, the level switcher, an Analysis shortcut and the subject list' },
    { file: 'shot-2.webp', w: 720, h: 1280, alt: 'KuizKu exam tab listing Primary Quick Mock, Primary Subject Mock and Secondary Quick Mock with time, question count and scope' },
    { file: 'shot-3.webp', w: 720, h: 1280, alt: 'KuizKu quiz screen showing a Bahasa Melayu question answered correctly, with the explanation underneath' },
    { file: 'shot-4.webp', w: 720, h: 1280, alt: 'KuizKu history tab listing past quick mock attempts with score, subject scope and date' },
    { file: 'shot-5.webp', w: 720, h: 1280, alt: 'KuizKu analysis screen showing overall accuracy, questions answered, practice stats, subject performance and an accuracy trend' }
  ],
  features: [
    'Question banks for Bahasa Melayu, English, Mathematics, Science, History, Additional Mathematics, Physics, Chemistry and Biology',
    'Primary Years 1–6 and Secondary Form 1–5, with the level switchable from the home screen',
    'Quiz practice per subject: answer, get instant feedback with an explanation, then move to the next question',
    'Timed mock exams for both levels: a 10-minute mixed quick mock and a 30-minute single-subject mock',
    'Exam history showing date, scope, correct count and percentage for every attempt',
    'Favorites, so a question worth redoing is one tap away',
    'Analysis of overall accuracy, questions answered and per-subject performance',
    'Weekly accuracy trend, so practice progress is visible rather than guessed',
    'Question banks update online without reinstalling the app; core practice runs on the device and needs no account'
  ],
  privacyUrl: '/kuizku/privacy-policy.html',
  supportUrl: '/support/',
  dataDeletionUrl: '/data-deletion/',
  faq: [
    { q: 'Does KuizKu need an account?', a: 'No. Practice, mock exams, history and analysis work without signing in, and your learning activity stays on your device.' },
    { q: 'Does KuizKu work offline?', a: 'Practice runs from the question bank already on the device. The app also checks online for updated banks, so new content arrives without reinstalling the whole app.' },
    { q: 'Which levels and subjects are covered?', a: 'Primary Years 1–6 and Secondary Form 1–5. Subjects include Bahasa Melayu, English, Mathematics, Science, History, Additional Mathematics, Physics, Chemistry and Biology — which ones you see depends on the level you pick.' },
    { q: 'How much practice is there?', a: 'The published bank carries roughly 500 questions per subject and level, and the app adds subjects and papers over time through its content updates.' },
    { q: 'Are there ads?', a: 'The Google Play listing states that the app contains ads.' }
  ]
};

const indented = JSON.stringify(entry, null, 2)
  .split('\n')
  .map(line => '    ' + line)
  .join(NL);

const oldText = `${NL}    },${NL}    {${NL}      "slug": "sudoku",`;
const newText = `${NL}    },${NL}${indented},${NL}    {${NL}      "slug": "sudoku",`;
if (!raw.includes(oldText)) throw new Error('anchor not found');
fs.writeFileSync(path, raw.replace(oldText, newText));
JSON.parse(fs.readFileSync(path, 'utf8'));
console.log('inserted; products now:', JSON.parse(fs.readFileSync(path, 'utf8')).products.length);
