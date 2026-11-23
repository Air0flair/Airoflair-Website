import Link from 'next/link';
import Icon from './Icon';
import { digitalProducts } from '@/lib/products';

export function SectionHeading({ label, title, description, centered = false }: { label?: string; title: string; description?: string; centered?: boolean }) {
  return <div className={`section-heading ${centered ? 'centered' : ''}`}>{label ? <span className="eyebrow">{label}</span> : null}<h2>{title}</h2>{description ? <p>{description}</p> : null}</div>;
}

export function ProductGrid({ limit }: { limit?: number }) {
  return <div className="products-grid">
    {digitalProducts.slice(0, limit).map((p, index) => <Link href={`/digital-products#${p.id}`} className={`product-tile tile-${p.color}`} key={p.id}>
      <span className={`tile-icon icon-${p.color}`}><Icon name={p.icon} size={23}/></span>
      <span className="tile-number">0{index + 1}</span>
      <span className="tile-category">{p.category}</span>
      <h3>{p.name}</h3><p>{p.summary}</p>
      <span className="tile-link">Explore product <Icon name="arrow" size={17}/></span>
    </Link>)}
  </div>;
}

export function ContactCTA({ title = 'Let’s build a better way to work.', text = 'Talk to us about your team, your systems and the outcomes you want to achieve.', button = 'Get in touch', subject = 'General enquiry' }: { title?: string; text?: string; button?: string; subject?: string }) {
  return <section className="container cta-wrap"><div className="cta-panel"><div><span className="eyebrow eyebrow-light">START A CONVERSATION</span><h2>{title}</h2><p>{text}</p></div><Link className="btn btn-white" href={`/contact?product=${encodeURIComponent(subject)}`}>{button} <Icon name="arrow" size={18}/></Link></div></section>;
}

export function PlanningPreview() {
  const dates = ['Mon 03', 'Tue 04', 'Wed 05', 'Thu 06', 'Fri 07', 'Mon 10', 'Tue 11'];
  return <div className="planning-preview" aria-label="Illustrative project timeline preview">
    <div className="preview-top"><div><span className="preview-kicker">PROJECT SCHEDULE</span><strong>Shutdown planning</strong></div><span className="preview-pill">Concept preview</span></div>
    <div className="plan-table"><div className="plan-row plan-head"><div>Department</div>{dates.map(d=><div key={d}>{d}</div>)}</div>
      {[{dept:'Inspection',label:'UT campaign',left:1,width:3,color:'blue'},{dept:'Maintenance',label:'Pump overhaul',left:2,width:3,color:'purple'},{dept:'Operations',label:'System return',left:4,width:3,color:'green'}].map(item=><div className="plan-row" key={item.dept}><div className="plan-dept">{item.dept}</div><div className="plan-track"><span className={`plan-task task-${item.color}`} style={{left:`${(item.left-1)*100/7}%`,width:`${item.width*100/7}%`}}>{item.label}</span></div></div>)}
    </div>
    <div className="preview-bottom"><span><span className="preview-dot"/> Department-based schedule</span><span>Movable activity tiles planned</span></div>
  </div>;
}

export function LearningPreview() {
  return <div className="learning-preview" aria-label="Illustrative training dashboard preview">
    <div className="preview-top"><div><span className="preview-kicker">LEARNING MANAGEMENT</span><strong>Team training overview</strong></div><span className="preview-pill">Concept preview</span></div>
    <div className="learning-stats"><div><strong>80%</strong><span>Pass mark</span></div><div><strong>04</strong><span>Sample modules</span></div><div><strong>∞</strong><span>Users per company</span></div></div>
    {[['Hearing protection','Completed','100%'],['PPE essentials','In progress','63%'],['Lifting equipment','Assigned','0%'],['Cyber security awareness','Assigned','0%']].map(([name,state,percentage])=><div className="learning-row" key={name}><div><strong>{name}</strong><span>{state}</span></div><div className="learning-track"><i style={{width:percentage}}/></div><b>{percentage}</b></div>)}
    <p className="mockup-disclaimer">Illustrative interface only — no training records are connected.</p>
  </div>;
}
