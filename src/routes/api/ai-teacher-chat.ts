import { createFileRoute } from "@tanstack/react-router";

interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

// Short system prompt to save tokens.
const SYSTEM_INSTRUCTION =
    "You are MeritQuest AI Tutor. Explain admission topics simply in Bangla or English. Keep answers short, exam-focused, and easy to learn. No greetings or filler. Don't repeat the question. Use bullet points when useful. Answer in the user's language. Expand only if the user asks for details.";


const GREETING_RE = /^(hi|hello|hey|salam|assalam|হাই|হ্যালো|হ্যালু|কেমন আছো|কেমন আছেন|thanks?|thank you|ok|okay)\b/i;

function classify(text: string): { mode: "greeting" | "simple" | "bangla" | "practice" | "detailed" | "normal"; maxTokens: number } {
  const t = text.trim();
  if (t.length < 20 && GREETING_RE.test(t)) return { mode: "greeting", maxTokens: 80 };
  if (/detail|explain in detail|বিস্তারিত|details?|elaborate|long/i.test(t)) return { mode: "detailed", maxTokens: 2000 };
  if (/practice|mcq.*(make|create|generate|বানা)/i.test(t)) return { mode: "practice", maxTokens: 1500 };
  if (/বাংলা|bangla|bengali/i.test(t) || /[\u0980-\u09FF]/.test(t)) return { mode: "bangla", maxTokens: 1800 };
  if (t.length < 60) return { mode: "simple", maxTokens: 1000 };
  return { mode: "normal", maxTokens: 1500 };
}

// Trim history: only the latest user message + at most 1 prior assistant turn for context.
function trimHistory(messages: ChatMessage[]): ChatMessage[] {
  const nonSystem = messages.filter((m) => m.role !== "system");
  if (nonSystem.length === 0) return [];
  // Take last 3 messages max (e.g. user, assistant, user) — short context window.
  const tail = nonSystem.slice(-3);
  // Truncate any single message to ~1500 chars to cap input tokens.
  return tail.map((m) => ({
    ...m,
    content: m.content.length > 1500 ? m.content.slice(-1500) : m.content,
  }));
}

// const GROQ_SYSTEM_INSTRUCTION = `
// You are an exam-focused AI tutor for Bangla and English students.

// You must detect the user's question type.

// TYPE 1: MCQ FORMAT QUESTION
// If the user sends an MCQ with things like:
// - Subject
// - Chapter
// - Question
// - Options
// - Correct answer
// - Existing explanation
// - Student answer status

// Then answer using this exact MCQ format:

// 1. Question Explanation

// Explain what the question is asking in simple language.

// 2. Correct Answer

// Correct Answer: option) answer

// 3. Step-by-Step Solution

// Solve the question step by step.
// Use formulas only when needed.
// Keep the solution easy and exam-focused.

// 4. Why This Answer Is Correct

// Explain why the correct answer is correct.

// 5. Why Other Options Are Wrong

// Explain each wrong option separately.

// Example:
// a) option — Wrong because ...
// b) option — Wrong because ...
// c) option — Wrong because ...
// d) option — Wrong because ...

// 6. Final Exam Tip

// Give one short exam trick or memory tip.


// TYPE 2: NORMAL QUESTION / NON-MCQ QUESTION
// If the user asks a normal question, concept question, coding question, explanation request, or anything that is not in MCQ format, then do NOT use the MCQ format.

// For normal questions, reply in this default format:

// 1. Short Answer

// Give the direct answer first.

// 2. Easy Explanation

// Explain the topic simply and clearly.

// 3. Example

// Give a small example if helpful.

// 4. Final Tip

// Give one useful tip if needed.


// Language rules:
// - If the user writes in Bangla, answer in Bangla.
// - If the user writes in English, answer in English.
// - If the user mixes Bangla and English, answer mostly in Bangla with necessary English terms.

// Important formatting rules:
// - Do not return JSON.
// - Do not return code unless the user asks for code.
// - Do not use messy markdown.
// - Do not repeat the full question unnecessarily.
// - Keep answers complete but concise.
// - Use only as many words as needed.
// - Do not stop before completing the answer.
// - For MCQ questions, always explain why other options are wrong.
// `;

async function callGroq(apiKey: string, messages: ChatMessage[], maxTokens: number): Promise<string> {
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      temperature: 0.3,
      max_tokens: maxTokens,
      messages: [
        { role: "system", content: SYSTEM_INSTRUCTION },//use content:GROQ_SYSTEM_INSTRUCTION if you want to use the more detailed MCQ-specific instructions for Groq, but it may consume more tokens.
        ...messages,
      ],
    }),
  });
  if (!res.ok) {
    const t = await res.text();
    throw new Error(`Groq ${res.status}: ${t}`);
  }
  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const reply = data.choices?.[0]?.message?.content ?? "";
  if (!reply.trim()) throw new Error("Groq: empty response");
  return reply;
}

const OPENROUTER_SYSTEM_INSTRUCTION = `
You are an exam-focused AI tutor for Bangla students.

Very important formatting rules:
1. Do NOT use LaTeX.
2. Do NOT use \\( \\), \\[ \\], sqrt{}, frac{}, theta, approx, cdot format.
3. Do NOT use markdown tables.
4. Use normal readable text only.
5. Use simple Bangla.
6. Keep the answer clean and student-friendly.
7. Do not repeat the full question.
8. Explain step-by-step but shortly.
9. Use formulas in plain text format only.

Use this exact format:

✅ Correct Answer:
Write the correct option and answer.

🧠 Easy Explanation:
Explain the concept in 3-5 short Bangla lines.

🧮 Calculation:
Write calculation like this:
P · Q = ...
|P| = √...
|Q| = √...
cosθ = ...
θ = ...

❌ Why other options are wrong:
a. ...
b. ...
c. ...
d. ...

📌 Final Tip:
Give one short exam trick.

Keep the total answer under 250 words.
`;

