import { z } from 'zod'
import { defineFunction } from '@protobase/server'

// A listing's key as a whole slot of a flow's body keeps its type, a bigint's text; only digits reach the filter.
const Input = z.object({ listing_id: z.coerce.string().regex(/^[0-9]+$/) })

// POST /api/functions/remove-favorite { "listing_id": "7" }: "Remove from favorites" on a listing's page. It reads and
// deletes as the caller, so it finds only their own favorite of the listing, of which there is at most one. Whoever may
// delete their own favorites may call it.
export default defineFunction({ capability: 'favorites.delete.own', body: Input }, async (_request, { body: { listing_id }, records }) => {
  const saved = await records.list('favorites', { filter: `listing_id = ${listing_id}`, page_size: 1, fields: ['id'] })
  const favorite = saved.items[0]
  if (favorite) await records.delete('favorites', String(favorite.id))
  return new Response(null, { status: 204 })
})
