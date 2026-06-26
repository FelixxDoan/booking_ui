export default function ErrorState({
  message = "Something went wrong",
  onRetry,
}: {
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="flex flex-col items-center gap-3 text-red-500">
        <p className="text-sm font-medium">{message}</p>

        {onRetry && (
          <button
            onClick={onRetry}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm text-white"
          >
            Retry
          </button>
        )}
      </div>
    </div>
  );
}