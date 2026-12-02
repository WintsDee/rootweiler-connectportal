import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  HeartPulse,
  Home,
  LockKeyhole,
  MapPin,
  PawPrint,
  Phone,
  ScanLine,
  ShieldCheck,
  Siren,
  Stethoscope,
  Syringe,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/veterinaire-animaux-accueil.webp.asset.json";
import { team } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Root-Weiler | Vétérinaire à Breuschwickersheim" },
      { name: "description", content: "Le cabinet vétérinaire Root-Weiler accompagne chiens, chats et NAC avec expertise et douceur. Prenez rendez-vous en ligne." },
      { property: "og:title", content: "Root-Weiler | Toute une vie à leurs côtés" },
      { property: "og:description", content: "Une médecine vétérinaire experte et attentionnée pour chiens, chats et NAC à Breuschwickersheim." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services = [
  {
    icon: Stethoscope,
    title: "Prévention & suivi",
    description: "Vaccinations, bilans de santé et conseils adaptés à chaque âge et à chaque mode de vie.",
  },
  {
    icon: HeartPulse,
    title: "Médecine interne",
    description: "Un diagnostic attentif et un accompagnement clair, de la première consultation au suivi.",
  },
  {
    icon: ScanLine,
    title: "Imagerie & chirurgie",
    description: "Radiographie, échographie et bloc opératoire pour prendre en charge les soins plus complexes.",
  },
  {
    icon: PawPrint,
    title: "Chiens, chats & NAC",
    description: "Des compétences dédiées aux compagnons familiers comme aux nouveaux animaux de compagnie.",
  },
];

const equipment = [
  {
    icon: Syringe,
    number: "01",
    title: "Salle d’opération",
    description: "Bloc stérile, anesthésie gazeuse et monitoring multiparamétrique pour une chirurgie en toute sécurité.",
  },
  {
    icon: ScanLine,
    number: "02",
    title: "Radiologie & échographie",
    description: "Des équipements numériques haute définition pour affiner le diagnostic et partager les résultats avec vous.",
  },
  {
    icon: Home,
    number: "03",
    title: "Consultations à domicile",
    description: "Un vétérinaire itinérant équipé pour assurer des soins de proximité, dans l’environnement de votre animal.",
  },
];

function getInitials(name: string) {
  return name
    .replace(/^Dr\s+/, "")
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2);
}

