import { createFileRoute } from "@tanstack/react-router";
import { Clock, MapPin, Phone, Siren, AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/infos")({
  head: () => ({
    meta: [
      { title: "Informations & Urgences – Root-Weiler" },
      { name: "description", content: "Horaires, accès et vétérinaire de garde du cabinet Root-Weiler à Breuschwickersheim." },
      { property: "og:title", content: "Informations & Urgences – Root-Weiler" },
      { property: "og:description", content: "Horaires, accès et vétérinaire de garde du cabinet Root-Weiler." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Infos,
});

const hours = [["Lundi – Vendredi", "8h00 – 19h00"], ["Samedi", "8h00 – 19h00"], ["Dimanche & fériés", "Garde uniquement"]];
const signs = ["Difficultés respiratoires", "Saignement abondant", "Ingestion de produit toxique", "Ventre gonflé, vomissements improductifs", "Convulsions ou perte de connaissance", "Traumatisme (chute, accident)"];

function Infos() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-4xl font-bold">Informations & Urgences</h1>
      <div className="mt-6 rounded-2xl bg-destructive p-6 text-destructive-foreground md:flex md:items-center md:justify-between">
        <div className="flex items-center gap-4"><Siren className="h-10 w-10 shrink-0" /><div><p className="text-sm uppercase tracking-wide opacity-90">Vétérinaire de garde – 24h/24</p><p className="text-3xl font-bold">03 88 00 00 99</p></div></div>
        <p className="mt-4 max-w-sm text-sm opacity-90 md:mt-0">Appelez toujours avant de vous déplacer : le vétérinaire de garde vous orientera et préparera votre arrivée.</p>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border bg-card p-6"><Clock className="h-6 w-6 text-primary" /><h2 className="mt-3 text-lg font-semibold">Horaires</h2>
          <dl className="mt-3 space-y-2 text-sm">{hours.map(([d, h]) => (<div key={d} className="flex justify-between gap-2"><dt className="text-muted-foreground">{d}</dt><dd className="font-medium">{h}</dd></div>))}</dl></div>
        <div className="rounded-2xl border bg-card p-6"><MapPin className="h-6 w-6 text-primary" /><h2 className="mt-3 text-lg font-semibold">Accès</h2>
          <p className="mt-3 text-sm text-muted-foreground">Cabinet Root-Weiler<br />67112 Breuschwickersheim<br />Parking gratuit devant le cabinet, accès de plain-pied.</p></div>
        <div className="rounded-2xl border bg-card p-6"><Phone className="h-6 w-6 text-primary" /><h2 className="mt-3 text-lg font-semibold">Contact</h2>
          <p className="mt-3 text-sm text-muted-foreground">Accueil (Véronique) : 03 88 00 00 00<br />contact@root-weiler.fr</p></div>
      </div>
      <div className="mt-8 rounded-2xl border bg-card p-6">
        <div className="flex items-center gap-2"><AlertTriangle className="h-5 w-5 text-destructive" /><h2 className="text-lg font-semibold">Signes qui doivent vous alerter</h2></div>
        <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">{signs.map((s) => <li key={s} className="rounded-md bg-muted px-3 py-2">{s}</li>)}</ul>
      </div>
    </div>
  );
}
