/**
 * Content for the exam landing pages at /mock-test/<slug>.
 * Each page needs its own genuinely useful text (what to practise, how to use the test), so only exams that
 * have this hand-written content get a page. The settings numbers come from examsData.ts (the practice-test defaults).
 * To add an exam: add its entry in examsData.ts, then add a block here.
 */
export interface MockExamPage {
  slug: string; // /mock-test/<slug>
  examId: string; // id in EXAMS_DATABASE
  shortName: string;
  intro: string;
  areas: { subject: string; topics: string[] }[];
  tips: string[];
}

export const MOCK_EXAM_PAGES: MockExamPage[] = [
  {
    slug: 'jee-main',
    examId: 'jee-main',
    shortName: 'JEE Main',
    intro:
      'Practise JEE Main style questions in Physics, Chemistry and Mathematics with a timer, negative marking and a full solution for every question. Each test is newly written by AI, so you can keep practising without seeing the same paper twice.',
    areas: [
      { subject: 'Physics', topics: ['Kinematics and laws of motion', 'Work, energy and rotational motion', 'Thermodynamics and kinetic theory', 'Electrostatics and current electricity', 'Optics and modern physics'] },
      { subject: 'Chemistry', topics: ['Mole concept and atomic structure', 'Chemical bonding and thermodynamics', 'Equilibrium and electrochemistry', 'Organic reaction mechanisms', 'Coordination compounds'] },
      { subject: 'Mathematics', topics: ['Quadratic equations and sequences', 'Calculus: limits, derivatives, integrals', 'Coordinate geometry', 'Probability and permutations', 'Vectors and 3D geometry'] },
    ],
    tips: [
      'Take a short test right after finishing a chapter, then use "Practise weak topics" to repeat what you got wrong.',
      'Pay attention to your average time per question in the topic table. If a topic is slow, practise it separately.',
      'Use negative marking on from the start so you learn when to skip a question.',
    ],
  },
  {
    slug: 'neet-ug',
    examId: 'neet-ug',
    shortName: 'NEET UG',
    intro:
      'Biology, Physics and Chemistry practice in the NEET UG format, with a question palette, mark-for-review and a step-by-step solution after every test. Use it for quick daily practice between your full-length papers.',
    areas: [
      { subject: 'Biology', topics: ['Cell structure and cell division', 'Human physiology', 'Genetics and evolution', 'Plant physiology', 'Ecology and biotechnology'] },
      { subject: 'Physics', topics: ['Mechanics and gravitation', 'Thermal physics and waves', 'Electricity and magnetism', 'Ray and wave optics', 'Atoms and nuclei'] },
      { subject: 'Chemistry', topics: ['Physical chemistry numericals', 'Periodic table and bonding', 'Organic chemistry basics', 'Biomolecules and polymers', 'p-block and d-block elements'] },
    ],
    tips: [
      'Biology carries the most questions, so practise it daily in short sets and review the explanations.',
      'Use "Retry my mistakes" the next day, when you have partly forgotten the answers.',
      'Treat the AI answer key as a study aid. Confirm anything doubtful with your NCERT textbook.',
    ],
  },
  {
    slug: 'upsc-prelims',
    examId: 'upsc-cse-prelims-gs',
    shortName: 'UPSC Prelims GS',
    intro:
      'General Studies practice for UPSC Civil Services Prelims: polity, history, geography, economy, environment and current affairs. Build the habit of eliminating options and deciding when a question is worth the negative marking risk.',
    areas: [
      { subject: 'Polity & Governance', topics: ['Constitution and fundamental rights', 'Parliament and judiciary', 'Local government', 'Constitutional bodies'] },
      { subject: 'History & Culture', topics: ['Modern Indian history and freedom movement', 'Ancient and medieval India', 'Art, architecture and culture'] },
      { subject: 'Geography, Economy & Environment', topics: ['Indian and world geography', 'Budget, banking and inflation', 'Biodiversity, climate change and ecology'] },
    ],
    tips: [
      'Mark the questions you guessed, then compare them with the solution key to learn which guesses were lucky.',
      'Current affairs questions are generated from general knowledge. Always verify recent facts with a newspaper or official source.',
      'Practise in 40-minute sets so that time pressure feels normal on exam day.',
    ],
  },
  {
    slug: 'ssc-cgl',
    examId: 'ssc-cgl-tier1',
    shortName: 'SSC CGL Tier 1',
    intro:
      'Practise the four SSC CGL Tier 1 sections: reasoning, general awareness, quantitative aptitude and English. Speed matters in this exam, so the test shows your average time for each topic.',
    areas: [
      { subject: 'Quantitative Aptitude', topics: ['Percentage, profit and loss', 'Time, speed and work', 'Algebra and geometry', 'Data interpretation'] },
      { subject: 'Reasoning', topics: ['Series and analogy', 'Coding-decoding and blood relations', 'Syllogism and Venn diagrams'] },
      { subject: 'English & General Awareness', topics: ['Error spotting and fill in the blanks', 'Synonyms, antonyms, idioms', 'Static GK and basic science'] },
    ],
    tips: [
      'Aim to keep your average time per question under the limit shown in the topic table.',
      'Start with the section you are strongest in to build confidence, then move to harder ones.',
      'Re-attempt only your wrong answers using "Retry my mistakes" to turn errors into marks.',
    ],
  },
  {
    slug: 'ibps-po-prelims',
    examId: 'ibps-po-prelims',
    shortName: 'IBPS PO Prelims',
    intro:
      'Quantitative aptitude, reasoning ability and English language practice for IBPS PO Prelims, with sectional topic analysis and a small negative mark so you learn to avoid blind guesses.',
    areas: [
      { subject: 'Quantitative Aptitude', topics: ['Number series and simplification', 'Data interpretation', 'Arithmetic: ratio, interest, mixtures', 'Quadratic equations'] },
      { subject: 'Reasoning Ability', topics: ['Seating arrangement and puzzles', 'Inequalities and syllogism', 'Input-output and direction sense'] },
      { subject: 'English Language', topics: ['Reading comprehension', 'Cloze test and sentence rearrangement', 'Error detection'] },
    ],
    tips: [
      'Puzzles take the most time. Practise them in a separate short test and watch your time per question.',
      'Try the same test again after a week to see whether your accuracy improved.',
      'Share your score with a friend to practise together.',
    ],
  },
  {
    slug: 'cat',
    examId: 'cat-exam',
    shortName: 'CAT',
    intro:
      'Verbal ability and reading comprehension, data interpretation with logical reasoning, and quantitative aptitude: the three CAT areas in one short practice test with a timer and detailed solutions.',
    areas: [
      { subject: 'Verbal Ability & Reading Comprehension', topics: ['Reading passages', 'Para jumbles and summaries', 'Odd sentence out'] },
      { subject: 'Data Interpretation & Logical Reasoning', topics: ['Tables, charts and caselets', 'Arrangements and sets', 'Games and tournaments'] },
      { subject: 'Quantitative Aptitude', topics: ['Arithmetic and algebra', 'Geometry and mensuration', 'Number system and modern maths'] },
    ],
    tips: [
      'CAT rewards selection. Practise skipping a question quickly and returning to it with mark-for-review.',
      'Read the solutions for questions you got right too, to find faster methods.',
      'Use harder difficulty settings once your accuracy is steady.',
    ],
  },
  {
    slug: 'gate-cs',
    examId: 'gate-cs',
    shortName: 'GATE CS',
    intro:
      'Practise GATE Computer Science topics such as data structures, algorithms, operating systems, networks, DBMS and discrete maths, with a timer, negative marking and worked solutions.',
    areas: [
      { subject: 'Core Subjects', topics: ['Data structures and algorithms', 'Operating systems', 'Computer networks', 'DBMS and SQL', 'Theory of computation'] },
      { subject: 'Mathematics & Aptitude', topics: ['Discrete mathematics and graph theory', 'Probability and linear algebra', 'Digital logic', 'General aptitude'] },
    ],
    tips: [
      'Choose one or two subjects in the subject box for focused revision before a full-length test.',
      'Check numerical answers yourself. AI can make calculation errors.',
      'Use the topic table to decide what to revise next.',
    ],
  },
  {
    slug: 'rrb-ntpc',
    examId: 'rrb-ntpc',
    shortName: 'RRB NTPC',
    intro:
      'General awareness, mathematics and reasoning practice for RRB NTPC with a timer and negative marking. Short daily tests help you stay consistent before the exam.',
    areas: [
      { subject: 'Mathematics', topics: ['Number system and percentage', 'Profit and loss, interest', 'Time and work, speed and distance', 'Geometry and mensuration'] },
      { subject: 'Reasoning', topics: ['Analogies and series', 'Coding-decoding', 'Venn diagrams and puzzles'] },
      { subject: 'General Awareness', topics: ['Indian history and polity', 'Geography and science basics', 'Static GK and current affairs'] },
    ],
    tips: [
      'Do one short test every day and track your percentage in the recent tests list.',
      'Practise weak topics in the next test instead of repeating everything.',
      'Verify current affairs facts with an up-to-date source.',
    ],
  },
  {
    slug: 'cuet-ug',
    examId: 'cuet-ug',
    shortName: 'CUET UG',
    intro:
      'Practise the CUET UG General Test and English language sections, and add your own domain subject in the topic box. Take a timed test and see which topics need more work.',
    areas: [
      { subject: 'General Test', topics: ['Quantitative reasoning', 'Logical and analytical reasoning', 'General knowledge and current affairs'] },
      { subject: 'English Language', topics: ['Reading comprehension', 'Vocabulary and verbal ability', 'Grammar and sentence correction'] },
    ],
    tips: [
      'Type your domain subject, for example Physics or Economics, in the topics box to practise it too.',
      'You can paste your own study notes and get questions based on them.',
      'Check the official notification for the current pattern. The practice settings here are only a guide and can be changed.',
    ],
  },
  {
    slug: 'ugc-net-paper-1',
    examId: 'ugc-net-paper1',
    shortName: 'UGC NET Paper 1',
    intro:
      'Practise UGC NET Paper 1 topics such as teaching aptitude, research aptitude, comprehension, reasoning, ICT and higher education, then review the explanation for each question.',
    areas: [
      { subject: 'Teaching & Research', topics: ['Teaching aptitude and learner characteristics', 'Research methods and ethics', 'Evaluation systems'] },
      { subject: 'Aptitude & General Awareness', topics: ['Reading comprehension', 'Logical reasoning and data interpretation', 'ICT basics', 'People, development and environment', 'Higher education in India'] },
    ],
    tips: [
      'There is no negative marking in this practice set by default, so try attempting every question.',
      'Read the explanations carefully. Paper 1 questions often repeat the same ideas.',
      'Confirm any fact that matters with an official or textbook source.',
    ],
  },
];

export const getMockExamPage = (slug: string) => MOCK_EXAM_PAGES.find((p) => p.slug === slug);
