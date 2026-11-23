import Icon from '@/components/Icon';
import { inspectPlans, INSPECT_SIGNUP } from '@/lib/products';

/** Shared Inspect pricing presentation: the same plans on Inspect and Pricing. */
export default function InspectPlans() {
  return (
    <>
      <div className="pricing-cards inspect-plan-grid">
        {inspectPlans.map(plan => (
          <article className={`pricing-card ${plan.popular ? 'pricing-popular' : ''}`} key={plan.name}>
            {plan.popular && <span className="popular-flag">MOST POPULAR</span>}
            <span className="plan-name">{plan.name}</span>
            <div className="plan-price">{plan.monthly}{plan.name !== 'Enterprise' && <small>/month</small>}</div>
            <p className="plan-yearly">{plan.name === 'Enterprise' ? plan.yearly : `${plan.yearly} / year`}</p>
            <div className="plan-user">{plan.users}</div>
            <p className="plan-description">{plan.description}</p>
            <ul>{plan.features.map(feature => <li key={feature}><Icon name="check" size={15}/>{feature}</li>)}</ul>
            <a
              href={plan.name === 'Enterprise' ? '/contact?product=Inspect%20Enterprise' : INSPECT_SIGNUP}
              className={`btn ${plan.popular ? 'btn-dark' : 'btn-outline'} full-width`}
            >
              {plan.name === 'Enterprise' ? 'Contact us' : 'Choose plan'} <Icon name="arrow" size={16}/>
            </a>
          </article>
        ))}
      </div>
      <p className="pricing-note">Final subscription terms, entitlements and trial conditions are confirmed in the Inspect signup and billing portal. Enterprise projects are quoted individually.</p>
    </>
  );
}
