const focusAreas = [
  "Thesis guidance and research mentoring",
  "Academic writing and literature review",
  "Research methodology",
  "Emerging themes in my discipline"
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Back to home">AP<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#research">Research</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">ACADEMIC PORTFOLIO</p>
          <h1>Amruta <em>Pandav</em></h1>
          <p className="role">Assistant Professor</p>
          <p className="intro">
            Committed to meaningful teaching, thoughtful research and supporting
            learners as they develop strong, independent research practice.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#research">Explore my research</a>
            <a className="button secondary" href="#contact">Get in touch</a>
          </div>
        </div>
        <aside className="hero-meta" aria-label="Academic focus">
          <p><span>01</span> Teaching</p>
          <p><span>02</span> Research</p>
          <p><span>03</span> Guidance</p>
        </aside>
      </section>

      <section className="section about" id="about">
        <div className="section-heading">
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <h2>Teaching with purpose.<br /><em>Research with curiosity.</em></h2>
        </div>
        <div className="about-copy">
          <p>
            I am Amruta Pandav, an Assistant Professor with 2 years of teaching
            experience. I value a learning environment that encourages critical
            thinking, academic confidence and a genuine interest in inquiry.
          </p>
          <p>
            This portfolio introduces my academic profile and provides a space
            to share my research interests, thesis-related work, publications
            and academic activities.
          </p>
        </div>
      </section>

      <section className="research section" id="research">
        <div className="section-heading">
          <p className="eyebrow">RESEARCH & THESIS</p>
          <h2>Ideas worth <em>exploring.</em></h2>
          <p className="section-lead">
            Areas of interest developed through research, collaboration and
            thesis-related academic work.
          </p>
        </div>
        <div className="research-grid">
          {focusAreas.map((area, index) => (
            <article className="research-card" key={area}>
              <span className="number">0{index + 1}</span>
              <h3>{area}</h3>
            </article>
          ))}
        </div>
        <div className="thesis-note">
          <h3>Thesis and research showcase</h3>
          <p>
            Add your thesis title, abstract, research questions, methodology,
            key findings and a PDF link here.
          </p>
        </div>
      </section>

      <section className="section experience" id="experience">
        <div className="section-heading">
          <p className="eyebrow">ACADEMIC JOURNEY</p>
          <h2>Experience & <em>contribution.</em></h2>
        </div>
        <div className="timeline">
          <article className="timeline-item">
            <p className="timeline-date">CURRENT ROLE</p>
            <h3>Assistant Professor</h3>
            <p>2 years of experience</p>
            <p className="muted">Add your institution, department, subjects taught and key responsibilities.</p>
          </article>
          <article className="timeline-item">
            <p className="timeline-date">ACADEMIC HIGHLIGHTS</p>
            <h3>Publications, seminars & workshops</h3>
            <p className="muted">Add conference presentations, publications, awards and workshops.</p>
          </article>
        </div>
      </section>

      <section className="contact section" id="contact">
        <p className="eyebrow">LET'S CONNECT</p>
        <h2>Have a research idea<br />or academic opportunity?</h2>
        <p className="contact-text">
          I would be glad to connect about thesis-related work, academic
          collaboration and research conversations.
        </p>
        <a className="button light" href="mailto:amrutapandav2017@gmail.com">
          amrutapandav2017@gmail.com ↗
        </a>
      </section>

      <footer>
        <span>© {new Date().getFullYear()} Amruta Pandav</span>
        <span>Academic Portfolio</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}
