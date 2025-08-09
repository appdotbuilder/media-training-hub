import { serial, text, pgTable, timestamp, pgEnum } from 'drizzle-orm/pg-core';

// Define enums for PostgreSQL
export const mediaTypeEnum = pgEnum('media_type', [
  'KTP',
  'SIM', 
  'Passport',
  'Other ID Card',
  'General Image',
  'Video Frame',
  'Satellite Imagery'
]);

export const trainingStatusEnum = pgEnum('training_status', [
  'Unverified',
  'Verified',
  'Ready for Training',
  'Used in Training'
]);

// Media Items table definition
export const mediaItemsTable = pgTable('media_items', {
  id: serial('id').primaryKey(),
  media_type: mediaTypeEnum('media_type').notNull(),
  description: text('description').notNull(),
  media_reference_url: text('media_reference_url'), // Nullable by default
  extracted_text: text('extracted_text').notNull(),
  face_details: text('face_details').notNull(),
  object_features: text('object_features').notNull(),
  training_status: trainingStatusEnum('training_status').notNull().default('Unverified'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// TypeScript types for the table schema
export type MediaItem = typeof mediaItemsTable.$inferSelect; // For SELECT operations
export type NewMediaItem = typeof mediaItemsTable.$inferInsert; // For INSERT operations

// Important: Export all tables for proper query building
export const tables = { 
  mediaItems: mediaItemsTable 
};