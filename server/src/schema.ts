import { z } from 'zod';

// Enum schemas for predefined values
export const mediaTypeSchema = z.enum([
  'KTP',
  'SIM', 
  'Passport',
  'Other ID Card',
  'General Image',
  'Video Frame',
  'Satellite Imagery'
]);

export const trainingStatusSchema = z.enum([
  'Unverified',
  'Verified',
  'Ready for Training',
  'Used in Training'
]);

// Media Item schema with proper field handling
export const mediaItemSchema = z.object({
  id: z.number(),
  media_type: mediaTypeSchema,
  description: z.string(),
  media_reference_url: z.string().nullable(), // Optional URL field
  extracted_text: z.string(),
  face_details: z.string(),
  object_features: z.string(),
  training_status: trainingStatusSchema,
  created_at: z.coerce.date(), // Automatically converts string timestamps to Date objects
  updated_at: z.coerce.date()
});

export type MediaItem = z.infer<typeof mediaItemSchema>;
export type MediaType = z.infer<typeof mediaTypeSchema>;
export type TrainingStatus = z.infer<typeof trainingStatusSchema>;

// Input schema for creating media items
export const createMediaItemInputSchema = z.object({
  media_type: mediaTypeSchema,
  description: z.string().min(1), // Ensure non-empty description
  media_reference_url: z.string().url().nullable().optional(), // Optional URL with validation
  extracted_text: z.string(),
  face_details: z.string(),
  object_features: z.string(),
  training_status: trainingStatusSchema.default('Unverified') // Default status
});

export type CreateMediaItemInput = z.infer<typeof createMediaItemInputSchema>;

// Input schema for updating media items
export const updateMediaItemInputSchema = z.object({
  id: z.number(),
  media_type: mediaTypeSchema.optional(),
  description: z.string().min(1).optional(),
  media_reference_url: z.string().url().nullable().optional(),
  extracted_text: z.string().optional(),
  face_details: z.string().optional(),
  object_features: z.string().optional(),
  training_status: trainingStatusSchema.optional()
});

export type UpdateMediaItemInput = z.infer<typeof updateMediaItemInputSchema>;

// Search and filter input schema
export const searchMediaItemsInputSchema = z.object({
  query: z.string().optional(), // Search across text fields
  media_type: mediaTypeSchema.optional(), // Filter by media type
  training_status: trainingStatusSchema.optional(), // Filter by training status
  limit: z.number().int().positive().max(100).default(20), // Pagination limit
  offset: z.number().int().nonnegative().default(0) // Pagination offset
});

export type SearchMediaItemsInput = z.infer<typeof searchMediaItemsInputSchema>;

// Delete input schema
export const deleteMediaItemInputSchema = z.object({
  id: z.number()
});

export type DeleteMediaItemInput = z.infer<typeof deleteMediaItemInputSchema>;

// Get by ID input schema
export const getMediaItemByIdInputSchema = z.object({
  id: z.number()
});

export type GetMediaItemByIdInput = z.infer<typeof getMediaItemByIdInputSchema>;