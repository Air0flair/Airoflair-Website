'use client';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';

declare global {
  interface Window {
    grecaptcha?: { ready:(callback:()=>void)=>void; execute:(siteKey:string, opts:{action:string})=>Promise<string> };
    __RECAPTCHA_SITE_KEY__?:string;
  }
}

type FormData = {firstName:string;lastName:string;phone:string;email:string;message:string};
const EMPTY:FormData = {firstName:'',lastName:'',phone:'',email:'',message:''};
const CONTACT_ENDPOINT = (process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || '').trim();

export default function ContactForm() {
  const [form,setForm] = useState<FormData>(EMPTY);
  const [status,setStatus] = useState<'idle'|'sending'|'success'|'error'>('idle');
  const [error,setError] = useState('');

  useEffect(()=>{
    // Keeps static export compatibility; no server-side useSearchParams dependency.
    const product = new URLSearchParams(window.location.search).get('product');
    if(product) setForm(prev=>({...prev,message:`I would like to discuss ${product}.\n\n`}));
  },[]);

  function change(field:keyof FormData,value:string) { setForm(prev=>({...prev,[field]:value})); }

  async function recaptchaToken() {
    const key=(window.__RECAPTCHA_SITE_KEY__||'').trim();
    if(!key) throw new Error('reCAPTCHA is not configured. Check NEXT_PUBLIC_RECAPTCHA_SITE_KEY and redeploy.');
    if(!window.grecaptcha) throw new Error('reCAPTCHA has not loaded. Refresh the page and try again.');
    const api=window.grecaptcha;
    return await new Promise<string>((resolve,reject)=>{
      api.ready(()=>{api.execute(key,{action:'contact'}).then(resolve).catch(reject);});
    });
  }

  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('sending'); setError('');
    try {
      if(!CONTACT_ENDPOINT) throw new Error('Contact service is not configured. Check NEXT_PUBLIC_CONTACT_ENDPOINT.');
      const token=await recaptchaToken();
      if(!token) throw new Error('reCAPTCHA did not return a token. Please try again.');
      const response=await fetch(CONTACT_ENDPOINT,{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({...form,recaptchaToken:token,recaptchaAction:'contact'}),
      });
      if(!response.ok) {
        const message=await response.text().catch(()=> '');
        throw new Error(message || `Message could not be sent (${response.status}).`);
      }
      setStatus('success'); setForm(EMPTY);
    } catch(e) { setStatus('error'); setError(e instanceof Error? e.message:'Message could not be sent.'); }
  }

  return <form className="contact-form" onSubmit={submit}>
    <div className="form-grid">
      <label>First name<input required autoComplete="given-name" value={form.firstName} onChange={e=>change('firstName',e.target.value)} placeholder="First name"/></label>
      <label>Last name<input required autoComplete="family-name" value={form.lastName} onChange={e=>change('lastName',e.target.value)} placeholder="Last name"/></label>
      <label>Contact number<input required autoComplete="tel" type="tel" value={form.phone} onChange={e=>change('phone',e.target.value)} placeholder="Contact number"/></label>
      <label>Email address<input required autoComplete="email" type="email" value={form.email} onChange={e=>change('email',e.target.value)} placeholder="name@company.com"/></label>
      <label className="form-wide">How can we help?<textarea required rows={6} value={form.message} onChange={e=>change('message',e.target.value)} placeholder="Tell us about your company, product or project requirements"/></label>
    </div>
    <div className="form-footer"><button className="btn btn-primary" type="submit" disabled={status==='sending'}>{status==='sending'?'Sending message…':'Send enquiry ↗'}</button><p>Protected by reCAPTCHA. View our <a href="/privacy-policy">Privacy Policy</a>.</p></div>
    {status==='success'&&<p className="form-alert success" role="status">Your message was sent successfully.</p>}
    {status==='error'&&<p className="form-alert error" role="alert">{error}</p>}
  </form>;
}
