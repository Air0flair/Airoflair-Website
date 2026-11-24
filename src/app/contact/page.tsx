import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import styles from './contact-hero.module.css';

export const metadata = pageMetadata({
  title: 'Contact Airoflair | Inspection & Integrity Software',
  description: 'Contact Airoflair for inspection software demonstrations, company accounts, enterprise integrity management and tailored industrial digital solutions.',
  path: '/contact',
  image: '/images/contact-inspection-tech-hero.webp',
  imageAlt: 'Oil tanker alongside an illuminated petroleum terminal at dusk',
});


export default function ContactPage() {
  return (
    <main className="contact-tech-page">
      <section className="contact-tech-hero" aria-labelledby="contact-tech-title">
        <div className="contact-tech-hero-photo">
          <img
            src="/images/contact-inspection-tech-hero.webp"
            alt="Oil tanker berthed at an illuminated coastal storage terminal at dusk"
            className={styles.tankerFraming}
          />
        </div>
        <div className="contact-tech-hero-shade" aria-hidden="true" />
        <div className="container contact-tech-hero-inner">
          <div className="contact-tech-hero-copy">
            <span className="kicker kicker-invert">CONTACT AIROFLAIR</span>
            <h1 id="contact-tech-title">Let's build a better inspection <span>and integrity workflow.</span></h1>
            <p>Whether you're starting with Inspect, planning an enterprise Connect system or exploring a custom Digital Product, tell us what your organisation needs.</p>
            <div className="hero-actions">
              <a className="btn btn-light btn-lg" href="#contact-enquiry">Send an enquiry ↗</a>
              <Link className="btn btn-ghost-light btn-lg" href="/inspect">Explore Inspect</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section contact-tech-section" id="contact-enquiry">
        <div className="container">
          <div className="contact-tech-intro">
            <span className="kicker">ENGINEERED AROUND YOUR REQUIREMENTS</span>
            <h2>Let's talk about your next project.</h2>
            <p>Share your requirements below and our team will respond to your enquiry.</p>
          </div>
          <div className="contact-tech-layout">
            <div className="contact-tech-form-shell">
              <div className="contact-tech-form-heading">
                <span>YOUR ENQUIRY</span>
                <h3>Tell us what you're looking to achieve.</h3>
                <p>Complete the form and we'll respond to your enquiry.</p>
              </div>
              <ContactForm />
            </div>
            <aside className="contact-tech-direct" aria-label="Direct contact">
              <span className="kicker">DIRECT CONTACT</span>
              <h3>Get in touch.</h3>
              <p>For product demonstrations, company accounts and enterprise enquiries.</p>
              <a href="mailto:info@airoflair.com">info@airoflair.com</a>
              <a href="mailto:support@airoflair.com">support@airoflair.com</a>
              <a href="tel:+27647627501">+27 64 762 7501</a>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
