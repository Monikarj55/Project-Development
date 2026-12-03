import { useMemo, useRef, useState } from 'react';
import { AskTab } from './components/AskTab';
import { Header } from './components/Header';
import { HelpdeskTab } from './components/HelpdeskTab';
import { MyDataTab } from './components/MyDataTab';
import { SignInView } from './components/SignInView';
import { DEFAULT_QUESTION, SAMPLE_USERS } from './data/sampleData';
import type {
  ActiveTab,
  AnswerResult,
  FeedbackValue,
  HelpdeskTicket,
  QuestionLogEntry,
  TicketDraft,
  User,
} from './types';
import {
  answerPolicyQuestion,
  buildTicketDraftFromTopic,
  getAccessibleDocuments,
} from './utils/policySearch';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(SAMPLE_USERS[0]);
  const [activeTab, setActiveTab] = useState<ActiveTab>('ask');

  // Ask tab state
  const [questionInput, setQuestionInput] = useState<string>(DEFAULT_QUESTION);
  const [currentAnswer, setCurrentAnswer] = useState<AnswerResult | null>(null);
  const [feedbackByAnswerId, setFeedbackByAnswerId] = useState<
    Record<string, FeedbackValue>
  >({});

  // Activity log per session (filtered by current user when displayed)
  const [questionHistory, setQuestionHistory] = useState<QuestionLogEntry[]>(
    []
  );

  // Helpdesk drafts (one active draft per user email) and created tickets
  const [draftsByUser, setDraftsByUser] = useState<Record<string, TicketDraft>>(
    () => ({
      [SAMPLE_USERS[0].email]: buildTicketDraftFromTopic('', SAMPLE_USERS[0]),
    })
  );
  const [tickets, setTickets] = useState<HelpdeskTicket[]>([]);

  // Synchronous ref guard guaranteeing FR-04 idempotency (even under rapid double clicks)
  const confirmedDraftIdsRef = useRef<Set<string>>(new Set());
  const nextTicketNumberRef = useRef<number>(1001);

  const accessibleDocuments = useMemo(
    () => (currentUser ? getAccessibleDocuments(currentUser) : []),
    [currentUser]
  );

  const userHistory = useMemo(
    () =>
      currentUser
        ? questionHistory.filter(
            (entry) => entry.userEmail === currentUser.email
          )
        : [],
    [currentUser, questionHistory]
  );

  const userTickets = useMemo(
    () =>
      currentUser
        ? tickets.filter((ticket) => ticket.userEmail === currentUser.email)
        : [],
    [currentUser, tickets]
  );

  const activeDraft: TicketDraft | null = useMemo(() => {
    if (!currentUser) return null;
    return (
      draftsByUser[currentUser.email] ??
      buildTicketDraftFromTopic('', currentUser)
    );
  }, [currentUser, draftsByUser]);

  const handleSignOut = () => {
    setCurrentUser(null);
    setCurrentAnswer(null);
    setActiveTab('ask');
  };

  const handleSignIn = (user: User) => {
    setCurrentUser(user);
    setCurrentAnswer(null);
    setQuestionInput(DEFAULT_QUESTION);
    setActiveTab('ask');
    setDraftsByUser((prev) =>
      prev[user.email]
        ? prev
        : {
            ...prev,
            [user.email]: buildTicketDraftFromTopic('', user),
          }
    );
  };

  const handleAsk = (overrideQuestion?: string) => {
    if (!currentUser) return;
    const text = (overrideQuestion ?? questionInput).trim();
    if (!text) return;

    const result = answerPolicyQuestion(text, currentUser);
    setCurrentAnswer(result);

    const logEntry: QuestionLogEntry = {
      id: result.id,
      userEmail: currentUser.email,
      question: result.question,
      status: result.status,
      citations: result.citations.map(
        (c) => `[${c.index}] ${c.documentTitle}: ${c.sectionHeading}`
      ),
      feedback: null,
      askedAt: result.askedAt,
    };

    setQuestionHistory((prev) => [logEntry, ...prev]);
  };

  const handleFeedback = (answerId: string, value: 'yes' | 'no') => {
    setFeedbackByAnswerId((prev) => ({ ...prev, [answerId]: value }));
    setQuestionHistory((prev) =>
      prev.map((entry) =>
        entry.id === answerId ? { ...entry, feedback: value } : entry
      )
    );
  };

  const handleRaiseTicket = (
    question: string,
    reason: 'not_found' | 'access_denied' | 'feedback'
  ) => {
    if (!currentUser) return;
    const newDraft = buildTicketDraftFromTopic(question, currentUser, reason);
    setDraftsByUser((prev) => ({
      ...prev,
      [currentUser.email]: newDraft,
    }));
    setActiveTab('helpdesk');
  };

  const handleCreateNewDraftFromTopic = (topic: string) => {
    if (!currentUser) return;
    const newDraft = buildTicketDraftFromTopic(topic, currentUser, 'manual');
    setDraftsByUser((prev) => ({
      ...prev,
      [currentUser.email]: newDraft,
    }));
  };

  const handleUpdateDraftFields = (title: string, description: string) => {
    if (!currentUser || !activeDraft || activeDraft.confirmedTicketId) return;
    setDraftsByUser((prev) => ({
      ...prev,
      [currentUser.email]: {
        ...activeDraft,
        title,
        description,
      },
    }));
  };

  const handleConfirmDraft = () => {
    if (!currentUser || !activeDraft) return;
    const { draftId, title, description, confirmedTicketId } = activeDraft;

    // FR-04: Clicking Confirm creates exactly one ticket; clicking again must not create a duplicate.
    if (confirmedTicketId !== null || confirmedDraftIdsRef.current.has(draftId)) {
      return;
    }

    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();
    if (!trimmedTitle || !trimmedDescription) return;

    confirmedDraftIdsRef.current.add(draftId);
    const ticketId = `HD-${nextTicketNumberRef.current}`;
    nextTicketNumberRef.current += 1;

    const newTicket: HelpdeskTicket = {
      id: ticketId,
      draftId,
      userEmail: currentUser.email,
      department: currentUser.department,
      title: trimmedTitle,
      description: trimmedDescription,
      status: 'Open',
      createdAt: new Date().toISOString(),
    };

    setTickets((prev) => {
      if (prev.some((existing) => existing.draftId === draftId)) {
        return prev;
      }
      return [newTicket, ...prev];
    });

    setDraftsByUser((prev) => ({
      ...prev,
      [currentUser.email]: {
        ...activeDraft,
        title: trimmedTitle,
        description: trimmedDescription,
        confirmedTicketId: ticketId,
      },
    }));
  };

  const handleClearHistory = () => {
    if (!currentUser) return;
    setQuestionHistory((prev) =>
      prev.filter((entry) => entry.userEmail !== currentUser.email)
    );
  };

  return (
    <div className="min-h-screen bg-[#f3f5f7] text-[#1a242b]">
      <Header
        user={currentUser}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onSignOut={handleSignOut}
      />

      {!currentUser ? (
        <SignInView onSignIn={handleSignIn} />
      ) : (
        <main className="mx-auto max-w-[700px] px-4 py-6 sm:px-5">
          {activeTab === 'ask' && (
            <AskTab
              questionInput={questionInput}
              onQuestionInputChange={setQuestionInput}
              onAsk={handleAsk}
              currentAnswer={currentAnswer}
              currentFeedback={
                currentAnswer
                  ? (feedbackByAnswerId[currentAnswer.id] ?? null)
                  : null
              }
              onFeedback={handleFeedback}
              onRaiseTicket={handleRaiseTicket}
            />
          )}

          {activeTab === 'helpdesk' && activeDraft && (
            <HelpdeskTab
              draft={activeDraft}
              onUpdateDraftFields={handleUpdateDraftFields}
              onCreateNewDraftFromTopic={handleCreateNewDraftFromTopic}
              onConfirmDraft={handleConfirmDraft}
              tickets={userTickets}
            />
          )}

          {activeTab === 'mydata' && (
            <MyDataTab
              user={currentUser}
              accessibleDocuments={accessibleDocuments}
              questionHistory={userHistory}
              onClearHistory={handleClearHistory}
            />
          )}
        </main>
      )}
    </div>
  );
}
