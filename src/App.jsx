import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ExternalLink, Maximize2, X } from 'lucide-react'
import { PROTOTYPE_URL, decisions, journey, orderStages, readiness, studio } from './content.js'

const screen = name => `./screens/${name}.jpg`

function Screen({ name, alt, onZoom, className = '' }) {
  return (
    <button type="button" className={`screen ${className}`} onClick={() => onZoom({ name, alt })} aria-label={`Enlarge: ${alt}`}>
      <img src={screen(name)} alt={alt} />
      <span className="zoom-hint"><Maximize2 size={16} aria-hidden="true" /></span>
    </button>
  )
}

function Title({ next }) {
  return (
    <section className="slide title-slide">
      <div className="copy">
        <h1><span>A shop for your customers.</span> <span>A dashboard for your studio.</span></h1>
        <p className="lead">A walkthrough of the Bella Designs website prototype: what it does, who uses it, and what comes next.</p>
        <button type="button" className="btn primary" onClick={next}>Start the walkthrough <ArrowRight size={18} aria-hidden="true" /></button>
      </div>
      <div className="photos" aria-hidden="true">
        <img src="./images/wax-seal-invitation.jpg" alt="" />
        <img src="./images/vow-books.jpg" alt="" />
        <img src="./images/glass-tumblers.jpg" alt="" />
      </div>
    </section>
  )
}

function TwoSides({ onZoom }) {
  return (
    <section className="slide">
      <h2>One website with two sides</h2>
      <div className="pair">
        <article>
          <Screen name="home" alt="The Bella Designs shop homepage" onZoom={onZoom} />
          <h3>What your customers see</h3>
          <p>An online shop where couples browse, personalize, order, chat and follow their order.</p>
        </article>
        <article>
          <Screen name="admin-dashboard" alt="The studio dashboard overview" onZoom={onZoom} />
          <h3>What you see</h3>
          <p>A private dashboard where you manage orders, messages, products and customers.</p>
        </article>
      </div>
    </section>
  )
}

function Tour({ title, items, numbered, onZoom }) {
  const [active, setActive] = useState(0)
  const item = items[active]
  const List = numbered ? 'ol' : 'ul'
  return (
    <section className="slide">
      <h2>{title}</h2>
      <div className="tour">
        <List className="tour-list">
          {items.map((it, i) => (
            <li key={it.name}>
              <button type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
                <strong>{numbered && <span className="num">{i + 1}</span>}{it.name}</strong>
                {i === active && <span className="tour-text">{it.text}</span>}
              </button>
            </li>
          ))}
        </List>
        <Screen key={item.screen} name={item.screen} alt={`${item.name} screen`} onZoom={onZoom} className="fade" />
      </div>
    </section>
  )
}

function Chat({ onZoom }) {
  return (
    <section className="slide">
      <h2>Quick answers, with a person when it matters</h2>
      <div className="tour chat">
        <div className="steps">
          <div><h3>The assistant replies first</h3><p>It handles common questions about prices, packages, delivery and order status.</p></div>
          <div><h3>The customer can ask for a person</h3><p>One tap on “Talk to a person” pauses the assistant and flags the chat for you.</p></div>
          <div><h3>You take over in the same chat</h3><p>The whole conversation is there, so nobody has to repeat themselves.</p></div>
          <p className="note">Custom requests always stay subject to your approval.</p>
        </div>
        <Screen name="chat" alt="Chat window open on the shop homepage" onZoom={onZoom} />
      </div>
    </section>
  )
}

function OrderLife() {
  const [stage, setStage] = useState(0)
  const s = orderStages[stage]
  return (
    <section className="slide">
      <h2>Follow one order from start to finish</h2>
      <p className="lead">Choose a stage. Each time you update an order, the customer’s page changes too.</p>
      <ol className="stages">
        {orderStages.map((o, i) => (
          <li key={o.name} className={i <= stage ? 'done' : ''}>
            <button type="button" aria-pressed={i === stage} onClick={() => setStage(i)}>
              <span className="dot">{i < stage ? <Check size={18} aria-hidden="true" /> : i + 1}</span>
              {o.name}
            </button>
          </li>
        ))}
      </ol>
      <div className="sides" aria-live="polite">
        <div className="side studio-side"><h3>In your studio</h3><p>{s.studio}</p></div>
        <div className="side customer-side"><h3>The customer reads</h3><p>“{s.customer}”</p></div>
      </div>
    </section>
  )
}

