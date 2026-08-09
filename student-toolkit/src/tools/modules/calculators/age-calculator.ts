import { CalculatorDefinition } from '../../../engine/calculator/types';
import { createCalculatorTool } from '../../../engine/calculator/createCalculatorTool';
import { toolRegistry } from '../../../registry/ToolRegistry';

const getZodiac = (day: number, month: number) => {
  const dates = [20, 19, 21, 20, 21, 21, 23, 23, 23, 23, 22, 22];
  const signs = [
    'Capricorn',
    'Aquarius',
    'Pisces',
    'Aries',
    'Taurus',
    'Gemini',
    'Cancer',
    'Leo',
    'Virgo',
    'Libra',
    'Scorpio',
    'Sagittarius',
  ];
  return day < dates[month - 1] ? signs[month - 1] : signs[month % 12];
};

const getChineseZodiac = (year: number) => {
  const animals = [
    'Monkey',
    'Rooster',
    'Dog',
    'Pig',
    'Rat',
    'Ox',
    'Tiger',
    'Rabbit',
    'Dragon',
    'Snake',
    'Horse',
    'Goat',
  ];
  return animals[year % 12];
};

export const ageCalculatorDef: CalculatorDefinition = {
  id: 'age-calculator',
  slug: 'age-calculator',
  name: 'Age Calculator',
  shortDescription:
    'Calculate your exact age in years, months, days, hours, and minutes with next birthday countdown and zodiac insights.',
  calculatorCategory: 'date',
  iconName: 'Calendar',
  tags: ['age', 'date', 'birthday', 'zodiac', 'time-calculator'],
  estimatedTime: 'Instant',

  inputs: [
    {
      id: 'birthDate',
      label: 'Date of Birth',
      type: 'date',
      defaultValue: '2000-01-15',
      validation: { required: true },
      tooltip: 'Select your exact date of birth',
    },
    {
      id: 'targetDate',
      label: 'Age at Date (Default: Today)',
      type: 'date',
      defaultValue: new Date().toISOString().split('T')[0],
      validation: { required: true },
      tooltip: 'Target date to measure your age against',
    },
  ],

  formula: {
    title: 'Date Difference Algorithm',
    formula: 'Age = TargetDate - BirthDate',
    variables: [
      { symbol: 'TargetDate', name: 'Target Date', description: 'The date for calculation (e.g. today)' },
      { symbol: 'BirthDate', name: 'Birth Date', description: 'Your date of birth' },
    ],
    explanation: 'Accounts for leap years, variable month lengths (28-31 days), and exact time boundaries.',
  },

  calculate: (inputs) => {
    const birth = new Date(inputs.birthDate);
    const target = new Date(inputs.targetDate);

    if (isNaN(birth.getTime()) || isNaN(target.getTime()) || target < birth) {
      return {
        primaryOutput: {
          label: 'Error',
          value: 'Invalid Dates',
          formattedValue: 'Target date must be after birth date',
          badge: { text: 'Invalid', color: 'rose' },
        },
      };
    }

    let years = target.getFullYear() - birth.getFullYear();
    let months = target.getMonth() - birth.getMonth();
    let days = target.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const previousMonth = new Date(target.getFullYear(), target.getMonth(), 0);
      days += previousMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    // Total units
    const diffMs = target.getTime() - birth.getTime();
    const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const totalHours = totalDays * 24;
    const totalMinutes = totalHours * 60;
    const totalWeeks = Math.floor(totalDays / 7);

    // Next birthday countdown
    const nextBday = new Date(target.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBday < target) {
      nextBday.setFullYear(target.getFullYear() + 1);
    }
    const nextBdayDiffMs = nextBday.getTime() - target.getTime();
    const nextBdayDays = Math.ceil(nextBdayDiffMs / (1000 * 60 * 60 * 24));
    const nextBdayMonths = Math.floor(nextBdayDays / 30);
    const remainingBdayDays = nextBdayDays % 30;

    // Day of birth & Zodiac
    const dayOfWeek = birth.toLocaleDateString('en-US', { weekday: 'long' });
    const westernZodiac = getZodiac(birth.getDate(), birth.getMonth() + 1);
    const chineseZodiac = getChineseZodiac(birth.getFullYear());

    return {
      primaryOutput: {
        label: 'Your Exact Age',
        value: `${years} Years, ${months} Months, ${days} Days`,
        formattedValue: `${years} Years, ${months} Months, ${days} Days`,
        badge: { text: `${totalDays.toLocaleString()} Days Lived`, color: 'emerald' },
        subtitle: `Born on a ${dayOfWeek} • Western: ${westernZodiac} • Chinese: ${chineseZodiac}`,
      },
      secondaryOutputs: [
        {
          id: 'next-bday',
          label: 'Next Birthday In',
          value: `${nextBdayMonths}m ${remainingBdayDays}d`,
          formattedValue: `${nextBdayMonths} Months, ${remainingBdayDays} Days`,
          highlight: true,
        },
        {
          id: 'total-months',
          label: 'Total Months',
          value: years * 12 + months,
          formattedValue: `${(years * 12 + months).toLocaleString()} Months`,
        },
        {
          id: 'total-weeks',
          label: 'Total Weeks',
          value: totalWeeks,
          formattedValue: `${totalWeeks.toLocaleString()} Weeks`,
        },
        {
          id: 'total-hours',
          label: 'Total Hours',
          value: totalHours,
          formattedValue: `${totalHours.toLocaleString()} Hrs`,
        },
        {
          id: 'total-minutes',
          label: 'Total Minutes',
          value: totalMinutes,
          formattedValue: `${totalMinutes.toLocaleString()} Mins`,
        },
      ],
      steps: [
        {
          stepNumber: 1,
          title: 'Year Difference',
          expression: `${target.getFullYear()} - ${birth.getFullYear()} = ${target.getFullYear() - birth.getFullYear()} Years`,
          explanation: 'Subtract birth year from target year.',
        },
        {
          stepNumber: 2,
          title: 'Month & Day Adjustment',
          expression: `Adjusted for month boundaries: ${months} Months, ${days} Days`,
          explanation: 'Borrow days from preceding month if target day is earlier than birth day.',
        },
        {
          stepNumber: 3,
          title: 'Total Time Units Conversion',
          expression: `${diffMs} ms / 86,400,000 ms = ${totalDays.toLocaleString()} Total Days`,
          explanation: 'Convert millisecond difference into total days, hours, and minutes.',
        },
      ],
      chart: {
        type: 'pie',
        title: 'Age Composition',
        data: [
          { name: 'Years', value: years, fill: '#2563eb' },
          { name: 'Months', value: months, fill: '#10b981' },
          { name: 'Days', value: days, fill: '#f59e0b' },
        ],
      },
      explanation: `You are exactly ${years} years, ${months} months, and ${days} days old. Your next birthday is in ${nextBdayDays} days!`,
    };
  },

  faqs: [
    {
      question: 'How is exact age calculated in leap years?',
      answer:
        'The calculator uses standard Gregorian calendar logic where leap years (366 days) are factored into day offsets automatically.',
    },
    {
      question: 'Can I calculate my age on a future date?',
      answer:
        'Yes! Simply change the "Age at Date" parameter to any future date to find out how old you will be then.',
    },
    {
      question: 'How is the next birthday countdown calculated?',
      answer:
        'It calculates the number of days between the target date and your upcoming birth anniversary date.',
    },
  ],

  seo: {
    title: 'Exact Age Calculator - Calculate Age in Years, Months & Days',
    metaDescription:
      'Free online Age Calculator to calculate your exact age in years, months, days, hours, and minutes. Includes zodiac sign and next birthday countdown.',
    keywords: [
      'age calculator',
      'exact age calculator',
      'calculate age online',
      'chronological age calculator',
      'date of birth calculator',
    ],
  },
};

const ageCalculatorTool = createCalculatorTool(ageCalculatorDef);
toolRegistry.register(ageCalculatorTool);
