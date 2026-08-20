# Footer link cleanup

## Goal
Remove the non-functional footer links so the footer only shows branding and copyright.

## Changes
1. Edit `src/components/landing/Footer.tsx`:
   - Remove the "Share preview", "Privacy", and "Terms" links.
   - Keep the logo/brand and copyright line.
   - Remove the now-unused `Link` import.
2. Run a build check to confirm no errors.

## Outcome
A simpler footer with no dead or placeholder links.
