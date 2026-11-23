'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Icon from './Icon';
import { digitalProducts } from '@/lib/products';

/** Digital Products are custom builds. This is an enquiry scoping tool, not checkout. */
export default function CustomBuildSelector() {
  const [selected, setSelected] = useState<string[]>(['airoflair-ai']);
  const [allProducts, setAllProducts] = useState(false);
  const names = useMemo(() => digitalProducts.filter(p => selected.includes(p.id)).map(p => p.name), [selected]);
  const count = allProducts ? digitalProducts.length : selected.length;
  const message = allProducts
    ? 'Custom Digital Products build — complete five-product suite'
    : `Custom Digital Products build — ${names.join(', ')}`;

  function toggle(id: string) {
    setAllProducts(false);
    setSelected(previous => allProducts ? [id] : previous.includes(id) ? previous.filter(v => v !== id) : [...previous, id]);
  }

  return <div className="custom-scope">
    <div className="custom-scope-intro">
      <div><span className="eyebrow">PLAN YOUR CUSTOM SOLUTION</span><h3>Choose the capabilities you want to discuss.</h3><p>Select one or more products. We will work with your company to define the modules, workflows, user roles, integrations and deployment requirements.</p></div>
      <span className="custom-scope-note"><Icon name="layers" size={20}/> Tailored to your operation</span>
    </div>
    <div className="custom-scope-grid">
      {digitalProducts.map(product => <label className={`custom-scope-option ${selected.includes(product.id) && !allProducts ? 'is-selected' : ''}`} key={product.id}>
        <input type="checkbox" checked={selected.includes(product.id) && !allProducts} onChange={() => toggle(product.id)}/>
        <span className={`selector-mark icon-${product.color}`}><Icon name={product.icon} size={22}/></span>
        <span><strong>{product.name}</strong><small>{product.category}</small></span>
      </label>)}
    </div>
    <div className="custom-scope-footer">
      <label className="custom-scope-all"><input type="checkbox" checked={allProducts} onChange={e => { setAllProducts(e.target.checked); if (e.target.checked) setSelected(digitalProducts.map(p => p.id)); else setSelected([]); }}/><span>Discuss the complete Digital Products suite</span></label>
      <div className="custom-scope-action"><span>{count} {count === 1 ? 'product' : 'products'} selected · Custom quotation</span>
        {count > 0 ? <Link className="btn btn-dark" href={`/contact?product=${encodeURIComponent(message)}`}>Request a tailored proposal <Icon name="arrow" size={17}/></Link> : <span className="custom-scope-hint">Select a product to continue.</span>}
      </div>
    </div>
  </div>;
}
