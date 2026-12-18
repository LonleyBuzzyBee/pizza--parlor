import { CLASSICS, classicPrice, menuPrice, money } from '../lib/menu';
import { Arrow, Check } from './Icons';
type Props = { selected: string; onSelect: (id: string) => void };
export default function ClassicMenu({selected,onSelect}: Props) {
  return <section id="classics" aria-labelledby="classic-title" className="classic-section px-3 py-4 sm:px-6 md:px-8">
    <h2 id="classic-title" className="sr-only">Classic pizzas</h2>
    <fieldset className="m-0 min-w-0 p-0 border-0">
      <legend className="sr-only">Choose a classic pizza</legend>
      {CLASSICS.map(item => <label key={item.id} className={`classic-row ${selected === item.id ? 'selected' : ''}`}>
        <input className="sr-only" type="radio" name="classic" checked={selected === item.id} onChange={()=>onSelect(item.id)} value={item.id}/>
        <span className="selection-square" aria-hidden="true">{selected === item.id && <Check/>}</span>
        <span className="classic-name">{item.name}</span>
        <span className="classic-price">{menuPrice(item.price)}</span>
      </label>)}
    </fieldset>
    <div className="classic-total flex items-center justify-between gap-3" aria-live="polite"><span>Classic total</span><strong>{money(classicPrice(selected))}</strong></div>
    <a className="primary-action flex items-center justify-center gap-4" href="#custom">Build your own <Arrow/></a>
  </section>;
}
