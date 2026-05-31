export function whatsappUrl(phone: string, message: string) {
  const cleaned = phone.replace(/\D/g, "");
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
}

export function defaultAdvisorWhatsapp(_message?: string) {
  return "https://wa.me/message/BOLE6BKJLOC2F1";
}
