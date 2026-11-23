import Link from 'next/link';
import { inspectPlans, INSPECT_SIGNUP_URL } from '@/lib/site';

export default function Plans() {
  return <div className="plans-grid">
    {inspectPlans.map(plan=><article key={plan.name} className={`plan-card${'featured' in plan && plan.featured?' featured':''}`}>
      {'featured' in plan && plan.featured ? <span className="plan-popular">MOST POPULAR</span>:null}
      <div className="plan-top"><span className="plan-name">{plan.name}</span><span className="plan-users">{plan.users}</span></div>
      <div className="plan-price">{plan.monthly}{!('custom' in plan && plan.custom) && <span> / month</span>}</div>
      <p className="plan-annual">{'custom' in plan && plan.custom ? plan.annual : `${plan.annual} / year`}</p>
      <p className="plan-description">{plan.description}</p>
      <div className="plan-divider"/>
      <ul className="tick-list">{plan.features.map(f=><li key={f}>{f}</li>)}</ul>
      {'custom' in plan && plan.custom ? <Link href="/contact?product=Inspect%20Enterprise" className="btn btn-outline btn-full">Request a proposal</Link> : <a href={INSPECT_SIGNUP_URL} className="btn btn-primary btn-full">Start with {plan.name} ↗</a>}
    </article>)}
  </div>;
}
