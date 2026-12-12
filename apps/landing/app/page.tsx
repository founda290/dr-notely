const features = [
  'AI Tutor',
  'Smart Academic Library',
  'Lecturer Intelligence',
  'Revision Studio',
  'Offline Learning',
];

export default function LandingPage() {
  return (
    <main className="landing-shell">
      <nav className="nav">
        <strong className="wordmark">
          <span className="spark">✦</span> Dr Notely
        </strong>
        <a href="#features">Explore features</a>
      </nav>
      <section className="hero">
        <p className="eyebrow">OPEN-SOURCE ACADEMIC OPERATING SYSTEM</p>
        <h1>
          Your Academic World.
          <br />
          <em>Intelligently Organised.</em>
        </h1>
        <p className="lede">
          Meet your personal AI academic companion. Organise your courses, capture lectures,
          understand difficult concepts and prepare smarter for examinations.
        </p>
        <div className="actions">
          <a className="button primary" href="/app">
            Get Started — It&apos;s Free
          </a>
          <a className="button secondary" href="#features">
            Explore Dr Notely
          </a>
        </div>
        <div className="preview" aria-label="Dr Notely product preview">
          <div className="preview-bar">
            <span /> <span /> <span />
          </div>
          <div className="preview-grid">
            <div className="preview-card large">
              <small>THIS WEEK</small>
              <strong>
                Keep learning
                <br />
                in your rhythm.
              </strong>
              <div className="progress">
                <i />
              </div>
            </div>
            <div className="preview-card">
              <small>AI TUTOR</small>
              <p>Ask anything about your materials.</p>
              <b>↗</b>
            </div>
            <div className="preview-card sage">
              <small>STUDY STREAK</small>
              <strong>12 days</strong>
              <p>Keep your momentum.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="features" className="features">
        <p className="eyebrow">BUILT AROUND REAL STUDY</p>
        <h2>Everything you need to learn with clarity.</h2>
        <div className="feature-grid">
          {features.map((feature, index) => (
            <article key={feature}>
              <span>0{index + 1}</span>
              <h3>{feature}</h3>
              <p>
                {
                  [
                    'Understand difficult concepts with grounded, source-aware help.',
                    'Keep your notes, documents, and resources organised in one place.',
                    'Turn lectures into structured notes, summaries, and revision prompts.',
                    'Build recall with flashcards, quizzes, and mock examinations.',
                    'Keep your learning available when connectivity is limited.',
                  ][index]
                }
              </p>
            </article>
          ))}
        </div>
      </section>
      <footer>
        <strong>Dr Notely</strong>
        <span>Learn better. Remember more. Grow together.</span>
      </footer>
    </main>
  );
}
