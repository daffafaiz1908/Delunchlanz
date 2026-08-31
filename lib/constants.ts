export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6285887147063";

export function waLink(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/**
 * Normalize a user-submitted phone number into a wa.me-compatible number.
 * Local "08xx..." numbers become international "628xx...".
 */
export function toWaNumber(phone: string): string {
  const digits = phone.replace(/[^0-9]/g, "");
  if (digits.startsWith("0")) {
    return `62${digits.slice(1)}`;
  }
  return digits;
}

export function rsvpMessage(eventName: string): string {
  return `Halo Delunchlanz Ent, saya ingin RSVP tiket untuk event ${eventName}. Mohon info langkah selanjutnya ya!`;
}

export function hostingMessage(
  eventName: string,
  tableName: string,
  fullName: string
): string {
  return `Halo Delunchlanz Ent, saya sudah mengisi form Hosting untuk event ${eventName} (${tableName}) atas nama ${fullName}. Saya ingin mengurus pembayaran DP / minimum spend-nya. Terima kasih!`;
}