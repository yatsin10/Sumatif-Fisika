import { ActiveExamSession, ExamAttempt, ParticipantProfile } from '../types/exam';

const PROFILE_KEY = 'catasn_sas_mtk_profile_v1';
const ACTIVE_SESSION_KEY = 'catasn_sas_mtk_active_session_v1';
const HISTORY_KEY = 'catasn_sas_mtk_history_v1';
const DEVICE_ID_KEY = 'catasn_device_id_v1';

const DEFAULT_PROFILE: ParticipantProfile = {
  name: '',
  studentNumber: '',
  className: 'XI',
};

export function getOrCreateDeviceId(): string {
  try {
    const existing = localStorage.getItem(DEVICE_ID_KEY);
    if (existing && /^dev_[a-zA-Z0-9_-]{8,}$/.test(existing)) {
      return existing;
    }
    const rand =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID().replace(/-/g, '')
        : `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
    const nextId = `dev_${rand}`;
    localStorage.setItem(DEVICE_ID_KEY, nextId);
    return nextId;
  } catch {
    return `dev_ephemeral_${Date.now().toString(36)}`;
  }
}

export function loadProfile(): ParticipantProfile {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<ParticipantProfile>;
    return {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      studentNumber: typeof parsed.studentNumber === 'string' ? parsed.studentNumber : '',
      className: typeof parsed.className === 'string' && parsed.className ? parsed.className : 'XI',
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile: ParticipantProfile): void {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function loadActiveSession(): ActiveExamSession | null {
  try {
    const raw = localStorage.getItem(ACTIVE_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ActiveExamSession;
    if (!parsed || !parsed.sessionId || typeof parsed.deadlineAt !== 'number') {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveActiveSession(session: ActiveExamSession | null): void {
  try {
    if (!session) {
      localStorage.removeItem(ACTIVE_SESSION_KEY);
    } else {
      localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(session));
    }
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function loadAttemptHistory(): ExamAttempt[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ExamAttempt[];
    if (!Array.isArray(parsed)) return [];
    return parsed.sort((a, b) => b.submittedAt - a.submittedAt);
  } catch {
    return [];
  }
}

export function saveAttemptToHistory(attempt: ExamAttempt): ExamAttempt[] {
  const existing = loadAttemptHistory().filter((item) => item.attemptId !== attempt.attemptId);
  const updated = [attempt, ...existing].sort((a, b) => b.submittedAt - a.submittedAt);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors cleanly
  }
  return updated;
}

export function deleteAttemptFromHistory(attemptId: string): ExamAttempt[] {
  const updated = loadAttemptHistory().filter((item) => item.attemptId !== attemptId);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors cleanly
  }
  return updated;
}
