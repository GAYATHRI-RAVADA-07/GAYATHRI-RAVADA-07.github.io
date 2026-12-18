import "./Home.css";
import { Link } from "react-router-dom";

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
            <Link to="/projects" className="btn">
              Explore My Work
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Get in Touch
            </Link>
          </div>

          <p className="hero-note">JAVA · JAVASCRIPT · REACT · SPRING BOOT</p>
        </div>
      </section>
    </main>
  );
}

export default Home;
