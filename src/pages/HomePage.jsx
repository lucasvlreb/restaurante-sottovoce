import { Link, useNavigate } from 'react-router-dom'
import { Reveal, TextLink } from '../components/Primitives.jsx'
import { photos } from '../data/site.js'
import ScrollExpand from '../components/animations/ScrollExpand.jsx'
import SplitText from '../components/animations/SplitText.jsx'
import BlurText from '../components/animations/BlurText.jsx'
import Magnet from '../components/ui/magnet.tsx'
import CircularText from '../components/ui/circular-text.tsx'
import { InteractiveHoverButton } from '../components/ui/interactive-hover-button.tsx'
import ScrollReveal from '../components/ui/scroll-reveal.tsx'

export function HomePage() {
  const navigate = useNavigate()
  return <>
    <ScrollExpand
      className="hero-scroll-expand"
      src={photos.hero}
      alt="Uma mesa italiana preparada para o jantar"
      title={<SplitText tag="h1" text="Sottovoce" effect="rise" splitType="chars" delay={55} duration={1.15} trigger="load" staggerFrom="center" mask />}
      scrollHint="Role para descobrir"
      startWidth={62}
      startHeight={66}
      startRadius={3}
      mediaZoom={1.28}
      scrollDistance={0.7}
      holdDistance={0.15}
      overlayScrim={0.42}
      useWindowScroll
    >
      <div className="hero-overlay-content">
        <p className="hero-kicker">Ristorante · Cucina italiana · São Paulo</p>
        <p className="hero-tagline">A Itália, em voz baixa.</p>
        <Magnet padding={80} magnetStrength={3.4} maxOffset={10} wrapperClassName="hero-magnet">
          <Link className="hero-link" to="/sobre">Conheça nossa história <span aria-hidden="true">↗</span></Link>
        </Magnet>
      </div>
    </ScrollExpand>
    <section className="manifesto section-pad" id="manifesto"><Reveal className="manifesto-copy"><p className="eyebrow">Il nostro modo di essere</p><h2>Um lugar para<br />ficar <em>mais um pouco.</em></h2><BlurText className="manifesto-description" text="À mesa, o tempo encontra outro ritmo. A massa é feita aqui, o vinho é escolhido com cuidado e cada conversa merece espaço." effect="focus" animateBy="words" delay={65} stepDuration={.38} trigger="view" /><TextLink to="/sobre">Conheça nossa história</TextLink><span className="section-next-note">01 — Primeiro, nossa história</span></Reveal><Reveal className="manifesto-photo" delay={.12}><img src={photos.table} alt="Mesa posta para um jantar intimista" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={event => { const image = event.currentTarget; if (!image.dataset.retry) { image.dataset.retry = "1"; const retryUrl = new URL(image.src); retryUrl.searchParams.set("fm", "jpg"); retryUrl.searchParams.set("q", "72"); retryUrl.searchParams.set("retry", "1"); image.src = retryUrl.toString(); } else { image.onerror = null; image.src = "/images/photo-fallback.svg"; } }} /><span>Una cena, un ricordo</span></Reveal></section>
    <section className="home-menu"><div className="home-menu-copy"><p className="eyebrow">Dalla nostra cucina</p><h2>Feito à mão.<br /><em>Servido com calma.</em></h2><p>Ingredientes de estação e receitas que carregam o afeto de quem as prepara.</p><InteractiveHoverButton className="home-menu-cta" onClick={() => navigate("/cardapio")}>Explore o cardápio</InteractiveHoverButton><span className="section-next-note section-next-note--dark">02 — Depois, descubra os sabores</span></div><div className="home-menu-image"><div className="home-menu-image-wrap"><img src={photos.pasta} alt="Massa italiana preparada artesanalmente" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={event => { const image = event.currentTarget; if (!image.dataset.retry) { image.dataset.retry = "1"; const retryUrl = new URL(image.src); retryUrl.searchParams.set("fm", "jpg"); retryUrl.searchParams.set("q", "72"); retryUrl.searchParams.set("retry", "1"); image.src = retryUrl.toString(); } else { image.onerror = null; image.src = "/images/photo-fallback.svg"; } }} /><CircularText text="FATTO A MANO · OGNI GIORNO · " size={142} fontSize={10} color="#eae3d5" spinDuration={38} onHover="pause" ring ringColor="rgba(234,227,213,.5)"><span className="circular-stamp-center">Sottovoce</span></CircularText></div><span>Tagliatelle · Ragù di casa</span></div></section>
    <section className="home-experience section-pad"><div className="home-experience-photo"><img src={photos.room} alt="Salão acolhedor do Sottovoce preparado para o jantar" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={event => { const image = event.currentTarget; if (!image.dataset.retry) { image.dataset.retry = "1"; const retryUrl = new URL(image.src); retryUrl.searchParams.set("fm", "jpg"); retryUrl.searchParams.set("q", "72"); retryUrl.searchParams.set("retry", "1"); image.src = retryUrl.toString(); } else { image.onerror = null; image.src = "/images/photo-fallback.svg"; } }} /></div><div className="home-experience-copy"><p className="eyebrow">03 · L’esperienza</p><h2>A noite também<br />tem seu <em>cenário.</em></h2><p>Luz baixa, uma mesa preparada com cuidado e tempo para aproveitar cada conversa.</p><Link className="text-link" to="/experiencia">Conheça nosso ambiente <span aria-hidden="true">↗</span></Link></div></section>
    <section className="home-reserve section-pad"><Reveal><p className="eyebrow">La vostra tavola</p><ScrollReveal effect="rise" mode="enter" splitBy="words" baseRotation={0} enableBlur={false} containerClassName="home-reserve-reveal">Uma noite boa começa por uma mesa.</ScrollReveal><Magnet padding={90} magnetStrength={4} maxOffset={8} wrapperClassName="reserve-magnet"><InteractiveHoverButton onClick={() => navigate("/reservas")}>Faça sua reserva</InteractiveHoverButton></Magnet></Reveal><div className="reserve-note">Martedì — Domenica<br />Jardins, São Paulo<br /><Link className="experience-before-reserve" to="/experiencia">Conheça o ambiente antes de reservar <span aria-hidden="true">↗</span></Link></div></section>
  </>
}
