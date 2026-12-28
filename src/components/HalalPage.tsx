import React from 'react';
import { HALAL_PAGE, BRAND, isTodo } from '../data/brand';
import { CanRow } from './LitCan';

/**
 * Quality and standards: how Grizzly Energy is crafted and the standards behind every can.
 */
export const HalalPage: React.FC<{ onNavigate: (url: string) => void }> = ({ onNavigate }) => {
  const facts = [
    { title: 'Clean ingredients', text: `Every can of ${BRAND.name} is crafted with natural caffeine, B vitamins and electrolytes.`, detail: HALAL_PAGE.certificate },
    { title: 'Crafted by Rishv Miyani', text: `Made by ${BRAND.company.name}.`, detail: HALAL_PAGE.process },
  ];

  return (
    <article className="story story--halal is-active" aria-labelledby="story-title">
      <header className="story__hero">
        <div className="story__heading">
          <h1 id="story-title" className="display story__title">{HALAL_PAGE.title}</h1>
          <p className="story__lead">{HALAL_PAGE.intro}</p>
        </div>
      </header>

      <div className="story__grid">
        {facts.map((fact) => (
          <section key={fact.title} className="story-block">
            <h2 className="story-block__title display">{fact.title}</h2>
            <p className="story-block__text">{fact.text}</p>
            {!isTodo(fact.detail) && <p className="story-block__text">{fact.detail}</p>}
          </section>
        ))}
      </div>
      {facts.some((fact) => isTodo(fact.detail)) && (
        <p className="story__note">Production and sourcing details are published here once verified.</p>
      )}

      <CanRow onNavigate={onNavigate} label="Explore every flavor" />
    </article>
  );
};
