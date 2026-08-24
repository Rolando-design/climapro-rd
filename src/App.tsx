import { FormEvent, useEffect, useRef, useState } from 'react'
import { faqs, services } from './data'
import { Icon } from './Icon'

const navLinks = [['Servicios', '#servicios'], ['Proceso', '#proceso'], ['Preguntas', '#preguntas']] as const

function Header() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    if (open) firstLinkRef.current?.focus()
  }, [open])

  function close(returnFocus = false) {
    setOpen(false)
    if (returnFocus) requestAnimationFrame(() => toggleRef.current?.focus())
  }

  return <header className="site-header">
    <div className="container nav-wrap">
      <a className="brand" href="#inicio" aria-label="ClimaPro RD, ir al inicio"><span className="brand-mark"><i /><i /><i /></span><span>ClimaPro <b>RD</b></span></a>
      <nav className="desktop-nav" aria-label="Navegación principal">
        {navLinks.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <a className="button button-small desktop-quote" href="#cotizacion">Solicitar cotización</a>
      <a className="mobile-quote" href="#cotizacion">Cotizar</a>
      <button ref={toggleRef} className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      <nav id="mobile-menu" className={`mobile-nav ${open ? 'is-open' : ''}`} aria-label="Navegación móvil" hidden={!open} onKeyDown={(e) => { if (e.key === 'Escape') close(true) }}>
        {navLinks.map(([label, href], index) => <a ref={index === 0 ? firstLinkRef : undefined} key={href} href={href} onClick={() => close()}>{label}</a>)}
        <a className="button" href="#cotizacion" onClick={() => close()}>Solicitar cotización</a>
      </nav>
    </div>
  </header>
}

function ClimateVisual() {
  return <div className="climate-visual" aria-label="Ilustración conceptual de un sistema de climatización" role="img">
    <div className="blueprint-lines" aria-hidden="true" />
    <div className="temp-dial" aria-hidden="true"><span>22°</span><small>CONFORT</small></div>
    <div className="ac-unit" aria-hidden="true">
      <div className="unit-top"><span>CLIMAPRO</span><i /></div>
      <div className="unit-vent"><i /><i /><i /><i /><i /></div>
      <div className="air-flow flow-one" /><div className="air-flow flow-two" /><div className="air-flow flow-three" />
    </div>
    <div className="status-card" aria-hidden="true"><span className="status-dot" /><div><b>Sistema estable</b><small>Flujo de aire optimizado</small></div></div>
    <span className="tech-label label-a" aria-hidden="true">FLUJO 01</span><span className="tech-label label-b" aria-hidden="true">COOL / 22</span>
  </div>
}

function Hero() {
  return <section className="hero" id="inicio">
    <div className="container hero-grid">
      <div className="hero-copy">
        <p className="eyebrow"><span /> Climatización residencial y comercial</p>
        <h1>Aire acondicionado<br/><em>sin complicaciones</em></h1>
        <p className="hero-lede">Mantén tus espacios frescos y tu equipo funcionando correctamente con instalación, mantenimiento y reparación de aire acondicionado en Santo Domingo.</p>
        <div className="hero-actions"><a className="button" href="#cotizacion">Solicitar cotización <Icon name="arrow" /></a><a className="text-link" href="#servicios">Ver servicios <span>↓</span></a></div>
      </div>
      <ClimateVisual />
    </div>
  </section>
}

function Benefits() {
  const items = ['Atención residencial y comercial', 'Servicio en Santo Domingo', 'Presupuesto claro', 'Agendamiento sencillo']
  return <section className="benefits" aria-label="Beneficios del servicio conceptual"><div className="container benefits-grid">{items.map((item, i) => <div key={item}><span>0{i + 1}</span><p>{item}</p></div>)}</div></section>
}

type SelectService = (service: string) => void

function Services({ onSelect }: { onSelect: SelectService }) {
  return <section className="section services" id="servicios">
    <div className="container">
      <div className="section-intro split-intro"><div><p className="kicker">Servicios</p><h2>Atención para cada etapa<br/>de tu equipo</h2></div><p>Desde una instalación nueva hasta identificar una falla, el primer paso es entender qué necesita realmente el espacio.</p></div>
      <div className="service-layout">
        {services.map((service, index) => <article className={`service-item service-${index + 1}`} key={service.id}>
          <div className="service-icon"><Icon name={service.icon} /></div><div><h3>{service.title}</h3><span className="item-number">SERVICIO 0{index + 1}</span><p>{service.description}</p><button className="service-link" type="button" onClick={() => onSelect(service.title)}>Consultar este servicio <Icon name="arrow" /></button></div>
        </article>)}
      </div>
    </div>
  </section>
}

