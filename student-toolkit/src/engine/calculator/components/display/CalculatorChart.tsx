import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { ChartConfig } from '../../types';
import { PieChart as PieChartIcon } from 'lucide-react';

interface CalculatorChartProps {
  chart: ChartConfig;
}

const DEFAULT_COLORS = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

export const CalculatorChart: React.FC<CalculatorChartProps> = ({ chart }) => {
  if (!chart || (!chart.data && chart.type !== 'gauge')) return null;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <PieChartIcon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          {chart.title || 'Visual Analysis'}
        </h3>
        {chart.subtitle && (
          <span className="text-xs text-slate-400 font-medium">{chart.subtitle}</span>
        )}
      </div>

      <div className="h-64 w-full flex items-center justify-center">
        {chart.type === 'pie' && (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chart.data}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={4}
                dataKey="value"
                nameKey="name"
              >
                {chart.data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.fill || DEFAULT_COLORS[index % DEFAULT_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  color: '#fff',
                  borderRadius: '12px',
                  border: 'none',
                  fontSize: '12px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        )}

        {chart.type === 'bar' && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chart.data}>
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  color: '#fff',
                  borderRadius: '12px',
                  border: 'none',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {chart.data.map((entry, index) => (
                  <Cell
                    key={`bar-${index}`}
                    fill={entry.fill || DEFAULT_COLORS[index % DEFAULT_COLORS.length]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}

        {chart.type === 'gauge' && (
          <div className="w-full space-y-4">
            {/* Visual Gauge Bar */}
            <div className="relative pt-6">
              <div className="h-4 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden flex">
                {chart.gaugeRanges?.map((r, i) => (
                  <div
                    key={i}
                    style={{
                      width: `${
                        ((r.max - r.min) /
                          ((chart.gaugeMax || 40) - (chart.gaugeMin || 10))) *
                        100
                      }%`,
                      backgroundColor: r.color,
                    }}
                    className="h-full first:rounded-l-full last:rounded-r-full opacity-80"
                  />
                ))}
              </div>

              {/* Pointer Indicator */}
              {chart.gaugeValue !== undefined && (
                <div
                  className="absolute top-1 transform -translate-x-1/2 flex flex-col items-center transition-all duration-500"
                  style={{
                    left: `${Math.max(
                      2,
                      Math.min(
                        98,
                        (((chart.gaugeValue || 0) - (chart.gaugeMin || 10)) /
                          ((chart.gaugeMax || 40) - (chart.gaugeMin || 10))) *
                          100
                      )
                    )}%`,
                  }}
                >
                  <span className="text-[10px] font-black text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-800 px-2 py-0.5 rounded-full shadow-md border border-slate-200 dark:border-slate-700">
                    {chart.gaugeValue}
                  </span>
                  <div className="w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-6 border-t-slate-800 dark:border-t-white mt-0.5" />
                </div>
              )}
            </div>

            {/* Range Legend */}
            {chart.gaugeRanges && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                {chart.gaugeRanges.map((r, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs">
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: r.color }}
                    />
                    <div>
                      <div className="font-bold text-slate-700 dark:text-slate-300">
                        {r.label}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {r.min} - {r.max}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Legend for Pie/Bar */}
      {(chart.type === 'pie' || chart.type === 'bar') && chart.data && (
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
          {chart.data.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2 text-xs font-semibold">
              <span
                className="w-3 h-3 rounded-md shrink-0"
                style={{
                  backgroundColor:
                    item.fill || DEFAULT_COLORS[idx % DEFAULT_COLORS.length],
                }}
              />
              <span className="text-slate-600 dark:text-slate-300">{item.name}:</span>
              <span className="font-mono text-slate-900 dark:text-slate-100 font-bold">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
