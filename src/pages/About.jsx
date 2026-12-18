import "./About.css";

function About() {
  return (
    <main className="about-page">
      <section className="section about-section">
        <div className="about-container">
          <div className="about-intro">
            <p className="section-label">01 / ABOUT</p>
            <h2>
              A journey built on
              <br />
              <span>curiosity and growth.</span>
            </h2>
          </div>

          <div className="about-content">
            <div className="about-text">
              <h3>From Engineering to Software Development</h3>

              <p>
                I hold a Bachelor's degree in Electrical and Electronics
                Engineering from JNTU K, graduated in 2018. My interest in
                technology and problem-solving gradually led me toward software
                development.
              </p>

              <p>
                After moving to the United States, I used my time transitioning
                into a new chapter of life to build my technical foundation. I
                began learning Python independently and completed Data Science
                coursework through DataCamp.
              </p>

              <p>
                To deepen my understanding and gain practical experience, I
                joined LaunchCode's Software Development program. There, I
                developed hands-on skills through individual projects using
                Java, JavaScript, React, Spring Boot, and MySQL.
              </p>

              <p>
                I enjoy breaking down problems, learning new technologies, and
                turning ideas into practical applications. I am now looking
                forward to beginning my professional journey as a Software
                Developer.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
