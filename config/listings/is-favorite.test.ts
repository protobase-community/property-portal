import { describe, expect, it } from 'vitest'
import { isFavorite } from './is-favorite'

const noDatabase = { db: undefined as never, memberNames: async () => ({}) }

describe('is_favorite', () => {
  it('leaves a visitor\'s listings empty without reading the database, as a visitor has no favorites', async () => {
    expect(await isFavorite([{ id: '1' }, { id: '2' }], { ...noDatabase, caller: { id: '', roles: [], anonymous: true } })).toEqual([undefined, undefined])
  })

  it('reads nothing for an empty page', async () => {
    expect(await isFavorite([], { ...noDatabase, caller: { id: 'u1', roles: ['member'] } })).toEqual([])
  })
})
