import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, FolderInput, LayoutDashboard, PenTool } from "lucide-react";

const modules = [
  {
    icon: BookOpen,
    number: "01",
    title: "The Foundation",
    subtitle: "Mindset & Roadmap",
    items: [
      "The 50% Rule: Why we aim for a 'starting line,' not a 'finish line'",
      "The 'Cyborg' Method: Putting human creativity on the AI skeleton",
      "The Roadmap: A visual workflow from audio to manuscript",
      "Defining Success: What good output looks like",
    ],
  },
  {
    icon: FolderInput,
    number: "02",
    title: "The Preparation",
    subtitle: "Quality Input",
    items: [
      "Gathering the Gold: Exporting podcast transcripts, blogs, and notes",
      "Data Cleaning: Formatting tips for AI tools",
      "Chunking: How to group files logically before uploading",
    ],
  },
  {
    icon: LayoutDashboard,
    number: "03",
    title: "The Structural Engineer",
    subtitle: "NotebookLM Mastery",
    items: [
      "The NotebookLM Tour: Interface basics",
      "The Mind Map Method: Visually identify your book's pillars",
      "Meta-Prompting for Structure: Ask AI to critique and refine",
      "Generating Chapter Briefs: Detailed outlines for every chapter",
    ],
  },
  {
    icon: PenTool,
    number: "04",
    title: "The Drafting Engine",
    subtitle: "From Outline to Prose",
    items: [
      "The Handoff: Moving outlines into drafting tools",
      "Drafting Prompts: Writing chapters using your voice",
      "The Human Polish: Removing 'AI slop' and adding your stories",
    ],
  },
];

export function CurriculumSection() {
  return (
    <section className="py-20 px-4" id="curriculum">
      <div className="container max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-4">
            What You'll Learn
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Four focused modules that take you from content chaos to a structured manuscript—step by step.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {modules.map((module) => (
            <Card key={module.number} className="bg-card border-border hover:shadow-lg transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <module.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <span className="text-sm font-medium text-muted-foreground">
                      Module {module.number}
                    </span>
                    <CardTitle className="text-xl font-serif mt-1">
                      {module.title}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      {module.subtitle}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {module.items.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}