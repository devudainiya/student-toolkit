import { CalculatorDefinition } from '../../../engine/calculator/types';
import { createCalculatorTool } from '../../../engine/calculator/createCalculatorTool';
import { toolRegistry } from '../../../registry/ToolRegistry';

export const bmiCalculatorDef: CalculatorDefinition = {
  id: 'bmi-calculator',
  slug: 'bmi-calculator',
  name: 'BMI Calculator',
  shortDescription:
    'Calculate your Body Mass Index (BMI), health classification, ideal weight range, and BMI Prime according to WHO standards.',
  calculatorCategory: 'health',
  iconName: 'Activity',
  tags: ['bmi', 'health', 'weight', 'fitness', 'body-mass-index'],
  estimatedTime: 'Instant',

  inputs: [
    {
      id: 'unitSystem',
      label: 'Unit System',
      type: 'radio',
      defaultValue: 'metric',
      options: [
        { label: 'Metric (cm, kg)', value: 'metric' },
        { label: 'Imperial (ft/in, lbs)', value: 'imperial' },
      ],
    },
    {
      id: 'gender',
      label: 'Gender',
      type: 'radio',
      defaultValue: 'male',
      options: [
        { label: 'Male', value: 'male' },
        { label: 'Female', value: 'female' },
      ],
    },
    {
      id: 'heightMetric',
      label: 'Height (cm)',
      type: 'number',
      defaultValue: 175,
      min: 50,
      max: 260,
      suffix: 'cm',
      dependsOn: { fieldId: 'unitSystem', value: 'metric' },
      validation: { required: true, min: 50, max: 260 },
    },
    {
      id: 'weightMetric',
      label: 'Weight (kg)',
      type: 'number',
      defaultValue: 70,
      min: 20,
      max: 300,
      suffix: 'kg',
      dependsOn: { fieldId: 'unitSystem', value: 'metric' },
      validation: { required: true, min: 20, max: 300 },
    },
    {
      id: 'heightImperial',
      label: 'Height (Feet & Inches)',
      type: 'unit-selector',
      defaultValue: 5,
      defaultUnit: 'ft_in',
      dependsOn: { fieldId: 'unitSystem', value: 'imperial' },
      units: [{ label: 'Feet & Inches', value: 'ft_in' }],
    },
    {
      id: 'weightImperial',
      label: 'Weight (lbs)',
      type: 'number',
      defaultValue: 154,
      min: 40,
      max: 700,
      suffix: 'lbs',
      dependsOn: { fieldId: 'unitSystem', value: 'imperial' },
      validation: { required: true, min: 40, max: 700 },
    },
  ],

  formula: {
    title: 'WHO Body Mass Index Formula',
    formula: 'BMI = weight (kg) / [height (m)]²',
    variables: [
      { symbol: 'weight', name: 'Weight', description: 'Body weight in kilograms' },
      { symbol: 'height', name: 'Height', description: 'Stature in meters' },
    ],
    explanation:
      'For Imperial units: BMI = 703 * weight (lbs) / [height (inches)]². WHO defines healthy BMI between 18.5 and 24.9.',
  },

  calculate: (inputs) => {
    const isMetric = inputs.unitSystem === 'metric';

    let heightMeters = 0;
    let weightKg = 0;
    let heightInches = 0;
    let weightLbs = 0;

    if (isMetric) {
      heightMeters = (parseFloat(inputs.heightMetric) || 175) / 100;
      weightKg = parseFloat(inputs.weightMetric) || 70;
      heightInches = heightMeters * 39.3701;
      weightLbs = weightKg * 2.20462;
    } else {
      const feet = parseFloat(inputs.heightImperial?.val) || 5;
      const inches = parseFloat(inputs.heightImperial?.secondaryVal) || 9;
      heightInches = feet * 12 + inches;
      heightMeters = (heightInches * 2.54) / 100;
      weightLbs = parseFloat(inputs.weightImperial) || 154;
      weightKg = weightLbs / 2.20462;
    }

    if (heightMeters <= 0 || weightKg <= 0) {
      return {
        primaryOutput: {
          label: 'Error',
          value: 'Invalid measurements',
          formattedValue: 'Please enter valid height and weight',
          badge: { text: 'Error', color: 'rose' },
        },
      };
    }

    const bmi = weightKg / (heightMeters * heightMeters);
    const bmiPrime = bmi / 25; // 25 is upper limit of normal weight
    const ponderalIndex = weightKg / Math.pow(heightMeters, 3);

    // Determine WHO Category & Badge
    let category = 'Normal Weight';
    let badgeColor: 'blue' | 'emerald' | 'amber' | 'rose' = 'emerald';

    if (bmi < 18.5) {
      category = 'Underweight';
      badgeColor = 'blue';
    } else if (bmi >= 18.5 && bmi <= 24.9) {
      category = 'Normal Weight';
      badgeColor = 'emerald';
    } else if (bmi >= 25 && bmi <= 29.9) {
      category = 'Overweight';
      badgeColor = 'amber';
    } else if (bmi >= 30 && bmi <= 34.9) {
      category = 'Obesity Class I';
      badgeColor = 'rose';
    } else if (bmi >= 35 && bmi <= 39.9) {
      category = 'Obesity Class II';
      badgeColor = 'rose';
    } else {
      category = 'Severe Obesity Class III';
      badgeColor = 'rose';
    }

    // Ideal healthy weight range for height
    const minHealthyKg = 18.5 * (heightMeters * heightMeters);
    const maxHealthyKg = 24.9 * (heightMeters * heightMeters);
    const minHealthyLbs = minHealthyKg * 2.20462;
    const maxHealthyLbs = maxHealthyKg * 2.20462;

    const healthyRangeStr = isMetric
      ? `${minHealthyKg.toFixed(1)} kg - ${maxHealthyKg.toFixed(1)} kg`
      : `${minHealthyLbs.toFixed(1)} lbs - ${maxHealthyLbs.toFixed(1)} lbs`;

    return {
      primaryOutput: {
        label: 'Body Mass Index (BMI)',
        value: bmi,
        formattedValue: bmi.toFixed(1),
        badge: { text: category, color: badgeColor },
        subtitle: `Ideal Weight Range for your height: ${healthyRangeStr}`,
      },
      secondaryOutputs: [
        {
          id: 'bmi-prime',
          label: 'BMI Prime',
          value: bmiPrime.toFixed(2),
          formattedValue: bmiPrime.toFixed(2),
          description: '< 0.74 Underweight | 0.74-1.0 Normal | > 1.0 Overweight',
        },
        {
          id: 'ponderal',
          label: 'Ponderal Index',
          value: ponderalIndex.toFixed(2),
          formattedValue: `${ponderalIndex.toFixed(2)} kg/m³`,
        },
        {
          id: 'healthy-min',
          label: 'Minimum Normal Weight',
          value: isMetric ? `${minHealthyKg.toFixed(1)} kg` : `${minHealthyLbs.toFixed(1)} lbs`,
          formattedValue: isMetric ? `${minHealthyKg.toFixed(1)} kg` : `${minHealthyLbs.toFixed(1)} lbs`,
        },
        {
          id: 'healthy-max',
          label: 'Maximum Normal Weight',
          value: isMetric ? `${maxHealthyKg.toFixed(1)} kg` : `${maxHealthyLbs.toFixed(1)} lbs`,
          formattedValue: isMetric ? `${maxHealthyKg.toFixed(1)} kg` : `${maxHealthyLbs.toFixed(1)} lbs`,
        },
      ],
      steps: [
        {
          stepNumber: 1,
          title: 'Convert Height to Meters',
          expression: `Height = ${heightMeters.toFixed(2)} m`,
          explanation: 'Convert height from cm or feet/inches to meters.',
        },
        {
          stepNumber: 2,
          title: 'Square the Height',
          expression: `[${heightMeters.toFixed(2)} m]² = ${(heightMeters * heightMeters).toFixed(4)} m²`,
          explanation: 'Multiply height in meters by itself.',
        },
        {
          stepNumber: 3,
          title: 'Divide Weight by Squared Height',
          expression: `${weightKg.toFixed(1)} kg / ${(heightMeters * heightMeters).toFixed(4)} m² = ${bmi.toFixed(1)}`,
          explanation: 'Divide body mass in kg by height squared.',
        },
      ],
      chart: {
        type: 'gauge',
        title: 'WHO BMI Scale',
        gaugeMin: 12,
        gaugeMax: 40,
        gaugeValue: parseFloat(bmi.toFixed(1)),
        gaugeRanges: [
          { label: 'Underweight', min: 12, max: 18.5, color: '#3b82f6' },
          { label: 'Normal', min: 18.5, max: 25, color: '#10b981' },
          { label: 'Overweight', min: 25, max: 30, color: '#f59e0b' },
          { label: 'Obese', min: 30, max: 40, color: '#ef4444' },
        ],
      },
      explanation: `Your BMI is ${bmi.toFixed(1)}, which falls into the "${category}" category according to WHO guidelines.`,
    };
  },

  faqs: [
    {
      question: 'What is a healthy BMI range?',
      answer: 'According to WHO standards, a BMI between 18.5 and 24.9 is considered normal/healthy weight.',
    },
    {
      question: 'Is BMI accurate for athletes or muscular individuals?',
      answer:
        'BMI does not distinguish between muscle mass and fat. Athletes or bodybuilders with high muscle mass may be classified as overweight despite having low body fat.',
    },
  ],

  seo: {
    title: 'BMI Calculator - Body Mass Index & Ideal Weight Chart',
    metaDescription:
      'Free online BMI Calculator to calculate your Body Mass Index (BMI), health category, and ideal healthy weight range according to World Health Organization (WHO) standards.',
    keywords: [
      'bmi calculator',
      'body mass index calculator',
      'calculate bmi',
      'ideal weight calculator',
      'who bmi scale',
    ],
  },
};

const bmiCalculatorTool = createCalculatorTool(bmiCalculatorDef);
toolRegistry.register(bmiCalculatorTool);
