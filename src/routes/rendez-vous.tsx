import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Check, ShieldCheck, Dog, Cat, Rabbit, Bird, Turtle, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/rendez-vous")({
  head: () => ({
    meta: [
      { title: "Prendre rendez-vous en ligne – Root-Weiler" },
      { name: "description", content: "Réservez une consultation pour votre chien, chat ou NAC en 4 étapes." },
      { property: "og:title", content: "Prendre rendez-vous – Root-Weiler" },
      { property: "og:description", content: "Réservez une consultation vétérinaire en ligne en 4 étapes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Booking,
});

const animalTypes = [
  { id: "Chien", icon: Dog }, { id: "Chat", icon: Cat },
  { id: "NAC – Rongeur", icon: Rabbit }, { id: "NAC – Oiseau", icon: Bird }, { id: "NAC – Reptile", icon: Turtle },
];
const reasons = ["Vaccination", "Bilan de santé", "Chirurgie", "Radio/Imagerie", "Urgence"];
const slots = ["08:30", "09:15", "10:00", "10:45", "11:30", "14:00", "14:45", "15:30", "16:15", "17:00", "17:45", "18:30"];
const steps = ["Animal", "Motif", "Créneau", "Coordonnées"];

type Owner = { owner: string; email: string; phone: string; pet: string };

function validateOwner(o: Owner) {
  const e: Partial<Record<keyof Owner, string>> = {};
  if (o.owner.trim().length < 2) e.owner = "Indiquez votre nom complet.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(o.email.trim())) e.email = "Adresse e-mail invalide.";
  if (!/^(\+33|0)[1-9](\s?\d{2}){4}$/.test(o.phone.trim())) e.phone = "Numéro de téléphone français invalide.";
  if (o.pet.trim().length < 1) e.pet = "Indiquez le nom de votre animal.";
  return e;
}

function Booking() {
  const [step, setStep] = useState(0);
  const [animal, setAnimal] = useState("");
  const [reason, setReason] = useState("");
  const [day, setDay] = useState("");
  const [slot, setSlot] = useState("");
  const [owner, setOwner] = useState<Owner>({ owner: "", email: "", phone: "", pet: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Owner, string>>>({});
  const [done, setDone] = useState(false);

  const days = useMemo(() => {
    const out: Date[] = []; const d = new Date(); d.setHours(12, 0, 0, 0);
    while (out.length < 12) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0) out.push(new Date(d)); }
    return out;
  }, []);
  const taken = useMemo(() => new Set(slots.filter((_, i) => (i * 7 + day.length * 3 + Number(day.slice(-2) || 0)) % 4 === 0)), [day]);
  const fmt = (iso: string) => new Date(iso).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
  const canNext = [animal, reason, day && slot][step];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateOwner(owner); setErrors(errs);
    if (Object.keys(errs).length === 0) setDone(true);
  };

  if (done) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16">
        <div className="overflow-hidden rounded-2xl border bg-card shadow-glow">
          <div className="bg-night-gradient p-8 text-center text-night-foreground">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-primary text-primary-foreground"><Check className="h-8 w-8" /></div>
            <h1 className="mt-4 text-3xl font-bold">Rendez-vous confirmé</h1>
            <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"><ShieldCheck className="h-4 w-4" /> Réservation sécurisée · réf. RW-{day.replaceAll("-", "")}-{slot.replace(":", "")}</span>
          </div>
          <dl className="grid gap-4 p-8 sm:grid-cols-2">
            {[["Animal", `${owner.pet} (${animal})`], ["Motif", reason], ["Date", fmt(day)], ["Heure", slot], ["Propriétaire", owner.owner], ["Contact", `${owner.email} · ${owner.phone}`]].map(([k, v]) => (
              <div key={k}><dt className="text-xs uppercase tracking-wide text-muted-foreground">{k}</dt><dd className="font-medium">{v}</dd></div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-3 border-t p-6">
            <Button asChild><Link to="/espace-client">Voir mon espace client</Link></Button>
            <Button variant="outline" onClick={() => { setDone(false); setStep(0); setAnimal(""); setReason(""); setDay(""); setSlot(""); setOwner({ owner: "", email: "", phone: "", pet: "" }); }}>Nouveau rendez-vous</Button>
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-muted-foreground">Démonstration : aucune réservation réelle n'est enregistrée.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="text-4xl font-bold">Prendre rendez-vous</h1>
      <ol className="mt-8 grid grid-cols-4 gap-2">
        {steps.map((s, i) => (
          <li key={s} className="text-center">
            <div className={cn("h-1.5 rounded-full", i <= step ? "bg-primary" : "bg-border")} />
            <span className={cn("mt-2 block text-xs font-medium", i === step ? "text-foreground" : "text-muted-foreground")}>{i + 1}. {s}</span>
          </li>
        ))}
      </ol>

      <div className="mt-8 rounded-2xl border bg-card p-6">
        {step === 0 && (<>
          <h2 className="text-xl font-semibold">Quel animal amenez-vous ?</h2>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {animalTypes.map(({ id, icon: I }) => (
              <button key={id} type="button" onClick={() => setAnimal(id)} aria-pressed={animal === id}
                className={cn("flex flex-col items-center gap-2 rounded-xl border-2 p-5 transition-colors hover:border-primary/60", animal === id ? "border-primary bg-accent" : "border-border")}>
                <I className="h-8 w-8 text-accent-foreground" /><span className="text-sm font-medium">{id}</span>
              </button>
            ))}
          </div>
        </>)}
        {step === 1 && (<>
          <h2 className="text-xl font-semibold">Motif de consultation</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {reasons.map((r) => (
              <button key={r} type="button" onClick={() => setReason(r)} aria-pressed={reason === r}
                className={cn("rounded-full border-2 px-5 py-2.5 text-sm font-medium transition-colors", reason === r ? "border-primary bg-accent" : "border-border hover:border-primary/60", r === "Urgence" && reason !== r && "border-destructive/40 text-destructive")}>{r}</button>
            ))}
          </div>
          {reason === "Urgence" && <p className="mt-4 rounded-md bg-destructive/10 p-3 text-sm text-destructive">Pour une urgence vitale, appelez directement le vétérinaire de garde au 03 88 00 00 99.</p>}
        </>)}
        {step === 2 && (<>
          <h2 className="text-xl font-semibold">Choisissez un jour</h2>
          <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
            {days.map((d) => { const iso = d.toISOString().slice(0, 10); return (
              <button key={iso} type="button" onClick={() => { setDay(iso); setSlot(""); }} aria-pressed={day === iso}
                className={cn("min-w-20 shrink-0 rounded-xl border-2 px-3 py-3 text-center", day === iso ? "border-primary bg-accent" : "border-border hover:border-primary/60")}>
                <span className="block text-xs capitalize text-muted-foreground">{d.toLocaleDateString("fr-FR", { weekday: "short" })}</span>
                <span className="block text-xl font-bold">{d.getDate()}</span>
                <span className="block text-xs text-muted-foreground">{d.toLocaleDateString("fr-FR", { month: "short" })}</span>
              </button>); })}
          </div>
          {day && (<>
            <h3 className="mt-6 font-semibold">Créneaux disponibles</h3>
            <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
              {slots.map((s) => (
                <button key={s} type="button" disabled={taken.has(s)} onClick={() => setSlot(s)} aria-pressed={slot === s}
                  className={cn("rounded-md border-2 py-2 text-sm font-medium", taken.has(s) ? "cursor-not-allowed border-border text-muted-foreground line-through opacity-50" : slot === s ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary/60")}>{s}</button>
              ))}
            </div>
          </>)}
        </>)}
        {step === 3 && (
          <form id="owner-form" onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
            <h2 className="text-xl font-semibold sm:col-span-2">Vos coordonnées</h2>
            {([["owner", "Nom du propriétaire", "text"], ["pet", "Nom de l'animal", "text"], ["email", "E-mail", "email"], ["phone", "Téléphone", "tel"]] as const).map(([k, label, type]) => (
              <div key={k} className="space-y-1.5">
                <Label htmlFor={k}>{label}</Label>
                <Input id={k} type={type} value={owner[k]} aria-invalid={!!errors[k]} onChange={(e) => setOwner({ ...owner, [k]: e.target.value })} />
                {errors[k] && <p className="text-xs text-destructive">{errors[k]}</p>}
              </div>
            ))}
            <p className="flex items-center gap-2 text-xs text-muted-foreground sm:col-span-2"><ShieldCheck className="h-4 w-4 text-primary" /> Vos données sont chiffrées et utilisées uniquement pour votre rendez-vous.</p>
          </form>
        )}
      </div>

      <div className="mt-6 flex justify-between">
        <Button variant="ghost" disabled={step === 0} onClick={() => setStep(step - 1)}><ChevronLeft className="h-4 w-4" /> Retour</Button>
        {step < 3 ? <Button disabled={!canNext} onClick={() => setStep(step + 1)}>Continuer</Button>
          : <Button type="submit" form="owner-form">Confirmer le rendez-vous</Button>}
      </div>
    </div>
  );
}
