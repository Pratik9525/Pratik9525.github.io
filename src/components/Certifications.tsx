import { FaAws } from "react-icons/fa";
import { MdArrowOutward, MdVerified } from "react-icons/md";
import "./styles/Certifications.css";

const certifications = [
  {
    name: "AWS Certified Cloud Practitioner",
    level: "Foundational",
    issued: "April 2025",
    expires: "April 2028",
    href: "https://www.credly.com/badges/41b49c5d-6485-4278-a633-3d2534608aeb/public_url",
  },
  {
    name: "AWS Certified Solutions Architect – Associate",
    level: "Associate",
    issued: "April 2026",
    expires: "April 2029",
    href: "https://www.credly.com/badges/99e42bf0-9503-49f3-861e-0f6cc0156733/public_url",
  },
] as const;

const Certifications = () => {
  return (
    <section
      className="certifications-section section-container"
      id="certifications"
      aria-labelledby="certifications-title"
    >
      <header className="certifications-header">
        <p className="certifications-eyebrow">
          <MdVerified aria-hidden="true" /> Verified credentials
        </p>
        <h2 id="certifications-title">
          AWS <span>Certifications</span>
        </h2>
        <p className="certifications-intro">
          Industry-recognized credentials validating my AWS cloud knowledge,
          architecture skills, security practices, and ability to design
          resilient solutions.
        </p>
      </header>

      <div className="certifications-grid">
        {certifications.map((certification, index) => (
          <article className="certification-card" key={certification.name}>
            <div className="certification-card-top">
              <span className="certification-number">0{index + 1}</span>
              <span className="certification-aws" aria-hidden="true">
                <FaAws />
              </span>
              <span className="certification-level">{certification.level}</span>
            </div>

            <div className="certification-content">
              <p className="certification-provider">Amazon Web Services</p>
              <h3>{certification.name}</h3>
            </div>

            <dl className="certification-dates">
              <div>
                <dt>Issued</dt>
                <dd>{certification.issued}</dd>
              </div>
              <div>
                <dt>Valid until</dt>
                <dd>{certification.expires}</dd>
              </div>
            </dl>

            <a
              className="certification-link"
              href={certification.href}
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              aria-label={`Verify ${certification.name} on Credly`}
            >
              Verify on Credly <MdArrowOutward aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
