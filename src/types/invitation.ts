export interface InvitationMeta {
  title: string;
  description: string;
  ogImage?: string;
  favicon?: string;
}

export type CelebrationType = 
  | 'boda' 
  | 'xv' 
  | '18' 
  | 'cumple-adulto' 
  | 'cumple-infantil' 
  | 'aniversario' 
  | 'bautismo' 
  | 'otro';

export interface InvitationGeneral {
  celebrationType: CelebrationType;
  hosts: {
    primary: string; // ej: "Tini"
    secondary?: string; // ej: "Rodri" (opcional para cumples)
    shortNames: string; // ej: "Tini & Rodri" o "Tiara" o "Santi 18"
    monogram?: string; // ej: "T & R"
  };
  eventDate: string; // ej: "Sábado 28 de Noviembre de 2026"
  eventDateShort?: string; // ej: "19 DE DICIEMBRE" o "28 DE NOVIEMBRE"
  eventTime: string; // ej: "17:30 HS" o "21.00 HS"
  locationSummary: string; // ej: "Mendoza, Argentina"
  venueShortName?: string; // ej: "EL DOK HARAS" o "BODEGA LOS ENAMORADOS"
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
  /** Tipo de pieza principal: ilustración artística botánica, fotografía, o video loop */
  mediaType: 'illustration' | 'image' | 'video';
  mediaUrl?: string; // URL de imagen o video si mediaType no es 'illustration'
  posterUrl?: string;
  badge?: string;
  welcomePhrase?: string; // Frase susurro superior: "los esperamos con mucho amor"
}

export interface QuoteConfig {
  enabled: boolean;
  text: string; // ej: "Juntos escribimos nuestra historia"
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

export interface LocationItem {
  id: string;
  type: 'ceremonia' | 'fiesta' | 'salon' | 'quinta' | 'iglesia' | 'otro';
  title: string; // ej: "CAPILLA SAN IGNACIO"
  timeText: string; // ej: "17:30 HS"
  venueName: string;
  address: string;
  googleMapsUrl?: string;
  wazeUrl?: string;
  note?: string;
}

export interface LocationsConfig {
  enabled: boolean;
  title?: string;
  items: LocationItem[];
}

export interface ItineraryItem {
  id: string;
  time: string; // ej: "17:30 HS"
  title: string; // ej: "Ceremonia de votos"
  description?: string;
  venueName?: string;
  address?: string;
  googleMapsUrl?: string;
  icon?: 'church' | 'rings' | 'cocktail' | 'dinner' | 'cake' | 'party' | 'toast' | 'camera';
  note?: string;
}

export interface ItineraryConfig {
  enabled: boolean;
  title?: string;
  subtitle?: string;
  items: ItineraryItem[];
}

export interface DressCodeConfig {
  enabled: boolean;
  code: string; // ej: "Elegante Sereno" | "Black Tie" | "Formal" | "Temático"
  title?: string;
  description: string;
  colorPaletteSuggestions?: string[]; // hex codes de colores recomendados
  exclusiveColorNotice?: string; // ej: "Por favor reservar el blanco para la agasajada."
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
  inPersonNotice?: string;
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
  deadlineDateText: string;
  deadlineDateIso?: string;
  submissionMethod: 'whatsapp' | 'google-sheets' | 'hybrid';
  googleSheetWebhookUrl?: string;
  whatsappPhone?: string; // ej: "5491155551234"
  whatsappCustomMessageTemplate?: string;
  allowCompanions: boolean;
  maxCompanions: number;
  dietaryOptions: string[];
  allowSongSuggestion: boolean;
  allowMessageToHosts: boolean;
  successMessage?: string;
  /** Enlace privado para que los anfitriones abran su Google Sheet o descarguen los confirmados */
  guestListAdminUrl?: string;
}

export interface MusicConfig {
  enabled: boolean;
  audioUrl?: string;
  youtubeUrl?: string;
  youtubeVideoId?: string;
  startTimeSeconds?: number;
  songTitle?: string;
  artistName?: string;
  autoplayOnEntrance?: boolean;
}

export interface SocialConfig {
  enabled: boolean;
  hashtag?: string; // ej: "#BodaTiniYRodri"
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
  endDateIso?: string;
  durationHours?: number;
}

export interface InvitationData {
  slug: string;
  meta: InvitationMeta;
  general: InvitationGeneral;
  entrance?: EntranceConfig;
  hero: HeroConfig;
  quote?: QuoteConfig;
  countdown?: CountdownConfig;
  calendar?: CalendarConfig;
  locations?: LocationsConfig;
  itinerary?: ItineraryConfig;
  dressCode?: DressCodeConfig;
  gifts?: GiftsConfig;
  gallery?: GalleryConfig;
  rsvp?: RsvpConfig;
  music?: MusicConfig;
  social?: SocialConfig;
}
