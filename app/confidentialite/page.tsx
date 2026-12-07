// app/confidentialite/page.tsx
// Politique de confidentialité demandée par Meta pour publier l'application
export default function Confidentialite() {
  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: 24, lineHeight: 1.6 }}>
      <h1 style={{ color: "#A78BFA" }}>Politique de confidentialité – ZakiCortex</h1>

      <p>
        Cette démo de bot WhatsApp (Fikra Bot Boutique) est développée par ZakiCortex, au Tchad.
      </p>

      <h2>Données collectées</h2>
      <p>
        Quand vous écrivez au bot, nous enregistrons uniquement : votre numéro WhatsApp, votre panier,
        le nom et l&apos;adresse de livraison que vous indiquez.
      </p>

      <h2>Utilisation</h2>
      <p>
        Ces données servent seulement à traiter votre commande. Elles ne sont ni vendues ni partagées.
      </p>

      <h2>Suppression</h2>
      <p>
        Pour supprimer vos données, écrivez-nous sur WhatsApp au +235 65 17 28 17 et nous les
        effacerons.
      </p>
    </main>
  );
}