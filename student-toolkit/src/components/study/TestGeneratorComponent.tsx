import React, { useState, useEffect, useRef } from 'react';
import { EXAMS_DATABASE, EXAM_CATEGORIES, ExamInfo } from '../../data/examsData';
import { providerLayer } from '../../engine/ai/ProviderLayer';
import { formatCleanHumanText, formatPdfSafeText } from '../../utils/textFormatter';
import { generateNonRepeatingQuestions, normalizeQuestionSignature } from '../../data/fallbackQuestions';
import {
  parseQuestionJson,
  isValidRawQuestion,
  computeTopicStats,
  loadHistory,
  saveHistory,
  buildShareText,
  type HistoryEntry,
} from './mockTestHelpers';
import { Share2 as ShareIcon, History as HistoryIcon, Repeat as RepeatIcon, TrendingUp as TrendIcon } from 'lucide-react';
import {
  Sparkles,
  Search,
  Clock,
  Award,
  CheckCircle2,
  XCircle,
  AlertCircle,
  HelpCircle,
  FileText,
  Upload,
  Download,
  RotateCcw,
  Check,
  ChevronRight,
  ChevronLeft,
  Bookmark,
  Send,
  BarChart2,
  BookOpen,
  Zap,
  Target,
  Brain,
  Shield,
  Percent,
} from 'lucide-react';

export interface QuestionItem {
  id: number;
  question: string;
  options: string[]; // A, B, C, D
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  topic?: string;
}

export type QuestionStatus = 'unvisited' | 'answered' | 'unanswered' | 'review' | 'answered_review';

