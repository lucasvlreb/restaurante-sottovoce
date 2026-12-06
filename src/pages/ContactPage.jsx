import { ArrowUpRight, Instagram, MapPin, Phone } from 'lucide-react'
import { PageIntro } from '../components/Primitives.jsx'
import { restaurant, photos } from '../data/site.js'

export function ContactPage() {
  return <div className="page-shell contact-page"><PageIntro eyebrow="Ci troviamo qui" title={<>Até breve,<br /><em>à nossa mesa.</em></>} copy="Estamos no coração dos Jardins. Passe para jantar, celebrar ou simplesmente aproveitar a noite." />
    <div className="contact-layout"><div className="contact-details"><section><MapPin /><div><h2>Endereço</h2><p>{restaurant.address}</p><a className="text-link" href="https://maps.google.com/?q=Rua+das+Oliveiras+118+Jardins+Sao+Paulo" target="_blank" rel="noreferrer">Ver no mapa <ArrowUpRight size={15} /></a></div></section><section><Phone /><div><h2>Telefone</h2><a href="tel:+551133331818">{restaurant.phone}</a><p>Terça a domingo, das 14h às 22h</p></div></section><section><Instagram /><div><h2>Instagram</h2><a href="https://instagram.com/sottovoce.cucina" target="_blank" rel="noreferrer">{restaurant.instagram} <ArrowUpRight size={15} /></a></div></section><section><span className="contact-mark">◷</span><div><h2>Horários</h2>{restaurant.hours.map(line => <p key={line}>{line}</p>)}</div></section></div><div className="contact-photo"><img src={photos.room} alt="Interior do Sottovoce" loading="lazy" onError={event => { event.currentTarget.onerror = null; event.currentTarget.src = "/images/photo-fallback.svg" }} /><span>Vi aspettiamo</span></div></div>
  </div>
}
