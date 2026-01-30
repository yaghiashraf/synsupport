export function redactText(text: string): string {
  let redacted = text

  // Emails
  redacted = redacted.replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '[REDACTED_EMAIL]')

  // Phone Numbers (Generic)
  redacted = redacted.replace(/(\+\d{1,2}\s?)?1?\-?\.?\s?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/g, '[REDACTED_PHONE]')

  // Credit Cards (Simple Check)
  redacted = redacted.replace(/\b(?:\d[ -]*?){13,16}\b/g, '[REDACTED_CC]')

  // IP Addresses
  redacted = redacted.replace(/\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/g, '[REDACTED_IP]')

  return redacted
}
