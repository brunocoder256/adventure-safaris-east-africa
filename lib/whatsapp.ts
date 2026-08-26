import { contact } from "@/config/contact";

function encodeMessage(message: string): string {
  return encodeURIComponent(message.trim());
}

export function createWhatsAppLink(message: string): string {
  const number = contact.whatsapp.replace(/[^0-9]/g, "");
  return `https://wa.me/${number}?text=${encodeMessage(message)}`;
}

export function safariWhatsAppLink(safariName: string): string {
  return createWhatsAppLink(
    `Hello Adventure Safaris East Africa,\n\nI'm interested in the ${safariName}.\n\nCould you please share more information about pricing, availability and planning?`
  );
}

export function destinationWhatsAppLink(destinationName: string): string {
  return createWhatsAppLink(
    `Hello Adventure Safaris East Africa,\n\nI'm interested in travelling to ${destinationName}.\n\nI'd like help planning an adventure.`
  );
}

export function generalWhatsAppLink(): string {
  return createWhatsAppLink(
    "Hello Adventure Safaris East Africa,\n\nI would like to learn more about your safari experiences."
  );
}