function Evaluation() {
  return <section className="evaluation"><div className="container evaluation-grid">
    <div className="evaluation-graphic" aria-hidden="true"><div className="scan-ring"><span>01</span></div><div className="scan-copy"><b>Evaluación inicial</b><small>Equipo · espacio · necesidad</small></div></div>
    <div className="evaluation-copy"><p className="kicker light">Antes de intervenir</p><h2>Una evaluación clara evita decisiones apresuradas.</h2><p>Entender el equipo, el espacio y las señales del problema ayuda a definir el servicio apropiado. Sin diagnósticos improvisados ni promesas exageradas.</p><ul><li><Icon name="check" />Contexto del equipo y del espacio</li><li><Icon name="check" />Necesidad explicada con claridad</li><li><Icon name="check" />Siguiente paso fácil de entender</li></ul><a className="button button-light" href="#cotizacion">Solicitar cotización</a></div>
  </div></section>
}

function Process() {
  const steps = [['Cuéntanos qué necesitas', 'Describe el equipo, el espacio y lo que estás notando.'], ['Recibe una evaluación', 'La información inicial permite orientar el tipo de atención.'], ['Agenda el servicio', 'Con el alcance claro, se coordina el momento apropiado.']]
  return <section className="section process" id="proceso"><div className="container"><div className="section-intro"><p className="kicker">Proceso</p><h2>Tres pasos. Sin vueltas.</h2></div><ol className="process-track">{steps.map(([title, copy], i) => <li key={title}><span className="step-number">{i + 1}</span><div className="step-line" /><h3>{title}</h3><p>{copy}</p></li>)}</ol></div></section>
}

function Contexts() {
  return <section className="contexts"><div className="container contexts-grid">
    <div className="context-heading"><p className="kicker">Cada espacio cuenta</p><h2>Confort en casa.<br/>Continuidad en tu negocio.</h2><p>Dos contextos distintos, una misma prioridad: comprender cómo se utiliza el espacio antes de proponer una atención.</p></div>
    <article className="context-block home-context"><Icon name="home" /><span>Residencial</span><h3>Hogares</h3><p>Habitaciones, áreas sociales y espacios familiares que necesitan una climatización cómoda y práctica.</p><a href="#cotizacion">Consultar para mi hogar <Icon name="arrow" /></a></article>
    <article className="context-block business-context"><Icon name="building" /><span>Comercial</span><h3>Negocios</h3><p>Oficinas y espacios de atención donde el confort forma parte del funcionamiento cotidiano.</p><a href="#cotizacion">Consultar para mi negocio <Icon name="arrow" /></a></article>
  </div></section>
}

type Errors = Partial<Record<'name' | 'service' | 'space' | 'message', string>>

function QuoteForm({ selectedService }: { selectedService: string }) {
  const [service, setService] = useState(selectedService)
  const [errors, setErrors] = useState<Errors>({})
  const [done, setDone] = useState(false)
  useEffect(() => { if (selectedService) setService(selectedService) }, [selectedService])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setDone(false)
    const form = new FormData(event.currentTarget)
    const next: Errors = {}
    if (!String(form.get('name') ?? '').trim()) next.name = 'Escribe tu nombre.'
    if (!String(form.get('service') ?? '')) next.service = 'Selecciona un servicio.'
    if (!String(form.get('space') ?? '')) next.space = 'Selecciona hogar o negocio.'
    if (!String(form.get('message') ?? '').trim()) next.message = 'Cuéntanos brevemente qué necesitas.'
    setErrors(next)
    if (Object.keys(next).length) { requestAnimationFrame(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()); return }
    setDone(true)
    event.currentTarget.reset()
    setService('')
  }

  return <form className="quote-form" noValidate onSubmit={submit}>
    <div className="field"><label htmlFor="name">Nombre</label><input id="name" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} placeholder="Tu nombre" onChange={() => setErrors({ ...errors, name: undefined })}/>{errors.name && <p className="field-error" id="name-error">{errors.name}</p>}</div>
    <div className="field"><label htmlFor="service">Tipo de servicio</label><select id="service" name="service" value={service} aria-invalid={!!errors.service} aria-describedby={errors.service ? 'service-error' : undefined} onChange={e => { setService(e.target.value); setErrors({ ...errors, service: undefined }) }}><option value="">Selecciona una opción</option>{services.map(s => <option key={s.id}>{s.title}</option>)}</select>{errors.service && <p className="field-error" id="service-error">{errors.service}</p>}</div>
    <fieldset className="field field-full" aria-describedby={errors.space ? 'space-error' : undefined}><legend>Tipo de espacio</legend><div className="radio-group"><label><input type="radio" name="space" value="Hogar" onChange={() => setErrors({ ...errors, space: undefined })}/><span><Icon name="home" /> Hogar</span></label><label><input type="radio" name="space" value="Negocio" onChange={() => setErrors({ ...errors, space: undefined })}/><span><Icon name="building" /> Negocio</span></label></div>{errors.space && <p className="field-error" id="space-error" role="alert">{errors.space}</p>}</fieldset>
    <div className="field field-full"><label htmlFor="message">Mensaje</label><textarea id="message" name="message" rows={4} aria-invalid={!!errors.message} aria-describedby="message-hint message-error" placeholder="Describe el equipo o lo que estás notando" onChange={() => setErrors({ ...errors, message: undefined })}/><p className="field-hint" id="message-hint">No incluyas información sensible. Este formulario no almacena datos.</p>{errors.message && <p className="field-error" id="message-error">{errors.message}</p>}</div>
    <div className="form-footer field-full"><button className="button" type="submit">Solicitar cotización <Icon name="arrow" /></button><p><Icon name="check" /> Demostración de portafolio — no se enviarán datos.</p></div>
    {done && <div className="demo-success field-full" role="status" tabIndex={-1} ref={el => el?.focus()}><Icon name="check" /><div><b>Demo completada — no se enviaron datos.</b><p>La interacción demuestra cómo terminaría el flujo de solicitud.</p></div></div>}
  </form>
}

