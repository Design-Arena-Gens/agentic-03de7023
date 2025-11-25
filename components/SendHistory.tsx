type HistoryItem = {
  id: string;
  to: string;
  body: string;
  sentAt: string;
};

type SendHistoryProps = {
  items: HistoryItem[];
};

export function SendHistory({ items }: SendHistoryProps) {
  if (!items.length) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white/60 p-6 text-sm text-slate-500">
        Draft and send a reply to pin it here for quick reference.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <article
          key={item.id}
          className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
        >
          <header className="flex items-center justify-between text-xs uppercase tracking-wide text-slate-400">
            <span>To {item.to}</span>
            <time>{item.sentAt}</time>
          </header>
          <p className="mt-3 whitespace-pre-line text-sm text-slate-700">
            {item.body}
          </p>
        </article>
      ))}
    </div>
  );
}
