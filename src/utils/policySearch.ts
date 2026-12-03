import { SAMPLE_DOCUMENTS } from '../data/sampleData';
import type {
  AnswerResult,
  Citation,
  Department,
  PolicyDocument,
  PolicySection,
  TicketDraft,
  User,
} from '../types';

const STOP_WORDS = new Set([
  'a',
  'an',
  'the',
  'is',
  'are',
  'am',
  'was',
  'were',
  'be',
  'been',
  'do',
  'does',
  'did',
  'can',
  'could',
  'should',
  'would',
  'will',
  'how',
  'many',
  'much',
  'what',
  'when',
  'where',
  'who',
  'why',
  'which',
  'i',
  'me',
  'my',
  'we',
  'our',
  'you',
  'your',
  'it',
  'its',
  'of',
  'in',
  'on',
  'at',
  'to',
  'for',
  'from',
  'with',
  'about',
  'by',
  'as',
  'or',
  'and',
  'if',
  'get',
  'gets',
  'got',
  'have',
  'has',
  'policy',
  'policies',
  'company',
  'acme',
  'employee',
  'employees',
  'there',
  'any',
  'please',
  'tell',
]);

interface ScoredMatch {
  document: PolicyDocument;
  section: PolicySection;
  score: number;
  accessible: boolean;
}

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(input: string): string[] {
  return normalizeText(input)
    .split(' ')
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));
}

export function canAccessDocument(document: PolicyDocument, user: User): boolean {
  if (document.scope === 'general') {
    return true;
  }
  return document.department === user.department;
}

export function getAccessibleDocuments(user: User): PolicyDocument[] {
  return SAMPLE_DOCUMENTS.filter((doc) => canAccessDocument(doc, user));
}

function detectOutOfScopeHint(normalizedQuestion: string): string | undefined {
  if (
    /\b(edit|change|update|modify|rewrite)\b.*\b(policy|document|handbook)\b/.test(
      normalizedQuestion
    )
  ) {
    return 'Editing policy documents is out of scope for PolicyDesk.';
  }
  if (
    /\b(process|run|fix|deduct|payslip|tax withholding|payroll)\b/.test(
      normalizedQuestion
    ) &&
    !/\b(salary band|pay band|merit|promotion)\b/.test(normalizedQuestion)
  ) {
    return 'Payroll processing is out of scope for PolicyDesk.';
  }
  if (
    /\b(legal advice|lawsuit|sue|attorney|lawyer|contract dispute|litigation)\b/.test(
      normalizedQuestion
    )
  ) {
    return 'Legal advice is out of scope for PolicyDesk.';
  }
  return undefined;
}

function scoreSection(
  normalizedQuestion: string,
  tokens: string[],
  document: PolicyDocument,
  section: PolicySection
): number {
  let score = 0;

  // Phrase hits carry strong weight
  for (const phrase of section.phrases) {
    if (normalizedQuestion.includes(phrase)) {
      score += 5;
    }
  }

  // Title / heading match
  const normalizedHeading = normalizeText(section.heading);
  if (normalizedHeading && normalizedQuestion.includes(normalizedHeading)) {
    score += 6;
  }

  // Keyword hits (unique token matches)
  const keywordSet = new Set(section.keywords);
  const matchedKeywords = new Set<string>();
  for (const token of tokens) {
    if (keywordSet.has(token)) {
      matchedKeywords.add(token);
    }
  }
  score += matchedKeywords.size * 2;

  // Specific disambiguation for annual leave vs carry-over / sick / parental
  if (
    section.id === 'sec-annual-leave' &&
    normalizedQuestion.includes('annual leave') &&
    !normalizedQuestion.includes('carry') &&
    !normalizedQuestion.includes('unused')
  ) {
    score += 4;
  }

  // Document title match bonus (gentle)
  const normalizedDocTitle = normalizeText(document.title);
  if (normalizedDocTitle && normalizedQuestion.includes(normalizedDocTitle)) {
    score += 3;
  }

  return score;
}

const MIN_RELEVANCE_SCORE = 4;

