import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';

export const metadata = pageMetadata({
  title: 'Airoflair Connect | Asset Integrity Management',
  description: 'Explore configurable enterprise asset integrity management: inspection plans, equipment registers, anomaly management, RBI and connected asset information.',
  path: '/connect',
  image: '/images/connect-integrity-hero-clear-v2.webp',
  imageAlt: 'Process plant with connected asset integrity, inspection planning and monitoring interfaces',
});

const modules = [
  { name: 'Sites & Facilities', detail: 'Organise operational sites, facilities and the assets within them.', group: 'ASSET FOUNDATION' },
  { name: 'Assets & Components', detail: 'Keep equipment hierarchies, components and asset histories connected.', group: 'ASSET FOUNDATION' },
  { name: 'Inspection Plans', detail: 'Plan inspection activities and keep important due dates visible.', group: 'INSPECTION' },
  { name: 'Inspections', detail: 'Coordinate inspection results, reporting and lifecycle status.', group: 'INSPECTION' },
  { name: 'Anomaly Management', detail: 'Capture, prioritise and follow integrity findings to close-out.', group: 'INTEGRITY' },
  { name: 'Temporary Repairs', detail: 'Track installed temporary repairs and associated controls.', group: 'INTEGRITY' },
  { name: 'Risk Based Inspection', detail: 'Bring risk inputs and inspection priorities into context.', group: 'INTEGRITY' },
  { name: 'Connect Intelligence', detail: 'Explore connected technical records and asset information.', group: 'INTELLIGENCE' },
  { name: 'Workflow Centre', detail: 'Coordinate reviews, responsibilities and work progression.', group: 'WORKFLOWS' },
  { name: 'Inspection Templates', detail: 'Apply controlled, repeatable inspection processes.', group: 'INSPECTION' },
  { name: 'Inspection Equipment', detail: 'Maintain technical equipment and readiness information.', group: 'INSPECTION' },
  { name: 'Standards & References', detail: 'Keep relevant technical references available to teams.', group: 'KNOWLEDGE' },
] as const;

const capabilities = [
  { index: '01', title: 'Asset context', detail: 'Locations, asset hierarchies and equipment records in one structure.' },
  { index: '02', title: 'Inspection execution', detail: 'Plans, assigned inspections, findings and controlled reporting.' },
  { index: '03', title: 'Integrity controls', detail: 'Anomalies, temporary repairs and risk-based inspection visibility.' },
  { index: '04', title: 'Connected intelligence', detail: 'The history and technical information behind integrity decisions.' },
] as const;

