import { motion } from 'framer-motion'
import { Linkedin } from 'lucide-react'
import SectionWrapper from '@/components/shared/SectionWrapper'

const LEADERSHIP = [
    { name: 'Founder & CEO', role: 'Strategic Vision & Operations', initials: 'FC' },
    { name: 'Chief Operating Officer', role: 'Delivery & Process Excellence', initials: 'CO' },
    { name: 'Head of Technology', role: 'Engineering & Product', initials: 'HT' },
    { name: 'Head of HR', role: 'Talent & Compliance', initials: 'HH' },
]

const WORKFORCE = [
    { label: 'International Voice Agents', count: 90, color: '#6EE7FA' },
    { label: 'Non-Voice Executives', count: 120, color: '#a78bfa' },
    { label: 'IT Developers', count: 40, color: '#4ade80' },
    { label: 'HR & Payroll Specialists', count: 25, color: '#FBB040' },
    { label: 'Operations & Team Leads', count: 25, color: '#f87171' },
]

const GROWTH_PHASES = [
    { phase: 'Phase 1', title: 'Stabilize 300+ workforce', status: 'current' },
    { phase: 'Phase 2', title: 'Expand to 1000+ staff', status: 'upcoming' },
    { phase: 'Phase 3', title: 'Launch HRMS SaaS nationally', status: 'upcoming' },
    { phase: 'Phase 4', title: 'Global Voice Expansion', status: 'upcoming' },
]

const OPERATIONAL_STEPS = [
    {
        step: 'Onboard',
        description: 'Client briefing, SLA definition, process documentation, and team formation',
    },
    {
        step: 'Deploy',
        description: 'Floor deployment with trained leads, QA coaches, and monitoring dashboards',
    },
    {
        step: 'Scale',
        description: 'Ramping headcount, expanding verticals, and replicating across cities',
    },
]

