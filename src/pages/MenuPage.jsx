import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { PageIntro, ImageReveal, StepForward } from '../components/Primitives.jsx'
import { menu, photos } from '../data/site.js'
import AnimatedList from '../components/ui/animated-list.tsx'

export function MenuPage() {
  const categories = Object.keys(menu)
  const [active, setActive] = useState(categories[0])
  return <div className="page-shell menu-page"><PageIntro eyebrow="Il menu · primavera / estate" title={<>La cucina,<br /><em>secondo stagione.</em></>} copy="Pratos feitos aqui, com ingredientes escolhidos perto e receitas que atravessam gerações. O cardápio muda com o que a estação oferece." />
    <div className="menu-layout"><div className="menu-listing"><AnimatedList className="menu-category-list" items={categories.map(category => ({ title: category, description: `${menu[category].length} preparações` }))} initialSelectedIndex={0} onItemSelect={item => setActive(item.title)} selectOnHover={false} animation="slide" theme="light" frame={false} width="100%" maxHeight={320} radius={2} gap={5} accentColor="var(--bronze)" />
      <AnimatePresence mode="wait"><motion.div key={active} role="tabpanel" className="dish-list" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: .22 }}>{menu[active].map(dish => <article className="dish" key={dish.name}><div className="dish-title"><h2>{dish.name}</h2><span>{dish.price}</span></div><p>{dish.description}</p></article>)}</motion.div></AnimatePresence>
      <p className="menu-note">Pergunte à nossa equipe sobre ingredientes e restrições alimentares.</p>
    </div><div className="menu-photo"><ImageReveal src={photos.plate} alt="Prato autoral preparado na cozinha italiana" /><span>Con amore, ogni giorno</span></div></div>
    <StepForward eyebrow="03 · L’esperienza" title="O ambiente também faz parte da experiência." to="/experiencia" label="Conhecer o ambiente" />
  </div>
}
