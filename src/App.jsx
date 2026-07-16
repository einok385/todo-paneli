import { useState, useMemo } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';
import FilterBar from './components/FilterBar';

function App() {
  const [todos, setTodos] = useLocalStorage('todos', []);
  const [filter, setFilter] = useState('all');

  function addTodo(text) {
    setTodos((prev) => [...prev, { id: Date.now(), text, done: false }]);
  }

  function toggleTodo(id) {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  const visibleTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.done);
    if (filter === 'done') return todos.filter((t) => t.done);
    return todos;
  }, [todos, filter]);

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <div className="min-h-screen bg-slate-50 flex items-start justify-center py-16 px-4">
      <main className="w-full max-w-md">
        <header className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-slate-900">Yapılacaklar Paneli</h1>
          <p className="text-sm text-slate-500 mt-1">Görevlerin Local Storage ile kalıcı olarak saklanır.</p>
        </header>

        <TodoForm onAdd={addTodo} />
        <FilterBar filter={filter} onChange={setFilter} remaining={remaining} />

        <ul>
          {visibleTodos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} onToggle={toggleTodo} onDelete={deleteTodo} />
          ))}
        </ul>

        {visibleTodos.length === 0 && (
          <p className="text-center text-sm text-slate-400 py-8">Gösterilecek görev yok.</p>
        )}
      </main>
    </div>
  );
}

export default App;
