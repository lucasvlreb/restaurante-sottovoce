import { Reveal, PageIntro, ImageReveal } from '../components/Primitives.jsx'
import { photos } from '../data/site.js'

export function ExperiencePage() {
  return <div className="page-shell experience-page"><PageIntro eyebrow="A tavola, insieme" title={<>O ambiente também<br /><em>faz parte da receita.</em></>} copy="Luz baixa, madeira, pedra e o espaço necessário para que a noite encontre seu próprio ritmo." />
    <div className="experience-grid"><Reveal className="experience-caption"><p className="eyebrow">Una casa aperta</p><h2>Intimista sem<br /><em>ser distante.</em></h2><p>Um salão para encontros demorados, uma mesa menor para duas pessoas e um canto perto da cozinha para quem gosta de acompanhar o movimento.</p><p className="experience-caption-note">Luz baixa. Conversas longas. A casa no seu ritmo.</p></Reveal><div className="experience-photo-pair" aria-label="O salão e a mesa do Sottovoce"><ImageReveal src={photos.room} alt="Salão acolhedor do restaurante, com mesas preparadas para o jantar" className="experience-large" loading="eager" fetchPriority="high" reveal={false} /><ImageReveal src={photos.wine} alt="Vinho servido à mesa em um ambiente à luz de velas" className="experience-small" loading="eager" reveal={false} /></div></div>
    <section className="experience-bottom"><p>Buon cibo. Buona compagnia.<br /><em>E tutto il tempo del mondo.</em></p><span>O prazer está nos detalhes.</span></section>
  </div>
}
