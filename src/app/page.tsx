import type { CSSProperties } from "react";
import PageSpecs from "@/components/PageSpecs";
import Section from "@/components/Section";
import SocialLinks from "@/components/SocialLinks";
import {
  competences,
  experiences,
  formations,
  profil,
  projets,
} from "@/data/cv";

const sections = [
  { id: "experiences", label: "Expériences" },
  { id: "formations", label: "Formation" },
  { id: "projets", label: "Projets" },
  { id: "competences", label: "Technologies" },
];

// Le nom est découpé en lettres pour l'entrée en scène, en CSS pur.
function Nom({ nom }: { nom: string }) {
  const mots = nom.split(" ");
  return (
    <h1 id="nom" aria-label={nom}>
      {mots.map((mot, m) => {
        const debut = mots.slice(0, m).join("").length;
        return (
          <span className="mot" key={mot} aria-hidden="true">
            {[...mot].map((lettre, k) => (
              <span
                className="lettre"
                key={k}
                style={{ "--i": debut + k } as CSSProperties}
              >
                {lettre}
              </span>
            ))}
          </span>
        );
      })}
    </h1>
  );
}

// Le DOM est volontairement léger (EcoIndex compte chaque élément) :
// pas de div ni de liste inutile, les décors sont des pseudo-éléments CSS.
export default function Home() {
  return (
    <>
      <header className="barre">
        <nav aria-label="Sections du CV">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              {s.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="haut">
        <section className="hero" aria-labelledby="nom">
          <div className="trou" aria-hidden="true" />

          <div className="conteneur hero-in">
            <Nom nom={profil.nom} />
            <div className="hero-bas">
              <div>
                <p className="titre">{profil.titre}</p>
                <p className="resume">{profil.resume}</p>
              </div>
              <SocialLinks contacts={profil.contacts} />
            </div>
          </div>
        </section>

        <Section id="experiences" title="Expériences">
          <ol className="rangs">
            {experiences.map((exp) => (
              <li className="rang" key={`${exp.company}-${exp.period}`}>
                <p className="cote">{exp.period}</p>
                <h3>{exp.role}</h3>
                <p className="lieu">{exp.company}</p>
                <p>{exp.description}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="formations" title="Formation">
          <ol className="rangs">
            {formations.map((f) => (
              <li className="rang" key={`${f.title}-${f.period}`}>
                <p className="cote">{f.period}</p>
                <h3>{f.title}</h3>
                <p className="lieu">{f.school}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projets" title="Projets personnels">
          <ul className="rangs">
            {projets.map((p) => (
              <li className="rang" key={p.name}>
                <p className="cote">{p.stack}</p>
                <h3>{p.url ? <a href={p.url}>{p.name}</a> : p.name}</h3>
                <p>{p.description}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="competences" title="Technologies et méthodes">
          <p className="intro">
            Chaque bouton ouvre ou ferme la description de la technologie.
          </p>
          <div className="rangs">
            {competences.map((c) => (
              <div className="rang" key={c.category}>
                <h3 className="cote">{c.category}</h3>
                <div className="techs">
                  {c.items.map((t) => (
                    <details className="tech" key={t.name}>
                      <summary>{t.name}</summary>
                      {t.description}
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>
      </main>

      <footer className="pied">
        <div className="conteneur">
          <h2>Mesures de cette page</h2>
          <PageSpecs />
          <p className="note">
            Site exporté en HTML statique avec Next.js. Aucune police, image ni
            script tiers n&apos;est chargé : le trou noir et les étoiles sont du
            CSS. Les animations s&apos;arrêtent si votre système réduit les
            animations.
          </p>
        </div>
      </footer>

      <script
        src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/mesure.js`}
        defer
        data-garder=""
      />
    </>
  );
}
