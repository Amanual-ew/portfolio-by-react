import { CV, EMAIL, FACTS, GITHUB, LINKEDIN, TELEGRAM } from '../data.js'
import SocialIcon from './SocialIcon.jsx'

const ORBIT_LABELS = ['React', 'Node.js', '.NET', 'TypeScript', 'PostgreSQL']

export default function Hero() {
  return (
    <section className="hero-shell" id="top">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow hero-glow-one" aria-hidden="true" />
      <div className="hero-glow hero-glow-two" aria-hidden="true" />
      <div className="wrap hero">
        <div className="hero-text">
          <div className="eyebrow"><span className="eyebrow-line" /> SOFTWARE ENGINEER · ADDIS ABABA, ET</div>
          <p className="status"><span className="status-dot" /> Open to opportunities</p>
          <h1>
            Building digital
            <span className="headline-accent"> experiences</span>
            <span className="headline-outline"> that matter.</span>
          </h1>
          <p className="role">Full-stack developer <span>—</span> turning ideas into useful software.</p>
          <p className="lead">
            I design and build modern web applications with thoughtful interfaces,
            reliable backends, and a focus on solving real-world problems.
          </p>
          <div className="btns">
            <a className="btn primary" href="#work">Explore my work <span aria-hidden="true">↗</span></a>
            <a className="btn" href={CV} download>Download résumé <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-socials" aria-label="Social profiles">
            <span className="socials-label">CONNECT</span>
            <a className="social-icon-link" href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub profile" title="GitHub"><SocialIcon name="github" /></a>
            <a className="social-icon-link" href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" title="LinkedIn"><SocialIcon name="linkedin" /></a>
            <a className="social-icon-link" href={TELEGRAM} target="_blank" rel="noreferrer" aria-label="Telegram" title="Telegram"><SocialIcon name="telegram" /></a>
            <a className="social-icon-link" href={`mailto:${EMAIL}`} aria-label="Send email" title="Email"><SocialIcon name="mail" /></a>
            <span className="social-divider" />
            <span className="hero-location">Based in Ethiopia</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-cross cross-one">+</div>
          <div className="visual-cross cross-two">✳</div>
          <div className="portrait-frame">
            <div className="portrait-topline"><span>AVAILABLE FOR WORK</span><span>09°01' N / 38°45' E</span></div>
            <img src="/profile.webp" alt="Portrait of Amanual Ewunetu" width="552" height="1359" fetchPriority="high" />
            <div className="portrait-caption"><span>AM</span><span>Engineer / Creator</span><span>2026</span></div>
          </div>
          <div className="floating-card code-card">
            <span className="code-card-dot" />
            <span>const mindset =</span>
            <strong>'build with purpose';</strong>
          </div>
          <div className="floating-card stack-card">
            <span className="stack-card-label">MY EVERYDAY STACK</span>
            <div className="orbit-tags">{ORBIT_LABELS.map((item) => <span key={item}>{item}</span>)}</div>
          </div>
          <span className="visual-index">01 / 04</span>
        </div>
      </div>
      <div className="wrap facts-wrap">
        <div className="facts-heading">A LITTLE ABOUT MY JOURNEY</div>
        <dl className="facts">
          {FACTS.map(([label, value], index) => (
            <div key={label} style={{ '--item-index': index }}>
              <dt>{label}</dt><dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="ticker" aria-label="Technologies">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <div className="ticker-group" key={copy} aria-hidden={copy === 1}>
              {['FULL-STACK DEVELOPMENT', 'PRODUCT THINKING', 'CLEAN INTERFACES', 'SCALABLE BACKENDS', 'CONTINUOUS LEARNING'].map((item) => (
                <span key={item}>{item}<i>✳</i></span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
