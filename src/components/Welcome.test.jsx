import { describe, test, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, cleanup, fireEvent } from '@testing-library/react'
import { useEffect } from 'react'
import gsap from 'gsap'
import Welcome from './Welcome.jsx'

vi.mock('gsap', () => ({
    default: {
        to: vi.fn(),
    },
}))

// Mimic the real @gsap/react useGSAP hook (an effect that runs the callback
// once and returns its cleanup function) without pulling in gsap's actual
// context/animation machinery.
vi.mock('@gsap/react', () => ({
    useGSAP: (callback, deps) => {
        useEffect(() => {
            return callback()
        }, deps)
    },
}))

const TITLE_TEXT = 'portfolio'
const SUBTITLE_TEXT = "Hey, I'm Pritam! welcome to my"

// Mirrors the intensity/weight calculation in Welcome.jsx's setUpTextHover.
// jsdom's getBoundingClientRect always returns a zero rect, so `left`, `l`
// and `w` are all 0, which makes `distance` collapse to `Math.abs(clientX)`.
const computeExpectedWeight = (clientX, min, max) => {
    const distance = Math.abs(clientX)
    const intensity = Math.exp(-(distance ** 2) / 20000)
    return min + (max - min) * intensity
}

describe('Welcome', () => {
    beforeEach(() => {
        gsap.to.mockClear()
    })

    afterEach(() => {
        cleanup()
    })

    test('renders a section with id "welcome"', () => {
        const { container } = render(<Welcome />)
        expect(container.querySelector('section#welcome')).toBeInTheDocument()
    })

    test('renders each character of the title as its own span with the correct class', () => {
        const { container } = render(<Welcome />)
        const title = container.querySelector('h1')
        const spans = title.querySelectorAll('span')

        expect(spans).toHaveLength([...TITLE_TEXT].length)
        spans.forEach((span, i) => {
            expect(span).toHaveClass('text-9xl', 'italic', 'font-georama')
            expect(span.textContent).toBe(TITLE_TEXT[i])
        })
    })

    test('renders each character of the subtitle, replacing spaces with non-breaking spaces', () => {
        const { container } = render(<Welcome />)
        const subtitle = container.querySelector('p')
        const spans = subtitle.querySelectorAll('span')

        expect(spans).toHaveLength([...SUBTITLE_TEXT].length)

        const reconstructed = Array.from(spans).map((s) => s.textContent).join('')
        expect(reconstructed).toBe(SUBTITLE_TEXT.replace(/ /g, '\u00A0'))

        spans.forEach((span) => {
            expect(span).toHaveClass('text-3xl', 'font-georama')
        })
    })

    test('sets the initial font-variation-settings for title and subtitle characters', () => {
        const { container } = render(<Welcome />)
        const titleSpan = container.querySelector('h1 span')
        const subtitleSpan = container.querySelector('p span')

        expect(titleSpan.getAttribute('style')).toContain("'wght' 400")
        expect(subtitleSpan.getAttribute('style')).toContain("'wght' 100")
    })

    test('renders the small-screen fallback message', () => {
        const { getByText } = render(<Welcome />)
        expect(
            getByText('This is designed for desktop/tablet screens only.')
        ).toBeInTheDocument()
    })

    test('animates title letters toward the max weight (900) as the mouse approaches them', () => {
        const { container } = render(<Welcome />)
        const title = container.querySelector('h1')
        const spans = title.querySelectorAll('span')

        fireEvent.mouseMove(title, { clientX: 0 })

        expect(gsap.to).toHaveBeenCalledTimes(spans.length)
        const expectedWeight = computeExpectedWeight(0, 400, 900)
        spans.forEach((span) => {
            expect(gsap.to).toHaveBeenCalledWith(
                span,
                expect.objectContaining({
                    duration: 0.25,
                    ease: 'power2.out',
                    fontVariationSettings: `'wght' ${expectedWeight}`,
                })
            )
        })
    })

    test('animates subtitle letters within the subtitle weight bounds (100-400) on mousemove', () => {
        const { container } = render(<Welcome />)
        const subtitle = container.querySelector('p')
        const spans = subtitle.querySelectorAll('span')

        fireEvent.mouseMove(subtitle, { clientX: 50 })

        expect(gsap.to).toHaveBeenCalledTimes(spans.length)
        const expectedWeight = computeExpectedWeight(50, 100, 400)
        spans.forEach((span) => {
            expect(gsap.to).toHaveBeenCalledWith(
                span,
                expect.objectContaining({
                    duration: 0.25,
                    ease: 'power2.out',
                    fontVariationSettings: `'wght' ${expectedWeight}`,
                })
            )
        })
    })

    test('resets title letters to the default weight (400) on mouseleave', () => {
        const { container } = render(<Welcome />)
        const title = container.querySelector('h1')
        const spans = title.querySelectorAll('span')

        fireEvent.mouseMove(title, { clientX: 0 })
        gsap.to.mockClear()

        fireEvent.mouseLeave(title)

        expect(gsap.to).toHaveBeenCalledTimes(spans.length)
        spans.forEach((span) => {
            expect(gsap.to).toHaveBeenCalledWith(
                span,
                expect.objectContaining({
                    duration: 0.3,
                    ease: 'power2.out',
                    fontVariationSettings: "'wght' 400",
                })
            )
        })
    })

    test('resets subtitle letters to the default weight (100) on mouseleave', () => {
        const { container } = render(<Welcome />)
        const subtitle = container.querySelector('p')
        const spans = subtitle.querySelectorAll('span')

        fireEvent.mouseLeave(subtitle)

        expect(gsap.to).toHaveBeenCalledTimes(spans.length)
        spans.forEach((span) => {
            expect(gsap.to).toHaveBeenCalledWith(
                span,
                expect.objectContaining({
                    duration: 0.3,
                    fontVariationSettings: "'wght' 100",
                })
            )
        })
    })

    test('removes its mousemove/mouseleave listeners on unmount', () => {
        const { container, unmount } = render(<Welcome />)
        const title = container.querySelector('h1')

        unmount()
        gsap.to.mockClear()

        fireEvent.mouseMove(title, { clientX: 0 })
        fireEvent.mouseLeave(title)

        expect(gsap.to).not.toHaveBeenCalled()
    })

    test('does not throw when a hover container ref is unavailable', () => {
        // Regression guard for setUpTextHover's `if (!container) return;` guard,
        // exercised indirectly: mounting/unmounting repeatedly must never throw
        // even though refs start out as null before the DOM nodes are attached.
        expect(() => {
            const { unmount } = render(<Welcome />)
            unmount()
        }).not.toThrow()
    })
})