const About = () => {
    return (
        <>
            {/* Vision Hero */}
            <section
                style={{
                    padding: 'clamp(80px, 10vw, 140px) clamp(24px, 5vw, 80px) clamp(48px, 6vw, 80px)',
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                <div
                    aria-hidden="true"
                    style={{
                        position: 'absolute',
                        top: '-10%',
                        right: '-5%',
                        width: 500,
                        height: 500,
                        background: 'radial-gradient(circle, rgba(110,231,250,0.05) 0%, transparent 70%)',
                        filter: 'blur(60px)',
                        pointerEvents: 'none',
                    }}
                />
                <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        style={{ marginBottom: 20 }}
                    >
                        <span className="pill-badge">About OPMW</span>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, delay: 0.1 }}
                        style={{
                            fontSize: 'clamp(36px, 5.5vw, 72px)',
                            fontWeight: 800,
                            letterSpacing: '-0.04em',
                            lineHeight: 1.08,
                            color: 'var(--text-primary)',
                            maxWidth: 720,
                            marginBottom: 28,
                        }}
                    >
                        One Platform.
                        <br />
                        Multiple dimensions of execution.
                    </motion.h1>
                    <motion.blockquote
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        style={{
                            fontSize: 'clamp(16px, 1.8vw, 20px)',
                            color: 'var(--text-secondary)',
                            lineHeight: 1.75,
                            maxWidth: 680,
                            borderLeft: '2px solid var(--accent)',
                            paddingLeft: 20,
                            fontStyle: 'italic',
                        }}
                    >
                        "To be India's most integrated execution platform — combining process outsourcing,
                        technology, and HR innovation under one unified brand."
                    </motion.blockquote>
                </div>
            </section>

            {/* Operational Model */}
            <SectionWrapper className="section-gutter">
                <div
                    style={{
                        maxWidth: 1200,
                        margin: '0 auto',
                        padding: '0 clamp(24px, 5vw, 80px) clamp(64px, 8vw, 100px)',
                    }}
                >
                    <div style={{ textAlign: 'center', marginBottom: 48 }}>
                        <div className="section-divider" style={{ margin: '0 auto 16px' }} />
                        <p className="text-label" style={{ color: 'var(--accent)', marginBottom: 12 }}>Operational Model</p>
                        <h2
                            style={{
                                fontSize: 'clamp(28px, 3.5vw, 44px)',
                                fontWeight: 700,
                                letterSpacing: '-0.03em',
                                color: 'var(--text-primary)',
                            }}
                        >
                            How OPMW operates
                        </h2>
                    </div>

                    <div style={{ display: 'flex', gap: 0, flexWrap: 'wrap', justifyContent: 'center' }}>
                        {OPERATIONAL_STEPS.map((item, i) => (
                            <div
                                key={item.step}
                                style={{ display: 'flex', alignItems: 'flex-start', flex: '1 1 220px' }}
                            >
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: i * 0.12 }}
                                    style={{
                                        textAlign: 'center',
                                        flex: 1,
                                        padding: 'clamp(20px, 2vw, 32px)',
                                        background: 'var(--surface-2)',
                                        border: '1px solid var(--border)',
                                        borderRadius: 12,
                                        margin: '0 8px',
                                    }}
                                >
                                    <div
                                        style={{
                                            width: 48,
                                            height: 48,
                                            borderRadius: '50%',
                                            border: '1.5px solid rgba(110,231,250,0.3)',
                                            background: 'rgba(110,231,250,0.07)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            margin: '0 auto 16px',
                                            fontSize: 12,
                                            fontWeight: 700,
                                            fontFamily: 'JetBrains Mono, monospace',
                                            color: 'var(--accent)',
                                        }}
                                    >
                                        {String(i + 1).padStart(2, '0')}
                                    </div>
                                    <h3
                                        style={{
                                            fontSize: 18,
                                            fontWeight: 700,
                                            color: 'var(--text-primary)',
                                            marginBottom: 10,
                                        }}
                                    >
                                        {item.step}
                                    </h3>
                                    <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                                        {item.description}
                                    </p>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </div>
            </SectionWrapper>

            {/* Workforce breakdown */}
            <SectionWrapper className="section-gutter">
                <div
                    style={{
                        maxWidth: 1200,
                        margin: '0 auto',
                        padding: '0 clamp(24px, 5vw, 80px) clamp(64px, 8vw, 100px)',
                    }}
                >
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center' }}>
                        <div>
                            <div className="section-divider" style={{ marginBottom: 16 }} />
                            <p className="text-label" style={{ color: 'var(--accent)', marginBottom: 12 }}>Workforce Strength</p>
                            <h2
                                style={{
                                    fontSize: 'clamp(28px, 3.5vw, 44px)',
                                    fontWeight: 700,
                                    letterSpacing: '-0.03em',
                                    color: 'var(--text-primary)',
                                    marginBottom: 16,
                                }}
                            >
                                300+ professionals across 5 cities
                            </h2>
                            <p style={{ color: 'var(--text-secondary)', fontSize: 15, lineHeight: 1.75 }}>
                                Built organically from ground up, OPMW's workforce spans voice operations, technology, HR, and management.
                            </p>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                            {WORKFORCE.map((item, i) => {
                                const total = WORKFORCE.reduce((a, b) => a + b.count, 0)
                                const pct = Math.round((item.count / total) * 100)
                                return (
                                    <motion.div
                                        key={item.label}
                                        initial={{ opacity: 0, x: 20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.4, delay: i * 0.08 }}
                                    >
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                                            <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{item.label}</span>
                                            <span style={{ fontSize: 13, fontFamily: 'JetBrains Mono, monospace', color: item.color, fontWeight: 700 }}>
                                                {item.count}
                                            </span>
                                        </div>
                                        <div style={{ height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 2 }}>
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${pct}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 0.8, delay: i * 0.08 + 0.2, ease: 'easeOut' }}
                                                style={{ height: '100%', background: item.color, borderRadius: 2 }}
                                            />
                                        </div>
                                    </motion.div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </SectionWrapper>

            {/* Growth roadmap */}
            <SectionWrapper className="section-gutter">
                <div
                    style={{
                        maxWidth: 1200,
                        margin: '0 auto',
                        padding: '0 clamp(24px, 5vw, 80px) clamp(64px, 8vw, 100px)',
                    }}
                >
                    <div style={{ textAlign: 'center', marginBottom: 48 }}>
                        <div className="section-divider" style={{ margin: '0 auto 16px' }} />
                        <p className="text-label" style={{ color: 'var(--accent)', marginBottom: 12 }}>Growth Roadmap</p>
                        <h2
                            style={{
                                fontSize: 'clamp(28px, 3.5vw, 44px)',
                                fontWeight: 700,
                                letterSpacing: '-0.03em',
                                color: 'var(--text-primary)',
                            }}
                        >
                            Where we're headed
                        </h2>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 0, maxWidth: 600, margin: '0 auto' }}>
                        {GROWTH_PHASES.map((phase, i) => (
                            <motion.div
                                key={phase.phase}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: i * 0.1 }}
                                className="timeline-item"
                                style={{ paddingBottom: i < GROWTH_PHASES.length - 1 ? 28 : 0 }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                                    <span
                                        style={{
                                            fontSize: 10,
                                            fontFamily: 'JetBrains Mono, monospace',
                                            letterSpacing: '0.14em',
                                            textTransform: 'uppercase',
                                            color: phase.status === 'current' ? 'var(--accent)' : 'var(--text-muted)',
                                            background: phase.status === 'current' ? 'rgba(110,231,250,0.1)' : 'rgba(255,255,255,0.04)',
                                            border: `1px solid ${phase.status === 'current' ? 'rgba(110,231,250,0.25)' : 'var(--border)'}`,
                                            borderRadius: 4,
                                            padding: '2px 8px',
                                        }}
                                    >
                                        {phase.phase}
                                        {phase.status === 'current' && ' · Current'}
                                    </span>
                                    <strong
                                        style={{
                                            fontSize: 15,
                                            fontWeight: 600,
                                            color: phase.status === 'current' ? 'var(--text-primary)' : 'var(--text-secondary)',
                                        }}
                                    >
                                        {phase.title}
                                    </strong>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </SectionWrapper>

            {/* Leadership */}
            <SectionWrapper className="section-gutter">
                <div
                    style={{
                        maxWidth: 1200,
                        margin: '0 auto',
                        padding: '0 clamp(24px, 5vw, 80px) clamp(64px, 8vw, 100px)',
                    }}
                >
                    <div style={{ textAlign: 'center', marginBottom: 48 }}>
                        <div className="section-divider" style={{ margin: '0 auto 16px' }} />
                        <p className="text-label" style={{ color: 'var(--accent)', marginBottom: 12 }}>Leadership</p>
                        <h2
                            style={{
                                fontSize: 'clamp(28px, 3.5vw, 44px)',
                                fontWeight: 700,
                                letterSpacing: '-0.03em',
                                color: 'var(--text-primary)',
                            }}
                        >
                            The team at the helm
                        </h2>
                    </div>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                            gap: 20,
                        }}
                    >
                        {LEADERSHIP.map((person, i) => (
                            <motion.div
                                key={person.role}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: i * 0.08 }}
                                style={{
                                    background: 'var(--surface-2)',
                                    border: '1px solid var(--border)',
                                    borderRadius: 12,
                                    padding: 24,
                                    textAlign: 'center',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: 12,
                                }}
                            >
                                {/* Avatar */}
                                <div
                                    style={{
                                        width: 60,
                                        height: 60,
                                        borderRadius: '50%',
                                        background: 'rgba(110,231,250,0.1)',
                                        border: '1.5px solid rgba(110,231,250,0.2)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: 16,
                                        fontWeight: 700,
                                        fontFamily: 'JetBrains Mono, monospace',
                                        color: 'var(--accent)',
                                    }}
                                >
                                    {person.initials}
                                </div>
                                <div>
                                    <h4 style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>
                                        {person.name}
                                    </h4>
                                    <p style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
                                        {person.role}
                                    </p>
                                </div>
                                <a
                                    href="https://linkedin.com"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`${person.name} LinkedIn`}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 6,
                                        color: 'var(--text-muted)',
                                        fontSize: 12,
                                        textDecoration: 'none',
                                        transition: 'color 200ms ease',
                                    }}
                                    onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent)' }}
                                    onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-muted)' }}
                                >
                                    <Linkedin size={14} />
                                    LinkedIn
                                </a>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </SectionWrapper>

            {/* Compliance section */}
            <SectionWrapper className="section-gutter">
                <div
                    style={{
                        maxWidth: 1200,
                        margin: '0 auto',
                        padding: '0 clamp(24px, 5vw, 80px) clamp(80px, 10vw, 120px)',
                    }}
                >
                    <div
                        style={{
                            background: 'var(--surface-2)',
                            border: '1px solid var(--border)',
                            borderRadius: 14,
                            padding: 'clamp(28px, 4vw, 44px)',
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: 20,
                            alignItems: 'center',
                            justifyContent: 'space-between',
                        }}
                    >
                        <div>
                            <p className="text-label" style={{ color: 'var(--accent)', marginBottom: 8 }}>Compliance & Registration</p>
                            <h3 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)' }}>
                                Operating with full legal standing
                            </h3>
                        </div>
                        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                            {[
                                { label: 'GST Registered', status: 'active' },
                                { label: 'MSME Registered', status: 'active' },
                                { label: 'ISO 9001', status: 'planned' },
                                { label: 'ISO 27001', status: 'planned' },
                            ].map((badge) => (
                                <div
                                    key={badge.label}
                                    style={{
                                        padding: '8px 16px',
                                        borderRadius: 8,
                                        border: badge.status === 'active' ? '1px solid rgba(110,231,250,0.25)' : '1px solid var(--border)',
                                        background: badge.status === 'active' ? 'rgba(110,231,250,0.06)' : 'transparent',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: 2,
                                    }}
                                >
                                    <span style={{ fontSize: 13, fontWeight: 600, color: badge.status === 'active' ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                                        {badge.label}
                                    </span>
                                    <span style={{ fontSize: 10, fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.1em', color: badge.status === 'active' ? 'var(--accent)' : 'var(--text-muted)' }}>
                                        {badge.status === 'active' ? 'ACTIVE' : 'PLANNED'}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </SectionWrapper>
        </>
    )
}

export default About
