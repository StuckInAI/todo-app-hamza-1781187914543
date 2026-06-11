import clsx from 'clsx';
import { FilterType } from '@/types';
import { Search } from 'lucide-react';

type FilterBarProps = {
  filter: FilterType;
  onFilterChange: (f: FilterType) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
};

const filters: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export default function FilterBar({
  filter,
  onFilterChange,
  searchQuery,
  onSearchChange,
  activeCount,
  completedCount,
  onClearCompleted,
}: FilterBarProps) {
  return (
    <div className="flex flex-col gap-3">
      {/* Search */}
      <div className="relative">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30"
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            onSearchChange(e.target.value)
          }
          placeholder="Search tasks..."
          className="w-full rounded-xl bg-surface-2 py-2.5 pl-9 pr-4 text-sm text-white placeholder-white/30 outline-none ring-1 ring-white/10 focus:ring-brand transition"
        />
      </div>

      {/* Filter tabs + clear */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1 rounded-xl bg-surface-2 p-1">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => onFilterChange(f.value)}
              className={clsx(
                'rounded-lg px-4 py-1.5 text-xs font-semibold transition',
                filter === f.value
                  ? 'bg-brand text-white'
                  : 'text-white/50 hover:text-white/80'
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs text-white/40">
          <span>{activeCount} left</span>
          {completedCount > 0 && (
            <button
              onClick={onClearCompleted}
              className="text-white/40 hover:text-red-400 transition"
            >
              Clear completed
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
