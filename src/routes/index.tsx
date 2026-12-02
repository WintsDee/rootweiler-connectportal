import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Lock, Scan, Syringe, Truck, Clock, Siren, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-shield-crest.png.asset.json";
import { team } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cabinet Vétérinaire Root-Weiler – Breuschwickersheim" },
      { name: "description", content: "Des soins de pointe et un espace numérique 100 % sécurisé pour vos compagnons et NAC." },
      { property: "og:title", content: "Cabinet Vétérinaire Root-Weiler" },
      { property: "og:description", content: "Des soins de pointe et un espace numérique 100 % sécurisé pour vos compagnons et NAC." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const equipment = [
  { icon: Syringe, title: "Salle d'opération", desc: "Bloc stérile, anesthésie gazeuse et monitoring multiparamétrique pour une chirurgie en toute sécurité." },
  { icon: Scan, title: "Radiologie & Échographie", desc: "Radiographie numérique et échographe haute définition, clichés accessibles dans votre espace client." },
  { icon: Truck, title: "Consultations à domicile", desc: "Notre vétérinaire itinérant se déplace avec un équipement connecté et un accès VPN chiffré au dossier." },
];

function Index() {
  return (
    <>
      <section className="relative overflow-hidden bg-night-gradient text-night-foreground">
        <div className="circuit-grid absolute inset-0 opacity-40" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-[1.2fr_1fr] md:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <ShieldCheck className="h-4 w-4" /> Chiens · Chats · NAC
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
              Cabinet Vétérinaire <span className="text-brand-gradient">Root-weiler</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-night-foreground/80">
              Des soins de pointe et un espace numérique 100 % sécurisé pour vos compagnons et NAC.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="shadow-glow"><Link to="/rendez-vous">Prendre Rendez-vous en Ligne</Link></Button>
              <Button asChild size="lg" variant="outline" className="border-night-foreground/30 bg-transparent text-night-foreground hover:bg-night-foreground/10 hover:text-night-foreground">
                <Link to="/espace-client"><Lock className="h-4 w-4" /> Espace Client</Link>
              </Button>
            </div>
          </div>
          <img src={logo.url} alt="Blason Root-Weiler : Rottweiler souriant au collier cadenas médical" fetchPriority="high" className="mx-auto w-64 drop-shadow-2xl md:w-80" />
        </div>
      </section>

      <section className="bg-card py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-6 md:grid-cols-3">
            {[{ i: Heart, t: "Excellence médicale", d: "Une équipe formée à toutes les espèces, du Rottweiler au gecko." },
              { i: Lock, t: "Données protégées", d: "Dossiers médicaux chiffrés, accès client sécurisé." },
              { i: ShieldCheck, t: "Confiance", d: "Un cabinet de proximité, l'accueil chaleureux de Véronique." }].map(({ i: I, t, d }) => (
              <div key={t} className="flex gap-4"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground"><I className="h-5 w-5" /></div>
                <div><h3 className="font-semibold">{t}</h3><p className="text-sm text-muted-foreground">{d}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-bold">Équipements & plateau technique</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {equipment.map(({ icon: I, title, desc }) => (
            <div key={title} className="relative overflow-hidden rounded-2xl bg-night-gradient p-6 text-night-foreground">
              <div className="circuit-grid absolute inset-0 opacity-30" />
              <div className="relative"><I className="h-8 w-8 text-primary" /><h3 className="mt-4 text-xl font-semibold">{title}</h3><p className="mt-2 text-sm text-night-foreground/75">{desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-card py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold">L'équipe</h2>
          <p className="mt-2 text-muted-foreground">Sept passionnés au service de vos animaux.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <div key={m.name} className="rounded-xl border bg-background p-5 transition-shadow hover:shadow-glow">
                <div className="text-3xl">{m.emoji}</div>
                <h3 className="mt-3 font-semibold">{m.name}</h3>
                <p className="text-xs font-medium uppercase tracking-wide text-accent-foreground">{m.role}</p>
                <p className="mt-2 text-sm text-muted-foreground">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-20 md:grid-cols-2">
        <div className="rounded-2xl border bg-card p-6">
          <Clock className="h-7 w-7 text-primary" />
          <h3 className="mt-3 text-xl font-semibold">Horaires d'ouverture</h3>
          <p className="mt-2 text-muted-foreground">Du lundi au samedi</p>
          <p className="text-3xl font-bold">8h00 – 19h00</p>
        </div>
        <div className="rounded-2xl border-2 border-destructive/40 bg-destructive/5 p-6">
          <Siren className="h-7 w-7 text-destructive" />
          <h3 className="mt-3 text-xl font-semibold">Vétérinaire de garde</h3>
          <p className="mt-2 text-muted-foreground">Nuits, dimanches et jours fériés</p>
          <p className="text-3xl font-bold">03 88 00 00 99</p>
          <Link to="/infos" className="mt-3 inline-block text-sm font-medium text-destructive underline">Que faire en cas d'urgence ?</Link>
        </div>
      </section>
    </>
  );
}
