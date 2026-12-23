import { useMemo, useState } from 'react'
import './App.css'

const categories = ['All', 'Development', 'Design', 'Marketing', 'Business', 'Data']

const mentors = [
  { id: 1, name: 'Alex Morgan', role: 'Senior Product Designer', company: 'Formerly at Google', category: 'Design', skills: ['UX Strategy', 'Figma', 'Product Design'], rating: 4.9, sessions: 84, rate: '$45', initials: 'AM', color: 'coral' },
  { id: 2, name: 'Priya Sharma', role: 'Full-Stack Engineer', company: 'Staff Engineer at Stripe', category: 'Development', skills: ['React', 'Node.js', 'System Design'], rating: 5, sessions: 112, rate: '$60', initials: 'PS', color: 'blue' },
  { id: 3, name: 'Marcus Lee', role: 'Growth Marketing Lead', company: 'Ex-Head of Growth', category: 'Marketing', skills: ['Growth', 'SEO', 'Analytics'], rating: 4.8, sessions: 67, rate: '$40', initials: 'ML', color: 'gold' },
  { id: 4, name: 'Sophia Chen', role: 'Data Science Manager', company: 'ML Platform at Airbnb', category: 'Data', skills: ['Machine Learning', 'Python', 'SQL'], rating: 4.9, sessions: 93, rate: '$55', initials: 'SC', color: 'green' },
]

