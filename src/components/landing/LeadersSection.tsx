import { Card, CardContent } from "@/components/ui/card";
import { User } from "lucide-react";

const leaders = [
  {
    name: "Dr. Brad Miller",
    role: "Course Co-Creator",
    bio: "An experienced educator and content strategist who has helped dozens of creators turn their expertise into published works. Dr. Brad brings practical frameworks for content organization and the human touch in AI-assisted writing.",
  },
  {
    name: "Dr. Craig Van Slyke",
    role: "Course Co-Creator",
    bio: "A pioneer in the 'Human-AI Co-Production' methodology and creator of the NotebookLM Book Workflow. Dr. Craig developed the systems that enable creators to leverage AI without losing their authentic voice.",
  },
];

export function LeadersSection() {
  return (
    <section className="py-20 px-4 bg-secondary/30" id="leaders">
      <div className="container max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-4">
            Meet Your Guides
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Learn from experienced educators who've developed and tested this workflow with real creators.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {leaders.map((leader, index) => (
            <Card key={index} className="bg-card border-border overflow-hidden">
              <CardContent className="p-8">
                <div className="flex flex-col items-center text-center">
                  <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-6">
                    <User className="w-12 h-12 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-serif font-medium text-foreground mb-1">
                    {leader.name}
                  </h3>
                  <p className="text-sm text-primary font-medium mb-4">
                    {leader.role}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {leader.bio}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}