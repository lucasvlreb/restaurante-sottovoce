import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'

export function Reveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .16 }} transition={{ duration: reduce ? 0 : .65, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>
}

export function PageIntro({ eyebrow, title, copy }) {
  return <section className="page-intro"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{copy && <p className="intro-copy">{copy}</p>}</section>
}

export function ImageReveal({ src, alt, className = '', loading = 'lazy', reveal = true, fetchPriority = 'auto' }) {
  const reduce = useReducedMotion()
  return <motion.figure className={`image-reveal ${className}`} initial={reveal && !reduce ? { clipPath: 'inset(0 0 100% 0)' } : false} whileInView={reveal ? { clipPath: 'inset(0 0 0% 0)' } : undefined} viewport={{ once: true, amount: .15 }} transition={{ duration: reduce ? 0 : .9, ease: [.76, 0, .24, 1] }}><img src={src} alt={alt} loading={loading} fetchPriority={fetchPriority} decoding="async" referrerPolicy="no-referrer" onError={event => { const image = event.currentTarget; const isLocalAsset = image.getAttribute('src')?.startsWith('/images/'); if (!isLocalAsset && !image.dataset.fallbackAttempted) { image.dataset.fallbackAttempted = 'true'; try { const retryUrl = new URL(image.src); retryUrl.searchParams.set('fm', 'jpg'); retryUrl.searchParams.delete('auto'); retryUrl.searchParams.set('q', '72'); retryUrl.searchParams.set('retry', '1'); image.src = retryUrl.toString(); return; } catch { /* use the local fallback below */ } } image.onerror = null; image.src = '/images/photo-fallback.svg'; }} /></motion.figure>
}

export function TextLink({ to, children, dark = false }) {
  return <Link className={`text-link${dark ? ' text-link-dark' : ''}`} to={to}>{children}<ArrowUpRight size={15} strokeWidth={1.5} /></Link>
}

export function ScrollHint() { return <span className="scroll-hint"><ArrowDown size={15} /> Role para descobrir</span> }


export function StepForward({ eyebrow = 'Continue a experiência', title, to, label = 'Continue descobrindo' }) {
  return <Link className="step-forward" to={to}>
    <span className="step-forward-copy"><span className="step-forward-eyebrow">{eyebrow}</span><span className="step-forward-title">{title}</span><span className="step-forward-label">{label}</span></span>
    <span className="step-forward-icon" aria-hidden="true"><ArrowRight size={20} strokeWidth={1.4} /></span>
  </Link>
}
