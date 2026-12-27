// Mesures de la page. Les valeurs sont écrites par public/mesure.js,
// un petit fichier sans framework chargé en différé. Peu d'éléments :
// chaque élément du DOM compte dans le score EcoIndex.
export default function PageSpecs() {
  return (
    <dl className="specs" aria-label="Mesures de cette page">
      <dt>Poids transféré</dt>
      <dd data-mesure="poids" suppressHydrationWarning>
        ...
      </dd>
      <dt>Requêtes</dt>
      <dd data-mesure="requetes" suppressHydrationWarning>
        ...
      </dd>
      <dt>Fichiers JavaScript</dt>
      <dd data-mesure="scripts" suppressHydrationWarning>
        ...
      </dd>
    </dl>
  );
}
