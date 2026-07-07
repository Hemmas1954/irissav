import { useState, useRef, type KeyboardEvent } from 'react';
import { Search, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

interface SearchBarProps {
  placeholder?: string;
  onSearch: (query: string) => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  autoFocus?: boolean;
  initialValue?: string;
}

export default function SearchBar({
  placeholder = 'Rechercher...',
  onSearch,
  className,
  size = 'md',
  autoFocus,
  initialValue = '',
}: SearchBarProps) {
  const [value, setValue] = useState(initialValue);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    onSearch(e.target.value);
  };

  const handleClear = () => {
    setValue('');
    onSearch('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSearch(value);
    }
  };

  const sizeClasses = {
    sm: 'h-10 text-sm px-4 pl-10',
    md: 'h-12 text-base px-5 pl-12',
    lg: 'h-14 text-lg px-6 pl-14',
  };

  const iconSize = {
    sm: 'w-4 h-4 left-3',
    md: 'w-5 h-5 left-4',
    lg: 'w-5 h-5 left-5',
  };

  return (
    <motion.div
      className={cn('relative', className)}
      animate={{ scale: focused ? 1.01 : 1 }}
      transition={{ duration: 0.15 }}
    >
      <Search
        className={cn(
          'absolute top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none',
          focused && 'text-iris-red-500',
          iconSize[size]
        )}
      />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        className={cn(
          'w-full rounded-2xl border-2 transition-all duration-200 outline-none bg-white text-gray-900 placeholder-gray-400 pr-10',
          focused
            ? 'border-iris-red-500 shadow-[0_0_0_4px_rgba(227,6,19,0.08)]'
            : 'border-gray-200 hover:border-gray-300',
          sizeClasses[size]
        )}
      />
      {value && (
        <button
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </motion.div>
  );
}
