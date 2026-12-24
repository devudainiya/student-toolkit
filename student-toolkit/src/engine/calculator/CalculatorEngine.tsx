import React, { useState, useEffect, useCallback, Suspense, lazy } from 'react';
import {
  CalculatorDefinition,
  CalculationResult,
  CalculationHistoryItem,
} from './types';
import { NumberInput } from './components/inputs/NumberInput';
import { SliderInput } from './components/inputs/SliderInput';
import { DropdownInput } from './components/inputs/DropdownInput';
import { CheckboxInput } from './components/inputs/CheckboxInput';
import { RadioInput } from './components/inputs/RadioInput';
import { DatePickerInput } from './components/inputs/DatePickerInput';
import { UnitSelectorInput } from './components/inputs/UnitSelectorInput';
import { CourseListInput } from './components/inputs/CourseListInput';
import { ResultsCard } from './components/display/ResultsCard';
import { FormulaDisplay } from './components/display/FormulaDisplay';
import { CalculationSteps } from './components/display/CalculationSteps';
// The chart library (recharts) is large, so it is only downloaded when a calculator actually shows a chart
const CalculatorChart = lazy(() => import('./components/display/CalculatorChart').then((m) => ({ default: m.CalculatorChart })));
import { CalculationHistory } from './components/display/CalculationHistory';
import { CalculatorActions } from './components/display/CalculatorActions';
import { BlogSuggestionsWidget } from './components/display/BlogSuggestionsWidget';
import { RotateCcw, Calculator as CalcIcon, AlertCircle } from 'lucide-react';

interface CalculatorEngineProps {
  definition: CalculatorDefinition;
}