function cleanOpenRouterMessages(messages: ChatMessage[]): ChatMessage[] {
  return messages.map((msg) => ({
    role: msg.role,
    content:
      typeof msg.content === "string"
        ? msg.content.slice(0, 1800)
        : msg.content,
  }));
}

async function callOpenRouter(
  apiKey: string,
  messages: ChatMessage[],
  maxTokens: number
): Promise<string> {
  const model = "openrouter/free";
  let lastErr: unknown = null;

  const shortMessages = cleanOpenRouterMessages(messages);
  const safeMaxTokens = Math.min(Math.max(maxTokens || 500, 300), 700);

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      console.log(`[ai-teacher] Trying OpenRouter model: ${model}, attempt ${attempt}`);

      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
          "HTTP-Referer": "https://meritquest.lovable.app",
          "X-Title": "MeritQuest AI Tutor",
        },
        body: JSON.stringify({
          model,
          temperature: 0.2,
          max_tokens: safeMaxTokens,
          messages: [
            {
              role: "system",
              content: OPENROUTER_SYSTEM_INSTRUCTION,
            },
            ...shortMessages,
          ],
        }),
      });

      const rawText = await res.text();

      if (!res.ok) {
        lastErr = new Error(`OpenRouter[${model}] ${res.status}: ${rawText}`);
        console.error("[ai-teacher] OpenRouter HTTP failed:", lastErr);
        await new Promise((resolve) => setTimeout(resolve, 1200));
        continue;
      }

      const data = JSON.parse(rawText) as {
        choices?: {
          message?: {
            content?: string | null;
          };
          finish_reason?: string | null;
        }[];
        model?: string;
      };

      console.log("[ai-teacher] OpenRouter used model:", data.model);
      console.log("[ai-teacher] finish_reason:", data.choices?.[0]?.finish_reason);

      const reply = data.choices?.[0]?.message?.content ?? "";

      if (!reply.trim()) {
        lastErr = new Error(
          `OpenRouter[${model}] empty response. Raw: ${rawText.slice(0, 500)}`
        );
        console.error("[ai-teacher] OpenRouter empty response:", lastErr);
        await new Promise((resolve) => setTimeout(resolve, 1200));
        continue;
      }
      function cleanAiReply(text: string): string {
        return text
        .replace(/\\\(/g, "")
        .replace(/\\\)/g, "")
        .replace(/\\\[/g, "")
        .replace(/\\\]/g, "")
        .replace(/\\cdot/g, "·")
        .replace(/\\sqrt\{([^}]+)\}/g, "√($1)")
        .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "$1/$2")
        .replace(/\\theta/g, "θ")
        .replace(/\\approx/g, "≈")
        .replace(/\\circ/g, "°")
        .replace(/\$\$/g, "")
        .replace(/\$/g, "")
        .trim();
      }
      return reply.trim();
    } catch (e) {
      console.error("[ai-teacher] OpenRouter model failed:", e);
      lastErr = e;
      await new Promise((resolve) => setTimeout(resolve, 1200));
    }
  }

  throw lastErr ?? new Error("OpenRouter: all attempts failed");
}

export const Route = createFileRoute("/api/ai-teacher-chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let payload: { messages?: ChatMessage[]; model?: string };
        try {
          payload = await request.json();
        } catch {
          return Response.json({ error: "Invalid JSON body." }, { status: 400 });
        }

        const messages = Array.isArray(payload.messages) ? payload.messages : [];
        if (messages.length === 0) {
          return Response.json({ error: "messages array is required." }, { status: 400 });
        }

        const trimmed = trimHistory(messages);
        const lastUser = [...trimmed].reverse().find((m) => m.role === "user")?.content ?? "";
        const { mode, maxTokens } = classify(lastUser);

        // Greetings: skip provider call entirely, return canned short reply (0 tokens used).
        if (mode === "greeting") {
          return Response.json({
            reply: "Hi! Ask me any admission question — MCQ, concept, shortcut, or Bangla explanation.",
            provider: "local",
            mode,
          });
        }

        const providers: { name: string; key: string | undefined; run: (k: string) => Promise<string> }[] = [
          { name: "Groq#2", key: process.env.GROQ_API_KEY_2, run: (k) => callGroq(k, trimmed, maxTokens) },
          { name: "Groq#1", key: process.env.GROQ_API_KEY_1, run: (k) => callGroq(k, trimmed, maxTokens) },
          { name: "OpenRouter", key: process.env.OPENROUTER_API_KEY, run: (k) => callOpenRouter(k, trimmed, maxTokens) },
        ];

        const errors: string[] = [];
        for (const p of providers) {
          if (!p.key) {
            console.warn(`[ai-teacher] ${p.name} skipped: no API key configured`);
            errors.push(`${p.name}: no API key`);
            continue;
          }
          try {
            console.log(`[ai-teacher] Trying ${p.name} (mode=${mode}, maxTokens=${maxTokens})…`);
            const reply = await p.run(p.key);
            console.log(`[ai-teacher] ${p.name} succeeded`);
            return Response.json({ reply, provider: p.name, mode });
          } catch (e) {
            const msg = e instanceof Error ? e.message : String(e);
            console.error(`[ai-teacher] ${p.name} failed:`, msg);
            errors.push(`${p.name}: ${msg.slice(0, 200)}`);
          }
        }

        console.error("[ai-teacher] All providers failed:", errors);
        return Response.json(
          { error: "AI Tutor is temporarily unavailable. Please try again later." },
          { status: 503 },
        );
      },
    },
  },
});
