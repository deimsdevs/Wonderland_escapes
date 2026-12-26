import { useEffect, useRef, useState } from "react";
import { motion, MotionConfig, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { WHATSAPP, PHOTOS, WILD, PACKAGES, SAMPLE_PRICES } from "./data";
import { DAYS } from "./itinerary";
import { ABOUT, PARKS, TOURS, PROMISES } from "./content";

const wa = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

const SCENES = [
  ["elephant", "Walk among giants"],
  ["lions", "Sit with the pride"],
  ["giraffes", "Slow down with giraffes"],
  ["maasai", "Gather by the fire"],
];

function Hero() {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setN((n + 1) % SCENES.length), 6000);
    return () => clearTimeout(t);
  }, [n]);
  return (
    <header id="top" ref={ref} className="hero">
      <motion.div className="scenes" style={{ y }}>
        {SCENES.map(([f], i) => <img key={f} src={`./photos/${f}.jpg`} alt="" className={i === n ? "on" : ""} />)}
      </motion.div>
      <div className="heroText">
        <h1>Wonderland <span>Escapes Africa</span></h1>
        <p>Kenyan safaris shaped around you. Journey, experience and connect.</p>
        <a className="btn" href="#plan">Plan my safari</a>
      </div>
      <div className="picker">
        {SCENES.map(([f, label], i) => (
          <button key={f} aria-pressed={i === n} onClick={() => setN(i)}>{label}</button>
        ))}
      </div>
    </header>
  );
}

function Parks() {
  const imgs = ["lions", "elephant", "friends", "giraffes", "giraffes", "maasai"];
  const [n, setN] = useState(0);
  return (
    <section className="parks" id="parks">
      <h2>Where the wild lives</h2>
      <ul>
        {PARKS.map(([t, d], i) => (
          <li key={t} className={i === n ? "on" : ""}>
            <button aria-expanded={i === n} onPointerEnter={() => setN(i)} onClick={() => setN(i)}>{t}</button>
            <p>{d}</p>
          </li>
        ))}
      </ul>
      <img src={`./photos/${imgs[n]}.jpg`} alt="" />
    </section>
  );
}

const MOMENTS = [
  ["giraffes", "Tender moments", "The quiet scenes you will talk about most."],
  ["lions", "Close, and respectful", "Watch from the vehicle while the wild goes about its day."],
  ["friends", "Better together", "Bring your people. The back seat is where the stories start."],
  ["maasai", "Fire and rhythm", "Ask us about a visit hosted by a Maasai community."],
];

function Moment({ file, title, text }) {
  const [missing, setMissing] = useState(false);
  if (missing) return null;
  return (
    <Rise className="moment">
      <img src={`./photos/${file}.jpg`} alt={title} loading="lazy" onError={() => setMissing(true)} />
      <div><h3>{title}</h3><p>{text}</p></div>
    </Rise>
  );
}

const FAQ = [
  ["When is the best time to visit?", "Kenya rewards all year. The Migration is usually in the Mara from July to October, and the long rains usually fall from March to May."],
  ["What should I pack?", "Neutral layers, a warm top for early drives, sun protection, a hat and binoculars."],
  ["Do I need travel papers?", "Most international visitors need a Kenya electronic travel authorisation (eTA). Check the official rules before you book."],
  ["How do I book?", "Send us your dates on WhatsApp. We confirm the plan and price with you before anything is paid."],
];

function Menu() {
  const [open, setOpen] = useState(false);
  return (
    <nav className={open ? "open" : ""}>
      <a href="#top"><img src="./favicon.svg" alt="Home" /></a>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      <div onClick={() => setOpen(false)}>
        <a href="#safaris">Safaris</a><a href="#moments">Moments</a><a href="#parks">Parks</a><a href="#trips">Day trips</a><a href="#plan">Contact</a>
      </div>
    </nav>
  );
}

