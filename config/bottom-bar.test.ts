import sharp from 'sharp'
import { createAdmin } from '@protobase/server'
import { configExports } from '@protobase/server/config-exports'
import { describe, expect, it } from 'vitest'
import * as config from './index'
import { roles } from './roles'
import removeFavorite from '../functions/remove-favorite'

// The app's API functions, which its flows call.
const functions = { 'remove-favorite': removeFavorite }

describe('the portal mobile bottom bars', () => {
  const { resources, views, pages, bottomBars } = configExports(config)

  it('gives members, admins and visitors home, listings, favorites and searches', () => {
    expect(bottomBars.map((bar) => bar.toBottomBarModel())).toEqual([
      expect.objectContaining({ label: 'Portal', roles: ['member', 'admin'], items: [
        { kind: 'page', page: 'home', label: 'Home' },
        { kind: 'resource', resource: 'listings', label: 'Listings' },
        { kind: 'resource', resource: 'favorites', label: 'Favorites', icon: 'heart' },
        { kind: 'resource', resource: 'saved_searches', label: 'Searches', icon: 'bookmark' },
      ] }),
      expect.objectContaining({ label: 'Browse', roles: ['anonymous'], items: [
        { kind: 'page', page: 'home', label: 'Home' },
        { kind: 'resource', resource: 'listings', label: 'Listings' },
        { kind: 'resource', resource: 'favorites', label: 'Favorites', icon: 'heart' },
        { kind: 'resource', resource: 'saved_searches', label: 'Searches', icon: 'bookmark' },
      ] }),
    ])
  })

  it('fits the resources, pages and roles', async () => {
    expect(await createAdmin({ resources, views, pages, bottomBars, functions, db: {} as never, files: { secret: 'config-test-secret', sharp }, authenticate: () => { throw new Error('No requests in this test') }, options: { roles } })).toBeDefined()
  })
})
