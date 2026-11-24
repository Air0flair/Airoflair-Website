import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import { digitalProducts } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Industrial AI & Custom Software | Airoflair',
  description: 'Explore Airoflair custom software for AI-assisted inspection summaries, asset intelligence, maintenance management, planning and workforce training.',
  path: '/digital-products',
  image: '/images/digital-products-tech-hero-v2.png',
  imageAlt: 'Industrial engineers using AI-assisted visual inspection and connected planning tools',
});

function ProductVisual({ id, name, overline }: { id: string; name: string; overline: string }) {
  const label = name.toUpperCase();

  if (id === 'airoflair-ai') {
    return (
      <div className="digital-art digital-art-ai">
        <span>{label}</span>
        <div className="art-topline">Visual review pipeline</div>
        <div className="ai-visual-frame">
          <div className="ai-visual-image">
            <div className="ai-target-box" />
            <div className="ai-heat-zone" />
          </div>
          <div className="ai-visual-side">
            <div className="ai-side-title">AI review queue</div>
            <div className="ai-side-line ok"><span />Corrosion detected</div>
            <div className="ai-side-line ok"><span />Annotated image</div>
            <div className="ai-side-line warn"><span />Engineer review</div>
          </div>
        </div>
        <div className="art-footer-grid">
          <div>
            <strong>Findings</strong>
            <small>Tagged observations</small>
          </div>
          <div>
            <strong>Draft output</strong>
            <small>Editable technical summary</small>
          </div>
        </div>
        <em>{overline}</em>
      </div>
    );
  }

  if (id === 'asset-intelligence') {
    return (
      <div className="digital-art digital-art-network">
        <span>{label}</span>
        <div className="art-topline">Connected asset knowledge</div>
        <div className="asset-knowledge-visual">
          <div className="asset-panel-main">
            <strong>Asset dossier</strong>
            <small>Inspection history · Components · Reports</small>
            <div className="asset-panel-grid">
              <i>Reports</i>
              <i>History</i>
              <i>RBI</i>
              <i>Documents</i>
            </div>
          </div>
          <div className="asset-panel-side reports">Latest report</div>
          <div className="asset-panel-side history">Inspection history</div>
          <div className="asset-panel-side docs">Technical docs</div>
          <div className="asset-panel-side comps">Components</div>
          <div className="asset-link link-a" />
          <div className="asset-link link-b" />
          <div className="asset-link link-c" />
          <div className="asset-link link-d" />
        </div>
        <em>{overline}</em>
      </div>
    );
  }

  if (id === 'maintenance-intelligence') {
    return (
      <div className="digital-art digital-art-maintenance">
        <span>{label}</span>
        <div className="art-topline">Integrity and maintenance status</div>
        <div className="status-ring-row">
          <div className="status-ring">
            <div className="status-ring-inner">
              <b>87%</b>
              <small>Health</small>
            </div>
          </div>
          <div className="status-metrics">
            <div><label>Priority actions</label><strong>04</strong></div>
            <div><label>Open reviews</label><strong>11</strong></div>
            <div><label>Due this week</label><strong>07</strong></div>
          </div>
        </div>
        <div className="metric-bars">
          <i />
          <i />
          <i />
        </div>
        <em>{overline}</em>
      </div>
    );
  }

  if (id === 'planner') {
    return (
      <div className="digital-art digital-art-planner">
        <span>{label}</span>
        <div className="art-topline">Operational planning board</div>
        <div className="planner-visual">
          <div className="planner-head"><b>Jan</b><b>Feb</b><b>Mar</b><b>Apr</b></div>
          <div className="planner-row"><label>Campaign</label><i className="bar-1" /></div>
          <div className="planner-row"><label>RBI</label><i className="bar-2" /></div>
          <div className="planner-row"><label>Shutdown</label><i className="bar-3" /></div>
        </div>
        <em>{overline}</em>
      </div>
    );
  }

  return (
    <div className="digital-art digital-art-learn">
      <span>{label}</span>
      <div className="art-topline">Training and learner tracking</div>
      <div className="learn-visual">
        <div><strong>PPE Essentials</strong><span className="complete">Completed</span></div>
        <div><strong>Cyber Awareness</strong><span className="progress">In progress</span></div>
        <div><strong>Lifting Gear</strong><span className="assigned">Assigned</span></div>
      </div>
      <div className="learn-note">Pass mark 80% · Retakes when needed</div>
      <em>{overline}</em>
    </div>
  );
}