export function answerPolicyQuestion(question: string, user: User): AnswerResult {
  const trimmedQuestion = question.trim();
  const normalized = normalizeText(trimmedQuestion);
  const tokens = tokenize(trimmedQuestion);
  const askedAt = new Date().toISOString();
  const id = `ans-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  const outOfScopeHint = detectOutOfScopeHint(normalized);

  if (!normalized || tokens.length === 0) {
    return {
      id,
      question: trimmedQuestion,
      status: 'not_found',
      answerText: 'Not found in the policy documents.',
      citations: [],
      outOfScopeHint,
      askedAt,
    };
  }

  const allMatches: ScoredMatch[] = [];

  for (const doc of SAMPLE_DOCUMENTS) {
    const accessible = canAccessDocument(doc, user);
    for (const section of doc.sections) {
      const score = scoreSection(normalized, tokens, doc, section);
      if (score >= MIN_RELEVANCE_SCORE) {
        allMatches.push({
          document: doc,
          section,
          score,
          accessible,
        });
      }
    }
  }

  allMatches.sort((a, b) => b.score - a.score);

  const accessibleMatches = allMatches.filter((m) => m.accessible);
  const restrictedMatches = allMatches.filter((m) => !m.accessible);

  // FR-02: If the query targets a restricted document from another department
  // and no accessible section is a stronger match, deny access and reveal nothing from it.
  if (
    restrictedMatches.length > 0 &&
    (accessibleMatches.length === 0 ||
      restrictedMatches[0].score >= accessibleMatches[0].score)
  ) {
    const restrictedDepartment: Department =
      restrictedMatches[0].document.department ?? 'HR';
    return {
      id,
      question: trimmedQuestion,
      status: 'access_denied',
      answerText: `You do not have access to this information. It belongs to a restricted ${restrictedDepartment} department document, and your account (${user.department}) can only access general policies and ${user.department} department documents.`,
      citations: [],
      restrictedDepartment,
      askedAt,
    };
  }

  // FR-03: Nothing relevant found in policy documents — do not call an AI model.
  if (accessibleMatches.length === 0) {
    return {
      id,
      question: trimmedQuestion,
      status: 'not_found',
      answerText: 'Not found in the policy documents.',
      citations: [],
      outOfScopeHint,
      askedAt,
    };
  }

  // FR-01: Select top relevant accessible section(s) and always attach explicit citations.
  const topScore = accessibleMatches[0].score;
  const selectedMatches = [accessibleMatches[0]];
  if (
    accessibleMatches.length > 1 &&
    accessibleMatches[1].score >= topScore - 2 &&
    accessibleMatches[1].score >= 6
  ) {
    selectedMatches.push(accessibleMatches[1]);
  }

  const citations: Citation[] = selectedMatches.map((match, idx) => ({
    index: idx + 1,
    documentId: match.document.id,
    documentTitle: match.document.title,
    sectionId: match.section.id,
    sectionHeading: match.section.heading,
    excerpt: match.section.excerpt,
  }));

  const answerText = selectedMatches
    .map((match, idx) => `${match.section.answerText} [${idx + 1}]`)
    .join(' ');

  return {
    id,
    question: trimmedQuestion,
    status: 'answered',
    answerText,
    citations,
    askedAt,
  };
}

export function buildTicketDraftFromTopic(
  topicOrQuestion: string,
  user: User,
  reason?: 'not_found' | 'access_denied' | 'feedback' | 'manual'
): TicketDraft {
  const cleaned = topicOrQuestion.trim();
  const draftId = `draft-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  if (!cleaned) {
    return {
      draftId,
      title: 'Policy clarification request',
      description: `Requester: ${user.email} (${user.department})\n\nPlease clarify the applicable company policy for my question.`,
      confirmedTicketId: null,
    };
  }

  // Create a concise, readable ticket title
  const normalizedTitle = cleaned
    .replace(/\?+$/, '')
    .replace(/^(how|what|when|where|does|do|is|are|can)\s+/i, (m) => m)
    .trim();
  const titleBase =
    normalizedTitle.length > 68
      ? `${normalizedTitle.slice(0, 65).trim()}...`
      : normalizedTitle;

  let titlePrefix = 'Policy inquiry';
  let contextLine =
    'I would like help from the People/Helpdesk team regarding the question below.';

  if (reason === 'not_found') {
    titlePrefix = 'Policy question not found';
    contextLine =
      'I searched PolicyDesk for the question below, but no matching policy document was found.';
  } else if (reason === 'access_denied') {
    titlePrefix = 'Restricted policy inquiry';
    contextLine =
      'I asked the question below in PolicyDesk, which relates to a department-restricted document I cannot access directly. Could the relevant team assist?';
  } else if (reason === 'feedback') {
    titlePrefix = 'Follow-up on policy answer';
    contextLine =
      'I asked the question below in PolicyDesk and need further clarification from the Helpdesk team.';
  }

  return {
    draftId,
    sourceQuestion: cleaned,
    title: `${titlePrefix}: ${titleBase}`,
    description: `${contextLine}\n\nQuestion: "${cleaned}"\nDepartment: ${user.department}\nRequester: ${user.email}`,
    confirmedTicketId: null,
  };
}
