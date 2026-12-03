import { useState } from 'react';
import type { HelpdeskTicket, TicketDraft } from '../types';

interface HelpdeskTabProps {
  draft: TicketDraft;
  onUpdateDraftFields: (title: string, description: string) => void;
  onCreateNewDraftFromTopic: (topic: string) => void;
  onConfirmDraft: () => void;
  tickets: HelpdeskTicket[];
}

function formatTimestamp(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function HelpdeskTab({
  draft,
  onUpdateDraftFields,
  onCreateNewDraftFromTopic,
  onConfirmDraft,
  tickets,
}: HelpdeskTabProps) {
  const [topicInput, setTopicInput] = useState('');
  const isConfirmed = draft.confirmedTicketId !== null;
  const canConfirm =
    !isConfirmed &&
    draft.title.trim().length > 0 &&
    draft.description.trim().length > 0;

  const handleDraftSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!topicInput.trim()) return;
    onCreateNewDraftFromTopic(topicInput.trim());
    setTopicInput('');
  };

  return (
    <div className="space-y-4">
      {/* Card 1: Assistant ticket draft + Confirm */}
      <section className="rounded-md border border-[#d9e0e6] bg-white p-5 sm:p-6">
        <h1 className="text-[17px] font-semibold text-[#1a242b]">
          Helpdesk ticket draft
        </h1>
        <p className="mt-1.5 text-[13px] leading-relaxed text-[#52606d]">
          The assistant prepares a draft ticket for you to review. Nothing is
          created until you click Confirm.
        </p>

        {/* Optional quick prompt to draft from a new topic */}
        <form
          onSubmit={handleDraftSubmit}
          className="mt-4 flex flex-col gap-2 border-b border-[#e6ecf0] pb-4 sm:flex-row"
        >
          <label htmlFor="helpdesk-topic-input" className="sr-only">
            Topic for new ticket draft
          </label>
          <input
            id="helpdesk-topic-input"
            type="text"
            value={topicInput}
            onChange={(e) => setTopicInput(e.target.value)}
            placeholder="Describe another question to draft a new ticket..."
            className="w-full flex-1 rounded border border-[#c5cfd8] bg-white px-3 py-2 text-[13px] text-[#1a242b] placeholder:text-[#7b8794] focus:border-[#0b5470] focus:outline-2 focus:outline-offset-0 focus:outline-[#0b5470]/20"
          />
          <button
            type="submit"
            disabled={!topicInput.trim()}
            className="rounded border border-[#c5cfd8] bg-white px-4 py-2 text-[13px] font-medium text-[#33414c] whitespace-nowrap shrink-0 transition-colors hover:bg-[#f3f5f7] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5470]"
          >
            Draft ticket
          </button>
        </form>

        {/* Drafted ticket fields */}
        <div className="mt-4 space-y-4">
          <div className="flex items-center justify-between gap-2 text-[12px] text-[#52606d]">
            <span>
              {isConfirmed
                ? `Submitted as ${draft.confirmedTicketId}`
                : 'Draft — not yet created'}
            </span>
          </div>

          <div>
            <label
              htmlFor="ticket-draft-title"
              className="block text-[13px] font-medium text-[#33414c]"
            >
              Title
            </label>
            <input
              id="ticket-draft-title"
              type="text"
              value={draft.title}
              disabled={isConfirmed}
              onChange={(e) =>
                onUpdateDraftFields(e.target.value, draft.description)
              }
              className="mt-1.5 w-full rounded border border-[#c5cfd8] bg-white px-3 py-2 text-[14px] text-[#1a242b] focus:border-[#0b5470] focus:outline-2 focus:outline-offset-0 focus:outline-[#0b5470]/20 disabled:bg-[#f7f9fa] disabled:text-[#52606d]"
            />
          </div>

          <div>
            <label
              htmlFor="ticket-draft-description"
              className="block text-[13px] font-medium text-[#33414c]"
            >
              Description
            </label>
            <textarea
              id="ticket-draft-description"
              rows={4}
              value={draft.description}
              disabled={isConfirmed}
              onChange={(e) =>
                onUpdateDraftFields(draft.title, e.target.value)
              }
              className="mt-1.5 w-full rounded border border-[#c5cfd8] bg-white px-3 py-2 text-[14px] leading-relaxed text-[#1a242b] focus:border-[#0b5470] focus:outline-2 focus:outline-offset-0 focus:outline-[#0b5470]/20 disabled:bg-[#f7f9fa] disabled:text-[#52606d]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onConfirmDraft}
              disabled={!canConfirm}
              className={`rounded border px-5 py-2 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5470] ${
                isConfirmed
                  ? 'border-[#b9c6d0] bg-[#e9eff3] text-[#52606d] cursor-not-allowed'
                  : 'border-[#0b5470] bg-[#0b5470] text-white hover:bg-[#09455c] disabled:cursor-not-allowed disabled:opacity-50'
              }`}
            >
              {isConfirmed ? 'Confirmed' : 'Confirm'}
            </button>

            {isConfirmed && (
              <span className="text-[13px] text-[#1f6b45]">
                Ticket <span className="font-semibold tabular-nums">{draft.confirmedTicketId}</span>{' '}
                created. Clicking Confirm again will not create a duplicate.
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Card 2: Created tickets */}
      <section className="rounded-md border border-[#d9e0e6] bg-white p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-[17px] font-semibold text-[#1a242b]">
            Your tickets
          </h2>
          <span className="text-[13px] text-[#616e7c] tabular-nums">
            {tickets.length} {tickets.length === 1 ? 'ticket' : 'tickets'}
          </span>
        </div>

        {tickets.length === 0 ? (
          <p className="mt-3 text-[14px] text-[#52606d]">
            No tickets created yet. Review the draft above and click Confirm to
            submit a ticket.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-[#e6ecf0] border-t border-[#e6ecf0]">
            {tickets.map((ticket) => (
              <li key={ticket.id} className="py-3.5 first:pt-3.5 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-[14px] font-semibold text-[#1a242b]">
                    <span className="mr-2 font-mono text-[13px] text-[#0b5470] tabular-nums">
                      {ticket.id}
                    </span>
                    {ticket.title}
                  </div>
                  <span className="text-[12px] text-[#52606d] tabular-nums whitespace-nowrap shrink-0">
                    {ticket.status} · {formatTimestamp(ticket.createdAt)}
                  </span>
                </div>
                <p className="mt-1.5 whitespace-pre-line text-[13px] leading-relaxed text-[#52606d]">
                  {ticket.description}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
