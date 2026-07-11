export default function SectionTitleAdmin({ title, suffix }: { title: string; suffix?: string }) {
  return (
    <div className="flex items-center justify-between">
      <h3 className="text-sm font-bold uppercase tracking-wide text-slate-800">
        {title}
      </h3>
      {suffix && <span className="text-xs text-slate-400">{suffix}</span>}
    </div>
  );
}