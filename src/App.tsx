import { useEffect, useState } from 'react';
import Portrait from './Portrait';
import Coding from './Coding';
import { me, highlights, stack, projects, milestones, certificates, gallery, type Project } from './data';

const nav = ['home', 'about', 'coding', 'skills', 'projects', 'journey', 'certificates', 'gallery', 'contact'];
const ext = { target: '_blank', rel: 'noreferrer' };

const Head = ({ no, label, children, sub }: { no: string; label: string; children: React.ReactNode; sub?: string }) => (
  <header className="head reveal"><span className="kicker">{no} / {label}</span><h2>{children}</h2>{sub && <p>{sub}</p>}</header>
);

const Card = ({ p, i }: { p: Project; i: number }) => (
  <article className="card project">
    <div className="bar"><i /><i /><i /><span>{p.file}</span></div>
    <div className="project-body">
      <div>
        <span className="kicker">BUILD // {String(i + 1).padStart(2, '0')}</span>
        <h3>{p.title}</h3>
        <p>{p.text}</p>
        <div className="chips">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
        {p.live && <a className="btn" href={p.live} {...ext}>Live Demo ↗</a>}
      </div>
      {p.shot
        ? <img src={p.shot} alt={`${p.title} screenshot`} loading="lazy" />
        : <pre>{`import { Module } from "@core/runtime";\nconst app = new Module.Init();\napp.execute({\n  id: "0${i + 1}",\n  state: ACTIVE\n});`}</pre>}
    </div>
  </article>
);

