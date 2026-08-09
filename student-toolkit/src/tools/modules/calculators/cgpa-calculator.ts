import { CalculatorDefinition } from '../../../engine/calculator/types';
import { createCalculatorTool } from '../../../engine/calculator/createCalculatorTool';
import { toolRegistry } from '../../../registry/ToolRegistry';
import { CourseItem } from '../../../engine/calculator/components/inputs/CourseListInput';

export const cgpaCalculatorDef: CalculatorDefinition = {
  id: 'cgpa-calculator',
  slug: 'cgpa-calculator',
  name: 'CGPA Calculator',
  shortDescription:
    'Calculate your Cumulative Grade Point Average (CGPA/GPA), total credit points, academic classification, and equivalent percentage score.',
  calculatorCategory: 'education',
  iconName: 'GraduationCap',
  tags: ['cgpa', 'gpa', 'academic', 'grades', 'college', 'university', 'grades-converter'],
  estimatedTime: 'Instant',

  inputs: [
    {
      id: 'scale',
      label: 'Grading Scale System',
      type: 'dropdown',
      defaultValue: '10',
      options: [
        { label: '10.0 Grading Scale (CBCS / Indian Universities)', value: '10' },
        { label: '4.0 Grading Scale (US / International Standard)', value: '4' },
        { label: '5.0 Grading Scale (European / Nigerian System)', value: '5' },
      ],
    },
    {
      id: 'courses',
      label: 'Course Grades & Credit Hours',
      type: 'course-list',
      defaultValue: [
        { id: '1', name: 'Mathematics I', gradePoint: 10, credits: 4 },
        { id: '2', name: 'Computer Programming', gradePoint: 9, credits: 4 },
        { id: '3', name: 'Physics & Lab', gradePoint: 8, credits: 3 },
        { id: '4', name: 'Technical English', gradePoint: 9, credits: 2 },
      ] as CourseItem[],
    },
  ],

  formula: {
    title: 'Weighted CGPA Formula',
    formula: 'CGPA = ∑ (Credit_i × GradePoint_i) / ∑ Credit_i',
    variables: [
      { symbol: 'Credit_i', name: 'Credit Hours', description: 'Weightage or course credits' },
      { symbol: 'GradePoint_i', name: 'Grade Point', description: 'Grade obtained in course (e.g. 10 for O/A+)' },
    ],
    explanation:
      'CGPA is calculated by dividing total grade points earned across all courses by the total sum of credit hours attempted.',
  },

  calculate: (inputs) => {
    const scale = inputs.scale || '10';
    const courses: CourseItem[] = Array.isArray(inputs.courses) ? inputs.courses : [];

    if (courses.length === 0) {
      return {
        primaryOutput: {
          label: 'Error',
          value: 'No Courses Added',
          formattedValue: 'Please add at least one course',
          badge: { text: 'Error', color: 'rose' },
        },
      };
    }

    let totalPoints = 0;
    let totalCredits = 0;

    courses.forEach((c) => {
      const g = typeof c.gradePoint === 'number' ? c.gradePoint : parseFloat(c.gradePoint) || 0;
      const cr = typeof c.credits === 'number' ? c.credits : parseFloat(c.credits) || 1;
      totalPoints += g * cr;
      totalCredits += cr;
    });

    if (totalCredits === 0) {
      return {
        primaryOutput: {
          label: 'Error',
          value: 'Zero Credits',
          formattedValue: 'Total credits must be greater than zero',
          badge: { text: 'Error', color: 'rose' },
        },
      };
    }

    const cgpa = totalPoints / totalCredits;

    // Equivalent Percentage Calculation
    let percentage = 0;
    if (scale === '10') {
      percentage = cgpa * 9.5; // Standard CBSE/AICTE/UGC conversion
    } else if (scale === '4') {
      percentage = (cgpa / 4) * 100;
    } else {
      percentage = (cgpa / 5) * 100;
    }

    // Academic Classification / Distinction
    let classification = 'Pass Class';
    let badgeColor: 'emerald' | 'blue' | 'amber' | 'purple' = 'emerald';

    if (scale === '10') {
      if (cgpa >= 8.5) {
        classification = 'First Class with Distinction';
        badgeColor = 'emerald';
      } else if (cgpa >= 6.75) {
        classification = 'First Class';
        badgeColor = 'blue';
      } else if (cgpa >= 5.5) {
        classification = 'Second Class';
        badgeColor = 'amber';
      } else {
        classification = 'Pass Class';
      }
    } else if (scale === '4') {
      if (cgpa >= 3.7) {
        classification = 'Summa Cum Laude (Distinction)';
        badgeColor = 'emerald';
      } else if (cgpa >= 3.5) {
        classification = 'Magna Cum Laude';
        badgeColor = 'blue';
      } else if (cgpa >= 3.0) {
        classification = 'Cum Laude (First Class)';
        badgeColor = 'blue';
      } else {
        classification = 'Satisfactory Progress';
        badgeColor = 'amber';
      }
    }

    return {
      primaryOutput: {
        label: 'Cumulative GPA (CGPA)',
        value: cgpa,
        formattedValue: `${cgpa.toFixed(2)} / ${scale}.0`,
        badge: { text: classification, color: badgeColor },
        subtitle: `Equivalent Percentage Score: ~${percentage.toFixed(1)}%`,
      },
      secondaryOutputs: [
        {
          id: 'total-credits',
          label: 'Total Credit Hours',
          value: totalCredits,
          formattedValue: `${totalCredits} Credits`,
          highlight: true,
        },
        {
          id: 'total-points',
          label: 'Total Quality Points Earned',
          value: totalPoints,
          formattedValue: `${totalPoints.toFixed(1)} Points`,
          highlight: true,
        },
        {
          id: 'percentage',
          label: 'Equivalent Percentage',
          value: `${percentage.toFixed(1)}%`,
          formattedValue: `${percentage.toFixed(1)}%`,
        },
        {
          id: 'course-count',
          label: 'Courses Evaluated',
          value: courses.length,
          formattedValue: `${courses.length} Courses`,
        },
      ],
      steps: [
        {
          stepNumber: 1,
          title: 'Calculate Course Quality Points',
          expression: courses
            .map((c) => `${c.name || 'Course'}: ${c.gradePoint} × ${c.credits} = ${c.gradePoint * c.credits}`)
            .join(' | '),
          explanation: 'Multiply grade point by credit hours for each individual course.',
        },
        {
          stepNumber: 2,
          title: 'Sum Quality Points and Credits',
          expression: `Total Points = ${totalPoints.toFixed(1)} | Total Credits = ${totalCredits}`,
          explanation: 'Sum up all quality points and total credit hours.',
        },
        {
          stepNumber: 3,
          title: 'Divide Points by Credits',
          expression: `${totalPoints.toFixed(1)} / ${totalCredits} = ${cgpa.toFixed(2)}`,
          explanation: 'Divide total points by total credits to obtain weighted CGPA.',
        },
      ],
      chart: {
        type: 'bar',
        title: 'Grade Points per Course',
        data: courses.map((c) => ({
          name: c.name || 'Course',
          value: c.gradePoint,
          fill: c.gradePoint >= 8 ? '#10b981' : c.gradePoint >= 6 ? '#2563eb' : '#f59e0b',
        })),
      },
      explanation: `Your CGPA is ${cgpa.toFixed(2)} on a ${scale}.0 scale, giving you an equivalent percentage score of approximately ${percentage.toFixed(1)}%.`,
    };
  },

  faqs: [
    {
      question: 'How is CGPA converted to percentage?',
      answer:
        'In the 10-point scale (CBSE/AICTE), CGPA is converted to percentage by multiplying by 9.5 (Percentage = CGPA × 9.5).',
    },
    {
      question: 'What is the difference between GPA and CGPA?',
      answer:
        'GPA is the grade point average for a single semester, whereas CGPA is the cumulative average across all semesters combined.',
    },
  ],

  seo: {
    title: 'CGPA Calculator - Convert CGPA to Percentage & Calculate GPA',
    metaDescription:
      'Free online CGPA Calculator for college and university students. Calculate CGPA on 10.0, 4.0, or 5.0 scales and convert CGPA to percentage instantly.',
    keywords: [
      'cgpa calculator',
      'gpa calculator',
      'cgpa to percentage',
      'cumulative grade point average',
      'grades calculator',
    ],
  },
};

const cgpaCalculatorTool = createCalculatorTool(cgpaCalculatorDef);
toolRegistry.register(cgpaCalculatorTool);
