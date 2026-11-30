import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="bloc" aria-labelledby={`${id}-titre`}>
      <div className="conteneur">
        <h2 id={`${id}-titre`}>{title}</h2>
        {children}
      </div>
    </section>
  );
}
