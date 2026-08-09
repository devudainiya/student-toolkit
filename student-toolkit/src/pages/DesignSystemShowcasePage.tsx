import React, { useState } from 'react';
import {
  Heading1,
  Heading2,
  Heading3,
  Heading4,
  LeadText,
  BodyText,
  CaptionText,
  Eyebrow,
  GradientText,
  CodeText,
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Badge,
  Input,
  Textarea,
  Switch,
  Checkbox,
  Select,
  Table,
  AreaChart,
  ProgressRing,
  Dialog,
  useToast,
  CommandPalette,
  Skeleton,
  CardSkeletonGrid,
  Hero,
  FeatureSection,
  Pricing,
  Testimonial,
  CTASection,
  EmptyState,
  SearchResults,
  ErrorState,
  PageTransition,
} from '../components/ui';
import {
  Sparkles,
  Search,
  Command,
  ArrowRight,
  Shield,
  Layers,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Send,
  Sliders,
  Bell,
  Sun,
  Moon,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const DesignSystemShowcasePage: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { toast } = useToast();

  // Interactive states
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [textareaValue, setTextareaValue] = useState('');
  const [switchChecked, setSwitchChecked] = useState(true);
  const [checkboxChecked, setCheckboxChecked] = useState(true);
  const [selectedTool, setSelectedTool] = useState('gpa-calc');
  const [showSkeleton, setShowSkeleton] = useState(false);

  // Sample data for Table
  const tableData = [
    { id: '1', name: 'GPA Calculator', category: 'Calculators', users: '124,500', status: 'Active' },
    { id: '2', name: 'PDF Merger', category: 'PDF Tools', users: '98,200', status: 'Active' },
    { id: '3', name: 'AI Essay Outliner', category: 'AI Tools', users: '210,000', status: 'Active' },
    { id: '4', name: 'Plagiarism Checker', category: 'Writing', users: '84,100', status: 'Beta' },
    { id: '5', name: 'Flashcard Synthesizer', category: 'Study', users: '156,000', status: 'Active' },
  ];

  // Sample data for Chart
  const chartData = [
    { label: 'Mon', value: 3200 },
    { label: 'Tue', value: 4500 },
    { label: 'Wed', value: 5800 },
    { label: 'Thu', value: 5100 },
    { label: 'Fri', value: 7200 },
    { label: 'Sat', value: 8900 },
    { label: 'Sun', value: 9400 },
  ];

  return (
    <PageTransition className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 py-12 px-4 sm:px-8 space-y-20">
      {/* Top Banner & Theme Switcher */}
      <div className="max-w-7xl mx-auto flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <Eyebrow>UI Component System 2.0</Eyebrow>
          <Heading1 className="mt-2 text-2xl sm:text-4xl">Design System Showcase</Heading1>
          <LeadText className="text-xs sm:text-sm">
            Reusable SaaS UI primitives inspired by Stripe, Linear, Notion, and Apple.
          </LeadText>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            iconLeft={<Command className="w-4 h-4" />}
            onClick={() => setIsCommandOpen(true)}
          >
            Cmd + K
          </Button>

          <Button
            variant="secondary"
            size="sm"
            iconLeft={theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            onClick={toggleTheme}
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto space-y-24">
        {/* SECTION 1: TYPOGRAPHY */}
        <section id="section-typography" className="space-y-6">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-sm font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              01. Typography & Hierarchy
            </h2>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 space-y-6 shadow-xs">
            <div className="space-y-2">
              <CaptionText>Heading 1 (Display)</CaptionText>
              <Heading1>The Quick Brown Fox Jumps Over the Lazy Dog</Heading1>
            </div>

            <div className="space-y-2">
              <CaptionText>Heading 2 (Section Title)</CaptionText>
              <Heading2>Accelerate Academic Output with AI Tools</Heading2>
            </div>

            <div className="space-y-2">
              <CaptionText>Heading 3 & Heading 4</CaptionText>
              <Heading3>College GPA Calculator & Analytics</Heading3>
              <Heading4>Input course credits and letter grades to calculate weighted target GPA.</Heading4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100 dark:border-slate-800">
              <div className="space-y-2">
                <CaptionText>Lead Paragraph & Body Text</CaptionText>
                <LeadText>
                  Student Toolkit delivers instant calculations, PDF manipulations, and Gemini AI synthesis.
                </LeadText>
                <BodyText>
                  Designed with strict WCAG AA contrast standards and fluid responsive typography.
                </BodyText>
              </div>

              <div className="space-y-3">
                <CaptionText>Badges, Eyebrows & Gradient Text</CaptionText>
                <div className="flex flex-wrap items-center gap-2">
                  <Eyebrow>SaaS Foundation</Eyebrow>
                  <Badge variant="success">Active</Badge>
                  <Badge variant="purple">Gemini 3.6 Flash</Badge>
                  <Badge variant="warning">Draft</Badge>
                  <Badge variant="error">Deprecating</Badge>
                </div>
                <div>
                  <GradientText className="text-2xl font-extrabold">
                    Linear & Apple Inspired Gradient Text
                  </GradientText>
                </div>
                <div>
                  <CodeText>const gpa = calculateTargetGpa(courses);</CodeText>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: BUTTONS */}
        <section id="section-buttons" className="space-y-6">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-sm font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              02. Buttons & Micro-Interactions
            </h2>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 space-y-8 shadow-xs">
            <div>
              <CaptionText className="block mb-3">Button Variants</CaptionText>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Danger</Button>
                <Button variant="glass">Glass</Button>
                <Button variant="glow" iconRight={<Sparkles className="w-4 h-4" />}>
                  Glow Button
                </Button>
              </div>
            </div>

            <div>
              <CaptionText className="block mb-3">Sizes & Icons</CaptionText>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="xs" variant="secondary">Extra Small (xs)</Button>
                <Button size="sm" variant="primary" iconLeft={<Zap className="w-3.5 h-3.5 text-amber-400" />}>
                  Small (sm)
                </Button>
                <Button size="md" variant="glow" iconRight={<ArrowRight className="w-4 h-4" />}>
                  Medium (md)
                </Button>
                <Button size="lg" variant="primary" iconLeft={<Shield className="w-5 h-5 text-indigo-400" />}>
                  Large (lg)
                </Button>
              </div>
            </div>

            <div>
              <CaptionText className="block mb-3">States (Loading & Disabled)</CaptionText>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary" isLoading>
                  Generating AI Response
                </Button>
                <Button variant="secondary" disabled>
                  Disabled State
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: CARDS & GLASSMORPHISM */}
        <section id="section-cards" className="space-y-6">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-sm font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              03. Cards & Glassmorphism
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card variant="default">
              <CardHeader>
                <CardTitle>Default Card</CardTitle>
                <CardDescription>Standard bordered container for content groupings.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Clean mathematical background elevation with tight micro spacing.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="ghost" size="xs">Action Link</Button>
              </CardFooter>
            </Card>

            <Card variant="hoverable">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Hoverable Card</CardTitle>
                  <Badge variant="purple">Interactive</Badge>
                </div>
                <CardDescription>Hover lift animation with subtle blue glow border.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Hovering elevates the card by 4px and illuminates the border.
                </p>
              </CardContent>
            </Card>

            <Card variant="gradient">
              <CardHeader>
                <CardTitle className="text-white">Gradient Card</CardTitle>
                <CardDescription className="text-indigo-200/80">Pro tier highlight container.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-indigo-100/90">
                  Deep indigo-slate backdrop with border glow.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* SECTION 4: FORMS & INPUTS */}
        <section id="section-forms" className="space-y-6">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-sm font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              04. Forms & Interactive Controls
            </h2>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 space-y-6 shadow-xs">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Search Keyword"
                placeholder="Type to test clear button..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onClear={() => setInputValue('')}
                iconLeft={<Search className="w-4 h-4 text-slate-400" />}
                helperText="Includes left icon and clear button."
              />

              <Input
                label="Error Input State"
                value="Invalid Email Format"
                error="Please enter a valid university (.edu) email address."
              />
            </div>

            <Textarea
              label="Prompt Instructions for Gemini AI"
              placeholder="Describe the essay topic or thesis statement..."
              value={textareaValue}
              onChange={(e) => setTextareaValue(e.target.value)}
              maxLength={200}
              helperText="Character counter automatically counts length."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100 dark:border-slate-800">
              <Switch
                id="toggle-dark-mode"
                checked={switchChecked}
                onChange={setSwitchChecked}
                label="Enable Real-Time Cloud Sync"
                description="Automatically persist calculations to your account."
              />

              <Checkbox
                id="checkbox-notifications"
                checked={checkboxChecked}
                onChange={setCheckboxChecked}
                label="I agree to the Terms of Service & Privacy Policy"
              />
            </div>
          </div>
        </section>

        {/* SECTION 5: DROPDOWNS & SELECTS */}
        <section id="section-selects" className="space-y-6">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-sm font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              05. Selects & Dropdowns
            </h2>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-xs max-w-md">
            <Select
              label="Select Active Tool Category"
              searchable
              options={[
                { value: 'gpa-calc', label: 'College GPA Calculator', badge: 'Popular', icon: <Sparkles className="w-4 h-4 text-blue-500" /> },
                { value: 'pdf-merge', label: 'PDF Merger & Compressor', badge: 'Fast', icon: <Layers className="w-4 h-4 text-emerald-500" /> },
                { value: 'essay-ai', label: 'AI Essay Outliner', badge: 'Gemini 3.6', icon: <Zap className="w-4 h-4 text-indigo-500" /> },
              ]}
              value={selectedTool}
              onChange={setSelectedTool}
            />
          </div>
        </section>

        {/* SECTION 6: TABLES & DATA GRIDS */}
        <section id="section-tables" className="space-y-6">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-sm font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              06. Data Grids & Sortable Tables
            </h2>
          </div>

          <Table
            columns={[
              { header: 'Tool Name', key: 'name', sortable: true },
              { header: 'Category', key: 'category', sortable: true, render: (row) => <Badge variant="purple">{row.category}</Badge> },
              { header: 'Monthly Users', key: 'users', sortable: true },
              { header: 'Status', key: 'status', render: (row) => <Badge variant={row.status === 'Active' ? 'success' : 'warning'}>{row.status}</Badge> },
            ]}
            data={tableData}
            pageSize={3}
          />
        </section>

        {/* SECTION 7: CHARTS & VISUALIZATIONS */}
        <section id="section-charts" className="space-y-6">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-sm font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              07. Charts & Visualizations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <AreaChart data={chartData} title="Weekly Tool Execution Traffic" />
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs flex flex-col items-center justify-center space-y-4">
              <ProgressRing progress={85} label="AI Task Accuracy Rate" />
            </div>
          </div>
        </section>

        {/* SECTION 8: TOASTS & DIALOGS */}
        <section id="section-overlays" className="space-y-6">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-sm font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              08. Overlays (Toasts, Modals, Command Palette)
            </h2>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 space-y-4 shadow-xs">
            <CaptionText className="block">Interactive Toast Triggers</CaptionText>
            <div className="flex flex-wrap gap-3">
              <Button
                variant="primary"
                size="sm"
                onClick={() => toast.success('Calculation Complete', 'GPA saved to your cloud profile.')}
              >
                Trigger Success Toast
              </Button>

              <Button
                variant="danger"
                size="sm"
                onClick={() => toast.error('API Rate Limit Exceeded', 'Please wait 10 seconds before making another AI call.')}
              >
                Trigger Error Toast
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => toast.info('System Update', 'New PDF tool suite deployed.')}
              >
                Trigger Info Toast
              </Button>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-3">
              <Button variant="glow" size="sm" onClick={() => setIsDialogOpen(true)}>
                Open Modal Dialog
              </Button>

              <Button variant="secondary" size="sm" onClick={() => setIsCommandOpen(true)}>
                Open Command Palette (Cmd + K)
              </Button>
            </div>
          </div>
        </section>

        {/* SECTION 9: LOADING SKELETONS */}
        <section id="section-skeletons" className="space-y-6">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3 flex items-center justify-between">
            <h2 className="text-sm font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              09. Loading Skeletons
            </h2>
            <Button size="xs" variant="outline" onClick={() => setShowSkeleton(!showSkeleton)}>
              Toggle Skeleton Shimmer
            </Button>
          </div>

          {showSkeleton ? <CardSkeletonGrid count={3} /> : <div className="text-xs text-slate-400 italic">Click "Toggle Skeleton Shimmer" above to preview shimmer placeholders.</div>}
        </section>

        {/* SECTION 10: HERO & MARKETING COMPONENTS */}
        <section id="section-marketing" className="space-y-12">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-sm font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              10. Hero, Feature Grid, Pricing & CTA Sections
            </h2>
          </div>

          <Hero />

          <FeatureSection />

          <Pricing />

          <Testimonial />

          <CTASection />

          <EmptyState />

          <SearchResults
            query="GPA"
            results={[
              {
                id: 's1',
                title: 'College GPA Calculator',
                description: 'Calculate term and cumulative GPA with target forecast capability.',
                category: 'Calculators',
                url: '/calculators/gpa-calculator',
                matchScore: 0.98,
              },
            ]}
          />

          <ErrorState code="404" title="Page Not Found" description="This is an error state component demonstration." />
        </section>
      </div>

      {/* Interactive Modal Dialog */}
      <Dialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        title="Interactive Modal Component"
        description="Features glassmorphism backdrop blur, esc key listener, and motion exit animations."
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={() => setIsDialogOpen(false)}>
              Confirm Action
            </Button>
          </>
        }
      >
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          This modal dialog handles keyboard navigation, body overflow lock, and spring physics transitions.
        </p>
      </Dialog>

      {/* Command Palette */}
      <CommandPalette isOpen={isCommandOpen} onClose={() => setIsCommandOpen(false)} />
    </PageTransition>
  );
};
