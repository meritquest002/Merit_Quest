import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { getLastResult, type ExamResult } from "@/lib/auth";
import { CheckCircle2, XCircle, Clock, Trophy, RotateCw, HelpCircle, MinusCircle, Sparkles, Loader2, Send, Bot, User, Wand2 } from "lucide-react";
import { slugifyChapter } from "@/lib/data";
import { BookmarkButton } from "@/components/BookmarkButton";
import { buildTutorPrompt } from "@/lib/aiTutorContext";

export const Route = createFileRoute("/result")({
  head: () => ({ meta: [{ title: "Result — MeritQuest" }] }),
  component: ResultPage,
});

type ChatMsg = { role: "user" | "assistant"; content: string };
type TutorThread = { messages: ChatMsg[]; loading: boolean; error?: string };

const QUICK_ACTIONS = [
  { label: "Shortcut trick", prompt: "Give me a shortcut/trick to solve this." },
  { label: "Make it easy", prompt: "Explain this in the simplest possible way." },
  { label: "Similar example", prompt: "Give me a similar example with a solution." },
  { label: "Practice question", prompt: "Create a similar practice MCQ with 4 options and the answer." },
  { label: "Explain in Bangla", prompt: "বাংলায় সহজ ভাষায় ব্যাখ্যা করো।" },
];