export default function App() {
  const [dark, setDark] = useState(true);
  const [active, setActive] = useState('home');
  const [menu, setMenu] = useState(false);
  const [slide, setSlide] = useState(0);
  const [cert, setCert] = useState(0);

  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; }, [dark]);
  useEffect(() => {
    const show = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => show.observe(el));
    const spy = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    nav.forEach(id => spy.observe(document.getElementById(id)!));
    return () => { show.disconnect(); spy.disconnect(); };
  }, []);
  useEffect(() => {
    const t = setInterval(() => setCert(c => (c + 1) % certificates.length), 3500);
    return () => clearInterval(t);
  }, []);

  // signed distance from the active item, wrapping around the ends
  const offset = (i: number, at: number, n: number) => ((i - at + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);
  const step = (d: number) => setSlide((slide + d + gallery.length) % gallery.length);

  return (
    <>
      <nav>
        <a href="#home" className="brand"><b>MS</b>{me.name}</a>
        <button className="burger" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}>☰</button>
        <ul className={menu ? 'open' : ''}>
          {nav.map(n => <li key={n}><a href={`#${n}`} className={active === n ? 'on' : ''} onClick={() => setMenu(false)}>{n}</a></li>)}
        </ul>
        <button className="bulb" onClick={() => setDark(!dark)} title={`Pull for ${dark ? 'light' : 'dark'} mode`} aria-label="Toggle theme"><i /></button>
      </nav>

      <section id="home" className="hero">
        <span className="ghost-word" aria-hidden>PORTFOLIO</span>
        <span className="eyebrow">{me.name} • Mumbai</span>
        <h1>Full Stack <em>Developer</em></h1>
        <Portrait dark={dark} />
        <div className="hero-foot">
          <div>
            <p>2+ years building scalable React, Next.js, Node.js & Spring Boot applications.</p>
            <a href={`https://github.com/${me.github}`} {...ext}>GitHub</a> · <a href={me.linkedin} {...ext}>LinkedIn</a>
          </div>
          <div className="row">
            <a className="btn" href="#projects">View Projects →</a>
            <a className="btn ghost" href={me.resume} download>Resume</a>
          </div>
        </div>
      </section>

      <section id="about" className="split">
        <div className="reveal">
          <span className="kicker">01 / ABOUT ME</span>
          <h2 className="big">Turning ideas into <em>scalable digital experiences.</em></h2>
          <p>I'm {me.name}, a Full Stack Developer delivering end-to-end features for a live, high-traffic organisational platform: REST API design, role-based access control, CI/CD pipelines and CMS integrations.</p>
          <p>I also build on Zoho Creator and CRM, automate WhatsApp flows, and ship my own product.</p>
        </div>
        <div className="grid two">
          {highlights.map(h => <div className="card tile reveal" key={h.title}><span className="kicker">{h.label}</span><h3>{h.title}</h3><small>{h.text}</small></div>)}
        </div>
      </section>

      <section id="coding">
        <Head no="02" label="CODING PROFILE" sub="A live snapshot of my GitHub activity.">Code. Solve. <em>Build.</em></Head>
        <Coding />
      </section>

      <section id="skills">
        <Head no="03" label="TECHNOLOGY STACK" sub="Technologies I use to design, build and deploy.">My <em>Tech Stack.</em></Head>
        {[1, -1].map(dir => (
          <div className="marquee" key={dir} aria-hidden>
            <div className={dir < 0 ? 'back' : ''}>{[0, 1].flatMap(k => stack.flatMap(g => g.slice(1)).map(s => <span key={k + s}>{s}</span>))}</div>
          </div>
        ))}
        <div className="grid two">
          {stack.map(([group, ...items], i) => (
            <div className="card tile reveal" key={group}>
              <h3><span className="kicker">0{i + 1}</span> {group}</h3>
              <div className="chips">{items.map(t => <span key={t}>{t}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="projects">
        <Head no="04" label="FEATURED WORK" sub="Scroll to explore. The active project lifts forward while the others step back.">Things I've <em>Built.</em></Head>
        <div className="deck">
          {projects.map((p, i) => <div className="sticky" style={{ top: 110 + i * 16 }} key={p.title}><Card p={p} i={i} /></div>)}
        </div>
      </section>

      <section id="journey">
        <Head no="05" label="CAREER JOURNEY">Milestones & <em>Education.</em></Head>
        <ol className="timeline">
          {milestones.map(m => <li className="reveal" key={m.title}><span className="kicker">{m.when}</span><h3>{m.title}</h3><p>{m.text}</p></li>)}
        </ol>
      </section>

      <section id="certificates" className="split">
        <div className="reveal">
          <span className="kicker">06 / CERTIFICATIONS</span>
          <h2 className="big">Certificates <span className="outline">that Validate</span> My Journey.</h2>
          <p><em className="count">+{certificates.length}</em> certifications and credentials</p>
        </div>
        <div className="arc">
          {certificates.map((c, i) => {
            const o = (i - cert + certificates.length) % certificates.length;
            return (
              <button className="cert" key={c.title} onClick={() => setCert((i + (o ? 0 : 1)) % certificates.length)}
                style={{ zIndex: 10 - o, transform: `translate(${-o * 42}px, ${-o * 34}px) rotate(${-o * 5}deg) scale(${1 - o * 0.06})` }}>
                {c.image ? <img src={c.image} alt={c.title} /> : <><small>CERTIFICATE OF COMPLETION</small><h3>{c.title}</h3><b>{me.name}</b><small>{c.text}</small><em>{c.by}</em></>}
              </button>
            );
          })}
        </div>
      </section>

      <section id="gallery">
        <Head no="07" label="INTERACTIVE ARCHIVE" sub="Screens from the products I work on.">Work In <em>Motion.</em></Head>
        <div className="flow">
          {gallery.map((g, i) => {
            const o = offset(i, slide, gallery.length);
            return (
              <button key={g.src} onClick={() => setSlide(i)} aria-label={g.title}
                style={{ zIndex: 10 - Math.abs(o), opacity: 1 - Math.abs(o) * 0.3, transform: `translateX(calc(-50% + ${o * 45}%)) scale(${1 - Math.abs(o) * 0.16}) rotateY(${-o * 14}deg)` }}>
                <img src={g.src} alt={g.title} loading="lazy" /><span>{g.title}</span>
              </button>
            );
          })}
        </div>
        <div className="row center">
          <button className="btn ghost" onClick={() => step(-1)} aria-label="Previous">‹</button>
          <small>{slide + 1} / {gallery.length}</small>
          <button className="btn ghost" onClick={() => step(1)} aria-label="Next">›</button>
        </div>
      </section>

      <section id="contact" className="split">
        <div className="reveal">
          <span className="kicker">OPEN FOR OPPORTUNITIES</span>
          <h2 className="big">Let's Build <span className="outline">Something</span> Great.</h2>
          <p>Have an idea, project or job opportunity? My inbox is always open.</p>
        </div>
        <div className="grid reveal">
          {[['Email', me.email, `mailto:${me.email}`], ['Phone', me.phone, `tel:${me.phone}`], ['GitHub', me.github, `https://github.com/${me.github}`], ['LinkedIn', me.name, me.linkedin]].map(([l, v, h]) => (
            <a className="card contact" href={h} key={l} {...(h.startsWith('http') ? ext : {})}><span><small>{l}</small><b>{v}</b></span>↗</a>
          ))}
          <a className="btn wide" href={`mailto:${me.email}?subject=Hello Mahesh`}>Send me an email ↗</a>
        </div>
      </section>
      <footer>© {new Date().getFullYear()} {me.name} · {me.city}</footer>
    </>
  );
}