function Phone({ onZoom }) {
  return (
    <section className="slide phone-slide">
      <div className="copy">
        <h2>Made for phones too</h2>
        <p className="lead">The same shop rearranges itself for a small screen. Search, cart and chat stay within easy reach.</p>
        <p className="lead">Customers open it from a link, such as your Facebook or Instagram page. There is no app to install.</p>
      </div>
      <div className="phones">
        <Screen name="m-home" alt="Homepage on a phone" onZoom={onZoom} className="phone" />
        <Screen name="m-shop" alt="Product list on a phone" onZoom={onZoom} className="phone" />
      </div>
    </section>
  )
}

function Readiness() {
  return (
    <section className="slide">
      <h2>What is ready, and what comes next</h2>
      <p className="lead">This is a working preview. You can click through it, but it does not take real orders or payments yet.</p>
      <div className="sides">
        <div className="side customer-side">
          <h3>You can try today</h3>
          <ul className="plain">{readiness.now.map(t => <li key={t}><Check size={20} aria-hidden="true" />{t}</li>)}</ul>
        </div>
        <div className="side">
          <h3>We build for launch</h3>
          <ul className="plain">{readiness.launch.map(t => <li key={t}><ArrowRight size={20} aria-hidden="true" />{t}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}

function Decide() {
  return (
    <section className="slide">
      <h2>What we need from you to move forward</h2>
      <dl className="decisions">
        {decisions.map(d => <div key={d.title}><dt>{d.title}</dt><dd>{d.text}</dd></div>)}
      </dl>
      <div className="closing">
        <p>Try it yourself, then tell us what you would change.</p>
        <a className="btn primary" href={PROTOTYPE_URL} target="_blank" rel="noreferrer">Open the prototype <ExternalLink size={18} aria-hidden="true" /></a>
      </div>
    </section>
  )
}

const slides = [
  { name: 'Welcome', view: p => <Title {...p} /> },
  { name: 'Overview', view: p => <TwoSides {...p} /> },
  { name: 'Customer', view: p => <Tour key="journey" title="How a customer orders" items={journey} numbered {...p} /> },
  { name: 'Chat', view: p => <Chat {...p} /> },
  { name: 'Studio', view: p => <Tour key="studio" title="How you run the studio" items={studio} {...p} /> },
  { name: 'Order', view: () => <OrderLife /> },
  { name: 'Phone', view: p => <Phone {...p} /> },
  { name: 'Status', view: () => <Readiness /> },
  { name: 'Next steps', view: () => <Decide /> },
]

const clamp = n => Math.min(slides.length - 1, Math.max(0, n))
const fromHash = () => clamp((parseInt(window.location.hash.slice(1), 10) || 1) - 1)

export default function App() {
  const [index, setIndex] = useState(fromHash)
  const [zoom, setZoom] = useState(null)
  const dialog = useRef(null)
  const main = useRef(null)

  const next = useCallback(() => setIndex(i => clamp(i + 1)), [])
  const back = useCallback(() => setIndex(i => clamp(i - 1)), [])

  useEffect(() => {
    window.history.replaceState(null, '', `#${index + 1}`)
    main.current.scrollTop = 0
  }, [index])

  useEffect(() => {
    const onHash = () => setIndex(fromHash())
    const onKey = e => {
      if (dialog.current?.open || e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); next() }
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); back() }
    }
    window.addEventListener('hashchange', onHash)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('hashchange', onHash)
      window.removeEventListener('keydown', onKey)
    }
  }, [next, back])

  useEffect(() => { if (zoom) dialog.current.showModal() }, [zoom])

  return (
    <div className="deck">
      <header>
        <img className="logo" src="./images/logo.png" alt="Bella Designs" />
        <nav aria-label="Slides">
          {slides.map((s, i) => (
            <button type="button" key={s.name} aria-current={i === index ? 'step' : undefined} onClick={() => setIndex(i)}>{s.name}</button>
          ))}
        </nav>
      </header>
      <main ref={main}>{slides[index].view({ next, onZoom: setZoom })}</main>
      <footer>
        <button type="button" className="btn" onClick={back} disabled={index === 0}><ArrowLeft size={18} aria-hidden="true" /> Back</button>
        <span>{index + 1} of {slides.length}</span>
        <button type="button" className="btn" onClick={next} disabled={index === slides.length - 1}>Next <ArrowRight size={18} aria-hidden="true" /></button>
      </footer>
      <dialog ref={dialog} aria-label={zoom?.alt} onClose={() => setZoom(null)} onClick={() => dialog.current.close()}>
        {zoom && <img src={screen(zoom.name)} alt={zoom.alt} />}
        <button type="button" className="close" aria-label="Close"><X size={22} aria-hidden="true" /></button>
      </dialog>
    </div>
  )
}
