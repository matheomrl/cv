// Mesures de la page. Les valeurs sont écrites par public/mesure.js,
// un petit fichier sans framework chargé en différé.

export default function PageSpecs() {
  return (
    <dl className="specs" aria-label="Mesures de cette page">
      <div>
        <dt>Poids transféré</dt>
        <dd>
          <output data-mesure="poids" suppressHydrationWarning>
            ...
          </output>
          <span> Ko</span>
        </dd>
      </div>
      <div>
        <dt>Requêtes</dt>
        <dd>
          <output data-mesure="requetes" suppressHydrationWarning>
            ...
          </output>
        </dd>
      </div>
      <div>
        <dt>Fichiers JavaScript</dt>
        <dd>
          <output data-mesure="scripts" suppressHydrationWarning>
            ...
          </output>
        </dd>
      </div>
    </dl>
  );
}
