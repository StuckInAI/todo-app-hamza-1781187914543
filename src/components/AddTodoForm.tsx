import { useState } from 'react';
import { Plus } from 'lucide-react';
import clsx from 'clsx';
import { Priority } from '@/types';

type AddTodoFormProps = {
  onAdd: (text: string, priority: Priority) => void;
};

const priorityOptions: { value: Priority; label: string }[] = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

export default function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [text, setText] = useState<string>('');
  const [priority, setPriority] = useState<Priority>('medium');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text, priority);
    setText('');
    setPriority('medium');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 sm:flex-row sm:items-center"
    >
      <input
        type="text"
        value={text}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setText(e.target.value)
        }
        placeholder="Add a new task..."
        className="flex-1 rounded-xl bg-surface-2 px-4 py-3 text-white placeholder-white/30 outline-none ring-1 ring-white/10 focus:ring-brand transition"
      />
      <div className="flex items-center gap-2">
        {priorityOptions.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => setPriority(opt.value)}
            className={clsx(
              'rounded-lg px-3 py-2 text-xs font-semibold transition',
              priority === opt.value
                ? opt.value === 'high'
                  ? 'bg-red-500 text-white'
                  : opt.value === 'medium'
                  ? 'bg-amber-500 text-white'
                  : 'bg-emerald-500 text-white'
                : 'bg-white/10 text-white/50 hover:bg-white/20'
            )}
          >
            {opt.label}
          </button>
        ))}
        <button
          type="submit"
          disabled={!text.trim()}
          className="flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-light disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Plus size={16} />
          Add
        </button>
      </div>
    </form>
  );
}
