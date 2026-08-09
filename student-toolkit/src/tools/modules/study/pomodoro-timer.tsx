import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { PomodoroTimerComponent } from '../../../components/study/PomodoroTimerComponent';

const PomodoroTimerPage: React.FC = () => {
  const tool = toolRegistry.getTool('pomodoro-timer')!;
  return (
    <ToolLayout tool={tool}>
      <PomodoroTimerComponent />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: 'pomodoro-timer',
    slug: 'pomodoro-timer',
    name: 'Pomodoro Study Focus Timer',
    shortDescription: 'Boost focus with scientifically backed 25-minute study intervals and audio notifications.',
    category: 'study-tools',
    iconName: 'Timer',
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: ['25/5 Intervals', 'Audio Chime', 'Cycle Counter'],
    isPopular: true,
    estimatedTime: 'Instant',
    features: ['25/5 interval study cycle', 'Web Audio notification chime', 'Daily completed focus cycles tracking'],
    tags: ['pomodoro timer', 'study timer', '25 minute focus timer'],
    seo: {
      title: 'Free Pomodoro Study Timer Online - 25 Minute Focus Clock',
      metaDescription: 'Boost productivity with 25-minute Pomodoro focus sessions and custom break timers.',
      keywords: ['pomodoro timer', 'study timer', 'focus clock'],
      faqItems: [
        {
          question: 'What is the Pomodoro Technique?',
          answer: 'A time management method using 25-minute study intervals separated by short 5-minute breaks.',
        },
      ],
    },
  },
  {},
  PomodoroTimerPage
);
