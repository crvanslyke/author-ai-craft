import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

type State = "loading" | "valid" | "invalid" | "already" | "success" | "error";

const Unsubscribe = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [state, setState] = useState<State>("loading");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!token) {
      setState("invalid");
      return;
    }

    const validate = async () => {
      try {
        const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/handle-email-unsubscribe?token=${encodeURIComponent(token)}`;
        const response = await fetch(url, {
          headers: { apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY },
        });
        const data = await response.json();

        if (!response.ok || data.error) {
          setState("invalid");
        } else if (data.valid === false && data.reason === "already_unsubscribed") {
          setState("already");
        } else if (data.valid) {
          setState("valid");
        } else {
          setState("invalid");
        }
      } catch {
        setState("error");
      }
    };

    validate();
  }, [token]);

  const handleUnsubscribe = async () => {
    if (!token) return;
    setSubmitting(true);
    try {
      const { data, error } = await supabase.functions.invoke("handle-email-unsubscribe", {
        body: { token },
      });
      if (error) {
        setState("error");
      } else if (data?.success) {
        setState("success");
      } else if (data?.reason === "already_unsubscribed") {
        setState("already");
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-16 bg-background">
      <Helmet>
        <title>Email Preferences — AI-Assisted Author</title>
        <meta name="description" content="Manage your email preferences for AI-Assisted Author." />
        <link rel="canonical" href="https://author-ai-craft.lovable.app/unsubscribe" />
        <meta property="og:title" content="Email Preferences — AI-Assisted Author" />
        <meta property="og:description" content="Manage your email preferences for AI-Assisted Author." />
        <meta property="og:url" content="https://author-ai-craft.lovable.app/unsubscribe" />
      </Helmet>
      <div className="w-full max-w-md text-center bg-card border border-border rounded-lg p-8">
        <h1 className="text-2xl font-serif font-semibold text-foreground mb-3">
          Email preferences
        </h1>

        {state === "loading" && (
          <p className="text-muted-foreground">Checking your link…</p>
        )}

        {state === "valid" && (
          <>
            <p className="text-muted-foreground mb-6">
              Click below to unsubscribe from emails from AI-Assisted Author.
            </p>
            <Button onClick={handleUnsubscribe} disabled={submitting} size="lg">
              {submitting ? "Unsubscribing…" : "Confirm unsubscribe"}
            </Button>
          </>
        )}

        {state === "already" && (
          <p className="text-muted-foreground">
            You're already unsubscribed. No further emails will be sent.
          </p>
        )}

        {state === "success" && (
          <p className="text-muted-foreground">
            You've been unsubscribed. Sorry to see you go.
          </p>
        )}

        {state === "invalid" && (
          <p className="text-muted-foreground">
            This unsubscribe link is invalid or has expired.
          </p>
        )}

        {state === "error" && (
          <p className="text-muted-foreground">
            Something went wrong. Please try again later.
          </p>
        )}
      </div>
    </main>
  );
};

export default Unsubscribe;
