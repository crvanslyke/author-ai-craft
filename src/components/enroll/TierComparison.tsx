import { Check, Minus } from "lucide-react";

interface Row {
  feature: string;
  selfPaced: string | boolean;
  live: string | boolean;
}

const rows: Row[] = [
  { feature: "Full self-paced curriculum", selfPaced: true, live: true },
  { feature: "Six 90-minute live sessions", selfPaced: false, live: true },
  { feature: "Group discussion and feedback", selfPaced: false, live: true },
  { feature: "Direct access to Brad and Craig", selfPaced: false, live: true },
  { feature: "Cohort community", selfPaced: false, live: true },
  { feature: "Capacity", selfPaced: "Unlimited", live: "10 participants" },
  { feature: "Price", selfPaced: "$400 early / $500 standard", live: "$900 early / $1,000 standard" },
];

function Cell({ value }: { value: string | boolean }) {
  if (typeof value === "string") {
    return <span className="text-sm text-foreground">{value}</span>;
  }
  return value ? (
    <Check className="w-5 h-5 text-primary mx-auto md:mx-0" aria-label="Included" />
  ) : (
    <Minus className="w-5 h-5 text-muted-foreground/50 mx-auto md:mx-0" aria-label="Not included" />
  );
}

export function TierComparison() {
  return (
    <section id="compare" className="py-20 px-4">
      <div className="container max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-4">
            Two Ways In
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The same method either way. The difference is how much of it you do alongside us.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-left">
            <caption className="sr-only">
              Comparison of the self-paced course and the live cohort
            </caption>
            <thead>
              <tr className="bg-secondary/50">
                <th scope="col" className="px-5 py-4 text-sm font-medium text-muted-foreground">
                  &nbsp;
                </th>
                <th scope="col" className="px-5 py-4 font-serif font-medium text-foreground">
                  Self-paced
                </th>
                <th scope="col" className="px-5 py-4 font-serif font-medium text-foreground">
                  Live cohort
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.feature} className="border-t border-border">
                  <th
                    scope="row"
                    className="px-5 py-4 text-sm font-normal text-muted-foreground align-top"
                  >
                    {row.feature}
                  </th>
                  <td className="px-5 py-4 align-top">
                    <Cell value={row.selfPaced} />
                  </td>
                  <td className="px-5 py-4 align-top">
                    <Cell value={row.live} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
