import { useState, useRef, useEffect, type KeyboardEvent } from 'react';
import { clsx } from 'clsx';

interface Option {
  id: string;
  label: string;
  subtitle?: string;
}

interface SearchableSelectProps {
  value: string | null;
  onChange: (value: string | null) => void;
  onSearch: (query: string) => Promise<Option[]>;
  placeholder?: string;
  loading?: boolean;
}

export function SearchableSelect({
  value,
  onChange,
  onSearch,
  placeholder = 'Buscar...',
  loading: externalLoading,
}: SearchableSelectProps) {
  const [query, setQuery] = useState('');
  const [options, setOptions] = useState<Option[]>([]);
  const [open, setOpen] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(async () => {
      if (!query.trim()) {
        setOptions([]);
        return;
      }
      setLoading(true);
      try {
        const results = await onSearch(query);
        setOptions(results);
        setHighlightIndex(-1);
      } finally {
        setLoading(false);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [query, open, onSearch]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedLabel = value
    ? options.find((o) => o.id === value)?.label ?? ''
    : '';

  function handleKeyDown(e: KeyboardEvent) {
    if (!open) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightIndex((i) => Math.min(i + 1, options.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && highlightIndex >= 0) {
      e.preventDefault();
      selectOption(options[highlightIndex]);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  }

  function selectOption(opt: Option) {
    onChange(opt.id);
    setQuery(opt.label);
    setOpen(false);
  }

  function clearSelection() {
    onChange(null);
    setQuery('');
    inputRef.current?.focus();
  }

  const isLoading = loading || externalLoading;

  return (
    <div ref={containerRef} className="relative">
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none"
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!open) setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={value ? selectedLabel : placeholder}
          className="w-full pl-10 pr-8 py-2 rounded-lg border border-slate-300 dark:border-slate-600 
            bg-white dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
        {value && (
          <button
            onClick={clearSelection}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            type="button"
          >
            ✕
          </button>
        )}
      </div>

      {open && (options.length > 0 || isLoading) && (
        <div className="absolute z-50 mt-1 w-full bg-white dark:bg-slate-800 border border-slate-200 
          dark:border-slate-600 rounded-lg shadow-lg max-h-60 overflow-y-auto">
          {isLoading ? (
            <div className="p-3 text-sm text-slate-500 text-center">Buscando...</div>
          ) : (
            options.map((opt, i) => (
              <button
                key={opt.id}
                type="button"
                className={clsx(
                  'w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center gap-2',
                  i === highlightIndex
                    ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-700',
                )}
                onClick={() => selectOption(opt)}
                onMouseEnter={() => setHighlightIndex(i)}
              >
                <span className="font-medium">{opt.label}</span>
                {opt.subtitle && (
                  <span className="text-xs text-slate-400">{opt.subtitle}</span>
                )}
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
