import { aboutCopy } from '../data/about';

function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-heading">
      <div className="about-inner">
        <h2 className="about-headline" id="about-heading">
          {aboutCopy.headline.join(' ')}
        </h2>

        <div className="ledger">
          <div className="ledger-row">
            <p className="ledger-label">Story</p>
            <div className="ledger-body about-copy">
              {aboutCopy.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="ledger-row">
            <p className="ledger-label">Places</p>
            <p className="ledger-body about-places">{aboutCopy.places}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
