import { CalculatorDefinition } from '../../../engine/calculator/types';
import { createCalculatorTool } from '../../../engine/calculator/createCalculatorTool';
import { toolRegistry } from '../../../registry/ToolRegistry';

export const gstCalculatorDef: CalculatorDefinition = {
  id: 'gst-calculator',
  slug: 'gst-calculator',
  name: 'GST Calculator',
  shortDescription:
    'Calculate Goods and Services Tax (GST) inclusive and exclusive amounts, CGST, SGST, and IGST tax breakdowns instantly.',
  calculatorCategory: 'financial',
  iconName: 'Receipt',
  tags: ['gst', 'tax', 'finance', 'invoice', 'sales-tax', 'cgst', 'sgst'],
  estimatedTime: 'Instant',

  inputs: [
    {
      id: 'taxMode',
      label: 'Tax Calculation Mode',
      type: 'radio',
      defaultValue: 'exclusive',
      options: [
        { label: 'GST Exclusive', value: 'exclusive', description: 'Add GST to Base Price' },
        { label: 'GST Inclusive', value: 'inclusive', description: 'Remove GST from Total Price' },
      ],
    },
    {
      id: 'amount',
      label: 'Amount (₹ / $)',
      type: 'number',
      defaultValue: 1000,
      min: 0,
      prefix: '₹',
      validation: { required: true, min: 0 },
      placeholder: 'Enter amount',
    },
    {
      id: 'gstRate',
      label: 'GST Slab Rate',
      type: 'radio',
      defaultValue: '18',
      options: [
        { label: '5%', value: '5' },
        { label: '12%', value: '12' },
        { label: '18%', value: '18' },
        { label: '28%', value: '28' },
        { label: 'Custom', value: 'custom' },
      ],
    },
    {
      id: 'customGstRate',
      label: 'Custom GST Rate (%)',
      type: 'number',
      defaultValue: 10,
      min: 0,
      max: 100,
      suffix: '%',
      dependsOn: { fieldId: 'gstRate', value: 'custom' },
      validation: { required: true, min: 0, max: 100 },
    },
    {
      id: 'isInterstate',
      label: 'Interstate Supply (IGST)',
      type: 'checkbox',
      defaultValue: false,
      helpText: 'Check if supply is between different states (IGST instead of CGST+SGST)',
    },
  ],

  formula: {
    title: 'Goods and Services Tax (GST) Formulas',
    formula: 'GST Exclusive = Base * (Rate / 100) | GST Inclusive = Total - [Total / (1 + Rate/100)]',
    variables: [
      { symbol: 'Base', name: 'Net Price', description: 'Price before tax' },
      { symbol: 'Rate', name: 'GST Slab %', description: 'Standard tax percentage rate' },
      { symbol: 'Total', name: 'Gross Price', description: 'Final price including tax' },
    ],
    explanation: 'CGST (Central GST) and SGST (State GST) each equal 50% of total GST amount for intrastate transactions.',
  },

  calculate: (inputs) => {
    const isInclusive = inputs.taxMode === 'inclusive';
    const amount = parseFloat(inputs.amount) || 0;
    const rateStr = inputs.gstRate === 'custom' ? inputs.customGstRate : inputs.gstRate;
    const rate = parseFloat(rateStr) || 0;
    const isInterstate = Boolean(inputs.isInterstate);

    let netAmount = 0;
    let gstAmount = 0;
    let totalAmount = 0;

    if (isInclusive) {
      // Amount is total gross price
      totalAmount = amount;
      netAmount = totalAmount / (1 + rate / 100);
      gstAmount = totalAmount - netAmount;
    } else {
      // Amount is net base price
      netAmount = amount;
      gstAmount = netAmount * (rate / 100);
      totalAmount = netAmount + gstAmount;
    }

    const cgst = isInterstate ? 0 : gstAmount / 2;
    const sgst = isInterstate ? 0 : gstAmount / 2;
    const igst = isInterstate ? gstAmount : 0;

    return {
      primaryOutput: {
        label: 'Total Gross Price',
        value: totalAmount,
        formattedValue: `₹${totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`,
        badge: {
          text: isInclusive ? 'GST Included' : 'GST Added',
          color: 'blue',
        },
        subtitle: `Net Base Price: ₹${netAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })} • Total Tax: ₹${gstAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`,
      },
      secondaryOutputs: [
        {
          id: 'net-amount',
          label: 'Net Base Amount',
          value: netAmount,
          formattedValue: `₹${netAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`,
          highlight: true,
        },
        {
          id: 'total-gst',
          label: `Total GST (${rate}%)`,
          value: gstAmount,
          formattedValue: `₹${gstAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`,
          highlight: true,
        },
        ...(isInterstate
          ? [
              {
                id: 'igst',
                label: `IGST (${rate}%)`,
                value: igst,
                formattedValue: `₹${igst.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`,
              },
            ]
          : [
              {
                id: 'cgst',
                label: `CGST (${rate / 2}%)`,
                value: cgst,
                formattedValue: `₹${cgst.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`,
              },
              {
                id: 'sgst',
                label: `SGST (${rate / 2}%)`,
                value: sgst,
                formattedValue: `₹${sgst.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`,
              },
            ]),
      ],
      steps: isInclusive
        ? [
            {
              stepNumber: 1,
              title: 'Calculate Base Amount from Gross Total',
              expression: `₹${totalAmount} / (1 + ${rate}/100) = ₹${netAmount.toFixed(2)}`,
              explanation: 'Divide inclusive total by (1 + GST rate decimal).',
            },
            {
              stepNumber: 2,
              title: 'Calculate GST Amount',
              expression: `₹${totalAmount} - ₹${netAmount.toFixed(2)} = ₹${gstAmount.toFixed(2)}`,
              explanation: 'Subtract net amount from total gross amount.',
            },
            {
              stepNumber: 3,
              title: 'Tax Split (CGST/SGST/IGST)',
              expression: isInterstate
                ? `IGST (${rate}%) = ₹${igst.toFixed(2)}`
                : `CGST (${rate / 2}%) = ₹${cgst.toFixed(2)} | SGST (${rate / 2}%) = ₹${sgst.toFixed(2)}`,
              explanation: isInterstate ? 'Interstate transaction uses IGST.' : 'Intrastate transaction splits tax equally into CGST and SGST.',
            },
          ]
        : [
            {
              stepNumber: 1,
              title: 'Calculate GST Tax Amount',
              expression: `₹${netAmount} * (${rate} / 100) = ₹${gstAmount.toFixed(2)}`,
              explanation: 'Multiply base price by GST rate.',
            },
            {
              stepNumber: 2,
              title: 'Calculate Final Gross Total',
              expression: `₹${netAmount} + ₹${gstAmount.toFixed(2)} = ₹${totalAmount.toFixed(2)}`,
              explanation: 'Add calculated GST tax amount to net base price.',
            },
            {
              stepNumber: 3,
              title: 'Tax Split (CGST/SGST/IGST)',
              expression: isInterstate
                ? `IGST (${rate}%) = ₹${igst.toFixed(2)}`
                : `CGST (${rate / 2}%) = ₹${cgst.toFixed(2)} | SGST (${rate / 2}%) = ₹${sgst.toFixed(2)}`,
              explanation: isInterstate ? 'Interstate transaction uses IGST.' : 'Intrastate transaction splits tax equally into CGST and SGST.',
            },
          ],
      chart: {
        type: 'pie',
        title: 'Amount vs Tax Component',
        data: [
          { name: 'Net Base Amount', value: Math.round(netAmount), fill: '#2563eb' },
          { name: `GST (${rate}%)`, value: Math.round(gstAmount), fill: '#f59e0b' },
        ],
      },
      explanation: `For an amount of ₹${amount.toLocaleString()} at ${rate}% GST (${
        isInclusive ? 'Inclusive' : 'Exclusive'
      }), Net Price is ₹${netAmount.toFixed(2)} and GST Tax is ₹${gstAmount.toFixed(2)}.`,
    };
  },

  faqs: [
    {
      question: 'What is the difference between GST Inclusive and GST Exclusive?',
      answer:
        'GST Exclusive means tax is added on top of the base price. GST Inclusive means tax is already included in the final price.',
    },
    {
      question: 'What are CGST, SGST, and IGST?',
      answer:
        'CGST is Central GST and SGST is State GST, collected for intra-state sales. IGST is Integrated GST, collected for inter-state sales.',
    },
  ],

  seo: {
    title: 'GST Calculator Online - Calculate Inclusive & Exclusive Tax',
    metaDescription:
      'Free online GST Calculator to calculate GST inclusive and exclusive tax amounts, CGST, SGST, and IGST slab rates (5%, 12%, 18%, 28%).',
    keywords: [
      'gst calculator',
      'calculate gst online',
      'gst inclusive calculator',
      'gst exclusive calculator',
      'cgst sgst igst calculator',
    ],
  },
};

const gstCalculatorTool = createCalculatorTool(gstCalculatorDef);
toolRegistry.register(gstCalculatorTool);
