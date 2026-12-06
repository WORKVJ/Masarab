import { CONTACT, CONTACT_PAGE } from './masarContent';

/** Company contact details as the website uses them — edited in the admin panel (Contact Details). */
export interface SiteContact {
  company: string;
  addressLines: string[];
  /** second office (empty = hidden) */
  address2Lines: string[];
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  mapUrl: string;
  map2Url: string;
  whatsapp: string;
  whatsappHref: string;
  workingHours: string;
  facebook: string;
  instagram: string;
  linkedin: string;
  contactIntro: string;
}

/** Built-in values: used when the backend can't be reached, and for any required field left empty. */
export const DEFAULT_CONTACT: SiteContact = {
  ...CONTACT,
  whatsapp: '+966 56 595 7433',
  whatsappHref: 'https://wa.me/966565957433',
  workingHours: '',
  linkedin: '',
  contactIntro: CONTACT_PAGE.text,
};

const digits = (s: string) => s.replace(/[^\d+]/g, '');

/** Shape of GET /api/site-settings/ */
export interface SiteSettingsApi {
  company?: string;
  phone_display?: string;
  email?: string;
  address_lines?: string[];
  address_2_lines?: string[];
  map_url?: string;
  map_url_2?: string;
  whatsapp?: string;
  working_hours?: string;
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  contact_intro?: string;
}

export function contactFromApi(d: SiteSettingsApi): SiteContact {
  const D = DEFAULT_CONTACT;
  const phone = d.phone_display?.trim() || D.phoneDisplay;
  const wa = d.whatsapp?.trim() ?? '';
  return {
    company: d.company?.trim() || D.company,
    addressLines: d.address_lines?.length ? d.address_lines : D.addressLines,
    phoneDisplay: phone,
    phoneHref: `tel:${digits(phone)}`,
    email: d.email?.trim() || D.email,
    mapUrl: d.map_url?.trim() ?? D.mapUrl,
    address2Lines: d.address_2_lines ?? D.address2Lines,
    map2Url: d.map_url_2?.trim() ?? D.map2Url,
    whatsapp: wa,
    whatsappHref: wa ? `https://wa.me/${digits(wa).replace(/^\+/, '')}` : '',
    workingHours: d.working_hours?.trim() ?? '',
    facebook: d.facebook?.trim() ?? '',
    instagram: d.instagram?.trim() ?? '',
    linkedin: d.linkedin?.trim() ?? '',
    contactIntro: d.contact_intro?.trim() || D.contactIntro,
  };
}
