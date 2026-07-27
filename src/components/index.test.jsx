import { describe, test, expect, vi } from 'vitest'

vi.mock('gsap', () => ({
    default: {
        to: vi.fn(),
    },
}))

vi.mock('@gsap/react', () => ({
    useGSAP: () => {},
}))

import * as barrelExports from './index.jsx'
import { Navbar, Welcome } from './index.jsx'
import NavbarDefault from './Navbar.jsx'
import WelcomeDefault from './Welcome.jsx'

describe('components barrel export (index.jsx)', () => {
    test('re-exports Navbar as the same reference as its default export', () => {
        expect(Navbar).toBe(NavbarDefault)
    })

    test('re-exports Welcome as the same reference as its default export', () => {
        expect(Welcome).toBe(WelcomeDefault)
    })

    test('exports Navbar and Welcome as functions', () => {
        expect(typeof Navbar).toBe('function')
        expect(typeof Welcome).toBe('function')
    })

    test('does not export anything other than Navbar and Welcome', () => {
        expect(Object.keys(barrelExports).sort()).toEqual(['Navbar', 'Welcome'])
    })
})