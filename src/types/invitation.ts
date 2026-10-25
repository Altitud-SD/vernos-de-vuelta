export interface InvitationMeta {
  title: string;
  description: string;
  ogImage?: string;
  favicon?: string;
}

export interface InvitationGeneral {
  celebrationType: 'boda' | 'xv' | 'aniversario' | 'bautismo' | 'cumpleanos' | 'evento';
  hosts: {
    primary: string; // ej: "Martina"
    secondary?: string; // ej: "Rodrigo"
    shortNames: string; // ej: "Tini & Rodri"
    monogram?: string; // ej: "T & R"
  };
  eventDate: string; // Fecha en formato legible: ej: "Sábado, 28 de Noviembre de 2026"
  eventTime: string; // Hora en formato legible: ej: "17:30 hs"
  locationSummary: string; // ej: "Mendoza, Argentina"
}

export interface EntranceConfig {
  enabled: boolean;
  type: 'wax-seal-envelope' | 'minimal-curtain' | 'gold-card' | 'touch-to-open';
  title?: string;
  subtitle?: string;
  buttonText: string;
  instructionsText?: string;
  audioAutoTrigger: boolean;
}

export interface HeroConfig {
  mediaType: 'image' | 'video';
  mediaUrl: string;
  mobileMediaUrl?: string;
  posterUrl?: string;
  badge?: string;
  welcomePhrase?: string;
}

export interface QuoteConfig {
  enabled: boolean;
  text: string;
  author?: string;
}

export interface CountdownConfig {
  enabled: boolean;
  targetDateIso: string; // ISO 8601 ej: "2026-11-28T17:30:00-03:00"
  title?: string;
  completedMessage?: string;
  labels?: {
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
  };
}

export interface ItineraryItem {
  id: string;
  time: string; // ej: "17:30 hs"
  title: string; // ej: "Ceremonia Religiosa"
  description?: string;
  venueName: string; // ej: "Capilla María Auxiliadora"
  address: string; // ej: "Ruta Panamericana 5220, Chacras de Coria"
  googleMapsUrl?: string;
  wazeUrl?: string;
  icon?: 'church' | 'rings' | 'cocktail' | 'dinner' | 'cake' | 'party' | 'toast' | 'camera';
  note?: string;
}

export interface DressCodeConfig {
  enabled: boolean;
  code: string; // ej: "Elegante Sport" | "Black Tie" | "Formal"
  title?: string;
  description: string;
  colorPaletteSuggestions?: string[]; // hex codes de colores sugeridos
  exclusiveColorNotice?: string; // ej: "Reservado el blanco exclusivamente para la novia."
}

export interface BankAccount {
  bankName: string;
  accountType: string;
  accountNumber?: string;
  cbu: string;
  alias: string;
  holderName: string;
  taxId?: string; // CUIT/CUIL
}

export interface GiftRegistryLink {
  storeName: string;
  url: string;
  description?: string;
}

export interface GiftsConfig {
  enabled: boolean;
  title: string;
  message: string;
  envelopeBoxAtVenueNotice?: string;
  bankAccounts: BankAccount[];
  registries?: GiftRegistryLink[];
}

export interface GalleryPhoto {
  url: string;
  alt?: string;
  caption?: string;
  aspectRatio?: 'square' | 'portrait' | 'landscape';
}

export interface GalleryConfig {
  enabled: boolean;
  title: string;
  subtitle?: string;
  photos: GalleryPhoto[];
}

export interface RsvpConfig {
  enabled: boolean;
  title: string;
  subtitle?: string;
  deadlineDateText: string; // ej: "Confirmar antes del 15 de Noviembre de 2026"
  deadlineDateIso?: string;
  /**
   * Método de guardado / recepción sin bases de datos costosas:
   * 'google-sheets': Envía a una planilla de Google Sheets mediante un script gratuito.
   * 'whatsapp': Genera mensaje de WhatsApp directo a los novios con todos los datos.
   * 'hybrid': Envía a Google Sheets y opcionalmente abre WhatsApp.
   */
  submissionMethod: 'google-sheets' | 'whatsapp' | 'hybrid';
  googleSheetWebhookUrl?: string;
  whatsappPhone?: string; // Número con código de país ej: "5491112345678"
  whatsappCustomMessageTemplate?: string;
  allowCompanions: boolean;
  maxCompanions: number;
  dietaryOptions: string[];
  allowSongSuggestion: boolean;
  allowMessageToHosts: boolean;
  successMessage?: string;
}

export interface MusicConfig {
  enabled: boolean;
  audioUrl: string;
  songTitle: string;
  artistName?: string;
  autoplayOnEntrance: boolean;
}

export interface SocialConfig {
  hashtag?: string;
  instagramFilterUrl?: string;
  sharedAlbumUrl?: string;
  instructions?: string;
}

export interface CalendarConfig {
  enabled: boolean;
  eventTitle: string;
  eventDescription: string;
  location: string;
  startDateIso: string;
  endDateIso: string;
}

export interface InvitationData {
  slug: string;
  meta: InvitationMeta;
  general: InvitationGeneral;
  entrance: EntranceConfig;
  hero: HeroConfig;
  quote?: QuoteConfig;
  countdown: CountdownConfig;
  itinerary: {
    enabled: boolean;
    title?: string;
    items: ItineraryItem[];
  };
  dressCode?: DressCodeConfig;
  gifts?: GiftsConfig;
  gallery?: GalleryConfig;
  rsvp: RsvpConfig;
  music?: MusicConfig;
  social?: SocialConfig;
  calendar?: CalendarConfig;
}

