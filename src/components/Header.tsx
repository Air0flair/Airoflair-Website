'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import logo from '@/assets/images/logo.png';
import { INSPECT_LOGIN_URL, INSPECT_SIGNUP_URL } from '@/lib/site';

const navigation = [
  {label:'Home', href:'/'},
  {label:'Inspect', href:'/inspect'},
  {label:'Connect', href:'/connect'},
  {label:'Digital Products', href:'/digital-products'},
  {label:'Pricing', href:'/pricing'},
  {label:'Contact', href:'/contact'},
];

export default function Header() {
  const [isOpen, setOpen] = useState(false);
  const pathname = usePathname();
  return <header className="site-header">
    <div className="container header-inner">
      <Link href="/" className="brand-logo" aria-label="Airoflair home" onClick={()=>setOpen(false)}>
        <Image src={logo} alt="Airoflair Engineering Data Systems" priority />
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map(n=><Link key={n.href} href={n.href} className={pathname===n.href?'nav-link active':'nav-link'}>{n.label}</Link>)}
      </nav>
      <div className="header-actions">
        <a className="btn btn-primary header-signup" href={INSPECT_SIGNUP_URL}>Sign Up <span aria-hidden="true">↗</span></a>
        <a className="header-login" href={INSPECT_LOGIN_URL} target="_blank" rel="noopener noreferrer">Login</a>
        <button type="button" className="menu-toggle" aria-label={isOpen?'Close menu':'Open menu'} aria-expanded={isOpen} aria-controls="mobile-navigation" onClick={()=>setOpen(!isOpen)}>
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
    {isOpen&&<nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
      {navigation.map(n=><Link key={n.href} href={n.href} className={pathname===n.href?'mobile-link active':'mobile-link'} onClick={()=>setOpen(false)}>{n.label}</Link>)}
      <a href={INSPECT_SIGNUP_URL} className="btn btn-primary" onClick={()=>setOpen(false)}>Sign Up ↗</a>
      <a href={INSPECT_LOGIN_URL} className="btn btn-outline" target="_blank" rel="noopener noreferrer" onClick={()=>setOpen(false)}>Login</a>
    </nav>}
  </header>;
}
