export default function SectionTitle({ title }: { title: string }) {
  return (
    <h3 className="text-sm font-bold uppercase tracking-wide text-slate-800">
      {title}
    </h3>
  );
}