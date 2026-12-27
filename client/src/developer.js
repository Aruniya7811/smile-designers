// Inga unga (website creator) details potunga
export const DEVELOPER_NAME = 'Aruniya S';
export const DEVELOPER_PRICE = 500;

// Country code oda, + illama, spaces illama. Example: 919876543210
export const DEVELOPER_WHATSAPP = '919597581007';

// Unga own website ready aana apparam inga potunga. Ippo empty ah vidunga.
// Example: DEVELOPER_WEBSITE = 'https://aruniya.dev'  and  DEVELOPER_WEBSITE_LABEL = 'aruniya.dev'
export const DEVELOPER_WEBSITE = '';
export const DEVELOPER_WEBSITE_LABEL = '';

const isValidNumber = /^\d{10,15}$/.test(DEVELOPER_WHATSAPP);

const formatPhone = (n) =>
    n.length === 12 && n.startsWith('91')
        ? `+91 ${n.slice(2, 7)} ${n.slice(7)}`
        : `+${n}`;

// Number sariyaa potta mattum phone, WhatsApp kaattum
export const developerPhoneText = isValidNumber ? formatPhone(DEVELOPER_WHATSAPP) : '';
export const developerPhoneLink = isValidNumber ? `tel:+${DEVELOPER_WHATSAPP}` : '';

export const developerWhatsappLink = isValidNumber
    ? `https://wa.me/${DEVELOPER_WHATSAPP}?text=${encodeURIComponent(
        'Hi, I saw the Smile Designer website you built. I need a website for my business.'
    )}`
    : '';

// Website URL http / https la aarambichaa mattum kaattum
export const hasDeveloperWebsite = /^https?:\/\//i.test(DEVELOPER_WEBSITE);
export const developerWebsiteLabel =
    DEVELOPER_WEBSITE_LABEL || DEVELOPER_WEBSITE.replace(/^https?:\/\//i, '');
