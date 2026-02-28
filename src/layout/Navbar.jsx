import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown, ExternalLink } from 'lucide-react'
import OPMWLogo from '@/components/shared/OPMWLogo'
import AnimatedButton from '@/components/shared/AnimatedButton'
import { NAV_LINKS } from '@/constants/navigation'

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const [servicesOpen, setServicesOpen] = useState(false)
    const location = useLocation()

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20)
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        setMobileOpen(false)
        setServicesOpen(false)
    }, [location.pathname])

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : ''
        return () => { document.body.style.overflow = '' }
    }, [mobileOpen])

    return (
        <>
            <motion.header
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 1000,
                    height: 64,
                    display: 'flex',
                    alignItems: 'center',
                    paddingLeft: 'max(24px, env(safe-area-inset-left))',
                    paddingRight: 'max(24px, env(safe-area-inset-right))',
                    background: isScrolled
                        ? 'rgba(15,15,18,0.92)'
                        : 'rgba(15,15,18,0.6)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    borderBottom: isScrolled
                        ? '1px solid rgba(255,255,255,0.055)'
                        : '1px solid transparent',
                    transition: 'background 300ms ease, border-color 300ms ease',
                }}
            >
                <div
                    style={{
                        maxWidth: 1200,
                        margin: '0 auto',
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                    }}
                >
                    {/* Logo */}
                    <Link to="/" aria-label="OPMW Home" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
                        <OPMWLogo size="md" showAnimation={false} />
                    </Link>

                    {/* Desktop nav */}
                    <nav
                        aria-label="Primary navigation"
                        style={{ display: 'flex', alignItems: 'center', gap: 8 }}
                        className="hidden-mobile"
                    >
                        {NAV_LINKS.map((link) => {
                            if (link.children) {
                                return (
                                    <div
                                        key={link.label}
                                        style={{ position: 'relative' }}
                                        onMouseEnter={() => setServicesOpen(true)}
                                        onMouseLeave={() => setServicesOpen(false)}
                                    >
                                        <button
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 4,
                                                background: 'none',
                                                border: 'none',
                                                cursor: 'pointer',
                                                padding: '8px 12px',
                                                borderRadius: 6,
                                                color: 'var(--text-secondary)',
                                                fontSize: 14,
                                                fontWeight: 500,
                                                fontFamily: 'Inter, sans-serif',
                                                transition: 'color 200ms ease',
                                            }}
                                            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-primary)' }}
                                            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)' }}
                                            aria-expanded={servicesOpen}
                                            aria-haspopup="true"
                                        >
                                            {link.label}
                                            <ChevronDown size={14} />
                                        </button>

                                        <AnimatePresence>
                                            {servicesOpen && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: -8 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: -8 }}
                                                    transition={{ duration: 0.2 }}
                                                    style={{
                                                        position: 'absolute',
                                                        top: '100%',
                                                        left: 0,
                                                        paddingTop: 8,
                                                        minWidth: 200,
                                                        zIndex: 100,
                                                    }}
                                                >
                                                    <div
                                                        style={{
                                                            background: 'var(--surface-1)',
                                                            border: '1px solid var(--border)',
                                                            borderRadius: 10,
                                                            padding: 8,
                                                            boxShadow: '0 24px 64px rgba(0,0,0,0.5)',
                                                        }}
                                                    >
                                                        {link.children.map((child) => (
                                                            <NavLink
                                                                key={child.href}
                                                                to={child.href}
                                                                style={({ isActive }) => ({
                                                                    display: 'flex',
                                                                    alignItems: 'center',
                                                                    padding: '10px 14px',
                                                                    borderRadius: 7,
                                                                    textDecoration: 'none',
                                                                    fontSize: 14,
                                                                    fontWeight: 500,
                                                                    color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                                                                    background: isActive ? 'var(--accent-dim)' : 'transparent',
                                                                    transition: 'all 150ms ease',
                                                                })}
                                                                onMouseEnter={(e) => {
                                                                    e.currentTarget.style.color = 'var(--text-primary)'
                                                                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                                                                }}
                                                                onMouseLeave={(e) => {
                                                                    e.currentTarget.style.color = 'var(--text-secondary)'
                                                                    e.currentTarget.style.background = 'transparent'
                                                                }}
                                                            >
                                                                {child.label}
                                                            </NavLink>
                                                        ))}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                )
                            }

                            return (
                                <NavLink
                                    key={link.href}
                                    to={link.href}
                                    end={link.href === '/'}
                                    style={({ isActive }) => ({
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        padding: '8px 12px',
                                        borderRadius: 6,
                                        textDecoration: 'none',
                                        fontSize: 14,
                                        fontWeight: 500,
                                        fontFamily: 'Inter, sans-serif',
                                        color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                                        background: isActive ? 'rgba(255,255,255,0.04)' : 'transparent',
                                        transition: 'all 200ms ease',
                                    })}
                                    onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-primary)' }}
                                    onMouseLeave={(e) => { e.currentTarget.style.color = e.currentTarget.ariaCurrent ? 'var(--text-primary)' : 'var(--text-secondary)' }}
                                >
                                    {link.label}
                                </NavLink>
                            )
                        })}

                        <div style={{ marginLeft: 8 }}>
                            <Link to="/contact">
                                <AnimatedButton variant="primary" size="sm">
                                    Get in Touch
                                </AnimatedButton>
                            </Link>
                        </div>
                    </nav>

                    {/* Mobile hamburger */}
                    <button
                        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={mobileOpen}
                        onClick={() => setMobileOpen(!mobileOpen)}
                        style={{
                            display: 'none',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: 'var(--text-primary)',
                            padding: 8,
                        }}
                        className="show-mobile"
                    >
                        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </motion.header>

            {/* Mobile menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: '0%' }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                        style={{
                            position: 'fixed',
                            top: 64,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            zIndex: 999,
                            background: 'var(--surface-1)',
                            padding: '32px 24px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 4,
                            overflowY: 'auto',
                        }}
                    >
                        {NAV_LINKS.map((link) => {
                            if (link.children) {
                                return (
                                    <div key={link.label}>
                                        <p
                                            style={{
                                                color: 'var(--text-muted)',
                                                fontSize: 11,
                                                fontFamily: 'JetBrains Mono, monospace',
                                                letterSpacing: '0.12em',
                                                textTransform: 'uppercase',
                                                padding: '16px 0 8px',
                                            }}
                                        >
                                            {link.label}
                                        </p>
                                        {link.children.map((child) => (
                                            <NavLink
                                                key={child.href}
                                                to={child.href}
                                                style={({ isActive }) => ({
                                                    display: 'block',
                                                    padding: '12px 16px',
                                                    borderRadius: 8,
                                                    textDecoration: 'none',
                                                    fontSize: 16,
                                                    fontWeight: 500,
                                                    color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                                                    background: isActive ? 'var(--accent-dim)' : 'transparent',
                                                    marginBottom: 2,
                                                })}
                                            >
                                                {child.label}
                                            </NavLink>
                                        ))}
                                    </div>
                                )
                            }
                            return (
                                <NavLink
                                    key={link.href}
                                    to={link.href}
                                    end={link.href === '/'}
                                    style={({ isActive }) => ({
                                        display: 'block',
                                        padding: '14px 16px',
                                        borderRadius: 8,
                                        textDecoration: 'none',
                                        fontSize: 16,
                                        fontWeight: 500,
                                        color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                                        background: isActive ? 'rgba(255,255,255,0.04)' : 'transparent',
                                    })}
                                >
                                    {link.label}
                                </NavLink>
                            )
                        })}

                        <div style={{ marginTop: 24, paddingTop: 24, borderTop: '1px solid var(--border)' }}>
                            <Link to="/contact" style={{ display: 'block' }}>
                                <AnimatedButton variant="primary" size="lg" className="w-full">
                                    Get in Touch
                                </AnimatedButton>
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
        @media (min-width: 768px) {
          .hidden-mobile { display: flex !important; }
          .show-mobile { display: none !important; }
        }
        @media (max-width: 767px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
        </>
    )
}

export default Navbar