export default function DigitalProductsPage() {
  return (
    <>
      <section className="digital-hero digital-hero-full">
        <div className="digital-hero-media">
          <img
            src="/images/digital-products-tech-hero-v2.png"
            alt="Industrial engineers using a tablet with connected software, planning and analytics overlays in a refinery"
          />
        </div>
        <div className="digital-hero-scrim" />
        <div className="container digital-hero-grid">
          <div className="digital-hero-copy">
            <span className="kicker kicker-invert">AIROFLAIR CUSTOM SOFTWARE</span>
            <h1>Digital Products built around the way your business works.</h1>
            <p>
              From visual inspection intelligence to connected asset knowledge,
              <br />
              maintenance, planning and workforce learning.
              <br />
              Airoflair develops specialist systems to suit your organisation.
            </p>
            <div className="hero-actions">
              <Link href="/contact?product=Custom%20Software" className="btn btn-light btn-lg">
                Discuss a custom build ↗
              </Link>
              <Link href="#solutions" className="btn btn-ghost-light btn-lg">
                Explore solutions
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="solutions">
        <div className="container">
          <div className="section-heading section-heading-center">
            <span className="kicker">THE AIROFLAIR DIGITAL PORTFOLIO</span>
            <h2>Specialist software. Tailored to your operation.</h2>
            <p>
              Each offering can be scoped as a standalone solution or as part of a broader integrated environment.
              Pricing is determined by your implementation requirements.
            </p>
          </div>

          <div className="digital-detail-list">
            {digitalProducts.map((p) => (
              <article className="digital-detail" id={p.id} key={p.id}>
                <div className="digital-index">{p.number}</div>
                <div className="digital-detail-copy">
                  <span className="kicker">{p.overline}</span>
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <ul className="check-list">
                    {p.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <Link className="text-link" href={`/contact?product=${encodeURIComponent(p.name)}`}>
                    Discuss {p.name} ↗
                  </Link>
                </div>
                <ProductVisual id={p.id} name={p.name} overline={p.overline} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading section-heading-center">
            <span className="kicker">COMPANY-LEVEL CONTROL</span>
            <h2>Built for connected teams and controlled operations.</h2>
            <p>
              Proposed custom implementations can support shared company identity with dedicated product administration.
            </p>
          </div>
          <div className="mode-cards admin-cards">
            <article>
              <span className="mode-number">AIROFLAIR ADMINISTRATION</span>
              <h3>Super Admin oversight</h3>
              <p>
                Airoflair-level visibility over company registrations, product configuration, company access and usage.
              </p>
            </article>
            <article>
              <span className="mode-number">COMPANY ADMINISTRATION</span>
              <h3>People and permissions</h3>
              <p>
                Company administrators manage departments, users, assignments and access to the products included in their implementation.
              </p>
            </article>
            <article>
              <span className="mode-number">USER EXPERIENCE</span>
              <h3>Role-appropriate workspaces</h3>
              <p>
                Users see relevant training, planning, inspection or asset-information tools assigned to them.
              </p>
            </article>
          </div>
          <p className="concept-note">
            These are custom-software capabilities to be scoped and developed; this website is not a live Digital Products signup or subscription portal.
          </p>
        </div>
      </section>

      <section className="closing-banner">
        <div className="container closing-grid">
          <div>
            <span className="kicker">CUSTOM SOFTWARE BY AIROFLAIR</span>
            <h2>Tell us what you need to build.</h2>
          </div>
          <Link className="btn btn-primary btn-lg" href="/contact?product=Digital%20Products">
            Talk to Airoflair ↗
          </Link>
        </div>
      </section>
    </>
  );
}
