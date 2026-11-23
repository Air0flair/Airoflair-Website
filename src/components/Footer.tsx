import Image from 'next/image';
import Link from 'next/link';
import logo from '@/assets/images/logo.png';
import facebookIcon from '@/assets/images/facebook.svg';
import instagramIcon from '@/assets/images/instagram.svg';
import xIcon from '@/assets/images/X.svg';
import linkedinIcon from '@/assets/images/linkedin.svg';
import { INSPECT_SIGNUP_URL } from '@/lib/site';

const socials = [
  {name:'Facebook',url:'https://www.facebook.com/airoflair',icon:facebookIcon},
  {name:'Instagram',url:'https://www.instagram.com/airoflair/',icon:instagramIcon},
  {name:'X',url:'https://twitter.com/airoflair',icon:xIcon},
  {name:'LinkedIn',url:'https://www.linkedin.com/company/airoflair',icon:linkedinIcon},
];

export default function Footer() {
  return <footer className="footer">
    <div className="container footer-main">
      <div className="footer-intro"><Link href="/" aria-label="Airoflair home"><Image src={logo} alt="Airoflair" width={190}/></Link><p>Purpose-built software for professional inspection, asset integrity and industrial operations.</p></div>
      <div className="footer-column"><h3>Platforms</h3><Link href="/inspect">Airoflair Inspect</Link><Link href="/connect">Connect</Link><Link href="/pricing">Inspect Pricing</Link><a href={INSPECT_SIGNUP_URL}>Company Signup</a></div>
      <div className="footer-column"><h3>Custom Software</h3><Link href="/digital-products#airoflair-ai">Airoflair AI</Link><Link href="/digital-products#asset-intelligence">Asset Intelligence</Link><Link href="/digital-products#maintenance-intelligence">Maintenance Intelligence</Link><Link href="/digital-products#planner">Planner</Link><Link href="/digital-products#learn">Learn</Link></div>
      <div className="footer-column"><h3>Contact</h3><a href="mailto:info@airoflair.com">info@airoflair.com</a><a href="mailto:support@airoflair.com">support@airoflair.com</a><Link href="/contact">Contact Airoflair</Link></div>
    </div>
    <div className="container footer-base"><span>© {new Date().getFullYear()} Airoflair. All rights reserved.</span>
      <div className="footer-extras"><div className="footer-legal"><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms-of-service">Terms of Service</Link></div><div className="footer-social" aria-label="Social media">{socials.map(s=><a key={s.name} aria-label={`Airoflair on ${s.name}`} href={s.url} target="_blank" rel="noopener noreferrer"><Image src={s.icon} alt="" width={19} height={19}/></a>)}</div></div>
    </div>
  </footer>;
}
