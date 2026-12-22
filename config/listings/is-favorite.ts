import type { ReaderCompute } from '@protobase/schema'

/**
 * Whether each listing of a page is among the reader's favorites, from one query for the whole page. A visitor has no
 * favorites, so their listings leave it empty.
 */
export const isFavorite: ReaderCompute<boolean> = async (listings, { caller, db }) => {
  if (caller.anonymous || listings.length === 0) return listings.map(() => undefined)
  const ids = listings.map((listing) => String(listing.id))
  const rows: { listing_id: string }[] = await db
    .selectFrom('members.favorites')
    .select('listing_id')
    .where('user_id', '=', caller.id)
    .where('listing_id', 'in', ids)
    .execute()
  const saved = new Set(rows.map((row) => String(row.listing_id)))
  return ids.map((id) => saved.has(id))
}
