import { EDUCATION, SKILLS } from '../data.js'

const SKILL_META = {
  HTML: ['html5', 'Markup'], CSS: ['css3', 'Styling'], JavaScript: ['javascript', 'Language'],
  TypeScript: ['typescript', 'Language'], React: ['react', 'Frontend'], 'Next.js': ['nextjs', 'Framework'],
  'Tailwind CSS': ['tailwindcss', 'Styling'], '.NET/C#': ['dotnetcore', 'Backend'], 'Node.js': ['nodejs', 'Runtime'],
  'Express.js': ['express', 'Backend'], PHP: ['php', 'Backend'], Python: ['python', 'Language'],
  Prisma: ['prisma', 'ORM'], NextAuth: ['nextjs', 'Authentication'], 'REST APIs': ['fastapi', 'Architecture'],
  PostgreSQL: ['postgresql', 'Database'], MySQL: ['mysql', 'Database'], MongoDB: ['mongodb', 'Database'],
  Git: ['git', 'Version control'], GitHub: ['github', 'Collaboration'], 'VS Code': ['vscode', 'Editor'],
  Vercel: ['vercel', 'Deployment'], Railway: ['railway', 'Deployment'], 'Responsive design': ['css3', 'UI craft'],
}

const SKILL_LEVELS = { React: 'Core', JavaScript: 'Core', TypeScript: 'Core', 'Node.js': 'Core', '.NET/C#': 'Core', 'REST APIs': 'Core', PostgreSQL: 'Core' }

function SkillCard({ name, index }) {
  const [icon, category] = SKILL_META[name] || ['code', 'Technology']
  return (
    <article className="skill-card" style={{ '--card-index': index }}>
      <div className="skill-card-top">
        <span className="skill-logo-wrap">
          <img
            src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}/${icon}-original.svg`}
            alt="" loading="lazy"
            onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.nextElementSibling.style.display = 'grid' }}
          />
          <span className="skill-fallback">{name.slice(0, 2).toUpperCase()}</span>
        </span>
        {SKILL_LEVELS[name] && <span className="skill-core">{SKILL_LEVELS[name]}</span>}
      </div>
      <h4>{name}</h4>
      <p>{category}</p>
      <span className="skill-card-glint" />
    </article>
  )
}

export default function Background() {
  return (
    <>
      <section id="skills" className="wrap skills-section">
        <div className="section-intro skills-intro">
          <p className="section-kicker">02 — THE TOOLKIT</p>
          <h2>My stack.<br /><span>Built to ship.</span></h2>
          <p className="section-description">The technologies I use to turn ideas into complete, dependable digital products.</p>
          <div className="skills-proof"><span className="skills-proof-dot" /> <span>Full-stack mindset</span><i /> <span>Always learning</span></div>
          <div className="skills-orbit-art" aria-hidden="true"><span className="skills-orbit-ring ring-a" /><span className="skills-orbit-ring ring-b" /><span className="skills-orbit-core">&lt;/&gt;</span><b>BUILD</b></div>
        </div>
        <div className="skills-content">
          {SKILLS.map(([group, items], index) => (
            <div className="skill-group" key={group} style={{ '--group-index': index }}>
              <div className="skill-group-head"><span className="skill-number">0{index + 1}</span><h3>{group}</h3><span className="skill-count">{String(items.length).padStart(2, '0')} TECHNOLOGIES</span></div>
              <div className="skill-card-grid">{items.map((item, itemIndex) => <SkillCard key={item} name={item} index={index * 8 + itemIndex} />)}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="wrap about-layout">
          <div className="about-heading">
            <p className="section-kicker">03 — THE PERSON BEHIND THE CODE</p>
            <h2>Curious by nature.<br /><span>Engineer by practice.</span></h2>
            <div className="about-stamp"><span>AM</span><small>ALWAYS<br />BUILDING</small></div>
          </div>
          <div className="about-copy">
            <p className="about-lead">I’m Amanual — a Computer Science graduate who enjoys turning everyday challenges into thoughtful digital products.</p>
            <p>My work is shaped by problems I can see around me: making it easier to find a car to rent, order a meal, organize tasks, or understand information. I enjoy working across the stack, learning how systems fit together, and making interfaces feel clear and intentional.</p>
            <p>I’m looking to contribute to a team where I can build useful features, learn through collaboration, and keep growing as an engineer.</p>
            <div className="education-block">
              <p className="section-kicker">EDUCATION & DEVELOPMENT</p>
              {EDUCATION.map(([title, place], index) => (
                <div className="education-item" key={title}>
                  <span className="education-index">0{index + 1}</span>
                  <div><h3>{title}</h3><p>{place}</p></div>
                  <span className="education-arrow">↗</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
