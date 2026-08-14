import { TbdBlock } from "./TbdBlock";

interface Session {
  number: string;
  title: string;
  body: string | null;
}

const sessions: Session[] = [
  {
    number: "Session 1",
    title: "Steps 0–2",
    body: "Mindset, preparation, and thematic analysis. You leave knowing what your archive actually contains and what your book might be about.",
  },
  {
    number: "Session 2",
    title: "Steps 3–5",
    body: null,
  },
  {
    number: "Session 3",
    title: "Steps 6–7",
    body: null,
  },
  { number: "Session 4", title: "Working session", body: null },
  { number: "Session 5", title: "Working session", body: null },
  { number: "Session 6", title: "Working session", body: null },
];

export function SessionsSection() {
  return (
    <section id="sessions" className="py-20 px-4 bg-secondary/30">
      <div className="container max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-4">
            The Six Live Sessions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Six 90-minute sessions with Brad and Craig, included in the live cohort. The real work happens as homework between sessions — the sessions are where you get unstuck.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {sessions.map((session) => (
            <div key={session.number} className="rounded-xl border border-border bg-card p-6">
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                {session.number}
              </p>
              <h3 className="font-serif font-medium text-lg text-foreground mb-3">
                {session.title}
              </h3>
              {session.body ? (
                <p className="text-sm text-muted-foreground leading-relaxed">{session.body}</p>
              ) : (
                <TbdBlock
                  label={`What happens in ${session.number.toLowerCase()}, and what you leave with.`}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
