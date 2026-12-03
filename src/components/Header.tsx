import type { ActiveTab, User } from '../types';

interface HeaderProps {
  user: User | null;
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onSignOut: () => void;
}

const TABS: { id: ActiveTab; label: string }[] = [
  { id: 'ask', label: 'Ask' },
  { id: 'helpdesk', label: 'Helpdesk' },
  { id: 'mydata', label: 'My data' },
];

export function Header({
  user,
  activeTab,
  onSelectTab,
  onSignOut,
}: HeaderProps) {
  return (
    <div className="w-full">
      <header className="w-full bg-[#0b5470] text-white">
        <div className="mx-auto flex max-w-[700px] items-center justify-between gap-4 px-4 py-3.5 sm:px-5">
          <span className="text-[17px] font-semibold tracking-[-0.01em] whitespace-nowrap shrink-0">
            PolicyDesk
          </span>

          {user && (
            <div className="flex items-center gap-4 text-[13px] min-w-0">
              <span className="truncate text-white/95">
                {user.email} ({user.role})
              </span>
              <button
                type="button"
                onClick={onSignOut}
                className="shrink-0 whitespace-nowrap text-white/90 underline underline-offset-2 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      </header>

      {user && (
        <nav
          aria-label="PolicyDesk sections"
          className="w-full border-b border-[#d9e0e6] bg-white"
        >
          <div className="mx-auto flex max-w-[700px] items-center gap-6 px-4 sm:px-5">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectTab(tab.id)}
                  className={`relative py-3 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0b5470] ${
                    isActive
                      ? 'text-[#0b5470]'
                      : 'text-[#52606d] hover:text-[#1a242b]'
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#0b5470]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}
