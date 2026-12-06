import { useState } from 'react'
import { ArrowUpRight, CalendarDays, Clock3, UsersRound } from 'lucide-react'
import { PageIntro } from '../components/Primitives.jsx'
import { restaurant } from '../data/site.js'
import { Button } from '../components/ui/button.tsx'

const waPhone = import.meta.env.VITE_WHATSAPP_PHONE?.replace(/\D/g, '')

export function ReservationPage() {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const message = `Olá, gostaria de solicitar uma reserva no Sottovoce.\nNome: ${data.get('name')}\nData: ${data.get('date')}\nHorário: ${data.get('time')}\nPessoas: ${data.get('guests')}\nObservações: ${data.get('notes') || 'Nenhuma'}`
    if (!waPhone) { setError('O formulário está pronto. Para encaminhar o pedido, configure o número do restaurante no arquivo .env (veja o README).'); return }
    window.open(`https://wa.me/${waPhone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
    setError('')
    setSent(true)
  }
  return <div className="page-shell reservation-page"><PageIntro eyebrow="La vostra tavola" title={<>Vamos guardar<br /><em>um lugar para você.</em></>} copy="Conte quando gostaria de vir. Seu pedido será encaminhado à nossa equipe para confirmação." />
    <div className="reservation-layout"><form className="reservation-form" onSubmit={handleSubmit}>
      <label>Seu nome<input name="name" autoComplete="name" required placeholder="Como podemos chamar você?" /></label>
      <div className="form-row"><label><span><CalendarDays size={15} /> Data</span><input type="date" name="date" required min={new Date().toISOString().slice(0, 10)} /></label><label><span><Clock3 size={15} /> Horário</span><select name="time" required defaultValue=""><option value="" disabled>Escolha</option>{['19:00','19:30','20:00','20:30','21:00','21:30','22:00'].map(t => <option key={t}>{t}</option>)}</select></label></div>
      <label><span><UsersRound size={15} /> Pessoas</span><select name="guests" defaultValue="2"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option><option>6</option><option>7+</option></select></label>
      <label>Alguma ocasião especial ou observação?<textarea name="notes" rows="3" placeholder="Opcional" /></label>
      <Button className="button-solid" type="submit">Solicitar reserva <ArrowUpRight size={15} /></Button>
      {error && <p className="form-message" role="status">{error}</p>}{sent && <p className="form-success" role="status">Pedido aberto no WhatsApp. A equipe confirmará sua reserva por lá.</p>}
      <p className="form-fine">Solicitações dependem de confirmação. Para grupos acima de 7 pessoas, fale conosco pelo telefone {restaurant.phone}.</p>
    </form><aside className="reservation-aside"><p className="eyebrow">Prima di venire</p><h2>O jantar começa<br /><em>quando você chega.</em></h2><p>Para manter a experiência tranquila, pedimos pontualidade. Se precisar mudar o horário, avise nossa equipe.</p><div className="hours-list">{restaurant.hours.map(line => <span key={line}>{line}</span>)}</div></aside></div>
  </div>
}
