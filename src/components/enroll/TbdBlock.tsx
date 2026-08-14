import { PencilLine } from "lucide-react";

interface TbdBlockProps {
  label: string;
  hint?: string;
}

/**
 * Visible placeholder for content that still needs source material.
 * Search for "TbdBlock" to find every spot that needs real copy.
 */
export function TbdBlock({ label, hint }: TbdBlockProps) {
  return (
    <div className="rounded-lg border border-dashed border-border bg-muted/40 px-5 py-4">
      <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground mb-1">
        <PencilLine className="w-3.5 h-3.5" />
        <span>Content coming soon</span>
      </div>
      <p className="text-sm text-muted-foreground">{label}</p>
      {hint && <p className="text-xs text-muted-foreground/70 mt-1">{hint}</p>}
    </div>
  );
}
