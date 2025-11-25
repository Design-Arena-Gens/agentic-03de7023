'use client';

import { useState } from "react";
import { MessageList } from "@/components/MessageList";
import {
  type QueuedSnippet,
  ReplyComposer
} from "@/components/ReplyComposer";
import { QuickReplies } from "@/components/QuickReplies";
import { SendHistory } from "@/components/SendHistory";
import { customerMessages, type CustomerMessage } from "@/lib/messages";

type HistoryEntry = {
  id: string;
  to: string;
  body: string;
  sentAt: string;
};

export default function HomePage() {
  const [selectedMessage, setSelectedMessage] = useState<CustomerMessage | null>(
    customerMessages[0] ?? null
  );
  const [queuedSnippet, setQueuedSnippet] = useState<QueuedSnippet | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const selectedId = selectedMessage?.id ?? null;

  const handleSend = (payload: { to: string; body: string }) => {
    setHistory((entries) => [
      {
        id: `hist-${Date.now()}`,
        to: payload.to,
        body: payload.body,
        sentAt: new Intl.DateTimeFormat("en-US", {
          weekday: "short",
          hour: "numeric",
          minute: "2-digit"
        }).format(new Date())
      },
      ...entries
    ]);
  };

  const handleSelect = (message: CustomerMessage) => {
    setSelectedMessage(message);
    setQueuedSnippet(null);
  };

  const handleApplyQuickReply = (text: string) => {
    setQueuedSnippet({
      id: `${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
      text
    });
  };

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 py-12">
      <header className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">
            Facebook Marketplace Inbox
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Keep your replies fast, friendly, and consistent across every lead.
          </p>
        </div>
        <div className="glass flex items-center gap-3 rounded-2xl border border-slate-200/60 px-4 py-3">
          <div className="size-10 rounded-xl bg-indigo-100 text-indigo-500">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="m-2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7.5 8.25h9m-9 3h5.25M21 12c0 4.97-4.03 9-9 9-1.62 0-3.14-.42-4.46-1.16L3 21l1.28-3.83A8.96 8.96 0 0 1 3 12c0-4.97 4.03-9 9-9s9 4.03 9 9Z"
              />
            </svg>
          </div>
          <div>
            <div className="text-xs uppercase tracking-wide text-slate-400">
              Live status
            </div>
            <div className="text-sm font-medium text-slate-700">
              Auto-drafts ready
            </div>
          </div>
        </div>
      </header>

      <section className="grid gap-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)_minmax(0,18rem)]">
        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
            Conversations
          </h2>
          <MessageList
            messages={customerMessages}
            activeId={selectedId}
            onSelect={handleSelect}
          />
        </div>

        <ReplyComposer
          selectedMessage={selectedMessage}
          queuedSnippet={queuedSnippet}
          onSend={handleSend}
        />

        <div className="space-y-6">
          <QuickReplies onApply={handleApplyQuickReply} />
          <div className="glass rounded-2xl border border-slate-200/70 p-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Sent today
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Logged replies stay here for quick copy/paste.
            </p>
            <div className="mt-5">
              <SendHistory items={history} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
