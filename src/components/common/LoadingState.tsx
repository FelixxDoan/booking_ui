export default function LoadingState({
  text = "Loading...",
}: {
  text?: string;
}) {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="flex flex-col items-center gap-2 text-slate-500">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-300 border-t-slate-600" />
        <p className="text-sm">{text}</p>
      </div>
    </div>
  );
}