import { CalculatorDefinition } from '../../../engine/calculator/types';
import { createCalculatorTool } from '../../../engine/calculator/createCalculatorTool';
import { toolRegistry } from '../../../registry/ToolRegistry';

export const percentageCalculatorDef: CalculatorDefinition = {
  id: 'percentage-calculator',
  slug: 'percentage-calculator',
  name: 'Percentage Calculator',
  shortDescription:
    'Calculate percentage of a number, percentage change (increase/decrease), percentage difference, and fraction conversion instantly.',
  calculatorCategory: 'math',
  iconName: 'Percent',
  tags: ['percentage', 'math', 'ratio', 'percentage-increase', 'discount'],
  estimatedTime: 'Instant',

  inputs: [
    {
      id: 'mode',
      label: 'Calculation Mode',
      type: 'radio',
      defaultValue: 'of',
      options: [
        { label: 'X% of Y', value: 'of', description: 'Find percentage amount' },
        { label: 'X is what % of Y?', value: 'is_what', description: 'Find percentage ratio' },
        { label: '% Increase / Decrease', value: 'change', description: 'Percentage change' },
        { label: '% Difference', value: 'diff', description: 'Difference between two values' },
      ],
    },
    {
      id: 'valX',
      label: 'Value X',
      type: 'number',
      defaultValue: 20,
      validation: { required: true },
      placeholder: 'Enter Value X',
    },
    {
      id: 'valY',
      label: 'Value Y',
      type: 'number',
      defaultValue: 150,
      validation: { required: true },
      placeholder: 'Enter Value Y',
    },
  ],

  formula: {
    title: 'Percentage Formulas',
    formula: 'Result = (X / 100) * Y',
    variables: [
      { symbol: 'X', name: 'Percentage or Part Value', description: 'The percentage or given part' },
      { symbol: 'Y', name: 'Base or Total Value', description: 'The reference or total amount' },
    ],
    explanation: 'Percent means "per hundred". 20% equals 20/100 or 0.20.',
  },

  calculate: (inputs) => {
    const mode = inputs.mode || 'of';
    const X = parseFloat(inputs.valX);
    const Y = parseFloat(inputs.valY);

    if (isNaN(X) || isNaN(Y)) {
      return {
        primaryOutput: {
          label: 'Error',
          value: 'Invalid Input',
          formattedValue: 'Please enter valid numbers',
          badge: { text: 'Error', color: 'rose' },
        },
      };
    }

    if (mode === 'of') {
      const result = (X / 100) * Y;
      const remaining = Y - result;

      return {
        primaryOutput: {
          label: `${X}% of ${Y}`,
          value: result,
          formattedValue: Number.isInteger(result) ? result.toString() : result.toFixed(2),
          badge: { text: 'Percentage Amount', color: 'blue' },
          subtitle: `${X}% of total ${Y} is ${result.toFixed(2)}`,
        },
        secondaryOutputs: [
          { id: 'total', label: 'Total Base (Y)', value: Y, formattedValue: Y.toString() },
          {
            id: 'remaining',
            label: 'Remaining Balance (Y - Result)',
            value: remaining,
            formattedValue: remaining.toFixed(2),
          },
          {
            id: 'decimal',
            label: 'Decimal Multiplier',
            value: X / 100,
            formattedValue: (X / 100).toString(),
          },
        ],
        steps: [
          {
            stepNumber: 1,
            title: 'Convert Percentage to Decimal',
            expression: `${X} / 100 = ${X / 100}`,
            explanation: 'Divide percentage X by 100.',
          },
          {
            stepNumber: 2,
            title: 'Multiply by Total Y',
            expression: `${X / 100} * ${Y} = ${result.toFixed(2)}`,
            explanation: 'Multiply the decimal fraction by base value Y.',
          },
        ],
        chart: {
          type: 'pie',
          title: 'Breakdown of Total',
          data: [
            { name: `${X}% Part`, value: Math.abs(result), fill: '#2563eb' },
            { name: 'Remaining', value: Math.abs(remaining), fill: '#e2e8f0' },
          ],
        },
      };
    } else if (mode === 'is_what') {
      if (Y === 0) {
        return {
          primaryOutput: {
            label: 'Error',
            value: 'Division by zero',
            formattedValue: 'Base Y cannot be zero',
            badge: { text: 'Error', color: 'rose' },
          },
        };
      }
      const percent = (X / Y) * 100;

      return {
        primaryOutput: {
          label: `${X} is what % of ${Y}?`,
          value: percent,
          formattedValue: `${percent.toFixed(2)}%`,
          badge: { text: 'Percentage Ratio', color: 'emerald' },
          subtitle: `${X} is ${percent.toFixed(2)}% of ${Y}`,
        },
        secondaryOutputs: [
          {
            id: 'ratio',
            label: 'Fraction Ratio (X/Y)',
            value: `${X}/${Y}`,
            formattedValue: `${X}/${Y} (${(X / Y).toFixed(4)})`,
          },
          {
            id: 'complement',
            label: 'Complement Percentage',
            value: 100 - percent,
            formattedValue: `${(100 - percent).toFixed(2)}%`,
          },
        ],
        steps: [
          {
            stepNumber: 1,
            title: 'Divide Part X by Base Y',
            expression: `${X} / ${Y} = ${(X / Y).toFixed(4)}`,
            explanation: 'Divide the part X by the total Y.',
          },
          {
            stepNumber: 2,
            title: 'Multiply by 100 to get Percentage',
            expression: `${(X / Y).toFixed(4)} * 100 = ${percent.toFixed(2)}%`,
            explanation: 'Convert the decimal ratio into a percentage.',
          },
        ],
        chart: {
          type: 'pie',
          title: 'Proportion View',
          data: [
            { name: `${X} (${percent.toFixed(1)}%)`, value: Math.abs(X), fill: '#10b981' },
            {
              name: `Rest (${(100 - percent).toFixed(1)}%)`,
              value: Math.max(0, Y - X),
              fill: '#cbd5e1',
            },
          ],
        },
      };
    } else if (mode === 'change') {
      if (X === 0) {
        return {
          primaryOutput: {
            label: 'Error',
            value: 'Initial value zero',
            formattedValue: 'Initial value X cannot be zero',
            badge: { text: 'Error', color: 'rose' },
          },
        };
      }
      const change = ((Y - X) / X) * 100;
      const isIncrease = change >= 0;

      return {
        primaryOutput: {
          label: `Percentage Change from ${X} to ${Y}`,
          value: change,
          formattedValue: `${isIncrease ? '+' : ''}${change.toFixed(2)}%`,
          badge: {
            text: isIncrease ? 'Percentage Increase' : 'Percentage Decrease',
            color: isIncrease ? 'emerald' : 'rose',
          },
          subtitle: `Absolute change is ${(Y - X).toFixed(2)}`,
        },
        secondaryOutputs: [
          {
            id: 'diff-abs',
            label: 'Absolute Difference (Y - X)',
            value: Y - X,
            formattedValue: (Y - X).toFixed(2),
          },
          {
            id: 'multiplier',
            label: 'Growth Multiplier (Y / X)',
            value: Y / X,
            formattedValue: (Y / X).toFixed(4),
          },
        ],
        steps: [
          {
            stepNumber: 1,
            title: 'Calculate Absolute Difference',
            expression: `${Y} - ${X} = ${(Y - X).toFixed(2)}`,
            explanation: 'Subtract initial value X from final value Y.',
          },
          {
            stepNumber: 2,
            title: 'Divide by Initial Value X',
            expression: `${(Y - X).toFixed(2)} / ${X} = ${((Y - X) / X).toFixed(4)}`,
            explanation: 'Divide difference by initial value X.',
          },
          {
            stepNumber: 3,
            title: 'Convert to Percentage',
            expression: `${((Y - X) / X).toFixed(4)} * 100 = ${change.toFixed(2)}%`,
            explanation: 'Multiply ratio by 100 to get percentage change.',
          },
        ],
        chart: {
          type: 'bar',
          title: 'Initial vs Final Value',
          data: [
            { name: 'Initial (X)', value: X, fill: '#64748b' },
            { name: 'Final (Y)', value: Y, fill: isIncrease ? '#10b981' : '#ef4444' },
          ],
        },
      };
    } else {
      // Percentage difference
      const avg = (Math.abs(X) + Math.abs(Y)) / 2;
      if (avg === 0) {
        return {
          primaryOutput: {
            label: 'Percentage Difference',
            value: 0,
            formattedValue: '0%',
            badge: { text: 'Identical', color: 'slate' },
          },
        };
      }
      const diffPercent = (Math.abs(X - Y) / avg) * 100;

      return {
        primaryOutput: {
          label: `Percentage Difference between ${X} and ${Y}`,
          value: diffPercent,
          formattedValue: `${diffPercent.toFixed(2)}%`,
          badge: { text: 'Percentage Difference', color: 'indigo' },
          subtitle: `Absolute difference is ${Math.abs(X - Y).toFixed(2)}`,
        },
        secondaryOutputs: [
          {
            id: 'avg',
            label: 'Average of X & Y',
            value: avg,
            formattedValue: avg.toFixed(2),
          },
          {
            id: 'abs-diff',
            label: 'Absolute Difference |X - Y|',
            value: Math.abs(X - Y),
            formattedValue: Math.abs(X - Y).toFixed(2),
          },
        ],
        steps: [
          {
            stepNumber: 1,
            title: 'Calculate Absolute Difference |X - Y|',
            expression: `|${X} - ${Y}| = ${Math.abs(X - Y).toFixed(2)}`,
            explanation: 'Find absolute difference between X and Y.',
          },
          {
            stepNumber: 2,
            title: 'Calculate Average (X + Y) / 2',
            expression: `(${X} + ${Y}) / 2 = ${avg.toFixed(2)}`,
            explanation: 'Find average of both numbers.',
          },
          {
            stepNumber: 3,
            title: 'Divide Difference by Average and Multiply by 100',
            expression: `(${Math.abs(X - Y).toFixed(2)} / ${avg.toFixed(2)}) * 100 = ${diffPercent.toFixed(2)}%`,
            explanation: 'Compute relative difference percentage.',
          },
        ],
        chart: {
          type: 'bar',
          title: 'Comparison of Values',
          data: [
            { name: 'Value X', value: X, fill: '#3b82f6' },
            { name: 'Value Y', value: Y, fill: '#8b5cf6' },
          ],
        },
      };
    }
  },

  faqs: [
    {
      question: 'How do you calculate percentage increase or decrease?',
      answer:
        'Subtract the old value from the new value, divide by the old value, and multiply by 100.',
    },
    {
      question: 'What is the difference between percentage change and percentage difference?',
      answer:
        'Percentage change compares a new value against an original initial value (directional). Percentage difference compares two numbers relative to their average (non-directional).',
    },
  ],

  seo: {
    title: 'Percentage Calculator - Calculate X% of Y, % Change & Difference',
    metaDescription:
      'Free online Percentage Calculator to calculate percentage of numbers, percentage change, percentage difference, and discount ratios.',
    keywords: [
      'percentage calculator',
      'calculate percentage',
      'percent increase calculator',
      'percentage change',
      'percent difference',
    ],
  },
};

const percentageCalculatorTool = createCalculatorTool(percentageCalculatorDef);
toolRegistry.register(percentageCalculatorTool);