export default function ConnectPage() {
  return (
    <>
      <section className="connect-tech-hero">
        <div className="connect-tech-hero-background">
          <img
            src="/images/connect-integrity-hero-clear-v2.webp"
            alt="Industrial process plant with inspection scheduling and asset integrity monitoring visualisations"
            width="1672"
            height="941"
            loading="eager"
            fetchPriority="high"
          />
        </div>
        <div className="connect-equipment-status" aria-label="Example equipment status: operating, health 92 percent, availability 98 percent, utilization 87 percent">
          <div className="connect-equipment-title">
            <span className="connect-equipment-pulse" aria-hidden="true">⌁</span>
            <strong>Equipment Status</strong>
          </div>
          <div className="connect-equipment-operating"><span aria-hidden="true">✓</span> Operating</div>
          <div className="connect-equipment-metric"><span>Health</span><i aria-hidden="true"><b style={{width:'92%'}} /></i><strong>92%</strong></div>
          <div className="connect-equipment-metric"><span>Availability</span><i aria-hidden="true"><b style={{width:'98%'}} /></i><strong>98%</strong></div>
          <div className="connect-equipment-metric"><span>Utilization</span><i aria-hidden="true"><b style={{width:'87%'}} /></i><strong>87%</strong></div>
        </div>
        <div className="container connect-tech-hero-inner">
          <div className="connect-tech-copy">
            <div className="connect-tech-logo-wrap">
              <img src="/images/Connect.png" alt="Airoflair Connect" loading="eager" />
            </div>
            <h1>
              Enterprise integrity management.
              <span> Connected by design.</span>
            </h1>
            <p>
              Bring inspection, equipment, asset information and integrity workflows together
              in an enterprise environment designed around your operating requirements.
            </p>
            <div className="hero-actions">
              <Link href="/contact?product=Airoflair%20Connect" className="btn btn-light btn-lg">
                Discuss a Connect solution ↗
              </Link>
              <Link href="#modules" className="btn btn-ghost-light btn-lg">
                Explore capabilities
              </Link>
            </div>
            <div className="connect-tech-points" aria-label="Connect benefits">
              <span>Configurable modules</span>
              <span>Company permissions</span>
              <span>Connected integrity workflows</span>
            </div>
          </div>
        </div>
      </section>

      <nav className="connect-tech-capability-bar" aria-label="Connect capability areas">
        <div className="container connect-tech-capability-inner">
          {capabilities.map((item) => (
            <a href="#modules" key={item.index} className="connect-tech-capability-item">
              <span>{item.index}</span>
              <strong>{item.title}</strong>
            </a>
          ))}
        </div>
      </nav>

      <section className="section connect-tech-overview">
        <div className="container connect-tech-overview-grid">
          <div className="connect-tech-overview-copy">
            <span className="kicker">ASSET INTEGRITY AT SCALE</span>
            <h2>From asset records to integrity decisions.</h2>
            <p>
              Inspection data has more value when it is linked to the equipment, history,
              plans and integrity actions behind it. Connect brings these elements into one
              coordinated workspace instead of disconnected registers and spreadsheets.
            </p>
            <ul className="check-list">
              <li>One structured asset hierarchy and component history</li>
              <li>Inspection plans, results and anomaly information in context</li>
              <li>Temporary repairs and risk-based inspection visibility</li>
              <li>Role-based access, workflows and customised implementation</li>
            </ul>
            <Link className="btn btn-primary" href="#modules">
              Explore enterprise modules ↗
            </Link>
          </div>
          <figure className="connect-tech-overview-visual">
            <img
              src="/images/connect-integrity-assets.webp"
              alt="Illustrative industrial process plant with connected digital asset integrity data"
              width="1672"
              height="941"
              loading="lazy"
            />
          </figure>
        </div>
      </section>

      <section className="section section-soft connect-tech-dashboard-section">
        <div className="container">
          <div className="connect-tech-dashboard-heading">
            <div>
              <span className="kicker">THE CONNECT WORKSPACE</span>
              <h2>Integrity information. One clear view.</h2>
              <p>
                Bring asset status, inspection execution, anomaly management and planning
                into an operational overview built for engineering teams.
              </p>
            </div>
            <span className="connect-tech-dashboard-chip">ASSET INTELLIGENCE · MANAGEMENT OVERSIGHT</span>
          </div>
          <figure className="connect-tech-dashboard-frame">
            <div className="connect-tech-browser-bar" aria-hidden="true">
              <span/><span/><span/>
              <strong>AIROFLAIR CONNECT</strong>
              <small>INTEGRITY MANAGEMENT</small>
            </div>
            <img
              src="/images/connect-dashboard.webp"
              alt="Example Airoflair Connect integrity management dashboard"
              loading="lazy"
            />
          </figure>
        </div>
      </section>

      <section className="section connect-tech-modules" id="modules">
        <div className="container">
          <div className="section-heading section-heading-center">
            <span className="kicker">ENTERPRISE CAPABILITIES</span>
            <h2>One platform. Your integrity requirements.</h2>
            <p>
              Start with the capabilities your organisation needs and tailor the workflows,
              permissions and implementation to your assets and teams.
            </p>
          </div>
          <div className="connect-tech-module-grid">
            {modules.map((module, index) => (
              <article className="connect-tech-module" key={module.name}>
                <div className="connect-tech-module-top">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <small>{module.group}</small>
                </div>
                <h3>{module.name}</h3>
                <p>{module.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="connect-tech-final-cta">
        <div className="container connect-tech-final-inner">
          <div>
            <span className="kicker kicker-invert">CUSTOM ENTERPRISE SOLUTIONS</span>
            <h2>Built around your assets. Configured for your teams.</h2>
            <p>
              Discuss your integrity workflows, asset hierarchy, hosting, permissions and
              integration requirements with Airoflair.
            </p>
          </div>
          <Link className="btn btn-light btn-lg" href="/contact?product=Connect%20Enterprise">
            Request a Connect consultation ↗
          </Link>
        </div>
      </section>
    </>
  );
}