function Quote({ selectedService, formHeadingRef }: { selectedService: string; formHeadingRef: React.RefObject<HTMLHeadingElement | null> }) {
  return <section className="section quote" id="cotizacion"><div className="container quote-grid"><div className="quote-copy"><p className="kicker">Cotización</p><h2 ref={formHeadingRef} tabIndex={-1}>Cuéntanos qué necesita tu espacio.</h2><p>Completa este breve formulario para recorrer una demostración del proceso. Ninguna información será enviada o almacenada.</p><div className="demo-note"><span>DEMO</span><p><b>Proyecto conceptual</b><br/>Este formulario existe únicamente para mostrar la experiencia de contacto.</p></div></div><QuoteForm selectedService={selectedService} /></div></section>
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  return <section className="section faq" id="preguntas"><div className="container faq-grid"><div className="section-intro"><p className="kicker">Preguntas frecuentes</p><h2>Información antes de comenzar.</h2><p>Respuestas directas sobre el alcance de esta experiencia conceptual.</p></div><div className="faq-list">{faqs.map(([q, a], i) => <div className="faq-item" key={q}><h3><button type="button" aria-expanded={open === i} aria-controls={`answer-${i}`} onClick={() => setOpen(open === i ? null : i)}><span>{q}</span><i aria-hidden="true">{open === i ? '−' : '+'}</i></button></h3><div id={`answer-${i}`} className="faq-answer" hidden={open !== i}><p>{a}</p></div></div>)}</div></div></section>
}

function FinalCTA() {
  return <section className="final-cta"><div className="container final-inner"><div><p className="kicker light">Hablemos de tu espacio</p><h2>¿Tu aire necesita atención?</h2></div><div className="final-actions"><a className="button button-light" href="#cotizacion">Solicitar cotización <Icon name="arrow" /></a><button className="whatsapp-demo" type="button" disabled title="Función no disponible en este proyecto conceptual">Consultar por WhatsApp <small>Demo no disponible</small></button></div></div></section>
}

function Footer() {
  return <footer><div className="container footer-main"><a className="brand brand-light" href="#inicio"><span className="brand-mark"><i/><i/><i/></span><span>ClimaPro <b>RD</b></span></a><div><b>Explorar</b><a href="#servicios">Servicios</a><a href="#proceso">Proceso</a><a href="#preguntas">Preguntas</a></div><div><b>Contacto</b><a href="#cotizacion">Solicitar cotización</a><span>Santo Domingo, RD <small>Área demostrativa</small></span></div></div><div className="container footer-bottom"><p>Concept project created for portfolio demonstration.</p><a href="#inicio">Volver arriba ↑</a></div></footer>
}

export default function App() {
  const [selectedService, setSelectedService] = useState('')
  const formHeadingRef = useRef<HTMLHeadingElement>(null)
  function selectService(service: string) {
    setSelectedService(service)
    document.getElementById('cotizacion')?.scrollIntoView({ behavior: 'smooth' })
    window.setTimeout(() => formHeadingRef.current?.focus(), window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 450)
  }
  return <><a className="skip-link" href="#contenido">Saltar al contenido</a><Header/><main id="contenido"><Hero/><Benefits/><Services onSelect={selectService}/><Evaluation/><Process/><Contexts/><Quote selectedService={selectedService} formHeadingRef={formHeadingRef}/><FAQ/><FinalCTA/></main><Footer/></>
}
