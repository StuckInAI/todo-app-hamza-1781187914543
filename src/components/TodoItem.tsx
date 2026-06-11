import { useState } from 'react';
import { Check, Trash2, Pencil, X, Flag } from 'lucide-react';
import clsx from 'clsx';
import { Todo, Priority } from '@/types';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
  onSetPriority: (id: string, priority: Priority) => void;
};

const priorityColor: Record<Priority, string> = {
  low: 'text-emerald-400',
  medium: 'text-amber-400',
  high: 'text-red-400',
};

const priorityBg: Record<Priority, string> = {
  low: 'bg-emerald-500',
  medium: 'bg-amber-500',
  high: 'bg-red-500',
};

export default function TodoItem({
  todo,
  onToggle,
  onDelete,
  onEdit,
  onSetPriority,
}: TodoItemProps) {
  const [editing, setEditing] = useState<boolean>(false);
  const [editText, setEditText] = useState<string>(todo.text);
  const [showPriorityMenu, setShowPriorityMenu] = useState<boolean>(false);

  const handleEditSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onEdit(todo.id, editText);
    setEditing(false);
  };

  const handleEditKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setEditText(todo.text);
      setEditing(false);
    }
  };

  return (
    <div
      className={clsx(
        'group relative flex items-center gap-3 rounded-xl px-4 py-3 transition',
        'bg-surface-2 hover:bg-surface-3',
        todo.completed && 'opacity-60'
      )}
    >
      {/* Priority indicator */}
      <div
        className={clsx('h-full w-1 absolute left-0 top-0 rounded-l-xl', priorityBg[todo.priority])}
      />

      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className={clsx(
          'flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border-2 transition',
          todo.completed
            ? 'border-brand bg-brand'
            : 'border-white/30 hover:border-brand'
        )}
        aria-label="Toggle todo"
      >
        {todo.completed && <Check size={12} className="text-white" strokeWidth={3} />}
      </button>

      {/* Text / Edit Input */}
      {editing ? (
        <form onSubmit={handleEditSubmit} className="flex-1 flex gap-2">
          <input
            autoFocus
            value={editText}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setEditText(e.target.value)
            }
            onKeyDown={handleEditKeyDown}
            className="flex-1 rounded-lg bg-surface-3 px-3 py-1 text-white outline-none ring-1 ring-brand"
          />
          <button
            type="submit"
            className="rounded-lg bg-brand px-3 py-1 text-xs font-semibold text-white hover:bg-brand-light transition"
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => {
              setEditText(todo.text);
              setEditing(false);
            }}
            className="rounded-lg bg-white/10 px-3 py-1 text-xs font-semibold text-white/70 hover:bg-white/20 transition"
          >
            <X size={12} />
          </button>
        </form>
      ) : (
        <span
          className={clsx(
            'flex-1 text-sm leading-relaxed',
            todo.completed ? 'line-through text-white/40' : 'text-white/90'
          )}
        >
          {todo.text}
        </span>
      )}

      {/* Action buttons */}
      {!editing && (
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
          {/* Priority toggle */}
          <div className="relative">
            <button
              onClick={() => setShowPriorityMenu((v) => !v)}
              className={clsx(
                'rounded-lg p-1.5 transition hover:bg-white/10',
                priorityColor[todo.priority]
              )}
              aria-label="Set priority"
            >
              <Flag size={14} />
            </button>
            {showPriorityMenu && (
              <div className="absolute right-0 top-8 z-10 flex flex-col gap-1 rounded-xl bg-surface-3 p-2 shadow-lg ring-1 ring-white/10">
                {(['low', 'medium', 'high'] as Priority[]).map((p) => (
                  <button
                    key={p}
                    onClick={() => {
                      onSetPriority(todo.id, p);
                      setShowPriorityMenu(false);
                    }}
                    className={clsx(
                      'rounded-lg px-3 py-1 text-xs font-semibold capitalize transition',
                      todo.priority === p
                        ? p === 'high'
                          ? 'bg-red-500 text-white'
                          : p === 'medium'
                          ? 'bg-amber-500 text-white'
                          : 'bg-emerald-500 text-white'
                        : 'text-white/60 hover:bg-white/10'
                    )}
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => setEditing(true)}
            className="rounded-lg p-1.5 text-white/40 transition hover:bg-white/10 hover:text-white/80"
            aria-label="Edit todo"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={() => onDelete(todo.id)}
            className="rounded-lg p-1.5 text-white/40 transition hover:bg-red-500/20 hover:text-red-400"
            aria-label="Delete todo"
          >
            <Trash2 size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
