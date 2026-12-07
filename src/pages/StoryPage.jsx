import { Reveal, PageIntro, ImageReveal, StepForward } from '../components/Primitives.jsx'
import { photos } from '../data/site.js'

export function StoryPage() {
  return <div className="page-shell"><PageIntro eyebrow="La nostra storia" title={<>Uma mesa.<br /><em>Muitas histórias.</em></>} copy="O Sottovoce nasceu do desejo de trazer para São Paulo o calor das mesas italianas — onde a comida reúne, e ninguém tem pressa de partir." />
    <ImageReveal src={photos.chef} alt="Preparação cuidadosa na cozinha do Sottovoce" className="story-banner" loading="eager" fetchPriority="high" reveal={false} />
    <section className="story-columns section-pad"><Reveal><p className="eyebrow">Da dove veniamo</p><h2>Tradição que<br />se deixa <em>transformar.</em></h2></Reveal><Reveal className="story-body" delay={.1}><p>Algumas lembranças começam antes da primeira garfada: o cheiro de pão quente, o azeite na mesa, alguém pedindo para ficar mais um pouco. Foi dessas memórias que nasceu o Sottovoce.</p><p>Nossa cozinha olha para a Itália com curiosidade e respeito. Trabalha com pequenos produtores, ingredientes de estação e técnicas aprendidas com o tempo — sem deixar de ouvir o que a nossa terra tem a oferecer.</p><p>Cada prato é preparado aqui, todos os dias. O cardápio acompanha as estações, mas conserva uma certeza: a hospitalidade é o ingrediente que nunca muda.</p></Reveal></section>
    <section className="story-quote"><p>“A mesa é o lugar onde a vida<br /><em>acontece sem ensaio.</em>”</p><span>Una filosofia di casa</span></section>
    <StepForward eyebrow="02 · Dalla cucina" title="Agora, conheça o que chega à mesa." to="/cardapio" label="Ver o cardápio" />
  </div>
}
