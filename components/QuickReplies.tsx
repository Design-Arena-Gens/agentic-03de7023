type QuickReply = {
  id: string;
  title: string;
  body: string;
};

const quickReplies: QuickReply[] = [
  {
    id: "available",
    title: "Still Available",
    body:
      "Thanks for reaching out! Yes, it's still available. When would you like to come by to check it out?"
  },
  {
    id: "hold",
    title: "Hold Policy",
    body:
      "Happy to hold it for you with a small $20 deposit via Venmo. Let me know if you'd like the details!"
  },
  {
    id: "bundle",
    title: "Bundle Discount",
    body:
      "If you're interested in more than one item, I can offer a 10% bundle discount."
  },
  {
    id: "thank_you",
    title: "Post-Sale Thank You",
    body:
      "Thanks again for picking it up today! Hope it works out great for you."
  }
];

type QuickRepliesProps = {
  onApply: (message: string) => void;
};

export function QuickReplies({ onApply }: QuickRepliesProps) {
  return (
    <aside className="glass h-full rounded-2xl border border-slate-200/70 p-6">
      <h2 className="text-lg font-semibold text-slate-900">
        Quick replies
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Tap to insert extra snippets into your draft.
      </p>
      <div className="mt-6 space-y-4">
        {quickReplies.map((reply) => (
          <button
            key={reply.id}
            onClick={() => onApply(reply.body)}
            className="w-full rounded-xl border border-transparent bg-white p-4 text-left text-sm text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow"
          >
            <div className="text-sm font-semibold text-slate-900">
              {reply.title}
            </div>
            <p className="mt-2 text-sm text-slate-600">{reply.body}</p>
          </button>
        ))}
      </div>
    </aside>
  );
}
