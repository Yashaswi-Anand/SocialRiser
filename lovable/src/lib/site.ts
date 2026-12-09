// Placeholder WhatsApp number (country code + number, digits only). Replace with the real one.
export const WHATSAPP_NUMBER = "919999999999";

export function waLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WA_AUDIT_MESSAGE = "Hi, I want a free Google visibility audit for my shop.";

// Number the Call button dials. Follows the WhatsApp number until a separate one is set.
export const PHONE_NUMBER = `+${WHATSAPP_NUMBER}`;

export const CONTACT_EMAIL = "contact@socialriser.com";
export const CONTACT_LOCATION = "Ahmedabad, Gujarat";

// Social profile links. Leave a link empty until the real profile exists: the icon then shows without a link.
export const SOCIAL_LINKS = {
  instagram: "",
  facebook: "",
  linkedin: "",
};
