import "./Resume.css";

function Resume() {
  return (
    <main className="resume-page">
      <section className="section resume-section">
        <div className="resume-intro">
          <p className="section-label">03 / RESUME</p>
          <h2>
            Education, skills &
            <br />
            <span>professional development.</span>
          </h2>
          <p>
            My academic background and technical training have helped me build a
            foundation in software development.
          </p>
        </div>

        <div className="resume-content">
          <div className="resume-item">
            <p className="resume-category">EDUCATION</p>
            <h3>Bachelor of Technology</h3>
            <p>Electrical and Electronics Engineering</p>
            <span>JNTU K, 2018</span>
          </div>

          <div className="resume-item">
            <p className="resume-category">SOFTWARE DEVELOPMENT</p>
            <h3>LaunchCode</h3>
            <p>Software Development Program · 2026</p>
            <span>
              Java · JavaScript · React · Spring Boot · MySQL · Git · GitHub
            </span>
          </div>

          <div className="resume-item">
            <p className="resume-category">ADDITIONAL LEARNING</p>
            <h3>DataCamp</h3>
            <p>Data Science Coursework</p>
          </div>
        </div>

        <div className="resume-download">
          <p>Interested in learning more about my background?</p>
          <a href="/resume/Gayathri-Resume.pdf" download>
            Download Resume →
          </a>
        </div>
      </section>
    </main>
  );
}

export default Resume;
