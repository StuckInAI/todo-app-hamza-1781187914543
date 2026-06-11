import { CheckSquare } from 'lucide-react';
import { FilterType } from '@/types';

type EmptyStateProps = {
  filter: FilterType;
  searchQuery: string;
};

export default function EmptyState({ filter, searchQuery }: EmptyStateProps) {
  const getMessage = () => {
    if (searchQuery) return `No tasks match "${searchQuery}"`;
    if (filter === 'active') return 'No active tasks — great job!';
    if (filter === 'completed') return 'No completed tasks yet.';
    return 'No tasks yet. Add one above!';
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 text-white/30">
      <CheckSquare size={48} strokeWidth={1} />
      <p className="text-sm">{getMessage()}</p>
    </div>
  );
}
