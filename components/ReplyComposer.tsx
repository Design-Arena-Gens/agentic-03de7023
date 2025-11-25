import { useEffect, useMemo, useState } from "react";
import type { CustomerMessage } from "@/lib/messages";
import clsx from "clsx";

const toneOptions = [
  { id: "friendly", label: "Friendly", sample: "Hey there! Thanks for reaching out." },
  { id: "professional", label: "Professional", sample: "Hi! Appreciate your message." },
  { id: "concise", label: "Concise", sample: "Hi! Thanks for your interest." }
] as const;

const fulfillmentOptions = [
  { id: "pickup", label: "Pickup", detail: "Available for pickup near Downtown." },
  { id: "delivery", label: "Delivery", detail: "Local delivery available for an extra $20." },
  { id: "shipping", label: "Shipping", detail: "Shipping available via UPS, buyer covers label." }
] as const;

export type QueuedSnippet = {
  id: string;
  text: string;
};

type ReplyComposerProps = {
  selectedMessage: CustomerMessage | null;
  queuedSnippet: QueuedSnippet | null;
  onSend: (message: { to: string; body: string }) => void;
};

type ToneId = (typeof toneOptions)[number]["id"];
type FulfillmentId = (typeof fulfillmentOptions)[number]["id"];

export function ReplyComposer({
  selectedMessage,
  queuedSnippet,
  onSend
}: ReplyComposerProps) {
  const [tone, setTone] = useState<ToneId>("friendly");
  const [fulfillment, setFulfillment] = useState<FulfillmentId>("pickup");
  const [includePrice, setIncludePrice] = useState(true);
  const [includeCondition, setIncludeCondition] = useState(true);
  const [customPrice, setCustomPrice] = useState("");
  const [customNotes, setCustomNotes] = useState("");
  const [closing, setClosing] = useState("Let me know if you have any other questions!");

  useEffect(() => {
    setCustomNotes("");
    setClosing("Let me know if you have any other questions!");
    setCustomPrice("");
  }, [selectedMessage?.id]);

  useEffect(() => {
    if (!queuedSnippet) {
      return;
    }
    setCustomNotes((prev) =>
      prev.length ? `${prev.trim()}\n\n${queuedSnippet.text}` : queuedSnippet.text
    );
  }, [queuedSnippet]);

  const generatedReply = useMemo(() => {
    if (!selectedMessage) {
      return "";
    }

    const toneText =
      toneOptions.find((option) => option.id === tone)?.sample ??
      toneOptions[0].sample;
    const fulfillmentText =
      fulfillmentOptions.find((option) => option.id === fulfillment)?.detail ??
      fulfillmentOptions[0].detail;

    const productTag = selectedMessage.tags?.[0] ?? "the item";
    const baseGreeting = toneText;
    const availability = includePrice
      ? `It's still available for ${customPrice.trim() || "the listed price"}.`
      : "It's still available.";
    const conditionText = includeCondition
      ? "Condition is great with only minimal wear."
      : "";
    const notes = customNotes.trim();
    const signature = closing.trim();

    const body = [
      `${baseGreeting} ${selectedMessage.sender.split(" ")[0]},`,
      `Yes, ${productTag.toLowerCase()} is available. ${availability}`,
      conditionText,
      fulfillmentText,
      notes,
      signature.length ? signature : undefined,
      "- " + "You"
    ]
      .filter(Boolean)
      .join("\n\n");

    return body;
  }, [
    closing,
    customNotes,
    customPrice,
    includeCondition,
    includePrice,
    fulfillment,
    selectedMessage,
    tone
  ]);

  const handleSend = () => {
    if (!selectedMessage || !generatedReply.trim()) {
      return;
    }
    onSend({ to: selectedMessage.sender, body: generatedReply });
  };

  return (
    <div className="glass rounded-2xl border border-slate-200/70 p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900">
          Reply Composer
        </h2>
        {selectedMessage ? (
          <span className="text-xs font-medium uppercase tracking-wide text-indigo-500">
            {selectedMessage.tags?.[0] ?? "General"}
          </span>
        ) : (
          <span className="text-xs text-slate-400">
            Select a customer to start drafting
          </span>
        )}
      </div>

      <div className="mt-6 space-y-6">
        <fieldset>
          <legend className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Tone
          </legend>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {toneOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setTone(option.id)}
                className={clsx(
                  "rounded-xl border border-slate-200/60 bg-white p-3 text-left transition hover:border-slate-300",
                  tone === option.id && "border-indigo-400 ring-2 ring-indigo-300"
                )}
                type="button"
              >
                <div className="text-sm font-medium text-slate-900">
                  {option.label}
                </div>
                <p className="mt-1 text-xs text-slate-500">{option.sample}</p>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Fulfillment
          </legend>
          <div className="mt-3 grid grid-cols-1 gap-2">
            {fulfillmentOptions.map((option) => (
              <label
                key={option.id}
                className={clsx(
                  "flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200/60 bg-white p-3 transition hover:border-slate-300",
                  fulfillment === option.id &&
                    "border-indigo-500 bg-indigo-50/50 ring-2 ring-indigo-200"
                )}
              >
                <input
                  type="radio"
                  className="mt-1"
                  checked={fulfillment === option.id}
                  onChange={() => setFulfillment(option.id)}
                />
                <div>
                  <div className="text-sm font-medium text-slate-900">
                    {option.label}
                  </div>
                  <p className="text-xs text-slate-500">{option.detail}</p>
                </div>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="space-y-4">
          <legend className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Details
          </legend>
          <label className="flex items-center gap-3 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={includePrice}
              onChange={() => setIncludePrice((value) => !value)}
            />
            Include price confirmation
          </label>
          {includePrice && (
            <input
              type="text"
              placeholder="Custom price (optional)"
              value={customPrice}
              onChange={(event) => setCustomPrice(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
          )}
          <label className="flex items-center gap-3 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={includeCondition}
              onChange={() => setIncludeCondition((value) => !value)}
            />
            Mention condition
          </label>
          <textarea
            placeholder="Add notes, extra perks, or meet-up details..."
            value={customNotes}
            onChange={(event) => setCustomNotes(event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            rows={3}
          />
          <input
            type="text"
            value={closing}
            onChange={(event) => setClosing(event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          />
        </fieldset>

        <div>
          <label
            htmlFor="reply"
            className="text-xs font-semibold uppercase tracking-wide text-slate-500"
          >
            Draft preview
          </label>
          <textarea
            id="reply"
            value={generatedReply}
            onChange={() => {}}
            readOnly
            rows={10}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700 focus:outline-none"
          />
        </div>

        <button
          type="button"
          onClick={handleSend}
          disabled={!selectedMessage}
          className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          Send reply
        </button>
      </div>
    </div>
  );
}
