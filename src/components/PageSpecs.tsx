"use client";

import { useEffect, useState } from "react";

type Mesure = { octets: number; requetes: number };

function mesurer(): Mesure {
  const [nav] = performance.getEntriesByType(
    "navigation",
  ) as PerformanceNavigationTiming[];
  const ressources = performance.getEntriesByType(
    "resource",
  ) as PerformanceResourceTiming[];
  const taille = (e: { encodedBodySize: number; transferSize: number }) =>
    e.encodedBodySize || e.transferSize || 0;

  return {
    octets:
      (nav ? taille(nav) : 0) +
      ressources.reduce((total, r) => total + taille(r), 0),
    requetes: ressources.length + 1,
  };
}

function formaterKo(octets: number): string {
  const ko = octets / 1024;
  return ko < 10 ? ko.toFixed(1).replace(".", ",") : String(Math.round(ko));
}

export default function PageSpecs() {
  const [mesure, setMesure] = useState<Mesure | null>(null);

  useEffect(() => {
    const lire = () => setMesure(mesurer());
    if (document.readyState === "complete") {
      const id = window.setTimeout(lire, 0);
      return () => window.clearTimeout(id);
    }
    window.addEventListener("load", lire, { once: true });
    return () => window.removeEventListener("load", lire);
  }, []);

  const pret = mesure !== null && mesure.octets > 0;

  return (
    <dl className="specs" aria-label="Mesures de cette page">
      <div>
        <dt>Poids transféré</dt>
        <dd>
          <output aria-live="polite">{pret ? formaterKo(mesure.octets) : "..."}</output>
          <span> Ko</span>
        </dd>
      </div>
      <div>
        <dt>Requêtes</dt>
        <dd>
          <output aria-live="polite">{pret ? mesure.requetes : "..."}</output>
        </dd>
      </div>
      <div>
        <dt>Polices et images externes</dt>
        <dd>0</dd>
      </div>
    </dl>
  );
}
