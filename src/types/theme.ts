export interface ThemeFonts {
  /** URL de Google Fonts con las fuentes requeridas */
  googleFontsUrl?: string;
  /** Familia tipográfica para títulos principales (ej: "'Playfair Display', serif") */
  heading: string;
  /** Familia tipográfica para párrafos y textos generales (ej: "'Montserrat', sans-serif") */
  body: string;
  /** Familia tipográfica caligráfica / manuscrita para acentos y nombres (ej: "'Great Vibes', cursive") */
  script?: string;
}

export interface ThemeColors {
  /** Color primario de la invitación (dorado, terracota, etc.) */
  primary: string;
  /** Variante hover del primario */
  primaryHover?: string;
  /** Color secundario de contraste */
  secondary: string;
  /** Color de acento o detalles delicados */
  accent: string;
  /** Color de fondo general de la página */
  background: string;
  /** Color de tarjetas, paneles y superficies */
  surface: string;
  /** Color del texto principal */
  textMain: string;
  /** Color de textos secundarios / tenues */
  textMuted: string;
  /** Color de bordes y divisores */
  border: string;
}

export interface ThemeStyling {
  /** Radio de bordes general para botones y tarjetas (ej: "1rem", "0px", "9999px") */
  borderRadius?: string;
  /** Estilo visual general: 'classic-luxury' | 'boho-chic' | 'minimal-modern' | 'romantic-floral' | 'dark-editorial' */
  stylePreset?: string;
  /** Animaciones suaves activadas */
  animations?: boolean;
}

export interface InvitationTheme {
  name: string;
  fonts: ThemeFonts;
  colors: ThemeColors;
  styling?: ThemeStyling;
}