function Index() {
  return (
    <>
      <section className="overflow-hidden border-b border-border/70 bg-background">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20 lg:py-20">
          <div className="max-w-xl animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent-foreground">
              <span className="h-px w-8 bg-primary" />
              Cabinet vétérinaire · Alsace
            </div>
            <h1 className="mt-7 font-editorial text-5xl font-medium leading-[1.04] tracking-[-0.035em] text-night md:text-6xl xl:text-7xl">
              Toute une vie<br />
              <span className="text-accent-foreground">à leurs côtés.</span>
            </h1>
            <p className="mt-7 max-w-lg text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
              Du premier vaccin aux soins plus complexes, notre équipe accompagne votre compagnon avec expertise, douceur et une attention de tous les instants.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="rounded-full px-6 shadow-soft">
                <Link to="/rendez-vous">
                  <CalendarDays className="h-4 w-4" />
                  Prendre rendez-vous
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-night/20 bg-transparent px-6 text-night hover:bg-night hover:text-night-foreground">
                <Link to="/espace-client">
                  <LockKeyhole className="h-4 w-4" />
                  Mon espace client
                </Link>
              </Button>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><PawPrint className="h-4 w-4 text-accent-foreground" /> Chiens, chats & NAC</span>
              <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-accent-foreground" /> Breuschwickersheim</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[35rem] animate-in fade-in zoom-in-95 duration-1000 lg:mx-0 lg:ml-auto">
            <div className="aspect-[4/5] overflow-hidden rounded-[2rem] bg-muted shadow-soft">
              <img
                src={heroImage.url}
                alt="Une vétérinaire souriante entourée d’un Rottweiler et d’un chat dans le cabinet"
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-4 flex items-center gap-4 rounded-2xl border border-border/70 bg-card/95 p-4 shadow-soft backdrop-blur-sm md:-left-8 md:bottom-10 md:p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-night">Des soins en toute confiance</p>
                <p className="mt-0.5 text-xs text-muted-foreground">Une équipe de 7 professionnels à votre écoute</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Informations pratiques" className="bg-card">
        <div className="mx-auto grid max-w-7xl md:grid-cols-3">
          <div className="flex items-center gap-4 border-b px-5 py-6 md:border-b-0 md:border-r md:px-8">
            <Clock3 className="h-5 w-5 shrink-0 text-accent-foreground" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Horaires</p>
              <p className="mt-1 text-sm font-medium">Lun–Sam · 8h00–19h00</p>
            </div>
          </div>
          <Link to="/infos" className="group flex items-center gap-4 border-b px-5 py-6 transition-colors hover:bg-background md:border-b-0 md:border-r md:px-8">
            <MapPin className="h-5 w-5 shrink-0 text-accent-foreground" />
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Nous trouver</p>
              <p className="mt-1 text-sm font-medium">Breuschwickersheim, 67112</p>
            </div>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <a href="tel:0388000099" className="group flex items-center gap-4 px-5 py-6 transition-colors hover:bg-destructive/5 md:px-8">
            <Siren className="h-5 w-5 shrink-0 text-destructive" />
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-destructive">Urgence vétérinaire</p>
              <p className="mt-1 text-sm font-medium">03 88 00 00 99</p>
            </div>
            <Phone className="h-4 w-4 text-destructive" />
          </a>
        </div>
      </section>

      <section aria-labelledby="soins-title" className="bg-background py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-6 md:grid-cols-2 md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-foreground">Nos soins</p>
              <h2 id="soins-title" className="mt-4 max-w-xl font-editorial text-4xl font-medium leading-tight tracking-[-0.025em] text-night md:text-5xl">
                Une médecine complète, à chaque étape de leur vie.
              </h2>
            </div>
            <p className="max-w-md text-base leading-7 text-muted-foreground md:ml-auto">
              Nous prenons le temps d’examiner, d’expliquer et de construire avec vous la prise en charge la plus juste pour votre animal.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ icon: Icon, title, description }) => (
              <article key={title} className="group rounded-2xl border border-border/80 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-soft">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-accent text-accent-foreground">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-7 font-display text-lg font-semibold text-night">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="plateau-title" className="bg-night py-20 text-night-foreground md:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Le cabinet</p>
            <h2 id="plateau-title" className="mt-4 font-editorial text-4xl font-medium leading-tight tracking-[-0.025em] md:text-5xl">
              L’expertise quand elle compte le plus.
            </h2>
            <p className="mt-6 max-w-md text-base leading-7 text-night-foreground/70">
              Un plateau technique complet et une équipe coordonnée pour décider avec précision, tout en gardant le confort de votre animal au centre de nos attentions.
            </p>
            <Button asChild variant="outline" className="mt-8 rounded-full border-night-foreground/25 bg-transparent text-night-foreground hover:bg-night-foreground/10 hover:text-night-foreground">
              <a href="#equipe-title">
                Rencontrer l’équipe
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
          <div>
            {equipment.map(({ icon: Icon, number, title, description }) => (
              <article key={title} className="grid gap-5 border-t border-night-foreground/15 py-7 last:border-b sm:grid-cols-[2rem_3rem_1fr] sm:gap-6">
                <span className="text-xs font-medium text-primary">{number}</span>
                <span className="grid h-11 w-11 place-items-center rounded-full border border-night-foreground/20 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-night-foreground/65">{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="equipe-title" className="bg-card py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-foreground">L’équipe Root-Weiler</p>
            <h2 id="equipe-title" className="mt-4 font-editorial text-4xl font-medium leading-tight tracking-[-0.025em] text-night md:text-5xl">
              Des visages familiers, un même engagement.
            </h2>
            <p className="mt-5 text-base leading-7 text-muted-foreground">
              Sept professionnels complémentaires, réunis par la même exigence de soin et le goût du contact avec vous.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {team.map((member) => (
              <article key={member.name} className="flex gap-4 rounded-2xl border border-border/80 bg-background p-5 transition-colors hover:border-primary/40">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent font-editorial text-lg font-semibold text-accent-foreground">
                  {getInitials(member.name)}
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-night">{member.name}</h3>
                  <p className="mt-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-accent-foreground">{member.role}</p>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{member.desc}</p>
                </div>
              </article>
            ))}
            <article className="flex flex-col justify-between rounded-2xl bg-night p-6 text-night-foreground">
              <div>
                <PawPrint className="h-6 w-6 text-primary" />
                <h3 className="mt-6 font-editorial text-2xl font-medium">Parlons de votre compagnon.</h3>
                <p className="mt-3 text-sm leading-6 text-night-foreground/65">Une question avant votre visite ? Notre accueil vous répond et vous oriente.</p>
              </div>
              <Button asChild variant="outline" className="mt-7 w-fit rounded-full border-night-foreground/25 bg-transparent text-night-foreground hover:bg-night-foreground/10 hover:text-night-foreground">
                <Link to="/infos">Nous contacter <ArrowUpRight className="h-4 w-4" /></Link>
              </Button>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-background px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] border border-primary/20 bg-accent/50 p-7 md:grid-cols-[1fr_auto] md:items-center md:p-12">
          <div className="max-w-2xl">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-card text-accent-foreground shadow-soft">
              <LockKeyhole className="h-5 w-5" />
            </span>
            <h2 className="mt-6 font-editorial text-3xl font-medium leading-tight tracking-[-0.025em] text-night md:text-4xl">
              Leur dossier, toujours à portée de main.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              Retrouvez les informations de vos animaux et vos prochains rendez-vous dans votre espace sécurisé.
            </p>
            <ul className="mt-6 grid gap-3 text-sm text-night sm:grid-cols-3">
              {["Comptes rendus", "Radiographies", "Historique de santé"].map((item) => (
                <li key={item} className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0 text-accent-foreground" />{item}</li>
              ))}
            </ul>
          </div>
          <Button asChild size="lg" className="rounded-full px-6 shadow-soft md:ml-8">
            <Link to="/espace-client">
              Accéder à mon espace
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
