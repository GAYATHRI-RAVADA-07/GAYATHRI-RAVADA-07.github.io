import "./Home.css";

function Home() {
  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-content">
          <p className="intro">GAYATHRI RAVADA / SOFTWARE DEVELOPER</p>

          <h1>
            Thoughtful solutions.
            <span>Practical Software.</span>
            Continuous growth.
          </h1>

          <p className="hero-description">
            I'm a software developer focused on building practical applications
            and creating thoughtful digital experiences. I enjoy turning
            problems into solutions through clean code, continuous learning, and
            hands-on development.
          </p>

          <div className="hero-buttons">
            <a href="/projects" className="btn">
              Explore My Work
            </a>
            <a href="/contact" className="btn btn-outline">
              Get in Touch
            </a>
          </div>

          <p className="hero-note">JAVA · JAVASCRIPT · REACT · SPRING BOOT</p>
        </div>
      </section>
    </main>
  );
}

export default Home;
