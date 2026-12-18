import { useState } from 'react';
import Header from './components/Header';
import ClassicMenu from './components/ClassicMenu';
import PizzaBuilder from './components/PizzaBuilder';
export default function App() {
  const [classic, setClassic] = useState('pepperoni');
  return <div id="top" className="page">
    <a href="#classics" className="skip-link">Skip to menu</a>
    <Header/>
    <main>
      <section className="hero">
        <h1 className="hero-title">Pick your pizza<span aria-hidden="true" className="hero-underline"/></h1>
        <div className="menu-layout shell">
          <div className="hero-photo"><img src={`${import.meta.env.BASE_URL}images/pizza-hero.webp`} alt="A slice of pepperoni pizza being lifted with melted cheese stretching from the pie" width="1890" height="832" fetchPriority="high"/></div>
          <ClassicMenu selected={classic} onSelect={setClassic}/>
        </div>
      </section>
      <PizzaBuilder/>
    </main>
    <footer className="site-footer"><div className="shell flex flex-wrap items-center justify-between gap-3 px-4 py-5"><span>Bonnie’s Pizza Parlor</span><span>Portfolio demo by Mai C.</span><a href="#top">Back to top ↑</a></div></footer>
  </div>;
}
