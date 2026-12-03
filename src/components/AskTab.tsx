import { useState } from 'react';
import { EXAMPLE_QUESTIONS } from '../data/sampleData';
import type { AnswerResult, FeedbackValue } from '../types';

interface AskTabProps {
  questionInput: string;
  onQuestionInputChange: (value: string) => void;
  onAsk: (question?: string) => void;
  currentAnswer: AnswerResult | null;
  currentFeedback: FeedbackValue;
  onFeedback: (answerId: string, value: 'yes' | 'no') => void;
  onRaiseTicket: (
    question: string,
    reason: 'not_found' | 'access_denied' | 'feedback'
  ) => void;
}

export function AskTab({
  questionInput,
  onQuestionInputChange,
  onAsk,
  currentAnswer,
  currentFeedback,
  onFeedback,
  onRaiseTicket,
}: AskTabProps) {
  const [expandedCitationId, setExpandedCitationId] = useState<string | null>(
    null
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setExpandedCitationId(null);
    onAsk();
  };

  const handleExampleClick = (exampleQuestion: string) => {
    setExpandedCitationId(null);
    onQuestionInputChange(exampleQuestion);
    onAsk(exampleQuestion);
  };

  return (
    <div className="space-y-4">
      {/* Card 1: Ask about company policy */}
      <section className="rounded-md border border-[#d9e0e6] bg-white p-5 sm:p-6">
        <h1 className="text-[17px] font-semibold text-[#1a242b]">
          Ask about company policy
        </h1>

        <form onSubmit={handleSubmit} className="mt-4">
          <label
            htmlFor="policy-question-input"
            className="block text-[13px] font-medium text-[#33414c]"
          >
            Your question
          </label>
          <div className="mt-1.5 flex flex-col gap-2.5 sm:flex-row">
            <input
              id="policy-question-input"
              type="text"
              value={questionInput}
              onChange={(e) => onQuestionInputChange(e.target.value)}
              placeholder="Ask a question about company policies..."
              className="w-full flex-1 rounded border border-[#c5cfd8] bg-white px-3 py-2 text-[14px] text-[#1a242b] placeholder:text-[#7b8794] focus:border-[#0b5470] focus:outline-2 focus:outline-offset-0 focus:outline-[#0b5470]/20"
            />
            <button
              type="submit"
              className="rounded border border-[#0b5470] bg-[#0b5470] px-5 py-2 text-[14px] font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#09455c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5470]"
            >
              Ask
            </button>
          </div>
        </form>

        <p className="mt-3 text-[12px] leading-relaxed text-[#616e7c]">
          Answers are written by software from your documents and can be wrong.
          Check the source before acting. Do not type personal details.
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-[#eef2f5] pt-3 text-[12px] text-[#616e7c]">
          <span>Try:</span>
          {EXAMPLE_QUESTIONS.map((item, idx) => (
            <span key={item.label} className="inline-flex items-center gap-2">
              {idx > 0 && (
                <span aria-hidden="true" className="text-[#bcc6cf]">
                  ·
                </span>
              )}
              <button
                type="button"
                onClick={() => handleExampleClick(item.question)}
                className="text-[#0b5470] underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5470]"
              >
                {item.label}
              </button>
            </span>
          ))}
        </div>
      </section>

      {/* Card 2: Answer (shown after clicking Ask) */}
      {currentAnswer && (
        <section
          aria-live="polite"
          className="rounded-md border border-[#d9e0e6] bg-white p-5 sm:p-6"
        >
          <h2 className="text-[17px] font-semibold text-[#1a242b]">Answer</h2>

          {currentAnswer.status === 'answered' && (
            <>
              <p className="mt-3 text-[15px] leading-relaxed text-[#1a242b]">
                {currentAnswer.answerText}
              </p>

              <div className="mt-5 border-t border-[#e6ecf0] pt-4">
                <h3 className="text-[13px] font-semibold text-[#33414c]">
                  Sources
                </h3>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] text-[#33414c]">
                  {currentAnswer.citations.map((citation) => {
                    const citationKey = `${currentAnswer.id}-${citation.sectionId}`;
                    const isExpanded = expandedCitationId === citationKey;
                    return (
                      <li key={citationKey}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span>
                            [{citation.index}] {citation.documentTitle}:{' '}
                            {citation.sectionHeading}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedCitationId(
                                isExpanded ? null : citationKey
                              )
                            }
                            className="text-[12px] text-[#0b5470] underline-offset-2 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5470]"
                          >
                            {isExpanded ? 'Hide excerpt' : 'View excerpt'}
                          </button>
                        </div>
                        {isExpanded && (
                          <p className="mt-1.5 text-[13px] leading-relaxed text-[#52606d]">
                            &ldquo;{citation.excerpt}&rdquo;
                          </p>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#e6ecf0] pt-4">
                <div className="flex items-center gap-3">
                  <span className="text-[13px] text-[#52606d]">
                    Was this useful?
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-pressed={currentFeedback === 'yes'}
                      onClick={() => onFeedback(currentAnswer.id, 'yes')}
                      className={`rounded border px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5470] ${
                        currentFeedback === 'yes'
                          ? 'border-[#0b5470] bg-[#0b5470] text-white'
                          : 'border-[#c5cfd8] bg-white text-[#33414c] hover:bg-[#f3f5f7]'
                      }`}
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      aria-pressed={currentFeedback === 'no'}
                      onClick={() => onFeedback(currentAnswer.id, 'no')}
                      className={`rounded border px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5470] ${
                        currentFeedback === 'no'
                          ? 'border-[#0b5470] bg-[#0b5470] text-white'
                          : 'border-[#c5cfd8] bg-white text-[#33414c] hover:bg-[#f3f5f7]'
                      }`}
                    >
                      No
                    </button>
                  </div>
                </div>

                {currentFeedback === 'yes' && (
                  <span className="text-[12px] text-[#52606d]">
                    Thanks for your feedback.
                  </span>
                )}
                {currentFeedback === 'no' && (
                  <button
                    type="button"
                    onClick={() =>
                      onRaiseTicket(currentAnswer.question, 'feedback')
                    }
                    className="text-[13px] font-medium text-[#0b5470] underline underline-offset-2 hover:text-[#09455c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5470]"
                  >
                    Draft a helpdesk ticket instead
                  </button>
                )}
              </div>
            </>
          )}

          {currentAnswer.status === 'access_denied' && (
            <div className="mt-3 space-y-4">
              <p className="text-[14px] leading-relaxed text-[#1a242b]">
                {currentAnswer.answerText}
              </p>
              <p className="text-[13px] text-[#52606d]">
                No content from restricted documents can be shown here. If you
                need assistance from the{' '}
                {currentAnswer.restrictedDepartment ?? 'relevant'} team, you can
                raise a helpdesk ticket.
              </p>
              <div>
                <button
                  type="button"
                  onClick={() =>
                    onRaiseTicket(currentAnswer.question, 'access_denied')
                  }
                  className="rounded border border-[#0b5470] bg-white px-4 py-2 text-[13px] font-medium text-[#0b5470] whitespace-nowrap shrink-0 transition-colors hover:bg-[#f0f6f8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5470]"
                >
                  Raise a ticket
                </button>
              </div>
            </div>
          )}

          {currentAnswer.status === 'not_found' && (
            <div className="mt-3 space-y-3.5">
              <p className="text-[15px] font-medium text-[#1a242b]">
                Not found in the policy documents
              </p>
              <p className="text-[14px] leading-relaxed text-[#52606d]">
                No matching section was found in your accessible policy
                documents, so no generated answer is shown.
                {currentAnswer.outOfScopeHint
                  ? ` ${currentAnswer.outOfScopeHint}`
                  : ''}
              </p>
              <div className="pt-0.5">
                <button
                  type="button"
                  onClick={() =>
                    onRaiseTicket(currentAnswer.question, 'not_found')
                  }
                  className="rounded border border-[#0b5470] bg-[#0b5470] px-4 py-2 text-[13px] font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#09455c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5470]"
                >
                  Raise a ticket
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
