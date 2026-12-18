import "./Contact.css";

function Contact() {
  return (
    <main className="contact-page">
      <section className="section contact-section">
        <div className="contact-intro">
          <p className="section-label">04 / CONTACT</p>
          <h2>
            Let's start a
            <br />
            <span>conversation.</span>
          </h2>

          <p>
            I'm looking forward to connecting with people, exploring
            opportunities, and discussing software development.
          </p>
        </div>

        <div className="contact-details">
          <div className="contact-item">
            <p>EMAIL</p>
            <a href="mailto:YOUR_EMAIL@example.com">
              gayathri.ravada7@gmail.com
            </a>
          </div>

          <div className="contact-item">
            <p>GITHUB</p>
            <a
              href="https://github.com/GAYATHRI-RAVADA-07"
              target="_blank"
              rel="noreferrer"
            >
              github.com/GAYATHRI-RAVADA-07
            </a>
          </div>

          <div className="contact-item">
            <p>LINKEDIN</p>
            <a href="#" target="_blank" rel="noreferrer">
              linkedin.com/in/gayathri-ravada
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
