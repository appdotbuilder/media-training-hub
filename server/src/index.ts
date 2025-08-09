import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';

// Import schema types and validation schemas
import { 
  createMediaItemInputSchema,
  updateMediaItemInputSchema,
  searchMediaItemsInputSchema,
  deleteMediaItemInputSchema,
  getMediaItemByIdInputSchema
} from './schema';

// Import handlers
import { createMediaItem } from './handlers/create_media_item';
import { getMediaItems } from './handlers/get_media_items';
import { getMediaItemById } from './handlers/get_media_item_by_id';
import { updateMediaItem } from './handlers/update_media_item';
import { deleteMediaItem } from './handlers/delete_media_item';
import { searchMediaItems } from './handlers/search_media_items';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  // Health check endpoint
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // Media Items CRUD operations
  createMediaItem: publicProcedure
    .input(createMediaItemInputSchema)
    .mutation(({ input }) => createMediaItem(input)),

  getMediaItems: publicProcedure
    .query(() => getMediaItems()),

  getMediaItemById: publicProcedure
    .input(getMediaItemByIdInputSchema)
    .query(({ input }) => getMediaItemById(input)),

  updateMediaItem: publicProcedure
    .input(updateMediaItemInputSchema)
    .mutation(({ input }) => updateMediaItem(input)),

  deleteMediaItem: publicProcedure
    .input(deleteMediaItemInputSchema)
    .mutation(({ input }) => deleteMediaItem(input)),

  // Search and filter functionality
  searchMediaItems: publicProcedure
    .input(searchMediaItemsInputSchema)
    .query(({ input }) => searchMediaItems(input)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`Media Extraction and Training Data Hub TRPC server listening at port: ${port}`);
}

start();