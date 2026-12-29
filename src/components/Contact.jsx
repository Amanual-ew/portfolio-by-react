import { EMAIL, GITHUB, LINKEDIN, PHONE, PHONE_DISPLAY, TELEGRAM, TELEGRAM_USERNAME } from '../data.js'
import SocialIcon from './SocialIcon.jsx'

const WA_TEXT = encodeURIComponent('Hello Amanual, I saw your portfolio and would like to talk.')

const METHODS = [
  ['WhatsApp', PHONE_DISPLAY, `https://wa.me/${PHONE.replace('+', '')}?text=${WA_TEXT}`, 'whatsapp'],
  ['Phone', PHONE_DISPLAY, `tel:${PHONE}`, 'phone'],
  ['Telegram', TELEGRAM_USERNAME, TELEGRAM, 'telegram'],
  ['LinkedIn', 'amanual-ewunetu', LINKEDIN, 'linkedin'],
  ['GitHub', 'Amanual-ew', GITHUB, 'github'],
]

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap contact-inner">
        <div>
          <h2>Get in touch</h2>
          <p>Have a role to fill or a project in mind? Send me an email and I’ll get back to you soon.</p>
          <a className="btn primary" href={`mailto:${EMAIL}?subject=${encodeURIComponent('Hello Amanual')}`}>Email me</a>
          <p className="email">{EMAIL}</p>
        </div>
        <ul>
          {METHODS.map(([label, value, href, icon]) => (
            <li key={label}>
              <a href={href} aria-label={`${label}: ${value}`} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
                <span className="contact-method"><span className={`contact-method-icon ${icon}`}><SocialIcon name={icon} size={18} /></span><span>{label}</span></span>
                <strong>{value}<span className="contact-arrow" aria-hidden="true">↗</span></strong>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