function WildStrip() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const x = useTransform(scrollYProgress, [0, 1], ["0vw", `-${(WILD.length - 1) * 80}vw`]);
  return (
    <section ref={ref} className="wild" aria-label="Wildlife">
      <div className="pin">
        <motion.div className="track" style={{ x }}>
          {WILD.map((w) => (
            <figure key={w.name}>
              <img src={w.img.src} alt={`${w.name}, ${w.place}`} loading="lazy" />
              <figcaption><h2>{w.name}</h2><span>{w.place}</span></figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const Rise = ({ children, ...p }) => (
  <motion.div {...p} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
    {children}
  </motion.div>
);

function Card({ p, onPick }) {
  const rx = useSpring(0), ry = useSpring(0);
  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 8);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
  };
  return (
    <motion.article className="card" style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={move} onPointerLeave={() => { rx.set(0); ry.set(0); }}>
      <img src={p.img.src} alt="" loading="lazy" />
      <div>
        <small>{p.days}</small>
        <h3>{p.title}</h3>
        <p>{p.text}</p>
        <p className="price">From <b>US${p.pps}</b> per person sharing</p>
        <dl>
          <dt>Two sharing</dt><dd>US${(p.pps * 2).toLocaleString()}</dd>
          <dt>Solo traveller</dt><dd>US${(p.pps + p.single).toLocaleString()}</dd>
        </dl>
        <ul>{p.includes.map((i) => <li key={i}>{i}</li>)}</ul>
        <details>
          <summary>See your days</summary>
          <ol>{DAYS[p.title]?.map((d) => <li key={d}>{d}</li>)}</ol>
        </details>
        <p className="fine">Not included: park fees, drinks, tips, flights and insurance.</p>
        <button className="btn" onClick={() => onPick(p.title)}>Reserve my spot</button>
      </div>
    </motion.article>
  );
}

function Planner({ trip, setTrip }) {
  const [f, setF] = useState({ name: "", date: "", people: "2", from: "Kenya", notes: "" });
  const field = (key, label, props) => (
    <label>{label}<input value={f[key]} onChange={(e) => setF({ ...f, [key]: e.target.value })} {...props} /></label>
  );
  const message = `Hello Wonderland Escapes Africa. I would love to plan this safari.
Trip: ${trip}
Name: ${f.name}
Travel date: ${f.date || "flexible"}
Travellers: ${f.people}
Travelling from: ${f.from}
Notes: ${f.notes || "none"}`;
  return (
    <section id="plan" className="plan">
      <h2>Let’s plan it together</h2>
      <p className="lead">Tell us who’s coming and when. We’ll chat on WhatsApp and shape the days around you.</p>
      <div className="form">
        <label>Trip
          <select value={trip} onChange={(e) => setTrip(e.target.value)}>
            {[...PACKAGES.map((p) => p.title), ...TOURS.map((t) => t[0]), "Custom trip"].map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        {field("name", "Your name")}
        {field("date", "Travel date", { type: "date" })}
        {field("people", "Travellers", { type: "number", min: 1 })}
        {field("from", "Travelling from")}
        {field("notes", "Anything else?")}
        <a className="btn" href={wa(message)} target="_blank" rel="noreferrer">Start the conversation</a>
      </div>
    </section>
  );
}

export default function App() {
  const [trip, setTrip] = useState(PACKAGES[0].title);
  const { scrollYProgress } = useScroll();
  const pick = (t) => { setTrip(t); document.getElementById("plan").scrollIntoView({ behavior: "smooth" }); };
  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      <motion.div className="curtain" aria-hidden="true" initial={{ y: 0 }} animate={{ y: "-100%" }}
        transition={{ delay: 1, duration: 0.9, ease: [0.76, 0, 0.24, 1] }}>
        <img src="./favicon.svg" alt="" />Karibu
      </motion.div>
      <Menu />
      <Hero />
      <main>
        <section className="about">
          <Rise><h2>Kenya safari holidays, made personal</h2>{ABOUT.map((t) => <p key={t} className="lead">{t}</p>)}</Rise>
          <div className="tiles">{PROMISES.map(([t, d]) => <Rise key={t}><h3>{t}</h3><p>{d}</p></Rise>)}</div>
        </section>
        <WildStrip />
        <section className="about" id="moments">
          <h2>Moments worth travelling for</h2>
          <div className="moments">{MOMENTS.map(([f, t, d]) => <Moment key={f} file={f} title={t} text={d} />)}</div>
        </section>
        <section className="packs" id="safaris">
          <h2>Choose your wild</h2>
          <p className="lead">Kenyan residents, ask us for shilling rates.{SAMPLE_PRICES && " Prices shown are samples, to be confirmed."}</p>
          <div className="grid">{PACKAGES.map((p) => <Card key={p.title} p={p} onPick={pick} />)}</div>
        </section>
        <Parks />
        <section className="packs" id="trips">
          <h2>Short escapes and special moments</h2>
          <div className="tiles">{TOURS.map(([t, days, d]) => (
            <Rise key={t}><small>{days}</small><h3>{t}</h3><p>{d}</p>
              <button className="btn" onClick={() => pick(t)}>Tell me more</button></Rise>
          ))}</div>
        </section>
        <section className="about">
          <h2>Good to know</h2>
          {FAQ.map(([q, r]) => <details key={q}><summary>{q}</summary><p>{r}</p></details>)}
        </section>
        <blockquote>Arrive curious. Leave with stories you will be telling for years.</blockquote>
        <Planner trip={trip} setTrip={setTrip} />
      </main>
      <footer>
        <strong>Wonderland Escapes Africa</strong>
        <p>Journey. Experience. Connect. Safaris and tours across Kenya.</p>
        <a href={wa("Hello, I have a question.")}>WhatsApp: +{WHATSAPP}</a>
        <small>Photography: {Object.values(PHOTOS).map((p) => p.by).join(" · ")} (Wikimedia Commons)</small>
      </footer>
      <a className="float" href={wa("Hello, I am dreaming of a safari. Can we chat?")} target="_blank" rel="noreferrer">Chat with us</a>
    </MotionConfig>
  );
}
