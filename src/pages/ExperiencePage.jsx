import { Reveal, PageIntro, ImageReveal, StepForward } from '../components/Primitives.jsx'
import { photos } from '../data/site.js'
import ScrollStack, { ScrollStackItem } from '../components/ui/scroll-stack.tsx'
import ThreeDMarquee from '../components/ui/three-d-marquee.tsx'

export function ExperiencePage() {
  return <div className="page-shell experience-page"><PageIntro eyebrow="A tavola, insieme" title={<>O ambiente também<br /><em>faz parte da receita.</em></>} copy="Luz baixa, madeira, pedra e o espaço necessário para que a noite encontre seu próprio ritmo." />
    <div className="experience-grid"><Reveal className="experience-caption"><p className="eyebrow">Una casa aperta</p><h2>Intimista sem<br /><em>ser distante.</em></h2><p>Um salão para encontros demorados, uma mesa menor para duas pessoas e um canto perto da cozinha para quem gosta de acompanhar o movimento.</p><p className="experience-caption-note">Luz baixa. Conversas longas. A casa no seu ritmo.</p></Reveal><div className="experience-photo-pair" aria-label="O salão e a mesa do Sottovoce"><ImageReveal src={photos.room} alt="Salão acolhedor do restaurante, com mesas preparadas para o jantar" className="experience-large" loading="eager" fetchPriority="high" reveal={false} /><ImageReveal src={photos.wine} alt="Vinho servido à mesa em um ambiente à luz de velas" className="experience-small" loading="eager" reveal={false} /></div></div>
    <section className="experience-moments">
      <p className="eyebrow">Piccoli momenti</p>
      <h2>O prazer mora<br /><em>nos detalhes.</em></h2>
      <ScrollStack className="experience-stack" useWindowScroll smoothScroll={false} snap={false} itemDistance={100} itemStackDistance={32} stackPosition="16%" itemScale={0.035} baseScale={0.94} dimAmount={0.12} blurAmount={0}>
        <ScrollStackItem itemClassName="experience-stack-card experience-stack-card--one"><span>01 · La cucina</span><h3>Feito aqui,<br />todos os dias.</h3><p>Massas abertas à mão, molhos de longa cocção e ingredientes escolhidos com atenção.</p></ScrollStackItem>
        <ScrollStackItem itemClassName="experience-stack-card experience-stack-card--two"><span>02 · La tavola</span><h3>Uma mesa<br />sem pressa.</h3><p>Um ambiente acolhedor para conversas que merecem durar mais que o jantar.</p></ScrollStackItem>
        <ScrollStackItem itemClassName="experience-stack-card experience-stack-card--three"><span>03 · Il tempo</span><h3>O tempo certo<br />para aproveitar.</h3><p>Do primeiro aperitivo ao último café, cada detalhe encontra seu próprio ritmo.</p></ScrollStackItem>
      </ScrollStack>
    </section>
    <section className="experience-gallery"><div className="experience-gallery-heading"><p className="eyebrow">La nostra casa</p><h2>Um pouco do<br /><em>nosso universo.</em></h2></div><ThreeDMarquee images={[photos.hero, photos.pasta, photos.table, photos.room, photos.chef, photos.plate, photos.wine, photos.pasta, photos.table, photos.plate, photos.room, photos.hero]} altPrefix="Sottovoce" /></section>
    <section className="experience-bottom"><p>Buon cibo. Buona compagnia.<br /><em>E tutto il tempo del mondo.</em></p><span>O prazer está nos detalhes.</span></section>
    <StepForward eyebrow="04 · La vostra tavola" title="A próxima parte dessa história pode ser à sua mesa." to="/reservas" label="Escolher uma mesa" />
  </div>
}
