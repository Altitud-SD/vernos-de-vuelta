import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const eventsCollection = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/events' }),
  schema: z.object({
    template: z.enum(['Template1', 'Template2', 'Template3']),
    title: z.string(),
    eventType: z.string().optional(),
    subtitle: z.string().optional(),
    heroImage: z.string().optional(),
    date: z.string(),

    location: z.object({
      placeName: z.string(),
      address: z.string(),
      googleMapsUrl: z.string().url(),
    }),

    theme: z.object({
      primary: z.string().default('#18181b'),
      secondary: z.string().default('#f4f4f5'),
      accent: z.string().default('#d4af37'),
      background: z.string().default('#ffffff'),
      text: z.string().default('#27272a'),
      headingFont: z.string().default('Playfair Display'),
      bodyFont: z.string().default('Plus Jakarta Sans'),
      specialFont: z.string().default('Great Vibes'),
    }).optional(),

    itinerary: z.array(
      z.object({
        time: z.string(),
        title: z.string(),
        description: z.string().optional(),
        icon: z.string().optional(),
      })
    ).optional(),

    dressCode: z.union([
      z.string(),
      z.object({
        title: z.string(),
        type: z.string().optional(),
        notes: z.string().optional(),
      }),
    ]).optional(),

    giftRegistry: z.object({
      title: z.string().optional(),
      description: z.string().optional(),
      bankAlias: z.string().optional(),
      cbu: z.string().optional(),
      accountHolder: z.string().optional(),
      bankName: z.string().optional(),
    }).optional(),

    opening: z.object({
      type: z.enum(['curtains', 'doors', 'envelope']),
      sealText: z.string().optional(),
      curtainColor: z.string().optional(),
      doorColor: z.string().optional(),
      envelopeColor: z.string().optional(),
      accentColor: z.string().optional(),
    }).optional(),

    gallery: z.array(z.string()).optional(),
    rsvpWhatsapp: z.string(),
    musicUrl: z.string().optional(),
    googleFormUrl: z.string().url().optional(),
  }),
});

export const collections = {
  events: eventsCollection,
};