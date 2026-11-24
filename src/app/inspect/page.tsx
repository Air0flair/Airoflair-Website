import { pageMetadata, SITE_URL } from '@/lib/seo';
import { APP_STORE_URL, GOOGLE_PLAY_URL, INSPECT_LOGIN_URL, INSPECT_SIGNUP_URL } from '@/lib/site';
import Plans from '@/components/Plans';

export const metadata = pageMetadata({
  title: 'Airoflair Inspect | Inspection Management Software',
  description: 'Manage inspection templates, assigned work, offline mobile inspections and professional PDF reporting with Airoflair Inspect for individuals and teams.',
  path: '/inspect',
  image: '/images/inspect-hero-tech.png',
  imageAlt: 'Industrial inspection engineers using Airoflair Inspect in a processing plant',
});

const workflowCards = [
  ['01', 'Inspection templates', 'Use consistent templates for visual and specialist inspections.'],
  ['02', 'Assigned inspections', 'Prepare work in the portal and distribute assignments to users.'],
  ['03', 'Offline field capture', 'Enter findings, photographs and results without an internet connection.'],
  ['04', 'Anomaly management', 'Track inspection findings requiring further investigation or action.'],
  ['05', 'Integrity controls', 'Manage temporary repairs, equipment and risk-based inspection information.'],
  ['06', 'Professional reports', 'Review, sign off and issue structured PDF inspection reports.'],
] as const;

const processCards = [
  ['Capture in the field', 'Record findings, photographs, comments and structured inspection results directly on site.'],
  ['Review with context', 'Bring inspection data into the portal with clear history, approvals and linked asset information.'],
  ['Report professionally', 'Generate clean PDF reports with signatures, branding and consistent technical structure.'],
  ['Work across modes', 'Support company workflows, independent inspectors and simple Quick Inspect reporting in one app.'],
] as const;

const modeCards = [
  ['Company Login', 'Assigned inspections, managed templates and controlled reporting workflows.'],
  ['Single User', 'Independent professional reporting with useful engineering data tools included.'],
  ['Quick Inspect', 'Simple free inspections for straightforward capture and reporting.'],
] as const;

const inspectSoftwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': `${SITE_URL}/inspect#software`,
  name: 'Airoflair Inspect',
  url: `${SITE_URL}/inspect`,
  description: 'Inspection management software for templates, assigned inspections, offline field capture and professional reports.',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web, Android, iOS',
  publisher: { '@id': `${SITE_URL}/#organization` },
};

export default function InspectPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(inspectSoftwareSchema).replace(/</g, '\\u003c') }}
      />
      <section className="inspect-tech-hero">
        <div className="inspect-tech-hero-media">
          <img
            src="/images/inspect-hero-tech.png"
            alt="Inspection engineers wearing protective equipment while using a tablet in an industrial process plant"
            width="1672"
            height="941"
            loading="eager"
          />
        </div>
        <div className="container inspect-tech-hero-content">
          <div className="inspect-tech-hero-copy">
            <div className="inspect-tech-logo-wrap">
              <img src="/images/inspectlogo.png" alt="Airoflair Inspect" width="3422" height="1337" loading="eager" />
            </div>
            <h1>
              Inspect with confidence.
              <br />
              <span>Report with clarity.</span>
            </h1>
            <p>
              Professional inspection management for companies and independent inspectors.
              Plan work in your portal, capture results offline and manage every report through
              review and sign-off.
            </p>
            <div className="hero-actions">
              <a href={INSPECT_SIGNUP_URL} className="btn btn-light btn-lg">
                Create company account ↗
              </a>
              <a
                href={INSPECT_LOGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost-light btn-lg"
              >
                Inspect Login
              </a>
            </div>
            <div className="inspect-hero-tags">
              <span>Offline inspections</span>
              <span>Company templates</span>
              <span>Professional PDF reporting</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="company-workflows">
        <div className="container">
          <div className="section-heading section-heading-center">
            <span className="kicker">COMPANY INSPECTION MANAGEMENT</span>
            <h2>From assignment to approved report.</h2>
            <p>
              A complete inspection workflow that brings field staff, templates, results and
              reporting into one controlled environment.
            </p>
          </div>
          <div className="feature-card-grid">
            {workflowCards.map(([num, title, text]) => (
              <article className="feature-card" key={num}>
                <span>{num}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <span className="kicker">THE COMPANY PORTAL</span>
            <h2>Clear oversight for inspection teams.</h2>
            <p>
              Keep work visible from the inspection dashboard through reporting, review and final
              approvals.
            </p>
          </div>
          <figure className="dashboard-shot inspect-dashboard-shell">
            <img
              src="/images/inspect-dashboard.webp"
              alt="Airoflair Inspect company dashboard with inspection workflow and operational oversight"
              loading="lazy"
            />
          </figure>
        </div>
      </section>

      <section className="section inspect-report-section" id="mobile-app">
        <div className="container inspect-report-grid">
          <figure className="inspect-report-visual">
            <img
              src="/images/inspect-field-report-tech.png"
              alt="Industrial inspection workflow scene with integrated Airoflair Inspect mobile app visuals"
              width="1448"
              height="1086"
              loading="lazy"
            />
          </figure>
          <div className="inspect-report-copy">
            <span className="kicker">FIELD TO REPORT</span>
            <h2>Flexible reporting for different inspection activities.</h2>
            <p>
              Capture once in the field, structure information clearly and deliver polished reports
              with the inspection context your team needs.
            </p>

            <div className="inspect-process-grid">
              {processCards.map(([title, text], index) => (
                <article className="inspect-process-card" key={title}>
                  <span>0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>

            <div className="inspect-mode-strip">
              {modeCards.map(([title, text]) => (
                <article className="inspect-mode-card" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>

            <div className="inline-actions">
              <a className="btn btn-primary" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
                Apple App Store ↗
              </a>
              <a className="btn btn-outline" href={GOOGLE_PLAY_URL} target="_blank" rel="noopener noreferrer">
                Google Play ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="plans">
        <div className="container">
          <div className="section-heading section-heading-center">
            <span className="kicker">INSPECT PRICING</span>
            <h2>Choose the right plan for your company.</h2>
            <p>
              Get started with a company account, or contact us about a larger custom inspection
              solution.
            </p>
          </div>
          <Plans />
          <p className="pricing-footnote">
            Billing terms, trial eligibility and enabled features are confirmed in the Inspect
            signup and billing portal.
          </p>
        </div>
      </section>

      <section className="closing-banner">
        <div className="container closing-grid">
          <div>
            <span className="kicker">GET STARTED WITH INSPECT</span>
            <h2>Everything your team needs to inspect and report.</h2>
          </div>
          <a className="btn btn-primary btn-lg" href={INSPECT_SIGNUP_URL}>
            Create company account ↗
          </a>
        </div>
      </section>
    </>
  );
}