export const CalculatorEngine: React.FC<CalculatorEngineProps> = ({ definition }) => {
  // Initialize default input values
  const getInitialInputs = useCallback(() => {
    const initial: Record<string, any> = {};
    definition.inputs.forEach((input) => {
      if (input.type === 'unit-selector') {
        initial[input.id] = {
          val: input.defaultValue ?? '',
          unit: input.defaultUnit || input.units?.[0]?.value || '',
          secondaryVal: '',
        };
      } else {
        initial[input.id] = input.defaultValue;
      }
    });
    return initial;
  }, [definition]);

  const [inputs, setInputs] = useState<Record<string, any>>(getInitialInputs);
  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [historyTrigger, setHistoryTrigger] = useState(0);

  // Validate inputs
  const validate = useCallback((): boolean => {
    const newErrors: Record<string, string | null> = {};
    let isValid = true;

    definition.inputs.forEach((config) => {
      // Check dependency
      if (
        config.dependsOn &&
        inputs[config.dependsOn.fieldId] !== config.dependsOn.value
      ) {
        return;
      }

      const val = inputs[config.id];
      const rules = config.validation;

      if (rules) {
        if (rules.required) {
          if (
            val === undefined ||
            val === null ||
            val === '' ||
            (typeof val === 'object' && val.val === '')
          ) {
            newErrors[config.id] = rules.customMessage || `${config.label} is required`;
            isValid = false;
            return;
          }
        }

        if (typeof val === 'number') {
          if (rules.min !== undefined && val < rules.min) {
            newErrors[config.id] = rules.customMessage || `Minimum value is ${rules.min}`;
            isValid = false;
          } else if (rules.max !== undefined && val > rules.max) {
            newErrors[config.id] = rules.customMessage || `Maximum value is ${rules.max}`;
            isValid = false;
          }
        }

        if (rules.customValidator) {
          const customErr = rules.customValidator(val, inputs);
          if (customErr) {
            newErrors[config.id] = customErr;
            isValid = false;
          }
        }
      }
    });

    setErrors(newErrors);
    return isValid;
  }, [definition, inputs]);

  // Recalculate whenever inputs change
  const runCalculation = useCallback(() => {
    if (!validate()) return;

    try {
      const calcResult = definition.calculate(inputs);
      setResult(calcResult);

      // Save calculation to history
      if (calcResult && calcResult.primaryOutput) {
        const historyItem: CalculationHistoryItem = {
          id: Math.random().toString(36).substring(2, 9),
          calculatorId: definition.id,
          calculatorName: definition.name,
          timestamp: Date.now(),
          inputs: { ...inputs },
          primaryResult: calcResult.primaryOutput,
          summaryText:
            calcResult.summaryText ||
            `${calcResult.primaryOutput.label}: ${calcResult.primaryOutput.formattedValue} ${calcResult.primaryOutput.unit || ''}`,
        };

        const storageKey = `calc_history_${definition.id}`;
        try {
          const existing = JSON.parse(localStorage.getItem(storageKey) || '[]');
          const updated = [historyItem, ...existing.slice(0, 19)]; // Keep max 20
          localStorage.setItem(storageKey, JSON.stringify(updated));
          setHistoryTrigger((prev) => prev + 1);
        } catch (e) {
          console.error('History save error', e);
        }
      }
    } catch (err) {
      console.error('Calculation error:', err);
    }
  }, [definition, inputs, validate]);

  useEffect(() => {
    runCalculation();
  }, [inputs, runCalculation]);

  const handleInputChange = (fieldId: string, value: any) => {
    setInputs((prev) => ({
      ...prev,
      [fieldId]: value,
    }));
  };

  const handleReset = () => {
    const initial = getInitialInputs();
    setInputs(initial);
    setErrors({});
  };

  const handleRestoreHistory = (restoredInputs: Record<string, any>) => {
    setInputs(restoredInputs);
  };

  return (
    <div className="space-y-8">
      {/* Grid Layout: Input Controls + Live Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Input Form Controls */}
        <div className="lg:col-span-6 space-y-6 bg-slate-50 dark:bg-slate-900/60 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <CalcIcon className="w-4 h-4 text-blue-600" /> Input Parameters
            </h2>
            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 flex items-center gap-1 cursor-pointer transition"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>

          {/* Render Input Fields dynamically */}
          <div className="space-y-5">
            {definition.inputs.map((config) => {
              // Handle conditional rendering
              if (
                config.dependsOn &&
                inputs[config.dependsOn.fieldId] !== config.dependsOn.value
              ) {
                return null;
              }

              const val = inputs[config.id];
              const err = errors[config.id];

              switch (config.type) {
                case 'number':
                  return (
                    <NumberInput
                      key={config.id}
                      config={config}
                      value={val}
                      onChange={(v) => handleInputChange(config.id, v)}
                      error={err}
                    />
                  );
                case 'slider':
                  return (
                    <SliderInput
                      key={config.id}
                      config={config}
                      value={val}
                      onChange={(v) => handleInputChange(config.id, v)}
                      error={err}
                    />
                  );
                case 'dropdown':
                  return (
                    <DropdownInput
                      key={config.id}
                      config={config}
                      value={val}
                      onChange={(v) => handleInputChange(config.id, v)}
                      error={err}
                    />
                  );
                case 'checkbox':
                  return (
                    <CheckboxInput
                      key={config.id}
                      config={config}
                      value={val}
                      onChange={(v) => handleInputChange(config.id, v)}
                      error={err}
                    />
                  );
                case 'radio':
                  return (
                    <RadioInput
                      key={config.id}
                      config={config}
                      value={val}
                      onChange={(v) => handleInputChange(config.id, v)}
                      error={err}
                    />
                  );
                case 'date':
                  return (
                    <DatePickerInput
                      key={config.id}
                      config={config}
                      value={val}
                      onChange={(v) => handleInputChange(config.id, v)}
                      error={err}
                    />
                  );
                case 'unit-selector':
                  return (
                    <UnitSelectorInput
                      key={config.id}
                      config={config}
                      value={val}
                      onChange={(v) => handleInputChange(config.id, v)}
                      error={err}
                    />
                  );
                case 'course-list':
                  return (
                    <CourseListInput
                      key={config.id}
                      config={config}
                      value={val}
                      onChange={(v) => handleInputChange(config.id, v)}
                      error={err}
                    />
                  );
                default:
                  return null;
              }
            })}
          </div>
        </div>

        {/* Right Column: Calculated Results & Actions */}
        <div className="lg:col-span-6 space-y-6">
          {result ? (
            <>
              <ResultsCard
                primaryOutput={result.primaryOutput}
                secondaryOutputs={result.secondaryOutputs}
                explanation={result.explanation}
              />

              {/* Action Bar */}
              <CalculatorActions
                calculatorName={definition.name}
                result={result}
              />
            </>
          ) : (
            <div className="p-8 text-center bg-slate-50 dark:bg-slate-900/50 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3">
              <AlertCircle className="w-8 h-8 text-amber-500 mx-auto" />
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                Invalid Input Parameters
              </h3>
              <p className="text-xs text-slate-500">
                Please enter valid values above to view real-time calculations.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Visual Chart Section if available */}
      {result?.chart && (
        <Suspense fallback={<div className="h-64 rounded-2xl bg-slate-100 dark:bg-slate-800 animate-pulse" />}>
          <CalculatorChart chart={result.chart} />
        </Suspense>
      )}

      {/* Step-by-step calculation solution */}
      {result?.steps && <CalculationSteps steps={result.steps} />}

      {/* Mathematical Formula Breakdown */}
      <FormulaDisplay formula={definition.formula} />

      {/* History Drawer */}
      <CalculationHistory
        calculatorId={definition.id}
        onRestore={handleRestoreHistory}
        currentTriggerSignal={historyTrigger}
      />

      {/* Blog Suggestions */}
      <BlogSuggestionsWidget
        customSuggestions={definition.blogSuggestions}
        category={definition.calculatorCategory}
        tags={definition.tags}
      />
    </div>
  );
};
