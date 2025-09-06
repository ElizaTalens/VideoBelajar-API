export default function SearchBox({ value, onChange, placeholder }) {
  return (
    <div className="relative w-64">
      <input
        className="w-full rounded-xl border border-brand-border px-3 py-2 pl-9 text-sm placeholder-slate-400 outline-none focus:ring-2 focus:ring-rose-200"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <svg className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/>
      </svg>
    </div>
  );
}
