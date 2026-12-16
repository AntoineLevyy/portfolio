import { contactEmail, socialLinks } from '../data/social';

function Contact() {
  return (
    <section className="closing" aria-labelledby="closing-heading">
      <div className="closing-inner">
        <h2 className="closing-headline" id="closing-heading">
          <span className="closing-text">
            Building something with AI, or want to trade notes?{' '}
            <a className="closing-link" href={`mailto:${contactEmail}`}>
              Say hello.
            </a>
          </span>
        </h2>

        <footer className="site-footer">
          <span>© {new Date().getFullYear()} Antoine Levy</span>
          <ul className="footer-links">
            {socialLinks.map((link) => (
              <li key={link.id}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#top">Back to top</a>
        </footer>
      </div>
    </section>
  );
}

export default Contact;