export const TestGeneratorComponent: React.FC<{ initialExamId?: string }> = ({ initialExamId }) => {
  // Step navigation: 'config' | 'generating' | 'test' | 'analysis'
  const [step, setStep] = useState<'config' | 'generating' | 'test' | 'analysis'>('config');

  // Config State
  const [selectedExamId, setSelectedExamId] = useState<string>('jee-main');
  const [customExamName, setCustomExamName] = useState<string>('');
  const [examSearchQuery, setExamSearchQuery] = useState<string>('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('All');
  const [subjectsText, setSubjectsText] = useState<string>('Physics, Chemistry, Mathematics');
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [positiveMarks, setPositiveMarks] = useState<number>(4);
  const [negativeMarks, setNegativeMarks] = useState<number>(-1);
  const [timeLimitMins, setTimeLimitMins] = useState<number>(15);
  const [isUntimed, setIsUntimed] = useState<boolean>(false);
  const [sourceMode, setSourceMode] = useState<'ai' | 'notes'>('ai');
  const [notesContent, setNotesContent] = useState<string>('');
  const [difficultyLevel, setDifficultyLevel] = useState<'Easy' | 'Moderate' | 'Hard' | 'Exam Standard'>('Exam Standard');

  // Generated Test State
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [activeQuestionIdx, setActiveQuestionIdx] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({});
  const [questionStatuses, setQuestionStatuses] = useState<Record<number, QuestionStatus>>({});
  
  // Timer State
  const [secondsRemaining, setSecondsRemaining] = useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [testStartTime, setTestStartTime] = useState<number>(0);
  const [testEndTime, setTestEndTime] = useState<number>(0);

  // Modal State
  const [showSubmitModal, setShowSubmitModal] = useState<boolean>(false);
  const [generationProgress, setGenerationProgress] = useState<string>('Initializing AI Exam Engine...');

  // Persistent anti-repetition registry across tests
  const seenQuestionsRef = useRef<Set<string>>(new Set<string>());

  // Where the questions came from, per-question timing, history and keyboard actions
  const [generationInfo, setGenerationInfo] = useState<{ ai: number; bank: number }>({ ai: 0, bank: 0 });
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [configNotice, setConfigNotice] = useState<string>('');
  const [shareNotice, setShareNotice] = useState<string>('');
  const timeSpentRef = useRef<Record<number, number>>({});
  const enteredAtRef = useRef<number>(0);
  const activeIdxRef = useRef<number>(0);
  const resultSavedRef = useRef<boolean>(false);
  const actionsRef = useRef<{ select: (k: 'A' | 'B' | 'C' | 'D') => void; next: () => void; mark: () => void; prev: () => void } | null>(null);
  activeIdxRef.current = activeQuestionIdx;

  // Time spent on the question being left (used for the per-topic time analysis)
  const commitTime = () => {
    const now = Date.now();
    if (enteredAtRef.current) {
      const idx = activeIdxRef.current;
      timeSpentRef.current[idx] = (timeSpentRef.current[idx] || 0) + (now - enteredAtRef.current);
    }
    enteredAtRef.current = now;
  };

  // Preselect the exam from the page (exam landing pages) or from ?exam=... in the address, and load past results
  useEffect(() => {
    const wanted = initialExamId || new URLSearchParams(window.location.search).get('exam');
    const exam = wanted ? EXAMS_DATABASE.find((e) => e.id === wanted) : undefined;
    if (exam) handleSelectExam(exam);
    setHistory(loadHistory());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialExamId]);

  // Keyboard shortcuts while taking the test: A-D or 1-4 answer, N next, M mark, P previous
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (step !== 'test' || e.ctrlKey || e.metaKey || e.altKey) return;
      const el = e.target as HTMLElement | null;
      if (el && ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName)) return;
      const a = actionsRef.current;
      if (!a) return;
      const k = e.key.toLowerCase();
      if (['a', 'b', 'c', 'd'].includes(k)) a.select(k.toUpperCase() as 'A' | 'B' | 'C' | 'D');
      else if (['1', '2', '3', '4'].includes(k)) a.select((['A', 'B', 'C', 'D'] as const)[Number(k) - 1]);
      else if (k === 'n' || e.key === 'ArrowRight') a.next();
      else if (k === 'm') a.mark();
      else if (k === 'p' || e.key === 'ArrowLeft') a.prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(`st_seen_q_${selectedExamId}`);
      if (stored) {
        const list = JSON.parse(stored);
        if (Array.isArray(list)) {
          list.forEach((sig: string) => {
            if (typeof sig === 'string') seenQuestionsRef.current.add(sig);
          });
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, [selectedExamId]);

  const recordSeenQuestions = (items: QuestionItem[]) => {
    items.forEach((item) => {
      const sig = normalizeQuestionSignature(item.question);
      if (sig) seenQuestionsRef.current.add(sig);
    });
    try {
      const arr = Array.from(seenQuestionsRef.current).slice(-400);
      localStorage.setItem(`st_seen_q_${selectedExamId}`, JSON.stringify(arr));
    } catch {
      // Ignore storage errors
    }
  };

  // Active Exam Object helper
  const activeExam = EXAMS_DATABASE.find((e) => e.id === selectedExamId) || EXAMS_DATABASE[0];
  const examTitle = selectedExamId === 'custom-exam' ? (customExamName.trim() || 'Custom Online Exam') : activeExam.name;

  // Handle Exam Selection Change
  const handleSelectExam = (exam: ExamInfo) => {
    setSelectedExamId(exam.id);
    if (exam.id !== 'custom-exam') {
      setSubjectsText(exam.popularSubjects.join(', '));
      setQuestionCount(exam.defaultQuestions);
      setTimeLimitMins(exam.defaultTimeMins);
      setPositiveMarks(exam.defaultPositiveMarks);
      setNegativeMarks(exam.defaultNegativeMarks);
    }
  };

  // Handle File Upload for Study Notes
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (text) {
        setNotesContent(text.slice(0, 15000)); // cap at 15k chars
      }
    };
    reader.readAsText(file);
  };

  // Timer Effect
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && !isUntimed && secondsRemaining > 0) {
      interval = setInterval(() => {
        setSecondsRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            handleFinalSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, isUntimed, secondsRemaining]);

  // Generate Mock Test via AI
  // Start a test from a list of questions (new test, "retry my mistakes", "practise weak topics")
  const beginTest = (list: QuestionItem[], info: { ai: number; bank: number }, minutes?: number) => {
    const numbered = list.map((q, i) => ({ ...q, id: i + 1 }));
    setQuestions(numbered);
    setUserAnswers({});
    const initStatuses: Record<number, QuestionStatus> = {};
    numbered.forEach((_, idx) => {
      initStatuses[idx] = idx === 0 ? 'unanswered' : 'unvisited';
    });
    setQuestionStatuses(initStatuses);
    setGenerationInfo(info);
    timeSpentRef.current = {};
    enteredAtRef.current = Date.now();
    setConfigNotice('');
    setShareNotice('');
    setActiveQuestionIdx(0);
    setSecondsRemaining((minutes ?? timeLimitMins) * 60);
    setTestStartTime(Date.now());
    setIsTimerRunning(true);
    setStep('test');
  };

  const AI_BATCH_SIZE = 12; // questions asked per AI call, so long tests are never cut off

  const handleGenerateTest = async () => {
    setStep('generating');
    setGenerationProgress(`Preparing ${questionCount} questions for ${examTitle}...`);

    const systemPrompt = `You are a senior national examiner and question setter for ${examTitle}. Generate high-quality multiple-choice questions (MCQs) in valid JSON format.

CRITICAL WRITING & FORMATTING RULES:
1. Write ALL questions, options, and explanations in plain, clean, natural human text.
2. NEVER use raw LaTeX symbols, dollar signs ($), \\frac, \\text, \\sqrt, or raw code formatting.
3. Express variables, formulas, and units in readable plain text: 'mass m', 'radius R', 'velocity v0', 'mu', fractions like 2/5, roots like sqrt(g*R).
4. Every question must have exactly one correct option, and the answer key must be right. Double-check calculations before answering.`;

    const collected: QuestionItem[] = [];
    const sigs = new Set<string>();
    let aiUnavailable = false;
    let noProgress = 0;

    const toQuestion = (q: any, idx: number): QuestionItem => ({
      id: idx + 1,
      question: formatCleanHumanText(q.question),
      options: q.options.map((opt: string, oIdx: number) => {
        const cleaned = formatCleanHumanText(opt);
        const letter = ['A', 'B', 'C', 'D'][oIdx];
        return /^[A-D][).]\s*/.test(cleaned) ? cleaned : `${letter}) ${cleaned}`;
      }),
      correctAnswer: q.correctAnswer.trim().toUpperCase().charAt(0) as 'A' | 'B' | 'C' | 'D',
      explanation: formatCleanHumanText(q.explanation || '') || 'Work through each option and eliminate the ones that contradict the core concept.',
      topic: formatCleanHumanText(q.topic || '') || (subjectsText.split(',')[0] || 'Core Subject').trim(),
    });

    try {
      while (collected.length < questionCount && !aiUnavailable && noProgress < 2) {
        const want = Math.min(AI_BATCH_SIZE, questionCount - collected.length);
        setGenerationProgress(`Writing questions ${collected.length + 1} to ${collected.length + want} of ${questionCount}...`);
        const avoid = collected.slice(-30).map((q) => `- ${q.question.slice(0, 70)}`).join('\n');
        const userPrompt = `Generate exactly ${want} UNIQUE MCQs for the exam "${examTitle}".
Variation nonce: ${Date.now()}-${Math.floor(Math.random() * 10000)}
Subjects / topics (spread questions across them): ${subjectsText || 'General Core Syllabus'}
Difficulty: ${difficultyLevel}
Every question must test a different concept. Do not repeat any question from earlier tests.
${avoid ? `Questions already written in this test (do NOT repeat or rephrase them):\n${avoid}\n` : ''}${sourceMode === 'notes' && notesContent ? `Base the questions directly on this study material:\n"""${notesContent.slice(0, 6000)}"""` : 'Use authentic past-paper style questions.'}

Return ONLY a valid JSON array, with no other text. Each item:
[{"question": "...", "options": ["A) ...", "B) ...", "C) ...", "D) ..."], "correctAnswer": "A", "explanation": "Short step-by-step solution in plain text.", "topic": "Specific topic name"}]`;

        let accepted = 0;
        try {
          const res = await providerLayer.generate({
            toolId: 'test-generator',
            inputs: { exam: examTitle, subjects: subjectsText, difficulty: difficultyLevel, questionCount: want, seed: `${Date.now()}-${Math.random()}` },
            prompt: userPrompt,
            systemInstruction: systemPrompt,
          });
          if (res.model === 'toolkit-fallback-engine') {
            aiUnavailable = true; // the AI server did not answer
            break;
          }
          for (const raw of parseQuestionJson(res.text)) {
            if (collected.length >= questionCount) break;
            if (!isValidRawQuestion(raw)) continue;
            const q = toQuestion(raw, collected.length);
            if (!q.question || q.question.length < 10) continue;
            const sig = normalizeQuestionSignature(q.question);
            if (sigs.has(sig) || seenQuestionsRef.current.has(sig)) continue;
            sigs.add(sig);
            collected.push(q);
            accepted++;
          }
        } catch (err) {
          console.warn('AI batch failed:', err);
          aiUnavailable = true;
          break;
        }
        if (accepted === 0) noProgress++;
      }
    } catch (err) {
      console.error('Test generation failed:', err);
    }

    // Anything the AI could not provide is topped up from the built-in practice bank (and shown honestly)
    const aiCount = collected.length;
    if (collected.length < questionCount) {
      const seen = new Set<string>(seenQuestionsRef.current);
      sigs.forEach((sg) => seen.add(sg));
      generateNonRepeatingQuestions(examTitle, subjectsText, questionCount - collected.length, seen).forEach((fq) => collected.push(fq));
    }
    recordSeenQuestions(collected);
    beginTest(collected, { ai: aiCount, bank: collected.length - aiCount });
  };

  // CBT Navigation Handlers
  const handleSelectOption = (optionKey: 'A' | 'B' | 'C' | 'D') => {
    setUserAnswers((prev) => ({ ...prev, [activeQuestionIdx]: optionKey }));
  };

  const handleSaveAndNext = () => {
    commitTime();
    const hasAns = userAnswers[activeQuestionIdx] !== undefined;
    setQuestionStatuses((prev) => ({
      ...prev,
      [activeQuestionIdx]: hasAns ? 'answered' : 'unanswered',
    }));

    if (activeQuestionIdx < questions.length - 1) {
      const nextIdx = activeQuestionIdx + 1;
      setActiveQuestionIdx(nextIdx);
      if (questionStatuses[nextIdx] === 'unvisited') {
        setQuestionStatuses((prev) => ({ ...prev, [nextIdx]: 'unanswered' }));
      }
    }
  };

  const handleMarkForReview = () => {
    commitTime();
    const hasAns = userAnswers[activeQuestionIdx] !== undefined;
    setQuestionStatuses((prev) => ({
      ...prev,
      [activeQuestionIdx]: hasAns ? 'answered_review' : 'review',
    }));

    if (activeQuestionIdx < questions.length - 1) {
      const nextIdx = activeQuestionIdx + 1;
      setActiveQuestionIdx(nextIdx);
      if (questionStatuses[nextIdx] === 'unvisited') {
        setQuestionStatuses((prev) => ({ ...prev, [nextIdx]: 'unanswered' }));
      }
    }
  };

  const handleClearResponse = () => {
    setUserAnswers((prev) => {
      const copy = { ...prev };
      delete copy[activeQuestionIdx];
      return copy;
    });
    setQuestionStatuses((prev) => ({
      ...prev,
      [activeQuestionIdx]: 'unanswered',
    }));
  };

  const handleJumpToQuestion = (idx: number) => {
    commitTime();
    setActiveQuestionIdx(idx);
    if (questionStatuses[idx] === 'unvisited') {
      setQuestionStatuses((prev) => ({ ...prev, [idx]: 'unanswered' }));
    }
  };

  actionsRef.current = {
    select: handleSelectOption,
    next: handleSaveAndNext,
    mark: handleMarkForReview,
    prev: () => {
      if (activeQuestionIdx > 0) handleJumpToQuestion(activeQuestionIdx - 1);
    },
  };

  // Submit Test & Calculate Score
  const handleFinalSubmit = () => {
    commitTime();
    setIsTimerRunning(false);
    setTestEndTime(Date.now());
    setShowSubmitModal(false);
    setStep('analysis');
  };

  // Analysis Stats Calculation
  const totalPossibleMarks = questions.length * positiveMarks;
  let scoreObtained = 0;
  let correctCount = 0;
  let incorrectCount = 0;
  let unattemptedCount = 0;

  questions.forEach((q, idx) => {
    const ans = userAnswers[idx];
    if (!ans) {
      unattemptedCount++;
    } else if (ans === q.correctAnswer) {
      correctCount++;
      scoreObtained += positiveMarks;
    } else {
      incorrectCount++;
      scoreObtained += negativeMarks;
    }
  });

  const percentage = Math.max(0, Math.round((scoreObtained / totalPossibleMarks) * 100));
  const totalAttempted = correctCount + incorrectCount;
  const accuracyRate = totalAttempted > 0 ? Math.round((correctCount / totalAttempted) * 100) : 0;
  const totalTimeTakenSec = Math.round((testEndTime - testStartTime) / 1000) || (timeLimitMins * 60 - secondsRemaining);
  const avgTimePerQuestionSec = totalAttempted > 0 ? Math.round(totalTimeTakenSec / totalAttempted) : 0;

  let grade = 'B';
  let gradeColor = 'text-amber-500';
  if (percentage >= 85) { grade = 'A+ (Outstanding)'; gradeColor = 'text-emerald-500'; }
  else if (percentage >= 70) { grade = 'A (Excellent)'; gradeColor = 'text-blue-500'; }
  else if (percentage >= 50) { grade = 'B (Good Pass)'; gradeColor = 'text-amber-500'; }
  else { grade = 'C (Needs Revision)'; gradeColor = 'text-rose-500'; }

  // Topic-by-topic analysis, weak topics and follow-up actions
  const topicStats = computeTopicStats(questions, userAnswers, timeSpentRef.current);
  const weakTopicNames = topicStats.filter((t) => t.attempted > 0 && t.accuracy < 60).map((t) => t.topic);

  useEffect(() => {
    if (step === 'analysis') {
      if (!resultSavedRef.current && questions.length > 0) {
        resultSavedRef.current = true;
        setHistory(
          saveHistory({
            id: String(Date.now()),
            examId: selectedExamId,
            exam: examTitle,
            date: Date.now(),
            score: scoreObtained,
            maxScore: totalPossibleMarks,
            percentage,
            accuracy: accuracyRate,
            correct: correctCount,
            total: questions.length,
          })
        );
      }
    } else {
      resultSavedRef.current = false;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  const handleRetryMistakes = () => {
    const redo = questions.filter((q, i) => userAnswers[i] !== q.correctAnswer);
    if (redo.length === 0) return;
    const minutes = Math.max(5, Math.ceil((redo.length * timeLimitMins) / Math.max(1, questions.length)));
    beginTest(redo, generationInfo, minutes);
  };

  const handlePracticeWeak = () => {
    const names = weakTopicNames.length > 0 ? weakTopicNames : topicStats.slice(0, 2).map((t) => t.topic);
    setSubjectsText(names.join(', '));
    setSourceMode('ai');
    setConfigNotice(`Your weakest topics are filled in: ${names.join(', ')}. Press Generate to practise them.`);
    setStep('config');
  };

  const handleShareResult = async () => {
    const text = buildShareText(examTitle, scoreObtained, totalPossibleMarks, percentage, accuracyRate);
    const url = `${window.location.origin}/study-tools/test-generator?exam=${encodeURIComponent(selectedExamId)}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${examTitle} mock test result`, text, url });
        return;
      }
      await navigator.clipboard.writeText(`${text} ${url}`);
      setShareNotice('Copied. Paste it in WhatsApp, Telegram or Instagram.');
    } catch {
      setShareNotice('Sharing was cancelled or is not available on this device.');
    }
  };

  // PDF Export Generators
  const handleDownloadQuestionPaperPdf = async () => {
    const { PDFDocument, rgb, StandardFonts } = await import('pdf-lib');
    const pdfDoc = await PDFDocument.create();
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    let page = pdfDoc.addPage([595, 842]);
    let y = 800;

    // Header
    page.drawText(`${formatPdfSafeText(examTitle).toUpperCase()} - MOCK QUESTION PAPER`, { x: 40, y, size: 14, font: fontBold, color: rgb(0.1, 0.2, 0.6) });
    y -= 20;
    page.drawText(`Subject(s): ${formatPdfSafeText(subjectsText)} | Total Questions: ${questions.length} | Total Marks: ${totalPossibleMarks}`, { x: 40, y, size: 10, font });
    y -= 15;
    page.drawLine({ start: { x: 40, y }, end: { x: 555, y }, thickness: 1, color: rgb(0.8, 0.8, 0.8) });
    y -= 25;

    questions.forEach((q, idx) => {
      if (y < 100) {
        page = pdfDoc.addPage([595, 842]);
        y = 800;
      }
      const safeQ = formatPdfSafeText(q.question);
      page.drawText(`Q${idx + 1}. ${safeQ.slice(0, 95)}`, { x: 40, y, size: 10, font: fontBold });
      y -= 15;
      q.options.forEach((opt) => {
        const safeOpt = formatPdfSafeText(opt);
        page.drawText(`    ${safeOpt.slice(0, 100)}`, { x: 40, y, size: 9, font });
        y -= 13;
      });
      y -= 10;
    });

    // Answer Key Section
    if (y < 200) {
      page = pdfDoc.addPage([595, 842]);
      y = 800;
    }
    y -= 10;
    page.drawText(`ANSWER KEY & SOLUTIONS`, { x: 40, y, size: 12, font: fontBold, color: rgb(0.1, 0.5, 0.2) });
    y -= 20;

    questions.forEach((q, idx) => {
      if (y < 80) {
        page = pdfDoc.addPage([595, 842]);
        y = 800;
      }
      page.drawText(`Q${idx + 1}: Correct Answer (${q.correctAnswer})`, { x: 40, y, size: 9, font: fontBold });
      y -= 12;
      const safeExp = formatPdfSafeText(q.explanation);
      page.drawText(`Rationale: ${safeExp.slice(0, 120)}`, { x: 50, y, size: 8, font, color: rgb(0.3, 0.3, 0.3) });
      y -= 16;
    });

    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${examTitle.replace(/[^a-z0-9]/gi, '_')}_QuestionPaper.pdf`;
    a.click();
  };

  const handleDownloadReportCardPdf = async () => {
    const { PDFDocument, rgb, StandardFonts } = await import('pdf-lib');
    const pdfDoc = await PDFDocument.create();
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    const page = pdfDoc.addPage([595, 842]);
    let y = 800;

    page.drawText(`STUDENT MOCK TEST SCORECARD & EVALUATION`, { x: 40, y, size: 14, font: fontBold, color: rgb(0.1, 0.4, 0.7) });
    y -= 20;
    page.drawText(`Exam: ${formatPdfSafeText(examTitle)} | Date: ${new Date().toLocaleDateString()}`, { x: 40, y, size: 10, font });
    y -= 15;
    page.drawLine({ start: { x: 40, y }, end: { x: 555, y }, thickness: 1, color: rgb(0.8, 0.8, 0.8) });
    y -= 30;

    // Metrics Box
    page.drawRectangle({ x: 40, y: y - 80, width: 515, height: 90, borderColor: rgb(0.2, 0.4, 0.8), borderWidth: 1, color: rgb(0.96, 0.97, 1) });
    page.drawText(`Score Obtained: ${scoreObtained} / ${totalPossibleMarks} (${percentage}%)`, { x: 60, y: y - 25, size: 12, font: fontBold, color: rgb(0.1, 0.2, 0.6) });
    page.drawText(`Performance Level: ${grade}`, { x: 60, y: y - 42, size: 10, font: fontBold });
    page.drawText(`Accuracy Rate: ${accuracyRate}%  |  Correct: ${correctCount}  |  Incorrect: ${incorrectCount}  |  Unattempted: ${unattemptedCount}`, { x: 60, y: y - 60, size: 9, font });
    
    y -= 110;

    page.drawText(`ITEMIZED QUESTION BREAKDOWN`, { x: 40, y, size: 11, font: fontBold });
    y -= 20;

    questions.forEach((q, idx) => {
      const userAns = userAnswers[idx];
      const isCorrect = userAns === q.correctAnswer;
      const statusText = !userAns ? 'UNATTEMPTED' : isCorrect ? 'CORRECT (+4)' : `INCORRECT (${userAns}) - Ans: ${q.correctAnswer}`;
      
      const safeQ = formatPdfSafeText(q.question);
      page.drawText(`Q${idx + 1}. ${safeQ.slice(0, 65)}...`, { x: 40, y, size: 9, font: fontBold });
      page.drawText(statusText, { x: 440, y, size: 9, font: fontBold, color: !userAns ? rgb(0.5, 0.5, 0.5) : isCorrect ? rgb(0, 0.6, 0.2) : rgb(0.8, 0.1, 0.1) });
      y -= 16;
    });

    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${examTitle.replace(/[^a-z0-9]/gi, '_')}_Scorecard.pdf`;
    a.click();
  };

  // Filtered Exam List
  const filteredExams = EXAMS_DATABASE.filter((exam) => {
    const matchesCat = selectedCategoryFilter === 'All' || exam.category === selectedCategoryFilter;
    const matchesQuery = exam.name.toLowerCase().includes(examSearchQuery.toLowerCase()) || exam.popularSubjects.some((s) => s.toLowerCase().includes(examSearchQuery.toLowerCase()));
    return matchesCat && matchesQuery;
  });

  // Helper for format time MM:SS
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">

      {(step === 'test' || step === 'analysis') && generationInfo.bank > 0 && (
        <div role="status" className="rounded-2xl border border-amber-300/60 bg-amber-50 dark:bg-amber-950/30 px-4 py-3 text-sm text-amber-800 dark:text-amber-200">
          {generationInfo.ai === 0
            ? 'The AI service was busy or unavailable, so this test uses questions from our built-in practice bank.'
            : `${generationInfo.ai} questions were written by AI and ${generationInfo.bank} come from our practice bank because the AI could not finish the set.`}{' '}
          Try again in a few minutes for a fully AI-written test.
        </div>
      )}
      {step === 'test' && (
        <p className="text-xs text-slate-500 dark:text-slate-400">Shortcuts: press A, B, C or D to answer, N for next, M to mark for review, P for previous.</p>
      )}

      {step === 'config' && (configNotice || history.length > 0) && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4">
          {configNotice && (
            <p role="status" className="text-sm font-semibold text-[#5B4BDB] dark:text-[#B3A9FF]">
              {configNotice}
            </p>
          )}
          {history.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <HistoryIcon className="w-4 h-4 text-[#5B4BDB]" /> Your recent tests
                <span className="ml-auto text-xs font-semibold text-slate-500">Best: {Math.max(...history.map((h) => h.percentage))}%</span>
              </h3>
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {history.slice(0, 5).map((h) => (
                  <li key={h.id} className="py-2 flex items-center justify-between gap-3 text-sm">
                    <span className="min-w-0">
                      <span className="font-semibold text-slate-900 dark:text-slate-100 truncate block">{h.exam}</span>
                      <span className="text-xs text-slate-500">{new Date(h.date).toLocaleDateString()} · {h.correct}/{h.total} correct · {h.accuracy}% accuracy</span>
                    </span>
                    <span className={`shrink-0 text-xs font-bold px-2.5 py-1 rounded-full ${h.percentage >= 70 ? 'bg-emerald-100 text-emerald-700' : h.percentage >= 50 ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'}`}>
                      {h.percentage}%
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-slate-500">Saved only in this browser.</p>
            </div>
          )}
        </div>
      )}

      {/* STEP 1: CONFIGURATION WIZARD */}
      {step === 'config' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-8 animate-in fade-in">
          
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 text-xs font-extrabold">
              <Brain className="w-3.5 h-3.5 text-blue-500" />
              <span>AI Exam &amp; Mock Test Engine</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-100 tracking-tight">
              AI Online Test &amp; Exam Paper Generator
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
              Select from 200+ entrance &amp; competitive exams or create a custom test. Generate authentic mock papers with AI or directly from your uploaded study notes and textbook PDFs.
            </p>
          </div>

          {/* 1. Exam Selection Panel */}
          <div className="space-y-4">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-slate-200">
              1. Select Target Exam (200+ Available Exams)
            </label>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 pb-1 overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => setSelectedCategoryFilter('All')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition shrink-0 ${
                  selectedCategoryFilter === 'All'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                All Categories
              </button>
              {EXAM_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition shrink-0 ${
                    selectedCategoryFilter === cat
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Exam Search Bar */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search 200+ exams (e.g. JEE, NEET, UPSC, GATE, CAT, SAT, GRE, USMLE, AP Physics)..."
                value={examSearchQuery}
                onChange={(e) => setExamSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 font-semibold focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Exam Grid Picker */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-h-56 overflow-y-auto pr-1">
              {filteredExams.map((exam) => {
                const isSelected = selectedExamId === exam.id;
                return (
                  <button
                    key={exam.id}
                    type="button"
                    onClick={() => handleSelectExam(exam)}
                    className={`p-3 rounded-2xl text-left border transition flex flex-col justify-between ${
                      isSelected
                        ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-600 dark:border-blue-500 ring-2 ring-blue-500/30'
                        : 'bg-slate-50/50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="font-bold text-xs text-slate-900 dark:text-slate-100 truncate">{exam.name}</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 truncate">
                      {exam.category} • {exam.defaultQuestions} Qs ({exam.defaultTimeMins}m)
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Custom Exam Input Field */}
            {selectedExamId === 'custom-exam' && (
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 space-y-2 animate-in fade-in">
                <label className="block text-xs font-bold text-amber-900 dark:text-amber-300">
                  Enter Custom Exam / Test Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. University Organic Chemistry Midterm / Company Aptitude Test"
                  value={customExamName}
                  onChange={(e) => setCustomExamName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 font-semibold"
                />
              </div>
            )}
          </div>

          {/* 2. Subjects & Source Material */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-slate-200">
                2. Subjects &amp; Topics
              </label>
              <input
                type="text"
                value={subjectsText}
                onChange={(e) => setSubjectsText(e.target.value)}
                placeholder="e.g. Mechanics, Thermodynamics, Electromagnetism"
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 font-semibold"
              />
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Separate multiple subjects or specific chapters with commas.
              </p>
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-slate-200">
                Difficulty Level
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['Easy', 'Moderate', 'Hard', 'Exam Standard'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setDifficultyLevel(lvl)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold transition border ${
                      difficultyLevel === lvl
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 3. Question Origin Mode (AI vs Notes Upload) */}
          <div className="space-y-4 pt-2">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-slate-200">
              3. Question Source Material
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSourceMode('ai')}
                className={`p-4 rounded-2xl border text-left transition flex items-start gap-3 ${
                  sourceMode === 'ai'
                    ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-600 text-blue-900 dark:text-blue-100 ring-2 ring-blue-500/20'
                    : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Sparkles className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-xs">AI &amp; Exam Pattern Generator</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Generate authentic exam-level questions dynamically using AI web knowledge.
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSourceMode('notes')}
                className={`p-4 rounded-2xl border text-left transition flex items-start gap-3 ${
                  sourceMode === 'notes'
                    ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-600 text-blue-900 dark:text-blue-100 ring-2 ring-blue-500/20'
                    : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                <FileText className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-xs">Upload Notes / Book Text</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Create mock questions directly from your class notes or textbook PDF content.
                  </div>
                </div>
              </button>
            </div>

            {sourceMode === 'notes' && (
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3 animate-in fade-in">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    Paste Study Text or Upload File (.txt, .md)
                  </span>
                  <label className="cursor-pointer px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold flex items-center gap-1 transition">
                    <Upload className="w-3.5 h-3.5" /> Upload File
                    <input type="file" accept=".txt,.md,.text" onChange={handleFileUpload} className="hidden" />
                  </label>
                </div>
                <textarea
                  rows={4}
                  value={notesContent}
                  onChange={(e) => setNotesContent(e.target.value)}
                  placeholder="Paste your study guide, textbook summary, or formulas here..."
                  className="w-full p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-500"
                />
              </div>
            )}
          </div>

          {/* 4. Test Constraints (Questions, Time & Marking Scheme) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-2">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Total Questions</label>
              <select
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 font-bold"
              >
                {[5, 10, 15, 20, 25, 30, 50].map((n) => (
                  <option key={n} value={n}>{n} Questions</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Time Limit</label>
              <select
                value={isUntimed ? 'untimed' : timeLimitMins}
                onChange={(e) => {
                  if (e.target.value === 'untimed') setIsUntimed(true);
                  else { setIsUntimed(false); setTimeLimitMins(Number(e.target.value)); }
                }}
                className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 font-bold"
              >
                <option value={10}>10 Minutes</option>
                <option value={15}>15 Minutes</option>
                <option value={30}>30 Minutes</option>
                <option value={45}>45 Minutes</option>
                <option value={60}>60 Minutes (1 Hr)</option>
                <option value={180}>180 Minutes (3 Hrs)</option>
                <option value="untimed">Untimed Practice</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Positive Marks (+)</label>
              <select
                value={positiveMarks}
                onChange={(e) => setPositiveMarks(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 font-bold"
              >
                <option value={1}>+1 Mark</option>
                <option value={2}>+2 Marks</option>
                <option value={3}>+3 Marks</option>
                <option value={4}>+4 Marks</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Negative Marking (-)</label>
              <select
                value={negativeMarks}
                onChange={(e) => setNegativeMarks(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 font-bold"
              >
                <option value={0}>No Negative Marking (0)</option>
                <option value={-0.25}>-0.25 Mark (25%)</option>
                <option value={-0.33}>-0.33 Mark (33%)</option>
                <option value={-0.5}>-0.5 Mark (50%)</option>
                <option value={-1}>-1 Mark</option>
              </select>
            </div>
          </div>

          {/* Action Trigger */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
            <button
              onClick={handleGenerateTest}
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-blue-500/20 transition flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Generate &amp; Start Mock Test</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: GENERATING PROGRESS OVERLAY */}
      {step === 'generating' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center space-y-6 shadow-2xl animate-in fade-in">
          <div className="w-16 h-16 rounded-3xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto animate-bounce shadow-lg">
            <Brain className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">Generating Mock Test Paper</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 animate-pulse">{generationProgress}</p>
          </div>
          <div className="max-w-xs mx-auto bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
            <div className="bg-blue-600 h-full w-2/3 animate-pulse rounded-full" />
          </div>
        </div>
      )}

      {/* STEP 3: CBT EXAMINATION TEST PORTAL */}
      {step === 'test' && questions.length > 0 && (
        <div className="space-y-4 animate-in fade-in">
          
          {/* Top CBT Header */}
          <div className="bg-slate-900 text-white p-4 rounded-2xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400">Online Examination Portal</span>
              <h2 className="text-base font-extrabold truncate">{examTitle}</h2>
              <div className="text-xs text-slate-400 truncate">{subjectsText}</div>
            </div>

            <div className="flex items-center gap-4">
              {!isUntimed && (
                <div className={`px-4 py-2 rounded-xl border flex items-center gap-2 font-mono text-sm font-bold ${
                  secondsRemaining < 300 ? 'bg-rose-950 border-rose-600 text-rose-300 animate-pulse' : 'bg-slate-800 border-slate-700 text-amber-400'
                }`}>
                  <Clock className="w-4 h-4" />
                  <span>{formatTime(secondsRemaining)}</span>
                </div>
              )}

              <button
                onClick={() => setShowSubmitModal(true)}
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs transition shadow-md flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" /> Submit Test
              </button>
            </div>
          </div>

          {/* Main CBT Workspace Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Left: Active Question Card */}
            <div className="md:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xl space-y-6 flex flex-col justify-between min-h-[480px]">
              
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 text-xs">
                  <span className="font-extrabold text-slate-900 dark:text-slate-100">
                    Question {activeQuestionIdx + 1} of {questions.length}
                  </span>
                  <span className="px-2.5 py-1 rounded-md font-mono text-[10px] font-bold bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
                    +{positiveMarks} / {negativeMarks} Marks
                  </span>
                </div>

                <div className="text-sm font-extrabold text-slate-900 dark:text-slate-100 leading-relaxed">
                  {formatCleanHumanText(questions[activeQuestionIdx].question)}
                </div>

                {/* Multiple Choice Options */}
                <div className="space-y-2.5 pt-2">
                  {questions[activeQuestionIdx].options.map((optText, optIdx) => {
                    const optKey = (['A', 'B', 'C', 'D'][optIdx]) as 'A' | 'B' | 'C' | 'D';
                    const isSelected = userAnswers[activeQuestionIdx] === optKey;

                    return (
                      <button
                        key={optKey}
                        type="button"
                        onClick={() => handleSelectOption(optKey)}
                        className={`w-full p-3.5 rounded-2xl text-left text-xs font-semibold transition flex items-center gap-3 border ${
                          isSelected
                            ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20'
                            : 'bg-slate-50 dark:bg-slate-800/60 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700/80 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        <div className={`w-6 h-6 rounded-lg font-bold text-[11px] flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-white text-blue-600' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                        }`}>
                          {optKey}
                        </div>
                        <span className="flex-1">{formatCleanHumanText(optText)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Question Action Controls */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleMarkForReview}
                    className="px-3 py-2 rounded-xl bg-purple-100 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300 hover:bg-purple-200 text-xs font-bold transition flex items-center gap-1"
                  >
                    <Bookmark className="w-3.5 h-3.5" /> Mark for Review
                  </button>
                  <button
                    onClick={handleClearResponse}
                    className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 text-xs font-bold transition"
                  >
                    Clear Response
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    disabled={activeQuestionIdx === 0}
                    onClick={() => handleJumpToQuestion(activeQuestionIdx - 1)}
                    className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 disabled:opacity-40 text-slate-700 dark:text-slate-300 text-xs font-bold transition flex items-center gap-1"
                  >
                    <ChevronLeft className="w-4 h-4" /> Previous
                  </button>
                  <button
                    onClick={handleSaveAndNext}
                    className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition shadow-md flex items-center gap-1"
                  >
                    <span>Save &amp; Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>

            {/* Right: CBT Question Palette Grid */}
            <div className="md:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-xl space-y-4">
              
              <div className="font-extrabold text-xs text-slate-900 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span>Question Palette</span>
                <span className="text-[10px] text-slate-400 font-mono">{questions.length} Items</span>
              </div>

              {/* Legend Summary */}
              <div className="grid grid-cols-2 gap-2 text-[10px] font-semibold text-slate-600 dark:text-slate-400 pb-2 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-md bg-emerald-500 shrink-0" /> Answered
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-md bg-rose-500 shrink-0" /> Unanswered
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-md bg-purple-600 shrink-0" /> Review
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-md bg-slate-200 dark:bg-slate-800 shrink-0" /> Not Visited
                </div>
              </div>

              {/* Grid Buttons */}
              <div className="grid grid-cols-5 gap-2 max-h-72 overflow-y-auto pr-1">
                {questions.map((q, idx) => {
                  const status = questionStatuses[idx] || 'unvisited';
                  const isCurrent = idx === activeQuestionIdx;

                  let btnBg = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
                  if (status === 'answered') btnBg = 'bg-emerald-500 text-white font-bold';
                  else if (status === 'unanswered') btnBg = 'bg-rose-500 text-white font-bold';
                  else if (status === 'review') btnBg = 'bg-purple-600 text-white font-bold';
                  else if (status === 'answered_review') btnBg = 'bg-indigo-600 text-white font-bold ring-2 ring-amber-400';

                  return (
                    <button
                      key={q.id}
                      onClick={() => handleJumpToQuestion(idx)}
                      className={`h-9 rounded-xl text-xs font-mono transition flex items-center justify-center ${btnBg} ${
                        isCurrent ? 'ring-2 ring-blue-600 ring-offset-2 dark:ring-offset-slate-900 scale-105' : ''
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

            </div>

          </div>

          {/* SUBMIT CONFIRMATION MODAL */}
          {showSubmitModal && (
            <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-sm w-full p-6 shadow-2xl space-y-5 animate-in fade-in">
                <div className="text-center space-y-1">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center mx-auto mb-2">
                    <Send className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-slate-100">Submit Exam Test?</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Are you sure you want to complete your test and view score evaluation?</p>
                </div>

                <div className="bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-4 space-y-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <div className="flex justify-between">
                    <span>Total Questions:</span>
                    <span className="font-mono font-bold">{questions.length}</span>
                  </div>
                  <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                    <span>Answered:</span>
                    <span className="font-mono font-bold">{Object.values(userAnswers).length}</span>
                  </div>
                  <div className="flex justify-between text-rose-500">
                    <span>Unanswered:</span>
                    <span className="font-mono font-bold">{questions.length - Object.values(userAnswers).length}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setShowSubmitModal(false)}
                    className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                  >
                    Resume Test
                  </button>
                  <button
                    onClick={handleFinalSubmit}
                    className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition shadow-md"
                  >
                    Submit Now
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      )}

      {/* STEP 4: AUTOMATED AI EVALUATION & SCORECARD ANALYSIS */}
      {step === 'analysis' && (
        <div className="space-y-8 animate-in fade-in">
          
          {/* Top Score Summary Banner */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Automated AI Test Evaluation</span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-100">{examTitle} Result</h2>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{subjectsText}</div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleDownloadQuestionPaperPdf}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 text-xs font-bold transition flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4" /> Paper PDF
                </button>
                <button
                  onClick={handleDownloadReportCardPdf}
                  className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition shadow-md flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4" /> Report Card PDF
                </button>
              </div>
            </div>

            {/* Metrics Dashboard Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/60 space-y-1">
                <div className="text-[10px] font-bold uppercase text-blue-600 dark:text-blue-400 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" /> Total Score
                </div>
                <div className="text-xl sm:text-2xl font-black text-blue-900 dark:text-blue-100 font-mono">
                  {scoreObtained} <span className="text-xs font-semibold text-slate-500">/ {totalPossibleMarks}</span>
                </div>
                <div className="text-[11px] font-bold text-blue-600 dark:text-blue-300">{percentage}% Score</div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-100 dark:border-emerald-900/60 space-y-1">
                <div className="text-[10px] font-bold uppercase text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <Target className="w-3.5 h-3.5" /> Accuracy Rate
                </div>
                <div className="text-xl sm:text-2xl font-black text-emerald-900 dark:text-emerald-100 font-mono">
                  {accuracyRate}%
                </div>
                <div className="text-[11px] font-bold text-emerald-600 dark:text-emerald-300">{correctCount} Correct / {totalAttempted} Attempted</div>
              </div>

              <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/60 border border-purple-100 dark:border-purple-900/60 space-y-1">
                <div className="text-[10px] font-bold uppercase text-purple-600 dark:text-purple-400 flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5" /> Grade Level
                </div>
                <div className={`text-base sm:text-lg font-black ${gradeColor} truncate`}>
                  {grade}
                </div>
                <div className="text-[11px] font-bold text-purple-600 dark:text-purple-300">Exam Evaluation</div>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-100 dark:border-amber-900/60 space-y-1">
                <div className="text-[10px] font-bold uppercase text-amber-600 dark:text-amber-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Time Analytics
                </div>
                <div className="text-xl sm:text-2xl font-black text-amber-900 dark:text-amber-100 font-mono">
                  {formatTime(totalTimeTakenSec)}
                </div>
                <div className="text-[11px] font-bold text-amber-600 dark:text-amber-300">~{avgTimePerQuestionSec}s per question</div>
              </div>
            </div>
          </div>

          {/* Topic analysis and next steps */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-5">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <TrendIcon className="w-5 h-5 text-[#5B4BDB]" /> Topic by topic
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-wider text-slate-500">
                    <th className="py-2 pr-3 font-bold">Topic</th>
                    <th className="py-2 pr-3 font-bold">Correct</th>
                    <th className="py-2 pr-3 font-bold min-w-32">Accuracy</th>
                    <th className="py-2 font-bold">Avg time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {topicStats.map((t) => (
                    <tr key={t.topic}>
                      <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-slate-100">{t.topic}</td>
                      <td className="py-2.5 pr-3 text-slate-600 dark:text-slate-300">{t.correct}/{t.total}</td>
                      <td className="py-2.5 pr-3">
                        <div className="flex items-center gap-2">
                          <div className="h-2 flex-1 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                            <div className={`h-full ${t.attempted === 0 ? 'bg-slate-300' : t.accuracy >= 70 ? 'bg-emerald-500' : t.accuracy >= 50 ? 'bg-amber-500' : 'bg-rose-500'}`} style={{ width: `${t.attempted === 0 ? 4 : Math.max(4, t.accuracy)}%` }} />
                          </div>
                          <span className="w-10 text-xs text-slate-500">{t.attempted === 0 ? '-' : `${t.accuracy}%`}</span>
                        </div>
                      </td>
                      <td className="py-2.5 text-slate-600 dark:text-slate-300">{t.avgSec}s</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {weakTopicNames.length > 0 && (
              <p className="text-sm text-rose-600 dark:text-rose-400 font-semibold">Needs work: {weakTopicNames.join(', ')}</p>
            )}
            <div className="flex flex-wrap gap-3">
              {incorrectCount + unattemptedCount > 0 && (
                <button onClick={handleRetryMistakes} className="inline-flex items-center gap-2 min-h-11 px-4 rounded-xl bg-[#15123A] text-white text-sm font-bold hover:bg-[#221E5A] transition">
                  <RepeatIcon className="w-4 h-4" /> Retry my mistakes ({incorrectCount + unattemptedCount})
                </button>
              )}
              <button onClick={handlePracticeWeak} className="inline-flex items-center gap-2 min-h-11 px-4 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-bold text-slate-800 dark:text-slate-100 hover:border-[#8B7CFF] transition">
                <Target className="w-4 h-4" /> Practise weak topics
              </button>
              <button onClick={handleShareResult} className="inline-flex items-center gap-2 min-h-11 px-4 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-bold text-slate-800 dark:text-slate-100 hover:border-[#8B7CFF] transition">
                <ShareIcon className="w-4 h-4" /> Share result
              </button>
            </div>
            {shareNotice && <p role="status" className="text-xs text-slate-500">{shareNotice}</p>}
            <p className="text-xs text-slate-500">AI can make mistakes in questions and answer keys. If an answer looks wrong, check it with your textbook or teacher.</p>
          </div>

          {/* Detailed Solution Key & Rationale */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" /> Step-by-Step AI Solution Rationale Key
              </h3>
              <button
                onClick={() => setStep('config')}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-md"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Retake / New Test
              </button>
            </div>

            <div className="space-y-6">
              {questions.map((q, idx) => {
                const userAns = userAnswers[idx];
                const isCorrect = userAns === q.correctAnswer;
                const isUnattempted = !userAns;

                return (
                  <div
                    key={q.id}
                    className={`p-5 rounded-2xl border transition space-y-3 ${
                      isUnattempted
                        ? 'bg-slate-50/60 dark:bg-slate-800/30 border-slate-200 dark:border-slate-800'
                        : isCorrect
                        ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/60'
                        : 'bg-rose-50/40 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/60'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="font-extrabold text-slate-900 dark:text-slate-100">
                        Q{idx + 1}. {formatCleanHumanText(q.question)}
                      </div>

                      <div className="flex items-center gap-2">
                        {isUnattempted ? (
                          <span className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                            Unattempted (0 Marks)
                          </span>
                        ) : isCorrect ? (
                          <span className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-emerald-500" /> Correct (+{positiveMarks})
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-400 flex items-center gap-1">
                            <XCircle className="w-3 h-3 text-rose-500" /> Incorrect ({negativeMarks})
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Options list */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs">
                      {q.options.map((opt, oIdx) => {
                        const optKey = (['A', 'B', 'C', 'D'][oIdx]) as 'A' | 'B' | 'C' | 'D';
                        const isUserChoice = userAns === optKey;
                        const isCorrectOption = q.correctAnswer === optKey;

                        let optStyle = 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800';
                        if (isCorrectOption) optStyle = 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-900 dark:text-emerald-200 border-emerald-400 font-bold';
                        else if (isUserChoice && !isCorrect) optStyle = 'bg-rose-100 dark:bg-rose-950/80 text-rose-900 dark:text-rose-200 border-rose-400 font-bold';

                        return (
                          <div key={optKey} className={`p-2.5 rounded-xl border flex items-center justify-between text-xs ${optStyle}`}>
                            <span>{formatCleanHumanText(opt)}</span>
                            {isCorrectOption && <span className="text-[10px] font-mono uppercase bg-emerald-500 text-white px-1.5 py-0.5 rounded font-bold">Correct</span>}
                            {isUserChoice && !isCorrectOption && <span className="text-[10px] font-mono uppercase bg-rose-500 text-white px-1.5 py-0.5 rounded font-bold">Your Choice</span>}
                          </div>
                        );
                      })}
                    </div>

                    {/* Solution rationale */}
                    <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1 text-xs">
                      <div className="font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1 text-[11px]">
                        <Brain className="w-3.5 h-3.5" /> AI Solution Rationale:
                      </div>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                        {formatCleanHumanText(q.explanation)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};

// Fallback question generator helper for offline/network issues (never repeats)
function generateFallbackQuestions(examName: string, subjectStr: string, count: number): QuestionItem[] {
  return generateNonRepeatingQuestions(examName, subjectStr, count, new Set<string>());
}
