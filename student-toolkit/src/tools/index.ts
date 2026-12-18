/**
 * Tool Engine Main Entry: Auto-registers all modular tools in the SaaS suite.
 */

import './modules/calculators/gpa-calculator';
import './modules/calculators/scientific-calculator';
import './modules/calculators/age-calculator';
import './modules/calculators/percentage-calculator';
import './modules/calculators/bmi-calculator';
import './modules/calculators/gst-calculator';
import './modules/calculators/cgpa-calculator';
import './modules/writing-tools/word-counter-analyzer';
import './modules/ai-tools/ai-essay-outliner';
import './modules/study-tools/flashcard-maker';
import './modules/pdf-tools/pdf-utility-hub';

// PDF Processing Suite Modules
import './modules/pdf/merge-pdf';
import './modules/pdf/split-pdf';
import './modules/pdf/compress-pdf';
import './modules/pdf/rotate-pdf';
import './modules/pdf/pdf-to-jpg';
import './modules/pdf/jpg-to-pdf';
import './modules/pdf/watermark-pdf';
import './modules/pdf/unlock-pdf';
import './modules/pdf/lock-pdf';
import './modules/pdf/extract-pages';

// Image Processing Suite Modules
import './modules/image/image-compressor';
import './modules/image/image-resizer';
import './modules/image/png-to-jpg';
import './modules/image/jpg-to-png';
import './modules/image/webp-converter';
import './modules/image/image-crop';
import './modules/image/rotate-image';
import './modules/image/blur-image';
import './modules/image/image-metadata-viewer';

// Universal AI Platform Tools Modules
import './modules/ai/essay-generator';
import './modules/ai/grammar-checker';
import './modules/ai/text-summarizer';
import './modules/ai/paraphraser';
import './modules/ai/study-notes-generator';
import './modules/ai/quiz-generator';
import './modules/ai/question-generator';
import './modules/ai/resume-generator';
import './modules/ai/cover-letter-generator';

// Writing Tools Engine Modules
import './modules/writing/word-counter';
import './modules/writing/character-counter';
import './modules/writing/sentence-counter';
import './modules/writing/paragraph-counter';
import './modules/writing/case-converter';
import './modules/writing/text-cleaner';
import './modules/writing/duplicate-line-remover';
import './modules/writing/remove-extra-spaces';
import './modules/writing/markdown-converter';
import './modules/writing/html-formatter';
import './modules/writing/json-formatter';
import './modules/writing/xml-formatter';

// Study Tools Platform Modules
import './modules/study/cgpa-calculator';
import './modules/study/percentage-to-cgpa';
import './modules/study/study-planner';
import './modules/study/pomodoro-timer';
import './modules/study/revision-timetable';
import './modules/study/random-question-picker';
import './modules/study/flashcard-creator';
import './modules/study/formula-sheet-generator';
import './modules/study/attendance-calculator';
import './modules/study/exam-countdown';
import './modules/study/test-generator';

export { toolRegistry } from './core/ToolRegistry';
export type { RegisteredTool } from './core/ToolRegistry';
