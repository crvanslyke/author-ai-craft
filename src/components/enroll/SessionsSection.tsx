interface Session {
  number: string;
  title: string;
}

const sessions: Session[] = [
  { number: "Session 1", title: "Course overview and mindset" },
  { number: "Session 2", title: "Content organization" },
  { number: "Session 3", title: "Finding your book's theme, angle, and structure" },
  { number: "Session 4", title: "Drafting and refining with AI" },
  { number: "Session 5", title: "Polishing your chapters" },
  { number: "Session 6", title: "Publication options and next steps" },
];

export function SessionsSection() {
  return (
    <section id="sessions" className="py-20 px-4 bg-secondary/30">
      <div className="container max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block text-xs uppercase tracking-widest text-primary border border-primary/40 bg-primary/5 rounded-full px-3 py-1 mb-4">
            Live cohort only
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-4">
            The Live Cohort: Six Sessions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Six 90-minute sessions with Dr. Brad and Dr. Craig, included in the live cohort. The real
            work happens between sessions — the sessions are where you get unstuck.
          </p>
        </div>

        <ol className="grid md:grid-cols-2 gap-6">
          {sessions.map((session) => (
            <li key={session.number} className="rounded-xl border border-border bg-card p-6">
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                {session.number}
              </p>
              <h3 className="font-serif font-medium text-lg text-foreground">{session.title}</h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
