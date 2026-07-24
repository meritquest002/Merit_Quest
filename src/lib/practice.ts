// Wrong Answer Practice + Bookmark Questions storage helpers (localStorage)
// Scoped per-user so different accounts on the same browser don't share data.
import { useEffect, useState } from "react";
import { getCurrentUser } from "@/lib/auth";

const WRONG_BASE = "medhrank.wrongQuestions";
const BOOKMARK_BASE = "medhrank.bookmarks";

export type SavedQuestion = {
  subjectSlug: string;
  subjectName: string;
  chapterTitle: string;
  text: string;
  options: Record<string, string>;
  correct: string;
  explanation?: string;
  timestamp: number;
};

export type WrongQuestion = SavedQuestion & {
  selected: string | null;
};

function currentUserId(): string {
  if (typeof window === "undefined") return "guest";
  return getCurrentUser()?.id ?? "guest";
}

function wrongKey() {
  return `${WRONG_BASE}.${currentUserId()}`;
}
function bookmarkKey() {
  return `${BOOKMARK_BASE}.${currentUserId()}`;
}

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, val: unknown) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(val));
  window.dispatchEvent(new Event("practice-change"));
}

// Unique identity for a question regardless of subject metadata wording.
export function questionKey(q: { subjectSlug: string; chapterTitle: string; text: string }) {
  return `${q.subjectSlug}::${q.chapterTitle}::${q.text}`;
}

/* ----------------------------- Wrong Answers ----------------------------- */

export function getWrongQuestions(): WrongQuestion[] {
  return read<WrongQuestion[]>(wrongKey(), []);
}

export function saveWrongQuestion(q: WrongQuestion) {
  const all = getWrongQuestions();
  const key = questionKey(q);
  if (all.some((x) => questionKey(x) === key)) return; // no duplicates
  all.push(q);
  write(wrongKey(), all);
}

export function removeWrongQuestion(key: string) {
  write(
    wrongKey(),
    getWrongQuestions().filter((x) => questionKey(x) !== key),
  );
}

export function clearWrongQuestions() {
  write(wrongKey(), []);
}

/* ------------------------------- Bookmarks ------------------------------- */

export function getBookmarks(): SavedQuestion[] {
  return read<SavedQuestion[]>(bookmarkKey(), []);
}

export function isBookmarked(key: string): boolean {
  return getBookmarks().some((x) => questionKey(x) === key);
}

export function removeBookmark(key: string) {
  write(
    bookmarkKey(),
    getBookmarks().filter((x) => questionKey(x) !== key),
  );
}

export function clearBookmarks() {
  write(bookmarkKey(), []);
}

// Add if missing, remove if present. Returns the new bookmarked state.
export function toggleBookmark(q: SavedQuestion): boolean {
  const all = getBookmarks();
  const key = questionKey(q);
  if (all.some((x) => questionKey(x) === key)) {
    write(
      bookmarkKey(),
      all.filter((x) => questionKey(x) !== key),
    );
    return false;
  }
  all.push(q);
  write(bookmarkKey(), all);
  return true;
}

/* --------------------------------- Hooks --------------------------------- */

// Reactive bookmarked-state for a single question.
export function useBookmarked(key: string): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const sync = () => setOn(isBookmarked(key));
    sync();
    window.addEventListener("practice-change", sync);
    window.addEventListener("storage", sync);
    window.addEventListener("auth-change", sync);
    return () => {
      window.removeEventListener("practice-change", sync);
      window.removeEventListener("storage", sync);
      window.removeEventListener("auth-change", sync);
    };
  }, [key]);
  return on;
}

// Reactive list reader for the practice pages.
export function usePracticeData() {
  const [wrong, setWrong] = useState<WrongQuestion[]>([]);
  const [bookmarks, setBookmarks] = useState<SavedQuestion[]>([]);
  useEffect(() => {
    const sync = () => {
      setWrong(getWrongQuestions());
      setBookmarks(getBookmarks());
    };
    sync();
    window.addEventListener("practice-change", sync);
    window.addEventListener("storage", sync);
    window.addEventListener("auth-change", sync);
    return () => {
      window.removeEventListener("practice-change", sync);
      window.removeEventListener("storage", sync);
      window.removeEventListener("auth-change", sync);
    };
  }, []);
  return { wrong, bookmarks };
}
