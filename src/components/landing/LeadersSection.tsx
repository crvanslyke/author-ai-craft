import { Card, CardContent } from "@/components/ui/card";
import { User } from "lucide-react";

const leaders = [
  {
    name: "Dr. Brad Miller",
    role: "Course Co-Creator",
    bio: "Dr. Brad Miller, D.Min. is a content machine. A retired pastor with 43+ years of ministry experience, prolific podcaster since 2012 with 1,600+ episodes across multiple shows, and a transformational leadership specialist. His first book, Dancing at My Granddaughter's Wedding, created using the AI Assisted Author process will be published this year.",
  },
  {
    name: "Dr. Craig Van Slyke",
    role: "Course Co-Creator",
    bio: "Craig Van Slyke, Ph.D., is an expert in human-AI collaboration and creator of the AI Assisted Author method, giving creators the systems and techniques that let them leverage AI without losing their authentic voice. He has authored or co-authored five books and well over 100 academic articles. Dr. Craig also writes the popular AI Goes to College newsletter. His co-authored textbooks have produced over $2 million in sales. His sixth book, Becoming Good: An Architecture for Flourishing, which is being produced following the AI Assisted Author method, will be published in 2027.",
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