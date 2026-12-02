export type Animal = { id: string; name: string; species: string; breed: string; age: string; weight: string; chip: string; emoji: string };
export const clientMock = { name: "Claire Muller", email: "demo@root-weiler.fr", password: "demo1234" };
export const animals: Animal[] = [
  { id: "rex", name: "Rex", species: "Chien", breed: "Rottweiler", age: "6 ans", weight: "42 kg", chip: "250269811234567", emoji: "🐕" },
  { id: "mimi", name: "Mimi", species: "Chat", breed: "Européen", age: "3 ans", weight: "4,1 kg", chip: "250269817654321", emoji: "🐈" },
  { id: "kiwi", name: "Kiwi", species: "NAC – Oiseau", breed: "Perruche ondulée", age: "2 ans", weight: "38 g", chip: "Bague 0412", emoji: "🦜" },
];
export const upcoming = [
  { date: "2026-12-08", time: "10:30", animal: "Rex", reason: "Contrôle post-radiographie", vet: "Dr Antoine Klein" },
  { date: "2026-12-17", time: "15:00", animal: "Mimi", reason: "Rappel vaccin typhus/coryza", vet: "Dr Sophie Weber" },
  { date: "2027-01-12", time: "09:00", animal: "Kiwi", reason: "Bilan de santé NAC", vet: "Dr Sophie Weber" },
];
export const history = [
  { date: "2026-10-12", animal: "Rex", reason: "Boiterie arrière gauche – radiographie", vet: "Dr Antoine Klein" },
  { date: "2026-09-03", animal: "Mimi", reason: "Stérilisation", vet: "Dr Sophie Weber" },
  { date: "2026-06-21", animal: "Kiwi", reason: "Taille du bec et des griffes", vet: "Dr Sophie Weber" },
  { date: "2026-03-15", animal: "Rex", reason: "Vaccination annuelle CHPPiL", vet: "Dr Antoine Klein" },
];
export const reports = [
  { id: "r1", title: "Radiographie Hanche Rex - 12/10/2026.pdf", kind: "Imagerie", animal: "Rex", date: "2026-10-12", size: "2,4 Mo" },
  { id: "r2", title: "Compte-rendu consultation Rex - 12/10/2026.pdf", kind: "Compte-rendu", animal: "Rex", date: "2026-10-12", size: "180 Ko" },
  { id: "r3", title: "CR Chirurgie Stérilisation Mimi - 03/09/2026.pdf", kind: "Compte-rendu", animal: "Mimi", date: "2026-09-03", size: "240 Ko" },
  { id: "r4", title: "Bilan sanguin Mimi - 01/09/2026.pdf", kind: "Analyse", animal: "Mimi", date: "2026-09-01", size: "95 Ko" },
  { id: "r5", title: "Échographie abdominale Rex - 15/03/2026.pdf", kind: "Imagerie", animal: "Rex", date: "2026-03-15", size: "3,1 Mo" },
];
export const team = [
  { name: "Véronique", role: "Secrétaire – Accueil", desc: "La voix historique du cabinet, elle connaît chacun de vos compagnons par son prénom.", emoji: "☎️" },
  { name: "Dr Antoine Klein", role: "Vétérinaire référent", desc: "Chirurgie, orthopédie et imagerie médicale.", emoji: "🩺" },
  { name: "Dr Sophie Weber", role: "Vétérinaire référente", desc: "Médecine interne, félins et NAC (rongeurs, oiseaux, reptiles).", emoji: "🩺" },
  { name: "Lucas", role: "Auxiliaire de santé vétérinaire", desc: "Bloc opératoire et suivi des hospitalisations.", emoji: "💉" },
  { name: "Emma", role: "Auxiliaire de santé vétérinaire", desc: "Accueil des patients, soins et conseils nutrition.", emoji: "💉" },
  { name: "Inès", role: "Auxiliaire de santé vétérinaire", desc: "Laboratoire, radiologie et hygiène.", emoji: "💉" },
  { name: "Dr Julien Schmitt", role: "Vétérinaire itinérant", desc: "Visites à domicile avec équipement connecté et accès sécurisé (VPN) au dossier médical.", emoji: "🚐" },
];
