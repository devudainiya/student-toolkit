import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Command, X, ArrowRight, Sparkles, FileText, Settings, Shield, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export interface CommandItem {
  id: string;
  title: string;
  category: 'Actions' | 'Tools' | 'Navigation' | 'Settings';
  icon?: React.ReactNode;
  shortcut?: string;
  onSelect: () => void;
}

export const CommandPalette: React.FC<{ isOpen: boolean; onClose: () => void; customItems?: CommandItem[] }> = ({
  isOpen,
  onClose,
  customItems = [],
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { theme, toggleTheme } = useTheme();

  const defaultItems: CommandItem[] = [
    {
      id: 'cmd-theme',
      title: `Toggle ${theme === 'dark' ? 'Light' : 'Dark'} Theme`,
      category: 'Settings',
      icon: theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-500" />,
      shortcut: '⌘ T',
      onSelect: () => {
        toggleTheme();
        onClose();
      },
    },
    {
      id: 'cmd-gpa',
      title: 'College GPA Calculator',
      category: 'Tools',
      icon: <Sparkles className="w-4 h-4 text-blue-500" />,
      shortcut: '↵',
      onSelect: () => {
        window.location.href = '/calculators/gpa-calculator';
        onClose();
      },
    },
    {
      id: 'cmd-essay',
      title: 'AI Essay Outliner (Gemini)',
      category: 'Tools',
      icon: <Sparkles className="w-4 h-4 text-indigo-500" />,
      shortcut: '↵',
      onSelect: () => {
        window.location.href = '/ai-tools/ai-essay-outliner';
        onClose();
      },
    },
    {
      id: 'cmd-admin',
      title: 'Admin SaaS Control Panel',
      category: 'Navigation',
      icon: <Shield className="w-4 h-4 text-emerald-500" />,
      shortcut: '⌘ A',
      onSelect: () => {
        window.location.href = '/admin';
        onClose();
      },
    },
  ];

  const allItems = [...customItems, ...defaultItems];

  const filteredItems = allItems.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Command Search Input */}
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                type="text"
                placeholder="Type a command or search tools..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
                className="w-full text-sm bg-transparent border-none focus:outline-hidden text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
              />
              <kbd className="text-[10px] font-mono px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-400 border border-slate-200 dark:border-slate-700">
                ESC
              </kbd>
            </div>

            {/* Item List */}
            <div className="max-h-80 overflow-y-auto p-2 space-y-1 no-scrollbar">
              {filteredItems.length > 0 ? (
                filteredItems.map((item, idx) => {
                  const isSelected = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      onClick={item.onSelect}
                      className={`w-full text-left px-3 py-2.5 rounded-2xl transition flex items-center justify-between gap-3 text-xs font-semibold ${
                        isSelected
                          ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                          : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="shrink-0">{item.icon}</span>
                        <span>{item.title}</span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded ${
                            isSelected
                              ? 'bg-blue-500 text-white'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                          }`}
                        >
                          {item.category}
                        </span>
                        {item.shortcut && (
                          <span className={`text-[10px] font-mono ${isSelected ? 'text-blue-100' : 'text-slate-400'}`}>
                            {item.shortcut}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })
              ) : (
                <div className="p-8 text-center text-xs text-slate-400">No matching commands found</div>
              )}
            </div>

            {/* Footer status */}
            <div className="p-3 bg-slate-50/80 dark:bg-slate-900/80 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-400">
              <span className="flex items-center gap-1 font-mono">
                <Command className="w-3 h-3" /> Quick Palette
              </span>
              <span>Use ↵ to trigger action</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
