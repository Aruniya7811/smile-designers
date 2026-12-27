// 10 digit number ku 91 serthu WhatsApp format ku maathum
export const toWhatsappNumber = (phone) => {
  const digits = String(phone || '').replace(/\D/g, '');
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 11 && digits.startsWith('0')) return `91${digits.slice(1)}`;
  return digits;
};

export const whatsappLink = (phone, text) =>
  `https://wa.me/${toWhatsappNumber(phone)}?text=${encodeURIComponent(text)}`;

export const orderMessage = (o) => {
  const lines = [
    `Hi ${o.customerName}, update on your Smile Designer order ${o._id.slice(-6).toUpperCase()}:`,
    `Status: ${o.status}`,
  ];
  if (o.courier) lines.push(`Courier: ${o.courier}`);
  if (o.trackingId) lines.push(`Tracking ID: ${o.trackingId}`);
  if (o.trackingUrl) lines.push(`Track here: ${o.trackingUrl}`);
  const last = o.timeline && o.timeline.length ? o.timeline[o.timeline.length - 1] : null;
  if (last && last.note) lines.push(last.note);
  lines.push('Thank you! - Smile Designer');
  return lines.join('\n');
};

export const bookingMessage = (b) => {
  const lines = [
    `Hi ${b.name}, update on your Smile Designer class booking ${b._id.slice(-6).toUpperCase()}:`,
    `Course: ${b.course?.name || 'Course'}`,
    `Status: ${b.status}`,
  ];
  if (b.note) lines.push(b.note);
  lines.push('Thank you! - Smile Designer');
  return lines.join('\n');
};F