function Icon({ name, size = 20 }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.7-7.5a5.5 5.5 0 0 0 1.1-8.9Z" />,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
    close: <><path d="M6 6l12 12" /><path d="M18 6 6 18" /></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function PortalPage({ role, onEnter, onBack }) {
  const isStudent = role === 'student'

  return (
    <div className={`portal-page ${role}-portal`}>
      <header className="portal-nav">
        <button className="brand portal-brand" type="button" onClick={onBack} aria-label="SkillBridge portal selection"><span className="brand-mark">S</span><span>SkillBridge</span></button>
        <button className="portal-back" type="button" onClick={onBack}>Change portal</button>
      </header>
      <main className="portal-shell">
        <section className="portal-welcome">
          <p className="eyebrow">{isStudent ? 'Student portal' : 'Teacher portal'}</p>
          <h1>{isStudent ? 'Build skills with the right guidance.' : 'Share your expertise and help others grow.'}</h1>
          <p>{isStudent ? 'Find mentors, plan learning goals and keep track of your mentoring sessions.' : 'Manage sessions, support students and track mentoring impact from one workspace.'}</p>
          <button className="primary-button portal-enter" type="button" onClick={onEnter}>
            {isStudent ? 'Explore mentors' : 'Open mentor workspace'}
          </button>
        </section>
        <section className="portal-panels" aria-label={`${role} portal overview`}>
          {(isStudent
            ? [
                ['01', 'Find a mentor', 'Discover experts for the skills you want to learn.'],
                ['02', 'Plan sessions', 'Choose a time and set a clear goal for each session.'],
                ['03', 'Track progress', 'Keep learning notes and review your upcoming sessions.'],
              ]
            : [
                ['01', 'Manage availability', 'Set session times and keep your calendar up to date.'],
                ['02', 'Support students', 'View goals, sessions and feedback from your learners.'],
                ['03', 'Track impact', 'Review completed sessions and mentoring activity.'],
              ]).map(([number, title, description]) => (
                <article className="portal-panel" key={number}>
                  <span>{number}</span><h2>{title}</h2><p>{description}</p>
                </article>
              ))}
        </section>
      </main>
    </div>
  )
}

function App() {
  const [view, setView] = useState('choose')
  const [activeCategory, setActiveCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [favorites, setFavorites] = useState([])
  const [modalOpen, setModalOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const filteredMentors = useMemo(() => mentors.filter((mentor) => {
    const categoryMatch = activeCategory === 'All' || mentor.category === activeCategory
    const search = query.trim().toLowerCase()
    const searchMatch = !search || [mentor.name, mentor.role, mentor.category, ...mentor.skills].join(' ').toLowerCase().includes(search)
    return categoryMatch && searchMatch
  }), [activeCategory, query])

  const toggleFavorite = (id) => {
    setFavorites((current) => current.includes(id) ? current.filter((favoriteId) => favoriteId !== id) : [...current, id])
  }

  if (view === 'choose') {
    return (
      <div className="portal-page portal-choice">
        <header className="portal-nav">
          <div className="brand portal-brand"><span className="brand-mark">S</span><span>SkillBridge</span></div>
        </header>
        <main className="choice-shell">
          <p className="eyebrow">Welcome to SkillBridge</p>
          <h1>Choose your portal</h1>
          <p className="choice-description">Select the experience that matches how you use SkillBridge.</p>
          <div className="portal-choice-grid">
            <button className="portal-choice-card student-choice" type="button" onClick={() => setView('student')}>
              <span className="portal-choice-icon">S</span>
              <small>For learners</small>
              <h2>Student portal</h2>
              <p>Find mentors, book sessions and track your learning goals.</p>
              <strong>Continue as student <Icon name="arrow" size={18} /></strong>
            </button>
            <button className="portal-choice-card teacher-choice" type="button" onClick={() => setView('teacher')}>
              <span className="portal-choice-icon">T</span>
              <small>For mentors</small>
              <h2>Teacher portal</h2>
              <p>Manage your availability, students and mentoring sessions.</p>
              <strong>Continue as teacher <Icon name="arrow" size={18} /></strong>
            </button>
          </div>
        </main>
      </div>
    )
  }

  if (view === 'student' || view === 'teacher') {
    return <PortalPage role={view} onEnter={() => setView('main')} onBack={() => setView('choose')} />
  }

  return (
    <div className="app">
      <header className="navbar">
        <a className="brand" href="#top" aria-label="SkillBridge home"><span className="brand-mark">S</span><span>SkillBridge</span></a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          <a className="active" href="#top">Explore</a><a href="#how">How it works</a><a href="#mentors">For mentors</a>
        </nav>
        <div className="nav-actions">
          <button className="text-button" type="button" onClick={() => setModalOpen(true)}>Sign in</button>
          <button className="primary-button small" type="button" onClick={() => setModalOpen(true)}>Get started</button>
          <button className="menu-button" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle menu"><Icon name={menuOpen ? 'close' : 'menu'} /></button>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow">Learn from people who've done it</p>
            <h1>Find a mentor.<br /><em>Grow your skills.</em></h1>
            <p className="hero-description">Book one-on-one sessions with experienced professionals and turn your career goals into practical next steps.</p>
            <div className="search-box">
              <Icon name="search" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a skill, role or mentor" aria-label="Search mentors" />
              <button type="button" onClick={() => document.getElementById('mentors')?.scrollIntoView({ behavior: 'smooth' })}>Search</button>
            </div>
            <div className="popular"><span>Popular:</span>{['UX Design', 'React', 'Career Advice'].map((item) => <button key={item} type="button" onClick={() => setQuery(item)}>{item}</button>)}</div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
            <div className="portrait portrait-main"><span>PS</span><div className="status-dot"></div></div>
            <div className="floating-card availability"><span className="availability-icon">✓</span><div><strong>Available today</strong><small>12 mentors online</small></div></div>
            <div className="floating-card session"><span className="session-stars">★★★★★</span><strong>4.9 average rating</strong><small>from 2,000+ sessions</small></div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Platform highlights">
          <div><strong>2,000+</strong><span>expert mentors</span></div><div><strong>18k+</strong><span>sessions completed</span></div><div><strong>92</strong><span>countries represented</span></div><div><strong>4.9/5</strong><span>average rating</span></div>
        </section>

        <section className="discover-section" id="mentors">
          <div className="section-heading"><div><p className="eyebrow">Top mentors</p><h2>Explore people to learn from</h2></div><a href="#mentors">View all <Icon name="arrow" size={18} /></a></div>
          <div className="category-list" role="tablist" aria-label="Mentor categories">
            {categories.map((category) => <button key={category} className={activeCategory === category ? 'active' : ''} type="button" role="tab" aria-selected={activeCategory === category} onClick={() => setActiveCategory(category)}>{category}</button>)}
          </div>
          {filteredMentors.length ? (
            <div className="mentor-grid">
              {filteredMentors.map((mentor) => (
                <article className="mentor-card" key={mentor.id}>
                  <div className={`mentor-avatar ${mentor.color}`}>{mentor.initials}<span className="online"></span></div>
                  <button className={favorites.includes(mentor.id) ? 'favorite active' : 'favorite'} type="button" onClick={() => toggleFavorite(mentor.id)} aria-label={`${favorites.includes(mentor.id) ? 'Remove' : 'Add'} ${mentor.name} ${favorites.includes(mentor.id) ? 'from' : 'to'} favorites`}><Icon name="heart" size={18} /></button>
                  <h3>{mentor.name}</h3><p className="mentor-role">{mentor.role}</p><p className="mentor-company">{mentor.company}</p>
                  <div className="mentor-skills">{mentor.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                  <div className="mentor-meta"><span>★ <strong>{mentor.rating}</strong></span><span>{mentor.sessions} sessions</span></div>
                  <div className="card-footer"><span><strong>{mentor.rate}</strong> / session</span><button type="button" onClick={() => setModalOpen(true)}>View profile</button></div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state"><h3>No mentors found</h3><p>Try another skill or clear the category filter.</p><button type="button" onClick={() => { setQuery(''); setActiveCategory('All') }}>Clear filters</button></div>
          )}
        </section>

        <section className="how-section" id="how">
          <p className="eyebrow">Simple by design</p><h2>How SkillBridge works</h2>
          <div className="steps">
            <div><span>01</span><h3>Find your fit</h3><p>Search by skill or goal and discover mentors matched to your needs.</p></div>
            <div><span>02</span><h3>Book a session</h3><p>Choose a convenient time and tell your mentor what you want to achieve.</p></div>
            <div><span>03</span><h3>Make progress</h3><p>Get practical guidance, actionable feedback and a clear path forward.</p></div>
          </div>
        </section>
      </main>

      {modalOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setModalOpen(false)}>
          <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onMouseDown={(event) => event.stopPropagation()}>
            <button className="modal-close" type="button" onClick={() => setModalOpen(false)} aria-label="Close"><Icon name="close" /></button>
            <p className="eyebrow">Welcome to SkillBridge</p><h2 id="modal-title">Start your journey</h2><p>Sign in or create an account to book sessions and save mentors.</p>
            <label>Email address<input type="email" placeholder="you@example.com" /></label>
            <button className="primary-button modal-submit" type="button">Continue</button><small>By continuing, you agree to our Terms and Privacy Policy.</small>
          </section>
        </div>
      )}
    </div>
  )
}

export default App
