import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import shield from "@/assets/logo-shield-crest.png.asset.json";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/rendez-vous", label: "Prise de RDV" },
  { to: "/espace-client", label: "Espace Client" },
  { to: "/infos", label: "Informations & Urgences" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-night-foreground/10 bg-night/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <img src={shield.url} alt="Logo Root-Weiler" className="h-10 w-auto" />
          <span className="font-display text-xl font-bold text-brand-gradient">Root-Weiler</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link key={l.to} to={l.to} activeOptions={{ exact: true }}
              className="rounded-md px-3 py-2 text-sm text-night-foreground/80 transition-colors hover:text-primary"
              activeProps={{ className: "bg-primary/15 text-primary" }}>{l.label}</Link>
          ))}
        </nav>
        <button className="text-night-foreground md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col border-t border-night-foreground/10 bg-night px-4 py-2 md:hidden">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} activeOptions={{ exact: true }}
              className="rounded-md px-3 py-3 text-night-foreground/80" activeProps={{ className: "text-primary" }}>{l.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-night text-night-foreground/80">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2"><img src={shield.url} alt="" className="h-10" /><span className="font-display text-lg font-bold text-brand-gradient">Root-Weiler</span></div>
          <p className="mt-3 text-sm">Cabinet vétérinaire – chiens, chats et NAC. Soins de pointe, données protégées.</p>
        </div>
        <div className="text-sm"><p className="font-semibold text-night-foreground">Adresse</p><p className="mt-2">Breuschwickersheim (67112), Alsace</p><p>Tél. 03 88 00 00 00</p></div>
        <div className="text-sm"><p className="font-semibold text-night-foreground">Horaires</p><p className="mt-2">Lundi – Samedi : 8h00 – 19h00</p><p className="text-primary">Urgences : vétérinaire de garde 24h/24</p></div>
      </div>
      <p className="border-t border-night-foreground/10 py-4 text-center text-xs">© 2026 Root-Weiler · Données de santé chiffrées et hébergées en France</p>
    </footer>
  );
}
