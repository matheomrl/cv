import type { Contact } from "@/data/cv";
import Icon from "./Icons";

export default function SocialLinks({ contacts }: { contacts: Contact[] }) {
  return (
    <ul className="reseaux" aria-label="Contact et réseaux">
      {contacts.map((c) => {
        const externe = c.href.startsWith("http");
        return (
          <li key={c.href}>
            <a
              href={c.href}
              aria-label={c.label}
              title={c.label}
              {...(externe ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <Icon name={c.type} />
              <span className="lib">{c.label}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
