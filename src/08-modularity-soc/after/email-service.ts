// Concept: Modularity and Separation of Concerns — after/email-service.ts
// Status: ARCHITECTURAL — email sending only, isolated from business logic
//
// This module is responsible only for sending (simulating) email notifications.
// It accepts only what it needs (recipient, subject, body).
// It has no knowledge of order rules, invoice structure, or calculations.
// In a real project, this could wrap Nodemailer or SendGrid.

export function sendEmail(to: string, subject: string, body: string): void {
  console.log(`[EMAIL] To: ${to}`);
  console.log(`[EMAIL] Subject: ${subject}`);
  console.log(`[EMAIL] Body:\n${body}`);
}
