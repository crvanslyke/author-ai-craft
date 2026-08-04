import * as React from 'npm:react@18.3.1'
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

interface Props {
  leadEmail?: string
  submittedAt?: string
  source?: string
}

const Email = ({ leadEmail, submittedAt, source }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>{`New lead: ${leadEmail ?? 'unknown address'}`}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={eyebrow}>AI-Assisted Author</Text>
        <Heading style={heading}>New lead signup</Heading>
        <Text style={paragraph}>
          Someone just requested the free guide.
        </Text>

        <Section style={card}>
          <Text style={label}>Email</Text>
          <Text style={value}>{leadEmail ?? 'Not provided'}</Text>

          <Hr style={divider} />

          <Text style={label}>Submitted</Text>
          <Text style={value}>{submittedAt ?? 'Just now'}</Text>

          <Hr style={divider} />

          <Text style={label}>Source</Text>
          <Text style={value}>{source ?? 'Website signup form'}</Text>
        </Section>

        <Text style={footer}>
          Sent automatically from your site when a new lead comes in.
        </Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Email,
  subject: (data: Record<string, any>) =>
    `New lead: ${data?.leadEmail ?? 'website signup'}`,
  displayName: 'New lead notification',
  to: 'craig@AIGoesToCollege.com',
  previewData: {
    leadEmail: 'jane@example.com',
    submittedAt: 'August 4, 2026 at 12:30 PM',
    source: 'Website signup form',
  },
} satisfies TemplateEntry

const main = {
  backgroundColor: '#ffffff',
  fontFamily: 'Inter, Helvetica, Arial, sans-serif',
  color: '#2e3238',
}

const container = {
  maxWidth: '520px',
  margin: '0 auto',
  padding: '32px 28px',
}

const eyebrow = {
  fontSize: '12px',
  letterSpacing: '0.08em',
  textTransform: 'uppercase' as const,
  color: '#52806b',
  margin: '0 0 8px',
  fontWeight: 600,
}

const heading = {
  fontFamily: 'Georgia, "Playfair Display", serif',
  fontSize: '26px',
  lineHeight: '1.25',
  color: '#2e3238',
  margin: '0 0 12px',
}

const paragraph = {
  fontSize: '15px',
  lineHeight: '1.6',
  color: '#5c6169',
  margin: '0 0 24px',
}

const card = {
  backgroundColor: '#f7f5f0',
  border: '1px solid #e6e2d8',
  borderRadius: '8px',
  padding: '20px 22px',
}

const label = {
  fontSize: '11px',
  letterSpacing: '0.06em',
  textTransform: 'uppercase' as const,
  color: '#8a8f97',
  margin: '0 0 4px',
  fontWeight: 600,
}

const value = {
  fontSize: '16px',
  color: '#2e3238',
  margin: '0',
  fontWeight: 500,
}

const divider = {
  borderColor: '#e6e2d8',
  margin: '16px 0',
}

const footer = {
  fontSize: '13px',
  color: '#8a8f97',
  margin: '24px 0 0',
}
