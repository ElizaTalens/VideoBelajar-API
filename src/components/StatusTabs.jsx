export default function StatusTabs({ active, onChange, statuses }) {
  return (
    <div className="flex flex-wrap items-end gap-2 border-b border-brand-border">
      {statuses.map((s) => (
        <button
          key={s.key}
          onClick={() => onChange(s.key)}
          className={
            "relative -mb-[1px] rounded-t-lg px-4 py-3 text-sm transition-colors " +
            (active === s.key
              ? "border-b-[3px] border-brand-red font-semibold text-brand-red"
              : "text-slate-600 hover:text-slate-800")
          }
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}
