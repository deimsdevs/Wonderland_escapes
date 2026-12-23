import { useRef, useState } from "react";
import { motion, MotionConfig, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { WHATSAPP, PHOTOS, WILD, PACKAGES, SAMPLE_PRICES } from "./data";
import { DAYS } from "./itinerary";

const wa = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1.35]);
  const lift = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  const mx = useMotionValue(0);
  const x = useSpring(useTransform(mx, [-0.5, 0.5], [25, -25]), { stiffness: 60, damping: 20 });
  return (
    <header ref={ref} className="hero" onPointerMove={(e) => mx.set(e.clientX / window.innerWidth - 0.5)}>
      <motion.img src={PHOTOS.lions.src} alt="Lion family resting in the Maasai Mara" style={{ scale, x }} />
      <motion.div className="heroText" style={{ y: lift }}>
        <motion.h1 initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}>
          Wonderland<br />Escapes Africa
        </motion.h1>
        <p><strong>Journey. Experience. Connect.</strong><br />Lions at sunrise, elephants beneath Kilimanjaro, nights under canvas. Come and feel Kenya with people who call it home.</p>
        <a className="btn" href="#plan">See safaris and prices</a>
      </motion.div>
    </header>
  );
}

function Frame({ w, i, progress, still }) {
  const z = useTransform(progress, (p) => (p * (WILD.length - 1) - i) * 1400);
  const opacity = useTransform(z, [-4200, -1400, 0, 350, 800], [0, 0.45, 1, 0.8, 0]);
  return (
    <motion.figure style={still ? {} : { z, opacity, x: i % 2 ? "7vw" : "-7vw", zIndex: WILD.length - i }}>
      <img src={w.img.src} alt={`${w.name}, ${w.place}`} />
      <figcaption><h2>{w.name}</h2><span>{w.place}</span></figcaption>
    </motion.figure>
  );
}

function FlyThrough() {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });
  return (
    <section ref={ref} className={still ? "fly still" : "fly"} aria-label="Wildlife">
      <div className="stage">
        {WILD.map((w, i) => <Frame key={w.name} w={w} i={i} progress={progress} still={still} />)}
      </div>
    </section>
  );
}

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
            {[...PACKAGES.map((p) => p.title), "Custom trip"].map((t) => <option key={t}>{t}</option>)}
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
      <Hero />
      <main>
        <FlyThrough />
        <section className="packs">
          <h2>Choose your wild</h2>
          <p className="lead">Kenyan residents, ask us for shilling rates.{SAMPLE_PRICES && " Prices shown are samples, to be confirmed."}</p>
          <div className="grid">{PACKAGES.map((p) => <Card key={p.title} p={p} onPick={pick} />)}</div>
        </section>
        <Planner trip={trip} setTrip={setTrip} />
      </main>
      <footer>
        <strong>Wonderland Escapes Africa</strong>
        <p>Journey. Experience. Connect. Safaris and tours across Kenya.</p>
        <small>Photography: {Object.values(PHOTOS).map((p) => p.by).join(" · ")} (Wikimedia Commons)</small>
      </footer>
      <a className="float" href={wa("Hello, I am dreaming of a safari. Can we chat?")} target="_blank" rel="noreferrer">Chat with us</a>
    </MotionConfig>
  );
}
