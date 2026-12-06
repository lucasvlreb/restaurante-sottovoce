import { Link } from 'react-router-dom'
import { Reveal, TextLink } from '../components/Primitives.jsx'
import { photos } from '../data/site.js'
import ScrollExpand from '../components/animations/ScrollExpand.jsx'
import SplitText from '../components/animations/SplitText.jsx'
import BlurText from '../components/animations/BlurText.jsx'
import Magnet from '../components/animations/Magnet.jsx'

export function HomePage() {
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
          <Link className="hero-link" to="/cardapio">Descubra o cardápio <span aria-hidden="true">↗</span></Link>
        </Magnet>
      </div>
    </ScrollExpand>
    <section className="manifesto section-pad" id="manifesto"><Reveal className="manifesto-copy"><p className="eyebrow">Il nostro modo di essere</p><h2>Um lugar para<br />ficar <em>mais um pouco.</em></h2><BlurText className="manifesto-description" text="À mesa, o tempo encontra outro ritmo. A massa é feita aqui, o vinho é escolhido com cuidado e cada conversa merece espaço." effect="focus" animateBy="words" delay={65} stepDuration={.38} trigger="view" /><TextLink to="/sobre">Conheça nossa história</TextLink></Reveal><Reveal className="manifesto-photo" delay={.12}><img src={photos.table} alt="Mesa posta para um jantar intimista" loading="lazy" /><span>Una cena, un ricordo</span></Reveal></section>
    <section className="home-menu"><div className="home-menu-copy"><p className="eyebrow">Dalla nostra cucina</p><h2>Feito à mão.<br /><em>Servido com calma.</em></h2><p>Ingredientes de estação e receitas que carregam o afeto de quem as prepara.</p><TextLink to="/cardapio" dark>Explore o cardápio</TextLink></div><div className="home-menu-image"><img src={photos.pasta} alt="Massa italiana preparada artesanalmente" loading="lazy" /><span>Tagliatelle · Ragù di casa</span></div></section>
    <section className="home-reserve section-pad"><Reveal><p className="eyebrow">La vostra tavola</p><h2>Uma noite boa<br />começa por <em>uma mesa.</em></h2><Magnet padding={90} magnetStrength={4} maxOffset={8} wrapperClassName="reserve-magnet"><Link className="button-outline" to="/reservas">Faça sua reserva <span aria-hidden="true">↗</span></Link></Magnet></Reveal><div className="reserve-note">Martedì — Domenica<br />Jardins, São Paulo</div></section>
  </>
}
