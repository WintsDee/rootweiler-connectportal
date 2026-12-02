import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Lock, ShieldCheck, FileText, Download, Calendar, History, LogOut, ScanLine } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useDemoSession } from "@/lib/demo-auth";
import { animals, clientMock, history, reports, upcoming } from "@/lib/mock-data";

export const Route = createFileRoute("/espace-client")({
  head: () => ({
    meta: [
      { title: "Espace Client sécurisé – Root-Weiler" },
      { name: "description", content: "Accédez aux fiches de vos animaux, rendez-vous, comptes-rendus et radiographies." },
      { property: "og:title", content: "Espace Client – Root-Weiler" },
      { property: "og:description", content: "Vos comptes-rendus et radiographies, en toute sécurité." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ClientArea,
});

const fr = (iso: string, opts: Intl.DateTimeFormatOptions = { day: "2-digit", month: "2-digit", year: "numeric" }) => new Date(iso).toLocaleDateString("fr-FR", opts);

function ClientArea() {
  const { signedIn, signIn, signOut } = useDemoSession();
  return signedIn ? <Dashboard onSignOut={signOut} /> : <SignIn onSuccess={signIn} />;
}

function SignIn({ onSuccess }: { onSuccess: () => void }) {
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [error, setError] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError("Adresse e-mail invalide.");
    if (password.length < 8) return setError("Le mot de passe doit contenir au moins 8 caractères.");
    if (email.trim().toLowerCase() !== clientMock.email || password !== clientMock.password) return setError("Identifiants incorrects.");
    setError(""); onSuccess();
  };
  return (
    <div className="relative grid min-h-[calc(100vh-4rem)] place-items-center bg-night-gradient px-4 py-16">
      <div className="circuit-grid absolute inset-0 opacity-30" />
      <form onSubmit={submit} noValidate className="relative w-full max-w-md rounded-2xl border bg-card p-8 shadow-glow">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-xl bg-primary text-primary-foreground"><Lock className="h-7 w-7" /></div>
        <h1 className="mt-4 text-center text-2xl font-bold">Espace Client</h1>
        <p className="mt-1 text-center text-sm text-muted-foreground">Connexion sécurisée à vos dossiers médicaux</p>
        <div className="mt-6 space-y-4">
          <div className="space-y-1.5"><Label htmlFor="email">E-mail</Label><Input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
          <div className="space-y-1.5"><Label htmlFor="password">Mot de passe</Label><Input id="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
          {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
          <Button type="submit" className="w-full">Se connecter</Button>
        </div>
        <div className="mt-6 flex gap-3 rounded-lg bg-accent p-3 text-xs text-accent-foreground">
          <ShieldCheck className="h-5 w-5 shrink-0" />
          <p>Vos données de santé sont chiffrées de bout en bout et ne sont jamais partagées sans votre accord.</p>
        </div>
        <p className="mt-4 text-center text-xs text-muted-foreground">Démo : {clientMock.email} / {clientMock.password}</p>
      </form>
    </div>
  );
}

function Dashboard({ onSignOut }: { onSignOut: () => void }) {
  const [filter, setFilter] = useState("Tous");
  const shown = reports.filter((r) => filter === "Tous" || r.animal === filter);
  const download = (title: string) => {
    const blob = new Blob([`Cabinet Vétérinaire Root-Weiler\n\n${title}\n\nDocument de démonstration.`], { type: "text/plain" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = title.replace(/\.pdf$/, ".txt"); a.click(); URL.revokeObjectURL(a.href);
    toast.success("Téléchargement sécurisé lancé", { description: title });
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
        <div className="min-w-0"><p className="text-sm text-muted-foreground">Bonjour,</p><h1 className="truncate text-3xl font-bold">{clientMock.name}</h1></div>
        <Button variant="outline" onClick={onSignOut}><LogOut className="h-4 w-4" /> Déconnexion</Button>
      </div>
      <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground"><ShieldCheck className="h-3.5 w-3.5" /> Session chiffrée active</p>

      <h2 className="mt-10 text-xl font-semibold">Mes animaux</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {animals.map((a) => (
          <div key={a.id} className="rounded-2xl border bg-card p-5">
            <div className="flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-2xl">{a.emoji}</span><div><h3 className="font-semibold">{a.name}</h3><p className="text-xs text-muted-foreground">{a.species} · {a.breed}</p></div></div>
            <dl className="mt-4 grid grid-cols-3 gap-2 text-sm">
              <div><dt className="text-xs text-muted-foreground">Âge</dt><dd className="font-medium">{a.age}</dd></div>
              <div><dt className="text-xs text-muted-foreground">Poids</dt><dd className="font-medium">{a.weight}</dd></div>
              <div className="min-w-0"><dt className="text-xs text-muted-foreground">Identif.</dt><dd className="truncate font-medium">{a.chip}</dd></div>
            </dl>
          </div>
        ))}
      </div>

      <Tabs defaultValue="rdv" className="mt-10">
        <TabsList><TabsTrigger value="rdv"><Calendar className="h-4 w-4" /> Rendez-vous</TabsTrigger><TabsTrigger value="docs"><FileText className="h-4 w-4" /> Comptes-rendus & Radios</TabsTrigger></TabsList>
        <TabsContent value="rdv" className="mt-4 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border bg-card p-5">
            <h3 className="flex items-center gap-2 font-semibold"><Calendar className="h-4 w-4 text-primary" /> Prochains rendez-vous</h3>
            <ul className="mt-4 space-y-3">{upcoming.map((u) => (
              <li key={u.date + u.animal} className="flex gap-4 rounded-lg bg-muted p-3">
                <div className="w-14 shrink-0 rounded-md bg-secondary py-1 text-center text-secondary-foreground"><span className="block text-lg font-bold">{fr(u.date, { day: "numeric" })}</span><span className="block text-xs">{fr(u.date, { month: "short" })}</span></div>
                <div className="min-w-0"><p className="font-medium">{u.animal} · {u.time}</p><p className="text-sm text-muted-foreground">{u.reason}</p><p className="text-xs text-muted-foreground">{u.vet}</p></div>
              </li>))}</ul>
          </div>
          <div className="rounded-2xl border bg-card p-5">
            <h3 className="flex items-center gap-2 font-semibold"><History className="h-4 w-4 text-primary" /> Historique des consultations</h3>
            <ol className="mt-4 space-y-4 border-l-2 border-primary/30 pl-4">{history.map((h) => (
              <li key={h.date + h.animal}><p className="text-xs text-muted-foreground">{fr(h.date)}</p><p className="font-medium">{h.animal} — {h.reason}</p><p className="text-xs text-muted-foreground">{h.vet}</p></li>))}</ol>
          </div>
        </TabsContent>
        <TabsContent value="docs" className="mt-4">
          <div className="flex flex-wrap gap-2">{["Tous", ...animals.map((a) => a.name)].map((n) => (
            <Button key={n} size="sm" variant={filter === n ? "default" : "outline"} onClick={() => setFilter(n)}>{n}</Button>))}</div>
          <ul className="mt-4 divide-y rounded-2xl border bg-card">
            {shown.length === 0 && <li className="p-5 text-sm text-muted-foreground">Aucun document pour cet animal.</li>}
            {shown.map((r) => (
              <li key={r.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 p-4">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent text-accent-foreground">{r.kind === "Imagerie" ? <ScanLine className="h-5 w-5" /> : <FileText className="h-5 w-5" />}</span>
                <div className="min-w-0"><p className="truncate font-medium">{r.title}</p><p className="text-xs text-muted-foreground">{r.kind} · {fr(r.date)} · {r.size}</p></div>
                <Button size="sm" variant="outline" onClick={() => download(r.title)} aria-label={`Télécharger ${r.title}`}><Download className="h-4 w-4" /><span className="hidden sm:inline">Télécharger</span></Button>
              </li>))}
          </ul>
        </TabsContent>
      </Tabs>
    </div>
  );
}
