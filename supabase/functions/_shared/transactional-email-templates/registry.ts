import type * as React from 'npm:react@18.3.1'
import { template as newLeadNotification } from './new-lead-notification.tsx'

export interface TemplateEntry {
  // deno-lint-ignore no-explicit-any
  component: React.ComponentType<any>
  subject: string | ((data: Record<string, any>) => string)
  displayName?: string
  previewData?: Record<string, any>
  /** Fixed recipient — overrides caller-provided recipientEmail. */
  to?: string
}

export const TEMPLATES: Record<string, TemplateEntry> = {
  'new-lead-notification': newLeadNotification,
}
