import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, Share2 } from "lucide-react";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/landing/Footer";
import { cn } from "@/lib/utils";

const shareData = {
  "/": {
    title: "AI-Assisted Author — Turn Your Content into a Published Book",
    description:
      "Transform your podcasts, blogs, and videos into a published book with Dr. Brad and Dr. Craig's AI-assisted author workflow.",
    url: "https://author-ai-craft.lovable.app/",
    image: "https://author-ai-craft.lovable.app/og-image.jpg",
  },
  "/course": {
    title: "The Course — AI-Assisted Author",
    description:
      "Learn the proven workflow to turn your podcasts, blogs, and videos into a published book with Dr. Brad and Dr. Craig.",
    url: "https://author-ai-craft.lovable.app/course",
    image: "https://author-ai-craft.lovable.app/og-image.jpg",
  },
};

type RouteKey = keyof typeof shareData;

const previewImageUrl = (canonicalUrl: string) => {
  if (
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1")
  ) {
    return "/og-image.jpg";
  }
  return canonicalUrl;
};

const SocialPreview = () => {
  const [selectedRoute, setSelectedRoute] = useState<RouteKey>("/");
  const data = shareData[selectedRoute];

  return (
    <main className="min-h-screen bg-background">
      <Helmet>
        <title>Social Preview — AI-Assisted Author</title>
        <meta
          name="description"
          content="Preview how AI-Assisted Author looks when shared on social platforms."
        />
        <meta name="robots" content="noindex, follow" />
        <link
          rel="canonical"
          href="https://author-ai-craft.lovable.app/social-preview"
        />
        <meta
          property="og:title"
          content="Social Preview — AI-Assisted Author"
        />
        <meta
          property="og:description"
          content="Preview how AI-Assisted Author looks when shared on social platforms."
        />
        <meta
          property="og:url"
          content="https://author-ai-craft.lovable.app/social-preview"
        />
      </Helmet>

      <NavBar />

      <section className="py-16 px-4">
        <div className="container max-w-4xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>

          <h1 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-4">
            Social Preview
          </h1>
          <p className="text-muted-foreground mb-8 max-w-2xl">
            This is how your site will look when someone shares it on LinkedIn,
            Facebook, or X. Select a page to preview its share card.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            {(["/", "/course"] as RouteKey[]).map((route) => (
              <button
                key={route}
                onClick={() => setSelectedRoute(route)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                  selectedRoute === route
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                )}
              >
                {route === "/" ? "Homepage" : "Course page"}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-10">
            {/* LinkedIn / Facebook card */}
            <div>
              <h2 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
                <Share2 className="w-4 h-4" />
                LinkedIn / Facebook
              </h2>
              <div className="border border-border rounded-lg overflow-hidden bg-card shadow-sm">
                <img
                  src={previewImageUrl(data.image)}
                  alt=""
                  className="w-full aspect-[1200/630] object-cover bg-muted"
                />
                <div className="p-4">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                    {new URL(data.url).hostname}
                  </p>
                  <h3 className="font-serif font-semibold text-foreground text-lg leading-snug mb-2">
                    {data.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {data.description}
                  </p>
                </div>
              </div>
            </div>

            {/* X card */}
            <div>
              <h2 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
                <Share2 className="w-4 h-4" />
                X (Twitter)
              </h2>
              <div className="border border-border rounded-xl overflow-hidden bg-card shadow-sm">
                <img
                  src={previewImageUrl(data.image)}
                  alt=""
                  className="w-full aspect-[1200/630] object-cover bg-muted"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-foreground mb-1">
                    {data.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {data.description}
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    {new URL(data.url).hostname}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-secondary/50 border border-border">
            <h2 className="font-serif font-semibold text-foreground mb-2">
              Refreshing cached previews
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              Social platforms cache the preview image. If you change it, use
              these debuggers to force a refresh:
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://developers.facebook.com/tools/debug/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-primary hover:underline"
                >
                  Facebook Sharing Debugger
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/post-inspector/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-primary hover:underline"
                >
                  LinkedIn Post Inspector
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://cards-dev.twitter.com/validator"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-primary hover:underline"
                >
                  X Card Validator
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default SocialPreview;
