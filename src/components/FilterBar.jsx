const FILTERS = [
  { key: 'all', label: 'Tümü' },
  { key: 'active', label: 'Aktif' },
  { key: 'done', label: 'Tamamlandı' },
];

export default function FilterBar({ filter, onChange, remaining }) {
  return (
    <div className="flex items-center justify-between mb-4 text-sm">
      <div className="flex gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => onChange(f.key)}
            className={`px-3 py-1.5 rounded-md font-medium transition ${
              filter === f.key
                ? 'bg-emerald-500 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <span className="text-slate-500">{remaining} görev kaldı</span>
    </div>
  );
}
