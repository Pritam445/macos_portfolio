import { describe, test, expect, vi, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'

vi.mock('#components/index.jsx', () => ({
    Navbar: () => <div data-testid="navbar-mock">Navbar</div>,
    Welcome: () => <div data-testid="welcome-mock">Welcome</div>,
}))

import App from './App.jsx'

afterEach(() => {
    cleanup()
})

describe('App', () => {
    test('renders the Navbar component', () => {
        render(<App />)
        expect(screen.getByTestId('navbar-mock')).toBeInTheDocument()
    })

    test('renders the Welcome component', () => {
        render(<App />)
        expect(screen.getByTestId('welcome-mock')).toBeInTheDocument()
    })

    test('renders both Navbar and Welcome exactly once', () => {
        render(<App />)
        expect(screen.getAllByTestId('navbar-mock')).toHaveLength(1)
        expect(screen.getAllByTestId('welcome-mock')).toHaveLength(1)
    })

    test('renders Navbar before Welcome in the document order', () => {
        render(<App />)
        const navbar = screen.getByTestId('navbar-mock')
        const welcome = screen.getByTestId('welcome-mock')

        // eslint-disable-next-line no-bitwise
        const position = navbar.compareDocumentPosition(welcome)
        expect(position & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    })

    test('wraps its content in a single container div', () => {
        const { container } = render(<App />)
        expect(container.firstChild.tagName).toBe('DIV')
        expect(container.children).toHaveLength(1)
    })
})