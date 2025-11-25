import type { CustomerMessage } from "@/lib/messages";
import clsx from "clsx";

type MessageListProps = {
  messages: CustomerMessage[];
  activeId: string | null;
  onSelect: (message: CustomerMessage) => void;
};

export function MessageList({ messages, activeId, onSelect }: MessageListProps) {
  return (
    <div className="space-y-3">
      {messages.map((message) => (
        <button
          key={message.id}
          onClick={() => onSelect(message)}
          className={clsx(
            "w-full glass rounded-xl border border-slate-200/60 p-4 text-left transition hover:-translate-y-0.5 hover:border-slate-300",
            activeId === message.id && "border-indigo-400 ring-2 ring-indigo-300"
          )}
        >
          <div className="flex items-start justify-between">
            <div>
              <div className="text-sm font-semibold text-slate-900">
                {message.sender}
              </div>
              <div className="text-xs text-slate-500">{message.channel}</div>
            </div>
            <span className="text-xs text-slate-400">{message.timestamp}</span>
          </div>
          <p className="mt-3 text-sm text-slate-600">
            {message.message}
          </p>
          {message.tags && (
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              {message.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-indigo-50 px-2 py-0.5 text-indigo-600"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </button>
      ))}
    </div>
  );
}
