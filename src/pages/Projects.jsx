import "./Projects.css";

function Projects() {
  return (
    <main className="projects-page">
      <section className="section projects-section">
        <div className="projects-intro">
          <p className="section-label">02 / PROJECTS</p>
          <h2>
            Turning ideas into
            <br />
            <span>practical applications.</span>
          </h2>
          <p>
            A selection of projects where I apply what I learn to solve
            practical problems.
          </p>
        </div>

        <article className="project">
          <div className="project-details">
            <p className="project-category">FULL-STACK WEB APPLICATION</p>
            <h3>CourtConnect</h3>

            <p>
              A sports matchmaking and court management application designed to
              help players find courts, organize matches, and connect with other
              players.
            </p>

            <p>
              The application supports player profiles, match creation, joining
              and leaving matches, and facility manager tools for managing
              courts and availability.
            </p>

            <p className="project-tech">
              Java · Spring Boot · React · JavaScript · MySQL
            </p>

            <a
              href="https://github.com/GAYATHRI-RAVADA-07/courtconnect-unit2"
              target="_blank"
              rel="noreferrer"
            >
              View on GitHub →
            </a>
          </div>
        </article>
      </section>
    </main>
  );
}

export default Projects;
