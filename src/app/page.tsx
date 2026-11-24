import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import ProductBrandLogo from '@/components/ProductBrandLogo';
import { APP_STORE_URL, GOOGLE_PLAY_URL, INSPECT_LOGIN_URL, INSPECT_SIGNUP_URL, digitalProducts } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Airoflair | Inspection & Asset Integrity Software',
  description: 'Airoflair delivers inspection management software, offline inspection reporting and asset integrity solutions for oil and gas and industrial teams.',
  path: '/',
  image: '/images/airoflair-home-hero-restored.webp',
  imageAlt: 'Offshore platform with digital inspection and asset integrity monitoring',
});

export default function Home() {
  return <>
    {/* Full-bleed editorial hero: one industrial image, not a split-panel layout. */}
    <section className="airo-landing" id="home" aria-label="Airoflair inspection management">
      <div className="airo-landing-visual">
        <img
          src="/images/airoflair-home-hero-restored.webp"
          alt="Offshore oil and gas platform with digital inspection and asset integrity visualisations"
          width={1672}
          height={941}
          loading="eager"
          fetchPriority="high"
        />
      </div>
      <div className="airo-landing-shade" aria-hidden="true" />
      <div className="container airo-landing-inner">
        <div className="airo-landing-content">
          <h1>Inspection.<br/>Integrity.<br/><span>Intelligence.</span></h1>
          <p className="airo-landing-lede">From field inspections to confidently managed asset integrity.</p>
          <p className="airo-landing-description">Airoflair Inspect connects your team, inspection templates, offline capture, approvals and professional reports in one practical platform.</p>
          <div className="airo-landing-actions">
            <a href={INSPECT_SIGNUP_URL} className="airo-landing-primary">Start with Inspect <span aria-hidden="true">↗</span></a>
            <Link href="/inspect" className="airo-landing-secondary">Explore Inspect <span aria-hidden="true">→</span></Link>
          </div>
          <div className="airo-landing-login">Already an Inspect customer? <a href={INSPECT_LOGIN_URL} target="_blank" rel="noopener noreferrer">Log in to your portal <span aria-hidden="true">↗</span></a></div>
        </div>
        <div className="airo-landing-side-label" aria-hidden="true">OFFSHORE &nbsp; / &nbsp; ENERGY &nbsp; / &nbsp; INDUSTRY</div>
      </div>
    </section>

    <nav className="airo-solution-rail home-width" aria-label="Airoflair solutions">
      <div className="container airo-solution-rail-inner">
        <Link href="/inspect" className="airo-solution-link airo-solution-featured">
          <span className="airo-solution-number">01</span>
          <span className="airo-solution-copy"><strong>Inspect</strong><small>Capture · Inspect · Report</small></span>
          <span className="airo-solution-arrow" aria-hidden="true">↗</span>
        </Link>
        <Link href="/connect" className="airo-solution-link">
          <span className="airo-solution-number">02</span>
          <span className="airo-solution-copy"><strong>Connect</strong><small>Enterprise integrity management</small></span>
          <span className="airo-solution-arrow" aria-hidden="true">↗</span>
        </Link>
        <Link href="/digital-products" className="airo-solution-link">
          <span className="airo-solution-number">03</span>
          <span className="airo-solution-copy"><strong>Digital Products</strong><small>Custom software for industry</small></span>
          <span className="airo-solution-arrow" aria-hidden="true">↗</span>
        </Link>
      </div>
    </nav>

    <div className="home-inspect-story">
    <section className="section home-inspect-modes home-width"><div className="container">
      <div className="section-heading section-heading-center"><ProductBrandLogo product="inspect" centered /><h2>One inspection app. Three ways to work.</h2><p>Built around real workflows for inspection contractors, engineers and organisations managing field inspections.</p></div>
      <div className="mode-cards">
        <article><span className="mode-number">01 / COMPANY LOGIN</span><h3>Inspection management for teams</h3><p>Approved templates, user assignments, inspection controls, review and reporting — managed from your company portal.</p><Link href="/inspect#company-workflows" className="text-link">Company workflows ↗</Link></article>
        <article><span className="mode-number">02 / SINGLE USER</span><h3>Independent professional reporting</h3><p>Create detailed inspection reports directly in the mobile app, with useful engineering data tools included.</p><Link href="/inspect#mobile-app" className="text-link">Mobile experience ↗</Link></article>
        <article><span className="mode-number">03 / QUICK INSPECT</span><h3>Simple inspections. Free to use.</h3><p>Capture essential inspection information and photographs with a fast, straightforward workflow.</p><Link href="/inspect#mobile-app" className="text-link">Discover Quick Inspect ↗</Link></article>
      </div>
      <div className="home-integrity-ribbon">
        <div className="home-integrity-image"><img src="/images/inspect-integrity-tech.webp" alt="Illustrative industrial inspection team and digitally connected integrity observations" loading="lazy" /></div>
        <div className="home-integrity-caption"><span>INSPECTION INTELLIGENCE</span><strong>Inspection data that works beyond the field.</strong><p>Bring the right observations, asset information and reporting into one consistent workflow.</p></div>
      </div>
    </div></section>

    <section className="section section-soft home-inspect-feature home-width"><div className="container feature-split">
      <div className="feature-visual inspect-product-scene"><img src="/images/inspect-mobile-industrial-scene.webp" alt="Airoflair Inspect mobile interface in a professional offshore inspection control room" loading="lazy" width="1586" height="992" /></div>
      <div className="feature-copy"><span className="kicker">CAPTURE · INSPECT · REPORT</span><h2>Made for inspectors. Built for companies.</h2><p>Set up company inspection templates in the portal, assign work to inspectors and capture results in the field. Manage inspections through review and sign-off before issuing professional reports.</p>
        <ul className="check-list"><li>Company-controlled inspection templates</li><li>Inspection results, photos and drawings</li><li>Anomaly management and equipment records</li><li>Temporary repairs and risk-based inspection</li><li>Professional reporting and Reports Centre</li></ul>
        <div className="inline-actions"><Link href="/inspect" className="btn btn-primary">View the Inspect platform ↗</Link><a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="text-link">App Store ↗</a><a href={GOOGLE_PLAY_URL} target="_blank" rel="noopener noreferrer" className="text-link">Google Play ↗</a></div>
      </div>
    </div></section>
    </div>

    <section className="section home-width"><div className="container connect-editorial">
      <div className="editorial-copy"><ProductBrandLogo product="connect" /><h2>Enterprise integrity management. Connected by design.</h2><p>Connect is Airoflair's configurable platform for asset owners and industrial organisations that need inspection, integrity and asset information managed together.</p>
        <div className="editorial-columns"><span>Asset hierarchy & components</span><span>Inspection plans & results</span><span>Anomaly & temporary repairs</span><span>Integrity dashboards & intelligence</span></div>
        <Link href="/connect" className="btn btn-dark">Explore Connect ↗</Link>
      </div>
      <div className="photo-panel"><img src="/images/asset-intelligence-tech.webp" alt="Illustrative industrial asset integrity monitoring with digitally connected plant and pipework" loading="lazy"/></div>
    </div></section>

    <section className="section section-soft home-width"><div className="container">
      <div className="section-heading section-heading-between"><div><span className="kicker">AIROFLAIR CUSTOM SOFTWARE</span><h2>Digital Products built around your operation.</h2><p>Specialist software concepts that can be scoped and developed to suit your company's processes and teams.</p></div><Link href="/digital-products" className="btn btn-outline">Explore Digital Products ↗</Link></div>
      <div className="digital-mini-grid">{digitalProducts.map(p=><Link href={`/digital-products#${p.id}`} className="digital-mini-card" key={p.id}><span className="mini-index">{p.number}</span><span className="digital-mini-kicker">{p.overline}</span><h3>{p.name}</h3><p>{p.description}</p><span className="tile-action">Explore solution ↗</span></Link>)}</div>
    </div></section>

    <section className="section home-width"><div className="container cta-split">
      <div className="cta-photo"><img src="/images/cta-tech-integrity.webp" alt="Industrial asset integrity and inspection planning with digital maintenance intelligence" loading="lazy"/></div>
      <div className="cta-info"><span className="kicker">READY TO GET STARTED?</span><h2>Bring your inspection workflow together.</h2><p>Start with Airoflair Inspect, or talk to the team about a custom enterprise integrity or digital software solution.</p><div className="hero-actions"><a href={INSPECT_SIGNUP_URL} className="btn btn-primary">Sign up for Inspect ↗</a><Link href="/contact" className="btn btn-outline">Talk to Airoflair</Link></div></div>
    </div></section>
  </>;
}
