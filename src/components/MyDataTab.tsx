import { useState } from 'react';
import type { PolicyDocument, QuestionLogEntry, User } from '../types';

interface MyDataTabProps {
  user: User;
  accessibleDocuments: PolicyDocument[];
  questionHistory: QuestionLogEntry[];
  onClearHistory: () => void;
}

function formatStatusLabel(status: QuestionLogEntry['status']): string {
  switch (status) {
    case 'answered':
      return 'Answered';
    case 'access_denied':
      return 'Access denied';
    case 'not_found':
      return 'Not found';
  }
}

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function MyDataTab({
  user,
  accessibleDocuments,
  questionHistory,
  onClearHistory,
}: MyDataTabProps) {
  const [expandedDocId, setExpandedDocId] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      {/* Card 1: Profile & Accessible Policy Documents */}
      <section className="rounded-md border border-[#d9e0e6] bg-white p-5 sm:p-6">
        <h1 className="text-[17px] font-semibold text-[#1a242b]">
          Your profile and document access
        </h1>

        <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 border-b border-[#e6ecf0] pb-4 text-[14px] sm:grid-cols-2">
          <div>
            <dt className="text-[12px] text-[#616e7c]">Name</dt>
            <dd className="mt-0.5 font-medium text-[#1a242b]">{user.name}</dd>
          </div>
          <div>
            <dt className="text-[12px] text-[#616e7c]">Email</dt>
            <dd className="mt-0.5 font-medium text-[#1a242b]">{user.email}</dd>
          </div>
          <div>
            <dt className="text-[12px] text-[#616e7c]">Department</dt>
            <dd className="mt-0.5 font-medium text-[#1a242b]">
              {user.department}
            </dd>
          </div>
          <div>
            <dt className="text-[12px] text-[#616e7c]">Role</dt>
            <dd className="mt-0.5 font-medium text-[#1a242b]">{user.role}</dd>
          </div>
        </dl>

        <div className="mt-4">
          <h2 className="text-[14px] font-semibold text-[#1a242b]">
            Policy documents available to you
          </h2>
          <p className="mt-1 text-[13px] text-[#52606d]">
            You can search general company documents and documents belonging to{' '}
            {user.department}. Restricted documents for other departments are
            not accessible.
          </p>

          <ul className="mt-3 divide-y divide-[#e6ecf0] border-t border-b border-[#e6ecf0]">
            {accessibleDocuments.map((doc) => {
              const isExpanded = expandedDocId === doc.id;
              return (
                <li key={doc.id} className="py-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="text-[14px] font-medium text-[#1a242b]">
                        {doc.title}
                      </span>
                      <span className="ml-2 text-[12px] text-[#616e7c]">
                        {doc.scope === 'general'
                          ? 'General'
                          : `Restricted (${doc.department} only)`}{' '}
                        · {doc.sections.length} sections · Updated{' '}
                        {doc.lastUpdated}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedDocId(isExpanded ? null : doc.id)
                      }
                      className="text-[12px] text-[#0b5470] underline-offset-2 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5470]"
                    >
                      {isExpanded ? 'Hide sections' : 'View sections'}
                    </button>
                  </div>

                  {isExpanded && (
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px] text-[#52606d]">
                      {doc.sections.map((section) => (
                        <li key={section.id}>{section.heading}</li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>

          <p className="mt-3 text-[12px] text-[#616e7c]">
            Documents are read-only in PolicyDesk. Editing policy documents,
            payroll processing, and legal advice are out of scope.
          </p>
        </div>
      </section>

      {/* Card 2: Recent questions and feedback */}
      <section className="rounded-md border border-[#d9e0e6] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-[17px] font-semibold text-[#1a242b]">
            Recent questions and feedback
          </h2>
          {questionHistory.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="text-[13px] text-[#0b5470] underline-offset-2 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5470]"
            >
              Clear history
            </button>
          )}
        </div>

        {questionHistory.length === 0 ? (
          <p className="mt-3 text-[14px] text-[#52606d]">
            No questions recorded for {user.email} in this session yet.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-[#e6ecf0] border-t border-[#e6ecf0]">
            {questionHistory.map((entry) => (
              <li key={entry.id} className="py-3.5 first:pt-3.5 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[14px] font-medium text-[#1a242b]">
                    {entry.question}
                  </span>
                  <span className="text-[12px] text-[#616e7c] tabular-nums whitespace-nowrap shrink-0">
                    {formatStatusLabel(entry.status)} ·{' '}
                    {formatTime(entry.askedAt)}
                  </span>
                </div>
                <div className="mt-1 text-[12px] text-[#52606d]">
                  {entry.citations.length > 0 ? (
                    <span>Sources: {entry.citations.join(', ')}</span>
                  ) : (
                    <span>No policy sources cited</span>
                  )}
                  {entry.feedback !== null && (
                    <span>
                      {' '}
                      · Useful: {entry.feedback === 'yes' ? 'Yes' : 'No'}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
