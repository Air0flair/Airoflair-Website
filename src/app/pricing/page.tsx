import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import Plans from '@/components/Plans';
import { INSPECT_SIGNUP_URL } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Airoflair Inspect Pricing | Company Plans',
  description: 'Compare Airoflair Inspect plans for mobile inspections, templates and reporting. Connect and Digital Products are quoted as custom solutions.',
  path: '/pricing',
  image: '/images/pricing-integrity-tech-hero.webp',
  imageAlt: 'Modern skyscraper skyline used for Airoflair inspection management pricing',
});

const steps = [
  { number: '01', title: 'Plan', detail: 'Templates & assignments' },
  { number: '02', title: 'Inspect', detail: 'Capture results in the field' },
  { number: '03', title: 'Review', detail: 'Approvals & integrity controls' },
  { number: '04', title: 'Report', detail: 'Professional PDF outputs' },
];

export default function PricingPage() {
  return (
    <main className="pricing-tech-page">
      <section className="pricing-tech-hero" aria-labelledby="pricing-tech-title">
        <div className="pricing-tech-hero-photo">
          <img src="/images/pricing-integrity-tech-hero.webp" alt="Modern skyscrapers against an evening skyline" />
        </div>
        <div className="pricing-tech-hero-shade" aria-hidden="true" />
        <div className="container pricing-tech-hero-inner">
          <div className="pricing-tech-hero-copy">
            <span className="kicker kicker-invert">AIROFLAIR INSPECT / COMPANY PRICING</span>
            <h1 id="pricing-tech-title">Inspection management.<span> A plan for your team.</span></h1>
            <p>
              From assigned inspections and offline field capture to report review and sign-off,
              choose the Inspect plan that supports your company's workflow.
            </p>
            <div className="hero-actions">
              <a className="btn btn-light btn-lg" href="#inspect-plans">Compare Inspect plans ↗</a>
              <a className="btn btn-ghost-light btn-lg" href={INSPECT_SIGNUP_URL}>Create company account</a>
            </div>
            <div className="pricing-tech-hero-tags" aria-label="Inspect capabilities">
              <span>Company templates</span>
              <span>Offline inspections</span>
              <span>Professional reporting</span>
            </div>
          </div>
        </div>
      </section>

      <div className="pricing-tech-rail" aria-label="Inspect reporting workflow">
        <div className="container pricing-tech-rail-inner">
          {steps.map((step) => (
            <div className="pricing-tech-rail-item" key={step.number}>
              <span>{step.number}</span>
              <div><strong>{step.title}</strong><small>{step.detail}</small></div>
            </div>
          ))}
        </div>
      </div>

      <section className="section pricing-tech-plans" id="inspect-plans">
        <div className="container">
          <div className="section-heading section-heading-center pricing-tech-heading">
            <span className="kicker">AIROFLAIR INSPECT</span>
            <h2>Company plans built around real inspection work.</h2>
            <p>Choose from the existing Inspect company plans. Connect and Digital Products are scoped and quoted separately as custom solutions.</p>
          </div>
          <Plans />
          <p className="pricing-footnote">Displayed prices are in USD. Billing details, trial terms and feature entitlements are confirmed within the Inspect portal.</p>
        </div>
      </section>

      <section className="section pricing-tech-custom" aria-labelledby="pricing-custom-title">
        <div className="container pricing-tech-custom-grid">
          <div className="pricing-tech-custom-copy">
            <span className="kicker kicker-invert">BEYOND STANDARD INSPECT PLANS</span>
            <h2 id="pricing-custom-title">An enterprise system designed for your operation.</h2>
            <p>Connect brings asset integrity and inspection information into one configured environment. Airoflair Digital Products can be tailored to your organisation, requirements and deployment approach.</p>
            <Link href="/contact?product=Custom%20Software" className="btn btn-light btn-lg">Discuss a custom solution ↗</Link>
          </div>
          <div className="pricing-tech-custom-choices">
            <Link href="/connect" className="pricing-tech-custom-card">
              <span>ENTERPRISE INTEGRITY MANAGEMENT</span>
              <strong>Connect</strong>
              <small>Integrated asset information, inspection plans, integrity controls and intelligence.</small>
              <b>Explore Connect ↗</b>
            </Link>
            <Link href="/digital-products" className="pricing-tech-custom-card">
              <span>CUSTOM SOFTWARE</span>
              <strong>Digital Products</strong>
              <small>Tailored AI, asset intelligence, maintenance, planning and learning solutions.</small>
              <b>Explore Digital Products ↗</b>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
