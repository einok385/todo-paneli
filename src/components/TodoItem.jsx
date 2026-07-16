export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className="flex items-center gap-3 py-3 px-4 border border-slate-200 rounded-md mb-2 bg-white">
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
        className="w-5 h-5 accent-emerald-500 shrink-0"
      />
      <span className={`flex-1 text-left text-sm ${todo.done ? 'line-through text-slate-400' : 'text-slate-800'}`}>
        {todo.text}
      </span>
      <button
        onClick={() => onDelete(todo.id)}
        aria-label="Görevi sil"
        className="text-slate-400 hover:text-red-500 text-sm shrink-0"
      >
        Sil
      </button>
    </li>
  );
}
