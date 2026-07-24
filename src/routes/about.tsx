import { createFileRoute } from "@tanstack/react-router";
import { Briefcase, GraduationCap, MapPin, Mail, BookOpen } from "lucide-react";
// import fahim from "@/assets/fahim.jpg.asset.json";
export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Merit Quest" },
      { name: "description", content: "Meet the founder of Merit Quest and learn about our mission to make exam preparation smarter and more accessible." },
      { property: "og:title", content: "About Merit Quest" },
      { property: "og:description", content: "Meet the founder and learn about Merit Quest's mission." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function InfoRow({ icon: Icon, children }: { icon: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 text-sm">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
      <span className="min-w-0 break-words">{children}</span>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="space-y-10">
      <section aria-labelledby="founder-heading">
        <h1 id="founder-heading" className="text-3xl font-bold sm:text-4xl">
          <span className="gradient-text">Meet the Founder</span>
        </h1>

        <div className="mt-6 glass rounded-2xl p-6 sm:p-8">
          <div className="grid gap-8 md:grid-cols-[240px_minmax(0,1fr)] md:items-start">
            <div className="mx-auto md:mx-0">
              <div className="relative h-48 w-48 sm:h-56 sm:w-56 overflow-hidden rounded-2xl border border-white/10 shadow-xl">
                <img
                  src="/fahim.jpeg"
                  alt="Portrait of Abdullah Fahim, Founder and Developer of Merit Quest"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="min-w-0 space-y-4">
              <div>
                <h2 className="text-2xl font-bold">Abdullah Fahim</h2>
                <p className="text-sm text-muted-foreground">Founder and Developer of Merit Quest</p>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                <InfoRow icon={Briefcase}>Founder & Developer, Merit Quest</InfoRow>
                <InfoRow icon={GraduationCap}>Gopalganj Science and Technology University</InfoRow>
                <InfoRow icon={BookOpen}>Computer Science and Engineering</InfoRow>
                <InfoRow icon={MapPin}>Narsingdi, Bangladesh</InfoRow>
                <InfoRow icon={Mail}>
                  <a href="mailto:meritquest002@gmail.com" className="hover:text-foreground underline-offset-4 hover:underline">
                    meritquest002@gmail.com
                  </a>
                </InfoRow>
              </div>

              <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                <p>
                  Hello, I am <span className="text-foreground font-medium">Abdullah Fahim</span>, the founder and
                  developer of Merit Quest. I created Merit Quest to make learning and examination preparation
                  easier, smarter, and more accessible for students.
                </p>
                <p>
                  As a student and technology enthusiast, I understand the challenges students face when preparing
                  for examinations. Merit Quest combines subject-based MCQ practice, live and random examinations,
                  performance analysis, study materials, bookmarks, wrong-answer practice, leaderboards, and
                  AI-powered educational assistance in one platform.
                </p>
                <p>
                  My goal is to continue improving Merit Quest and build a reliable learning platform that helps
                  students strengthen their knowledge, track their progress, and prepare confidently for their
                  examinations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-mq-heading">
        <div className="glass rounded-2xl p-6 sm:p-8">
          <h2 id="about-mq-heading" className="text-2xl font-bold">About Merit Quest</h2>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
            <p>
              Merit Quest is an educational and examination-preparation platform designed to help students improve
              their knowledge and academic performance.
            </p>
            <p>
              Students can practise subject-based MCQs, participate in random and live examinations, review
              incorrect answers, bookmark important questions, access study materials, view detailed results,
              compare leaderboard rankings, and receive educational assistance from the AI Tutor.
            </p>
            <p>
              Our mission is to make quality examination preparation more organized, interactive, accessible, and
              effective for every student.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