function ResultPage() {
  const navigate = useNavigate();
  const [r, setR] = useState<ExamResult | null>(null);
  const [threads, setThreads] = useState<Record<number, TutorThread>>({});
  useEffect(() => {
    const last = getLastResult();
    if (!last) navigate({ to: "/dashboard" });
    else setR(last);
  }, [navigate]);

  if (!r) return null;

  async function sendToTutor(i: number, userText: string, opts?: { seedWithContext?: boolean }) {
    if (!r) return;
    const q = r.questions[i];
    const sel = r.answers[i]?.selected ?? undefined;
    const existing = threads[i]?.messages ?? [];
    let outgoing: ChatMsg[];
    if (opts?.seedWithContext || existing.length === 0) {
      const ctxPrompt = buildTutorPrompt({
        text: q.text,
        options: q.options,
        correct: q.correct,
        selected: sel ?? undefined,
        explanation: q.explanation,
        subjectName: r.subjectName,
        chapterTitle: r.chapterTitle,
      });
      const combined = userText.trim()
        ? `${ctxPrompt}\n\nStudent's request: ${userText.trim()}`
        : ctxPrompt;
      outgoing = [{ role: "user", content: combined }];
    } else {
      outgoing = [...existing, { role: "user", content: userText.trim() }];
    }
    setThreads((s) => ({ ...s, [i]: { messages: outgoing, loading: true } }));
    try {
      const res = await fetch("/api/ai-teacher-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: outgoing }),
      });
      if (!res.ok) throw new Error("unavailable");
      const data = (await res.json()) as { reply?: string };
      const reply = data.reply?.trim() || "(no response)";
      setThreads((s) => ({
        ...s,
        [i]: { messages: [...outgoing, { role: "assistant", content: reply }], loading: false },
      }));
    } catch {
      setThreads((s) => ({
        ...s,
        [i]: { messages: existing, loading: false, error: "AI Tutor is temporarily unavailable. Please try again later." },
      }));
    }
  }

  const mm = String(Math.floor(r.durationSec / 60)).padStart(2, "0");
  const ss = String(r.durationSec % 60).padStart(2, "0");
  const wrong = r.wrong ?? (r.total - r.correct);
  const unanswered = r.total - r.correct - wrong;
  const negativeMark = wrong * 0.25;
  const finalScore = Math.max(0, r.correct - negativeMark);
  const grade = r.score >= 80 ? "Excellent" : r.score >= 60 ? "Good" : r.score >= 40 ? "Keep going" : "Needs practice";

  return (
    <div className="space-y-8">
      <div className="glass-strong rounded-3xl p-8 text-center">
        <Trophy className="mx-auto h-10 w-10 text-[var(--brand-cyan)] glow-pulse" />
        <p className="mt-2 text-sm text-muted-foreground">{r.subjectName} · {r.chapterTitle}</p>

        <CircularScore score={r.score} />

        <p className="mt-2 text-lg font-medium">{grade}</p>
        <div className="mx-auto mt-6 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-3">
          <Stat label="Total Questions" value={r.total} icon={<HelpCircle className="h-4 w-4 text-[var(--brand-cyan)]" />} />
          <Stat label="Correct Answers" value={r.correct} icon={<CheckCircle2 className="h-4 w-4 text-emerald-400" />} />
          <Stat label="Wrong Answers" value={wrong} icon={<XCircle className="h-4 w-4 text-rose-400" />} />
          <Stat label="Unanswered" value={unanswered} icon={<MinusCircle className="h-4 w-4 text-amber-400" />} />
          <Stat label="Negative Mark" value={`-${negativeMark.toFixed(2)}`} icon={<XCircle className="h-4 w-4 text-rose-400" />} />
          <Stat label="Final Score" value={`${finalScore.toFixed(2)} / ${r.total}`} icon={<Trophy className="h-4 w-4 text-[var(--brand-cyan)]" />} />
          <Stat label="Time Taken" value={`${mm}:${ss}`} icon={<Clock className="h-4 w-4 text-[var(--brand-cyan)]" />} />
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/exam/$subject/$chapter" params={{ subject: r.subjectSlug, chapter: slugifyChapter(r.chapterTitle) }}
            className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 btn-gradient btn-gradient-hover">
            <RotateCw className="h-4 w-4" /> Retake exam
          </Link>
          <Link to="/dashboard" className="glass inline-flex items-center gap-2 rounded-xl px-5 py-2.5">Dashboard</Link>
          <Link to="/leaderboard" className="glass inline-flex items-center gap-2 rounded-xl px-5 py-2.5">Leaderboard</Link>
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-2xl font-bold">Review your answers</h2>
        <div className="space-y-4">
          {r.questions.map((q, i) => {
            const sel = r.answers[i]?.selected;
            const timeSec = r.answers[i]?.timeSec ?? 0;
            const tmm = String(Math.floor(timeSec / 60)).padStart(2, "0");
            const tss = String(timeSec % 60).padStart(2, "0");
            const isCorrect = sel === q.correct;
            return (
              <div key={i} className="glass rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold ${isCorrect ? "bg-emerald-500/20 text-emerald-300" : "bg-rose-500/20 text-rose-300"}`}>{i + 1}</span>
                  <div className="flex-1">
                    <div className="flex items-start gap-3">
                      <div className="flex-1 font-medium leading-relaxed">{q.text}</div>
                      <div className="flex items-center gap-2">
                        <span className="glass inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs text-muted-foreground" title="Time spent on this question">
                          <Clock className="h-3 w-3 text-[var(--brand-cyan)]" /> {tmm}:{tss}
                        </span>
                        <BookmarkButton
                          question={{
                            subjectSlug: r.subjectSlug,
                            subjectName: r.subjectName,
                            chapterTitle: r.chapterTitle,
                            text: q.text,
                            options: q.options,
                            correct: q.correct,
                            explanation: q.explanation,
                          }}
                        />
                      </div>
                    </div>
                    <div className="mt-3 grid gap-1.5">
                      {Object.entries(q.options).map(([k, v]) => {
                        const isAnswer = k === q.correct;
                        const isSelected = k === sel;
                        let cls = "border-white/10 bg-white/5";
                        if (isAnswer) cls = "border-emerald-500/50 bg-emerald-500/10";
                        else if (isSelected) cls = "border-rose-500/50 bg-rose-500/10";
                        return (
                          <div key={k} className={`flex items-start gap-3 rounded-lg border px-3 py-2 text-sm ${cls}`}>
                            <span className="font-semibold uppercase">{k}.</span>
                            <span className="flex-1">{v}</span>
                            {isAnswer && <span className="text-xs text-emerald-300">Correct</span>}
                            {isSelected && !isAnswer && <span className="text-xs text-rose-300">Your answer</span>}
                          </div>
                        );
                      })}
                      {!sel && <div className="text-xs text-muted-foreground">You did not answer this question.</div>}
                    </div>
                    {q.explanation && (
                      <div className="mt-3 rounded-xl border border-[var(--brand-cyan)]/30 bg-[var(--brand-cyan)]/10 p-3 text-sm leading-relaxed">
                        <span className="font-semibold text-[var(--brand-cyan)]">Explanation: </span>
                        {q.explanation}
                      </div>
                    )}
                    <div className="mt-3">
                      <TutorPanel
                        thread={threads[i]}
                        onAsk={(text, opts) => sendToTutor(i, text, opts)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, icon }: { label: string; value: React.ReactNode; icon: React.ReactNode }) {
  return (
    <div className="glass rounded-xl p-3">
      <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">{icon}{label}</div>
      <div className="mt-1 text-xl font-bold">{value}</div>
    </div>
  );
}

function TutorPanel({
  thread,
  onAsk,
}: {
  thread: TutorThread | undefined;
  onAsk: (text: string, opts?: { seedWithContext?: boolean }) => void;
}) {
  const [input, setInput] = useState("");
  const loading = thread?.loading ?? false;
  const messages = thread?.messages ?? [];
  const hasThread = messages.length > 0;

  function submit(e: FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    onAsk(text, { seedWithContext: !hasThread });
  }

  if (!hasThread) {
    return (
      <div className="space-y-3">
        <button
          type="button"
          disabled={loading}
          onClick={() => onAsk("", { seedWithContext: true })}
          className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium btn-gradient btn-gradient-hover shadow-md shadow-purple-500/20 disabled:opacity-60"
        >
          {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
          {loading ? "Thinking…" : "Ask AI Tutor"}
        </button>
        {thread?.error && (
          <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
            {thread.error}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-3 rounded-2xl border border-purple-500/30 bg-purple-500/5 p-3 sm:p-4">
      <div className="space-y-3">
        {messages.map((m, idx) => (
          <TutorBubble key={idx} role={m.role} content={m.content} />
        ))}
        {loading && (
          <div className="flex items-start gap-2">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg btn-gradient">
              <Bot className="h-3.5 w-3.5" />
            </span>
            <div className="glass inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs text-muted-foreground">
              <Loader2 className="h-3.5 w-3.5 animate-spin" /> Thinking…
            </div>
          </div>
        )}
      </div>

      {thread?.error && (
        <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
          {thread.error}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {QUICK_ACTIONS.map((a) => (
          <button
            key={a.label}
            type="button"
            disabled={loading}
            onClick={() => onAsk(a.prompt)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-white/10 hover:text-white disabled:opacity-50"
          >
            <Wand2 className="h-3 w-3" />
            {a.label}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="flex items-end gap-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              submit(e as unknown as FormEvent);
            }
          }}
          rows={1}
          placeholder="Ask a follow-up… (e.g. explain in Bangla)"
          disabled={loading}
          className="min-h-[40px] max-h-32 flex-1 resize-none rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none transition-colors focus:border-white/20 focus:bg-white/10 disabled:opacity-50"
          aria-label="Ask AI Tutor"
        />
        <button
          type="submit"
          disabled={loading || input.trim().length === 0}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-medium btn-gradient btn-gradient-hover disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
          <span className="hidden sm:inline">Send</span>
        </button>
      </form>
    </div>
  );
}

function TutorBubble({ role, content }: { role: "user" | "assistant"; content: string }) {
  if (role === "user") {
    return (
      <div className="flex items-start justify-end gap-2">
        <div className="max-w-[85%] whitespace-pre-wrap rounded-xl btn-gradient px-3 py-2 text-sm shadow-md shadow-purple-500/20">
          {content}
        </div>
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/5">
          <User className="h-3.5 w-3.5" />
        </span>
      </div>
    );
  }
  return (
    <div className="flex items-start gap-2">
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg btn-gradient">
        <Bot className="h-3.5 w-3.5" />
      </span>
      <div className="max-w-[90%] whitespace-pre-wrap rounded-xl border border-purple-500/30 bg-purple-500/10 px-3 py-2 text-sm leading-relaxed">
        {content}
      </div>
    </div>
  );
}

function CircularScore({ score }: { score: number }) {
  const size = 180;
  const stroke = 14;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (score / 100) * c;
  const color = score >= 80 ? "#34d399" : score >= 60 ? "#60a5fa" : score >= 40 ? "#fbbf24" : "#fb7185";
  return (
    <div className="relative mx-auto mt-4 grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id="cs-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="oklch(0.80 0.16 200)" />
            <stop offset="50%" stopColor="oklch(0.65 0.22 255)" />
            <stop offset="100%" stopColor="oklch(0.65 0.25 300)" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="oklch(1 0 0 / 10%)" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2} cy={size / 2} r={r}
          stroke="url(#cs-grad)" strokeWidth={stroke} strokeLinecap="round" fill="none"
          strokeDasharray={c} strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(.22,1,.36,1)", filter: `drop-shadow(0 0 12px ${color}99)` }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <div className="text-5xl font-bold gradient-text leading-none">{score}%</div>
          <div className="mt-1 text-[10px] uppercase tracking-widest text-muted-foreground">Score</div>
        </div>
      </div>
    </div>
  );
}
