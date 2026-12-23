import { useRef, useState } from "react";
import { motion, MotionConfig, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { WHATSAPP, PHOTOS, WILD, PACKAGES } from "./data";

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
        <p>Journey, experience and connect. Discover Kenya through safaris, Maasai Mara adventures, stays and tour arrangements.</p>
        <a className="btn" href="#plan">Plan my safari</a>
      </motion.div>
    </header>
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

function Card({ p, onPick }) {
  const rx = useSpring(0), ry = useSpring(0);
  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 14);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14);
  };
  return (
    <motion.article className="card" style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={move} onPointerLeave={() => { rx.set(0); ry.set(0); }}>
      <img src={p.img.src} alt="" loading="lazy" />
      <div>
        <h3>{p.title}</h3>
        <p>{p.days}. {p.text}</p>
        <button className="btn" onClick={() => onPick(p.title)}>Ask for a quote</button>
      </div>
    </motion.article>
  );
}

function Planner({ trip, setTrip }) {
  const [f, setF] = useState({ name: "", date: "", people: "2", from: "Kenya", notes: "" });
  const field = (key, label, props) => (
    <label>{label}<input value={f[key]} onChange={(e) => setF({ ...f, [key]: e.target.value })} {...props} /></label>
  );
  const message = `Hello Wonderland Escapes Africa. I would like a quote.
Trip: ${trip}
Name: ${f.name}
Travel date: ${f.date || "flexible"}
Travellers: ${f.people}
Travelling from: ${f.from}
Notes: ${f.notes || "none"}`;
  return (
    <section id="plan" className="plan">
      <h2>Tell us your trip. We reply on WhatsApp.</h2>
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
        <a className="btn" href={wa(message)} target="_blank" rel="noreferrer">Send on WhatsApp</a>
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
      <Hero />
      <main>
        <WildStrip />
        <section className="packs">
          <h2>Choose your escape</h2>
          <div className="grid">{PACKAGES.map((p) => <Card key={p.title} p={p} onPick={pick} />)}</div>
        </section>
        <Planner trip={trip} setTrip={setTrip} />
      </main>
      <footer>
        <p>Photos from Wikimedia Commons:</p>
        {Object.values(PHOTOS).map((p) => <a key={p.page} href={p.page}>{p.by}</a>)}
      </footer>
      <a className="float" href={wa("Hello, I have a safari enquiry.")} target="_blank" rel="noreferrer">WhatsApp us</a>
    </MotionConfig>
  );
}
