import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { restaurant } from '../data/site.js'

const links = [
  ['Início', '/'], ['Nossa história', '/sobre'], ['Cardápio', '/cardapio'],
  ['Experiência', '/experiencia'], ['Contato', '/contato'],
]

export function Layout({ children }) {
  const [open, setOpen] = useState(false)
  return <>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <header className="site-header">
      <Link className="brand" to="/" onClick={() => setOpen(false)} aria-label="Sottovoce, página inicial">Sottovoce<span>cucina italiana</span></Link>
      <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Navegação principal">
        {links.map(([label, path]) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setOpen(false)}>{label}</NavLink>)}
        <Link className="nav-reserve" to="/reservas" onClick={() => setOpen(false)}>Reservar <ArrowUpRight size={14} /></Link>
      </nav>
      <button className="menu-toggle" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </header>
    <main id="conteudo">{children}</main>
    <footer className="site-footer">
      <div className="footer-top"><Link className="brand footer-brand" to="/">Sottovoce<span>cucina italiana</span></Link><p>{restaurant.tagline}</p><Link className="text-link" to="/reservas">Uma mesa espera por você <ArrowUpRight size={15} /></Link></div>
      <div className="footer-bottom"><span>© 2026 Sottovoce · Feito sem pressa</span><span>São Paulo · Brasil</span><a href="https://instagram.com/sottovoce.cucina" target="_blank" rel="noreferrer">Instagram ↗</a></div>
    </footer>
  </>
}
