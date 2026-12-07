import { useEffect, useState } from 'react';
import { hashSegment, SUPPLEMENTS_TABS } from '../../config/routes';
import { SimSupplementChecker } from '../simulators/SimSupplementChecker';
import { NutritionWiki } from './NutritionWiki';

function readSupplementRoute() {
  return { tab: hashSegment('supplements'), entryId: hashSegment('supplements', 2) };
}

export function SupplementsHub() {
  const [{ tab, entryId }, setRoute] = useState(readSupplementRoute);
  const matrixTab = SUPPLEMENTS_TABS.find((item) => item !== 'wiki' && item === tab);
  const wikiEntry = tab === 'wiki' ? entryId : undefined;

  useEffect(() => {
    const readHash = () => setRoute(readSupplementRoute());
    window.addEventListener('hashchange', readHash);
    return () => window.removeEventListener('hashchange', readHash);
  }, []);

  useEffect(() => {
    const targetId = matrixTab ? 'supplement-matrix' : tab === 'wiki' ? 'nutrition-wiki' : undefined;
    if (!targetId) return;
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(targetId);
      const heading = target?.querySelector<HTMLElement>('h1, h2');
      heading?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, [matrixTab, tab, wikiEntry]);

  return (
    <div className="mx-auto max-w-5xl space-y-8 pb-16 text-sm font-sans animate-fade-in">
      <NutritionWiki entryId={wikiEntry} />
      {!wikiEntry && (
        <SimSupplementChecker
          initialCategory={matrixTab ?? 'ALL'}
          onCategoryChange={(category) => {
            window.history.replaceState(null, '', '#supplements/' + category);
          }}
        />
      )}
    </div>
  );
}
