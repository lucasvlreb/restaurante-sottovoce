import { AnimatePresence } from 'motion/react'
import { lazy, Suspense } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from '../components/Layout.jsx'

const HomePage = lazy(() => import('../pages/HomePage.jsx').then(module => ({ default: module.HomePage })))
const StoryPage = lazy(() => import('../pages/StoryPage.jsx').then(module => ({ default: module.StoryPage })))
const MenuPage = lazy(() => import('../pages/MenuPage.jsx').then(module => ({ default: module.MenuPage })))
const ExperiencePage = lazy(() => import('../pages/ExperiencePage.jsx').then(module => ({ default: module.ExperiencePage })))
const ReservationPage = lazy(() => import('../pages/ReservationPage.jsx').then(module => ({ default: module.ReservationPage })))
const ContactPage = lazy(() => import('../pages/ContactPage.jsx').then(module => ({ default: module.ContactPage })))

export default function App() {
  const location = useLocation()
  return <Layout><AnimatePresence mode="wait"><Suspense fallback={<div className="page-loading" role="status">Sottovoce</div>}><Routes location={location} key={location.pathname}>
    <Route path="/" element={<HomePage />} />
    <Route path="/sobre" element={<StoryPage />} />
    <Route path="/cardapio" element={<MenuPage />} />
    <Route path="/experiencia" element={<ExperiencePage />} />
    <Route path="/reservas" element={<ReservationPage />} />
    <Route path="/contato" element={<ContactPage />} />
    <Route path="*" element={<HomePage />} />
  </Routes></Suspense></AnimatePresence></Layout>
}
