import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Merit Quest" },
      { name: "description", content: "How Merit Quest collects, uses, stores, and protects your personal information." },
      { property: "og:title", content: "Privacy Policy — Merit Quest" },
      { property: "og:description", content: "The Merit Quest Privacy Policy." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl">
      <div className="glass rounded-2xl p-6 sm:p-10">
        <div className="prose-mq space-y-6 text-sm leading-relaxed text-muted-foreground">
          <header className="space-y-2">
            <h1 className="text-3xl font-bold sm:text-4xl text-foreground">
              <span className="gradient-text">Privacy Policy</span>
            </h1>
            <p className="text-foreground/80"><strong>Last updated: July 23, 2026</strong></p>
          </header>

          <p>
            Merit Quest respects your privacy and is committed to protecting your personal information. This
            Privacy Policy explains what information we collect, how we use it, where it may be stored, and the
            choices available to you when you use the Merit Quest website and its services.
          </p>
          <p>By accessing or using Merit Quest, you acknowledge that you have read and understood this Privacy Policy.</p>

          <Section title="1. About Merit Quest">
            <p>Merit Quest is an educational and examination-preparation platform that provides:</p>
            <List items={[
              "Subject-based MCQ practice",
              "Random and live examinations",
              "Examination results and performance analysis",
              "Wrong-answer practice",
              "Question bookmarks",
              "Study materials",
              "Leaderboards",
              "AI-powered educational assistance",
            ]} />
            <p>In this Privacy Policy, “Merit Quest,” “we,” “us,” and “our” refer to the owner and operator of the Merit Quest platform.</p>
          </Section>

          <Section title="2. Information We Collect">
            <SubSection title="2.1 Account Information">
              <p>When you create an account, we may collect:</p>
              <List items={[
                "Your full name or display name",
                "Email address",
                "Password or authentication information",
                "Account creation date",
                "Profile information",
                "Account and login-session information",
              ]} />
              <p>You are responsible for providing accurate information and protecting your account credentials.</p>
            </SubSection>
            <SubSection title="2.2 Examination and Learning Information">
              <p>When you use the examination and study features, we may collect or store:</p>
              <List items={[
                "Subjects and chapters studied",
                "Questions attempted",
                "Selected answers",
                "Correct and incorrect answers",
                "Examination scores",
                "Examination duration",
                "Time spent on individual questions",
                "Examination history",
                "Bookmarked questions",
                "Wrong-answer practice records",
                "Learning progress and performance statistics",
              ]} />
              <p>We use this information to provide results, progress reports, personalized learning features, and leaderboard rankings.</p>
            </SubSection>
            <SubSection title="2.3 Leaderboard Information">
              <p>Merit Quest may display certain information on its leaderboard, including:</p>
              <List items={[
                "Your display name",
                "Number of examinations completed",
                "Average score",
                "Best score",
                "Ranking position",
              ]} />
              <p>Do not use your full legal name as your display name when you do not want it to appear on the leaderboard.</p>
            </SubSection>
            <SubSection title="2.4 AI Tutor Information">
              <p>When you use the Merit Quest AI Tutor, we may process:</p>
              <List items={[
                "Questions and messages you submit",
                "Recent conversation history",
                "Subject and chapter information",
                "Selected MCQ questions",
                "Your selected answer",
                "Correct-answer information",
                "Existing question explanations",
              ]} />
              <p>This information is used to generate educational explanations and responses.</p>
              <p>Do not submit passwords, payment information, national identification numbers, medical information, private documents, or other confidential information to the AI Tutor.</p>
            </SubSection>
            <SubSection title="2.5 Technical Information">
              <p>Our website or hosting providers may automatically collect limited technical information, including:</p>
              <List items={[
                "IP address",
                "Browser type",
                "Device type",
                "Operating system",
                "Date and time of access",
                "Pages visited",
                "Error reports",
                "Website-performance and security information",
              ]} />
              <p>This information may be used to maintain the website, prevent abuse, troubleshoot errors, and improve performance.</p>
            </SubSection>
          </Section>

          <Section title="3. How We Use Your Information">
            <p>We may use collected information to:</p>
            <List items={[
              "Create and manage user accounts",
              "Authenticate users",
              "Provide examinations and learning materials",
              "Calculate examination results",
              "Save bookmarks and wrong-answer records",
              "Display learning progress",
              "Operate the leaderboard",
              "Provide AI Tutor responses",
              "Personalize the user experience",
              "Remember website preferences",
              "Detect technical problems or misuse",
              "Maintain the security of the platform",
              "Improve our services and educational content",
              "Respond to support requests",
              "Comply with applicable legal requirements",
            ]} />
            <p>We will not use personal information for purposes that are materially different from those described in this Privacy Policy without providing appropriate notice.</p>
          </Section>

          <Section title="4. Browser Storage and Cookies">
            <p>Merit Quest uses browser technologies such as local storage, session storage, and limited cookies.</p>
            <p>These technologies may store:</p>
            <List items={[
              "Login-session information",
              "“Remember me” preferences",
              "Account information in the current demonstration version",
              "Examination results",
              "Bookmarks",
              "Wrong-answer history",
              "AI Tutor question context",
              "Theme preferences",
              "Sidebar and interface preferences",
            ]} />
            <p>Local-storage information generally remains on your device until you clear your browser data or remove it manually.</p>
            <p>Session-storage information is generally removed when the browser tab or session is closed.</p>
            <p>A limited cookie may be used to remember whether the website sidebar is open or closed. Merit Quest does not currently use advertising cookies in the reviewed version of the project.</p>
            <p>You may remove stored information through your browser’s privacy or site-data settings. Removing website data may log you out and delete locally saved examination records, bookmarks, preferences, and progress.</p>
          </Section>

          <Section title="5. AI Services and Third-Party Processing">
            <p>The Merit Quest AI Tutor may use third-party artificial-intelligence providers, including:</p>
            <List items={["Groq", "OpenRouter", "AI model providers selected through OpenRouter"]} />
            <p>When you submit a message to the AI Tutor, your message and a limited amount of recent conversation context may be transmitted to one of these providers to generate a response.</p>
            <p>These providers process information according to their own privacy policies, service agreements, retention settings, and security practices. Some information may be processed on servers located outside Bangladesh.</p>
            <p>Merit Quest does not control every technical process or retention practice used by third-party AI providers. You should avoid entering personal, sensitive, confidential, or legally protected information into the AI Tutor.</p>
            <p>Use of the AI Tutor is optional. You may use other Merit Quest features without submitting messages to it.</p>
          </Section>

          <Section title="6. When We May Share Information">
            <p>We may share information only when reasonably necessary with:</p>
            <List items={[
              "Website-hosting providers",
              "Database and authentication providers",
              "Cloud-service providers",
              "AI-service providers",
              "Technical-support and security providers",
              "Professional advisers",
              "Government or law-enforcement authorities when legally required",
            ]} />
            <p>We may also disclose information when necessary to:</p>
            <List items={[
              "Protect the rights and safety of users",
              "Investigate fraud, abuse, or security incidents",
              "Enforce our website rules",
              "Comply with a court order or legal obligation",
              "Protect Merit Quest and its services",
            ]} />
            <p>Merit Quest does not sell or rent users’ personal information to advertisers.</p>
            <p>If ownership of Merit Quest changes through a merger, acquisition, restructuring, or transfer of assets, relevant user information may be transferred as part of that transaction, subject to applicable legal protections.</p>
          </Section>

          <Section title="7. Data Retention">
            <p>We retain information only for as long as reasonably necessary to provide the service, fulfil the purposes described in this Privacy Policy, resolve disputes, maintain security, and meet legal obligations.</p>
            <p>Information stored locally in your browser may remain there until:</p>
            <List items={[
              "You delete the information from within the website",
              "You clear your browser storage",
              "You uninstall or reset the browser",
              "The website removes or replaces the stored information",
            ]} />
            <p>AI Tutor conversations are not designed to be permanently saved in your Merit Quest profile in the reviewed version. However, messages may be temporarily processed or retained by the relevant AI or infrastructure provider according to its own policies and account settings.</p>
            <p>Technical and security logs may be retained for a reasonable period by our hosting or infrastructure providers.</p>
          </Section>

          <Section title="8. Data Security">
            <p>We use reasonable administrative, technical, and organizational measures to protect personal information from unauthorized access, loss, misuse, alteration, or disclosure.</p>
            <p>However, no website, browser-storage system, internet transmission, cloud service, or electronic database can be guaranteed to be completely secure.</p>
            <p>Users should:</p>
            <List items={[
              "Use a strong and unique password",
              "Avoid sharing account credentials",
              "Log out on shared devices",
              "Avoid storing sensitive information in their profile",
              "Avoid entering confidential information into the AI Tutor",
              "Keep their browser and device updated",
            ]} />
            <p>Merit Quest will never ask you to send your password through email, social media, or the AI Tutor.</p>
          </Section>

          <Section title="9. Children and Young Users">
            <p>Merit Quest is an educational platform that may be used by school, college, university-admission, and medical-admission students.</p>
            <p>Users who are below the age required to provide valid consent in their country should use Merit Quest only with the permission and supervision of a parent or legal guardian.</p>
            <p>Parents or guardians who believe that a child has provided personal information without appropriate permission may contact us to request review or deletion of the information.</p>
          </Section>

          <Section title="10. Your Privacy Rights and Choices">
            <p>Depending on applicable law, you may have the right to:</p>
            <List items={[
              "Know what personal information is collected",
              "Access your personal information",
              "Correct inaccurate information",
              "Update your display name",
              "Request deletion of your account or information",
              "Withdraw consent where processing is based on consent",
              "Object to certain uses of information",
              "Request restriction of certain processing",
              "Ask questions about how your information is handled",
            ]} />
            <p>You can remove much of the locally stored information by clearing Merit Quest site data from your browser.</p>
            <p>To submit a privacy or account-deletion request, contact us using the details provided below. We may need to verify your identity before completing certain requests.</p>
          </Section>

          <Section title="11. International Data Processing">
            <p>Some service providers used by Merit Quest may operate servers outside Bangladesh. As a result, information may be processed in countries with privacy and data-protection rules different from those in your country.</p>
            <p>Where required, we will take reasonable steps to ensure that international data processing is performed with appropriate contractual, technical, and organizational safeguards.</p>
          </Section>

          <Section title="12. Third-Party Websites">
            <p>Merit Quest may contain links to third-party websites, learning resources, social-media platforms, or other external services.</p>
            <p>We are not responsible for the content, security, or privacy practices of third-party websites. You should review the privacy policy of each external service before providing personal information.</p>
          </Section>

          <Section title="13. Changes to This Privacy Policy">
            <p>We may update this Privacy Policy when:</p>
            <List items={[
              "New features are introduced",
              "Data-handling practices change",
              "Third-party services change",
              "Security requirements change",
              "Applicable laws or regulations change",
            ]} />
            <p>The updated version will be published on this page with a revised “Last updated” date.</p>
            <p>Your continued use of Merit Quest after an updated policy becomes effective means that you acknowledge the revised policy.</p>
          </Section>

          <Section title="14. Contact Us">
            <p>For privacy questions, account-deletion requests, corrections, complaints, or other concerns, contact:</p>
            <p className="text-foreground"><strong>Merit Quest</strong></p>
            <p>
              Email:{" "}
              <a href="mailto:meritquest002@gmail.com" className="text-foreground underline-offset-4 hover:underline">
                meritquest002@gmail.com
              </a>
            </p>
            <p>We will review legitimate privacy requests and respond within a reasonable period.</p>
            <p>
              Use{" "}
              <a href="mailto:meritquest002@gmail.com" className="text-foreground underline-offset-4 hover:underline">
                meritquest002@gmail.com
              </a>{" "}
              as the privacy contact email.
            </p>
          </Section>
        </div>
      </div>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-bold text-foreground">{title}</h2>
      {children}
    </section>
  );
}

function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <h3 className="text-base font-semibold text-foreground">{title}</h3>
      {children}
    </div>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-1 pl-6">
      {items.map((it) => <li key={it}>{it}</li>)}
    </ul>
  );
}
