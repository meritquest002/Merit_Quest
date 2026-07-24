import { createFileRoute } from "@tanstack/react-router";
import { Mail } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Merit Quest" },
      { name: "description", content: "Get in touch with Merit Quest for questions, support, feedback, or privacy requests." },
      { property: "og:title", content: "Contact Merit Quest" },
      { property: "og:description", content: "Reach the Merit Quest team by email." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const mailto =
    "mailto:meritquest002@gmail.com?subject=" +
    encodeURIComponent("Merit Quest — Contact") +
    "&body=" +
    encodeURIComponent("Hi Merit Quest team,\n\n");

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <header>
        <h1 className="text-3xl font-bold sm:text-4xl">
          <span className="gradient-text">Contact Merit Quest</span>
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          For questions, technical support, feedback, privacy requests, or account-related issues, please reach out.
        </p>
      </header>

      <section className="glass rounded-2xl p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <Mail className="mt-1 h-5 w-5 shrink-0 text-muted-foreground" />
          <div className="min-w-0">
            <p className="text-sm text-muted-foreground">Email</p>
            <a
              href="mailto:meritquest002@gmail.com"
              className="break-all text-base font-medium hover:underline underline-offset-4"
            >
              meritquest002@gmail.com
            </a>
          </div>
        </div>

        <div className="mt-6">
          <a
            href={mailto}
            className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm btn-gradient btn-gradient-hover"
          >
            <Mail className="h-4 w-4" />
            Send us an email
          </a>
          <p className="mt-3 text-xs text-muted-foreground">
            This will open your default email application with a new message to Merit Quest.
          </p>
        </div>
      </section>
    </div>
  );
}
