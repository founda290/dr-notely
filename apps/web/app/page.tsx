const cards = [
  ['Next up', 'Review BCH 302 flashcards', 'Today · 25 min'],
  ['Course progress', 'CSC 401 · 68%', '3 topics need attention'],
  ['Study streak', '12 days', 'Keep your momentum'],
];

export default function WebHome() {
  return (
    <main className="app-shell">
      <aside>
        <div className="brand">
          <span>✦</span> Dr Notely
        </div>
        <nav>
          <a className="active" href="/">
            Overview
          </a>
          <a href="/courses">Courses</a>
          <a href="/library">Library</a>
          <a href="/tutor">AI Tutor</a>
          <a href="/planner">Study planner</a>
        </nav>
        <div className="profile">
          <div className="avatar">AO</div>
          <span>Academic profile</span>
        </div>
      </aside>
      <section className="content">
        <header>
          <div>
            <p className="kicker">SATURDAY, 12 DECEMBER</p>
            <h1>Good morning, Ada.</h1>
            <p className="muted">A clear plan makes room for better learning.</p>
          </div>
          <button aria-label="Notifications">◌</button>
        </header>
        <div className="hero-card">
          <div>
            <p className="kicker light">YOUR ACADEMIC RHYTHM</p>
            <h2>
              Keep learning
              <br />
              in your rhythm.
            </h2>
            <p>Three focused sessions today. You&apos;re building something steady.</p>
            <a href="/planner">View study plan →</a>
          </div>
          <div className="ring">
            <strong>68%</strong>
            <span>this week</span>
          </div>
        </div>
        <div className="card-grid">
          {cards.map(([label, title, detail]) => (
            <article className="stat-card" key={label}>
              <p className="kicker">{label}</p>
              <h3>{title}</h3>
              <p className="muted">{detail}</p>
            </article>
          ))}
        </div>
        <section className="focus">
          <div>
            <p className="kicker">FOCUS AREA</p>
            <h2>Topics that could use a little more attention.</h2>
          </div>
          <a href="/analytics">See analytics →</a>
        </section>
      </section>
    </main>
  );
}
