import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const eventsCollection = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/events' }),
  schema: z.object({
    template: z.enum(['Template1', 'Template2', 'Template3']),
    title: z.string(),
    eventType: z.enum(['wedding', 'birthday', 'xv', 'baby_shower']),
    date: z.string(),
    heroImage: z.string().optional(),
    
    location: z.object({
      placeName: z.string(),
      address: z.string(),
      googleMapsUrl: z.string().url(),
    }),

    rsvpWhatsapp: z.string(),

    dressCode: z.string().optional(),
    giftRegistry: z.object({
      bankAlias: z.string().optional(),
      cbu: z.string().optional(),
      accountHolder: z.string().optional(),
      notes: z.string().optional(),
    }).optional(),
    
    gallery: z.array(z.string()).optional(),
  }),
});

export const collections = {
  events: eventsCollection,
};