import { useState } from 'react';
import { GROUPS, changeSelection, customItems, customPrice, money, menuPrice, type Selection } from '../lib/menu';
import { Check } from './Icons';
export default function PizzaBuilder() {
  const [selection, setSelection] = useState<Selection>({});
  const items = customItems(selection);
  const hasSize = Boolean(selection.size?.length);
  return <section id="custom" aria-labelledby="builder-title" className="builder">
    <div className="builder-banner"><span aria-hidden="true"/><h2 id="builder-title">Build your own</h2><span aria-hidden="true"/></div>
    <div className="builder-inner shell grid gap-8 px-4 py-5 md:grid-cols-[minmax(0,1fr)_19rem] md:px-8 md:py-8">
      <div className="builder-fields min-w-0 space-y-7">
        {GROUPS.map(group => <fieldset className="min-w-0 border-0 p-0" key={group.id}>
          <legend className="group-title">{group.label}</legend>
          <div className={group.single ? 'size-grid grid grid-cols-2 gap-2 sm:grid-cols-4' : 'topping-grid grid grid-cols-1 gap-2 sm:grid-cols-2'}>
            {group.items.map(item => {
              const checked = (selection[group.id] ?? []).includes(item.id);
              return <label className={`option ${group.single ? 'size-option' : 'topping-option'} ${checked ? 'selected' : ''}`} key={item.id}>
                <input className="sr-only" type={group.single ? 'radio' : 'checkbox'} name={group.id} value={item.id} checked={checked} onChange={()=>setSelection(previous=>changeSelection(previous,group.id,item.id))}/>
                {!group.single && <span className="selection-square small" aria-hidden="true">{checked && <Check/>}</span>}
                <span className="option-copy"><span className="option-name">{item.name}</span>{item.detail && <span className="option-detail">{item.detail}</span>}</span>
                <span className="option-price">+{menuPrice(item.price)}</span>
              </label>;
            })}
          </div>
        </fieldset>)}
      </div>
      <aside className="order-summary" aria-label="Custom pizza summary">
        <div className="receipt-header"><h3>Your pizza</h3><button className="reset-button" type="button" onClick={()=>setSelection({})} disabled={items.length===0}>Reset</button></div>
        {!hasSize && <p className="size-notice">Choose a size to complete your pizza.</p>}
        {items.length ? <ul className="receipt-list">{items.map(item => <li key={`${item.groupId}-${item.id}`}><span>{item.name}</span><span>{money(item.price)}</span></li>)}</ul> : <p className="receipt-empty">Your selections will appear here.</p>}
        <div className="receipt-total" aria-live="polite" aria-atomic="true"><span>Custom total</span><strong>{money(customPrice(selection))}</strong></div>
        <p className="demo-note">Demo only · no payment or order is submitted.</p>
      </aside>
    </div>
  </section>;
}
