import { useTodos } from '@/hooks/useTodos';
import AddTodoForm from '@/components/AddTodoForm';
import FilterBar from '@/components/FilterBar';
import TodoItem from '@/components/TodoItem';
import EmptyState from '@/components/EmptyState';
import { ListChecks } from 'lucide-react';

export default function TodoPage() {
  const {
    todos,
    filter,
    setFilter,
    searchQuery,
    setSearchQuery,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    setPriority,
    activeCount,
    completedCount,
  } = useTodos();

  return (
    <div className="min-h-screen bg-surface text-white">
      <div className="mx-auto max-w-2xl px-4 py-12">
        {/* Header */}
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand">
            <ListChecks size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">My Tasks</h1>
            <p className="text-sm text-white/40">
              {activeCount === 0
                ? 'All done!'
                : `${activeCount} task${activeCount !== 1 ? 's' : ''} remaining`}
            </p>
          </div>
        </div>

        {/* Add Todo */}
        <div className="mb-6">
          <AddTodoForm onAdd={addTodo} />
        </div>

        {/* Filters */}
        <div className="mb-4">
          <FilterBar
            filter={filter}
            onFilterChange={setFilter}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            activeCount={activeCount}
            completedCount={completedCount}
            onClearCompleted={clearCompleted}
          />
        </div>

        {/* Todo List */}
        <div className="flex flex-col gap-2">
          {todos.length === 0 ? (
            <EmptyState filter={filter} searchQuery={searchQuery} />
          ) : (
            todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
                onSetPriority={setPriority}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
