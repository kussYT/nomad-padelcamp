// @vitest-environment node

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { DUREE_CONFIRMATION_MS, jetonConfirmation, jetonRetrait, lireConfirmation, lireRetrait } from '@/lib/newsletter-tokens'

const email = 'nomad-test@example.invalid'

beforeEach(() => {
  vi.stubEnv('PAYLOAD_SECRET', 'secret-local-pour-les-tests-de-jetons')
  vi.useFakeTimers()
  vi.setSystemTime(new Date('2026-11-30T12:00:00.000Z'))
})

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllEnvs()
})

describe('Jetons newsletter', () => {
  it('conserve le consentement et rend la confirmation inutilisable après 24 heures', () => {
    const token = jetonConfirmation(email, 'newsletter-v1')
    expect(lireConfirmation(token)).toMatchObject({ email, source: 'newsletter-v1', cree: Date.now() })
    vi.advanceTimersByTime(DUREE_CONFIRMATION_MS)
    expect(lireConfirmation(token)).toBeNull()
  })

  it('distingue les deux opérations et rejette les modifications de jeton', () => {
    const token = jetonRetrait(email)
    expect(lireRetrait(token)).toBe(email)
    expect(lireConfirmation(token)).toBeNull()
    expect(lireRetrait(jetonConfirmation(email, 'formulaire-contact-v1'))).toBeNull()
    const altere = (token[0] === 'a' ? 'b' : 'a') + token.slice(1)
    expect(lireRetrait(altere)).toBeNull()
  })
})
