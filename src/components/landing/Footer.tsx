import { BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-4 border-t border-border">
      <div className="container max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            <span className="font-serif font-medium text-foreground">
              AI-Assisted Author
            </span>
          </div>

          <p className="text-sm text-muted-foreground text-center">
            © {currentYear} AI-Assisted Author. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link
              to="/social-preview"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Share preview
            </Link>
            <a
              href="#"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}