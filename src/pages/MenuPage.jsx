import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { PageIntro, ImageReveal } from '../components/Primitives.jsx'
import { menu, photos } from '../data/site.js'

export function MenuPage() {
  const [active, setActive] = useState(Object.keys(menu)[0])
  return <div className="page-shell menu-page"><PageIntro eyebrow="Il menu · primavera / estate" title={<>La cucina,<br /><em>secondo stagione.</em></>} copy="Pratos feitos aqui, com ingredientes escolhidos perto e receitas que atravessam gerações. O cardápio muda com o que a estação oferece." />
    <div className="menu-layout"><div className="menu-listing"><div className="menu-tabs" role="tablist" aria-label="Categorias do cardápio">{Object.keys(menu).map(category => <button key={category} role="tab" aria-selected={active === category} className={active === category ? 'menu-tab active' : 'menu-tab'} onClick={() => setActive(category)}>{category}</button>)}</div>
      <AnimatePresence mode="wait"><motion.div key={active} role="tabpanel" className="dish-list" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: .22 }}>{menu[active].map(dish => <article className="dish" key={dish.name}><div className="dish-title"><h2>{dish.name}</h2><span>{dish.price}</span></div><p>{dish.description}</p></article>)}</motion.div></AnimatePresence>
      <p className="menu-note">Pergunte à nossa equipe sobre ingredientes e restrições alimentares.</p>
    </div><div className="menu-photo"><ImageReveal src={photos.plate} alt="Prato autoral preparado na cozinha italiana" /><span>Con amore, ogni giorno</span></div></div>
  </div>
}
