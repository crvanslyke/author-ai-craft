# Email notification on every new lead

Goal: whenever someone submits their email on the site, a notification email is sent to craig@AIGoesToCollege.com. No email to the lead for now.

## What it takes

1. **Sender domain setup** (one-time, your action)
   You'll set up a sending subdomain (e.g. notify.aigoestocollege.com) through the email setup dialog. It gives you nameserver records to add at your registrar. Emails start flowing once DNS verifies (usually minutes, up to 72 hours).

2. **Email infrastructure** (automatic)
   Sending queue, retries, delivery log, and suppression handling get provisioned in the backend.

3. **Notification email template**
   A short branded internal email: subject like "New lead: name@example.com", body with the lead's email and the time it came in, styled to match the site.

4. **Trigger on signup**
   When the hero form saves a lead, the app also fires the notification send. The notification is fire-and-forget: if it fails, the visitor still sees the success message and the lead is still saved.

## Technical notes

- New Edge Function `send-transactional-email` plus a template registered as `new-lead-notification`.
- The template's recipient is fixed to craig@AIGoesToCollege.com; the lead's address is passed as template data, not as the recipient.
- Idempotency key derived from the lead row id so retries don't duplicate.
- `HeroSection.tsx` invokes the send after a successful insert, inside its own try/catch so form UX is unaffected.
- Deliverability is logged in `email_send_log`, viewable under Cloud → Emails.

## Not included

- No confirmation email to the lead (can be added later — the free-guide email would be a natural next step).
- No admin dashboard for leads.
