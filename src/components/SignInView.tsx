import { SAMPLE_USERS } from '../data/sampleData';
import type { User } from '../types';

interface SignInViewProps {
  onSignIn: (user: User) => void;
}

export function SignInView({ onSignIn }: SignInViewProps) {
  return (
    <main className="mx-auto max-w-[700px] px-4 py-10 sm:px-5">
      <section className="rounded-md border border-[#d9e0e6] bg-white p-6">
        <h1 className="text-[18px] font-semibold text-[#1a242b]">
          Sign in to PolicyDesk
        </h1>
        <p className="mt-1.5 text-[14px] leading-relaxed text-[#52606d]">
          Select an Acme employee account to view answers from general policies
          and documents for that department.
        </p>

        <div className="mt-5 divide-y divide-[#e6ecf0] border-t border-b border-[#e6ecf0]">
          {SAMPLE_USERS.map((sampleUser) => (
            <div
              key={sampleUser.id}
              className="flex flex-wrap items-center justify-between gap-3 py-3.5"
            >
              <div className="min-w-0">
                <div className="text-[14px] font-semibold text-[#1a242b]">
                  {sampleUser.name}
                </div>
                <div className="mt-0.5 text-[13px] text-[#52606d]">
                  {sampleUser.email} · {sampleUser.department} ({sampleUser.role})
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSignIn(sampleUser)}
                className="rounded border border-[#0b5470] bg-[#0b5470] px-4 py-2 text-[13px] font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#09455c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5470]"
              >
                Sign in
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
