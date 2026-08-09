import React, { createContext, useContext, useState, useEffect } from 'react';
import { toolRegistry, RegisteredTool } from '../tools';
import { CategoryId } from '../types';

interface SearchContextType {
  isOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  query: string;
  setQuery: (q: string) => void;
  selectedCategory: CategoryId | 'all';
  setSelectedCategory: (c: CategoryId | 'all') => void;
  results: RegisteredTool[];
  recentSearches: string[];
  addRecentSearch: (term: string) => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export const SearchProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('st_recent_searches');
      return saved ? JSON.parse(saved) : ['GPA calculator', 'Word counter', 'Essay outline', 'PDF merge'];
    } catch {
      return [];
    }
  });

  const results = toolRegistry.searchTools(query, selectedCategory);

  // Global Cmd+K or Ctrl+K shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const openSearch = () => setIsOpen(true);
  const closeSearch = () => {
    setIsOpen(false);
    setQuery('');
  };

  const addRecentSearch = (term: string) => {
    if (!term.trim()) return;
    const updated = [term, ...recentSearches.filter(t => t !== term)].slice(0, 5);
    setRecentSearches(updated);
    try {
      localStorage.setItem('st_recent_searches', JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  return (
    <SearchContext.Provider
      value={{
        isOpen,
        openSearch,
        closeSearch,
        query,
        setQuery,
        selectedCategory,
        setSelectedCategory,
        results,
        recentSearches,
        addRecentSearch,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) throw new Error('useSearch must be used within SearchProvider');
  return context;
};
