"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Gift, Server, Monitor, ShieldCheck, CheckCircle2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Navbar from "@/components/Navbar";
import { useLanguage } from "@/context/LanguageContext";

const REPO_URL = "https://github.com/sylvajean13-Guardian/mini-tombola";

const content = {
  fr: {
    back: "Retour aux projets",
    badge: "Projet Full Stack",
    status: "Terminé",
    title: "YSB Technologies — Mini Tombola",
    subtitle: "Application web Full Stack de gestion de campagnes promotionnelles et de tirages au sort",
    lead: "Réalisée dans le cadre d'un exercice technique proposé par YSB Technologies : un participant renseigne son nom et son numéro de téléphone, puis participe à un tirage au sort automatisé. Le résultat — lot gagné ou participation perdue — s'affiche immédiatement.",
    sourceLabel: "Voir le code source",
    conceptEyebrow: "Contexte",
    conceptTitle: "Concept et objectif",
    conceptText: "La Mini Tombola permet à une entreprise d'organiser une campagne promotionnelle durant laquelle les participants peuvent tenter de gagner différents lots. Le tirage est automatisé et tient compte des probabilités de gain configurées, des stocks disponibles et de la limite d'une participation par numéro de téléphone et par jour.",
    featuresEyebrow: "Ce que fait l'application",
    featuresTitle: "Fonctionnalités",
    features: [
      "Inscription des participants à travers un formulaire.",
      "Tirage au sort automatisé.",
      "Attribution des lots selon les probabilités configurées.",
      "Gestion des stocks de récompenses.",
      "Blocage des participations multiples avec le même numéro de téléphone au cours d'une même journée.",
      "Affichage immédiat du résultat du tirage.",
      "Tableau de statistiques : nombre total de participations, de gagnants, de perdants et stock restant pour chaque récompense.",
      "Validation des données envoyées à l'API.",
      "Gestion des erreurs et des réponses HTTP.",
      "Interface utilisateur responsive.",
    ],
    archEyebrow: "Conception",
    archTitle: "Architecture technique",
    archIntro: "Le projet est organisé dans un dépôt unique comprenant deux parties principales.",
    backendTitle: "Backend",
    backendItems: [
      "Gestion des routes API.",
      "Traitement des participations.",
      "Logique métier du tirage au sort.",
      "Gestion des stocks.",
      "Persistance des données avec SQLite.",
      "Calcul des statistiques.",
    ],
    frontendTitle: "Frontend",
    frontendItems: [
      "Interface de participation.",
      "Formulaire d'inscription.",
      "Affichage des résultats.",
      "Affichage des statistiques et des récompenses disponibles.",
      "Communication avec le backend via Axios.",
    ],
    securityEyebrow: "Robustesse",
    securityTitle: "Sécurité et fiabilité",
    securityItems: [
      "Validation des entrées utilisateur avec Zod.",
      "Contrainte d'unicité dans SQLite pour empêcher les participations multiples quotidiennes.",
      "Transactions SQLite pour sécuriser les opérations de participation et de décrémentation des stocks.",
      "Gestion des erreurs de participation.",
      "Protection des données de participation dans l'endpoint de statistiques.",
    ],
    testsEyebrow: "Qualité",
    testsTitle: "Tests automatisés",
    testsIntro: "Les quatre tests automatisés du backend (Vitest, Supertest) ont réussi :",
    tests: [
      "Vérification du fonctionnement de l'API.",
      "Récupération des statistiques de la campagne.",
      "Rejet des données invalides.",
      "Acceptation d'une participation valide et refus d'une seconde participation avec le même numéro.",
    ],
    testsBuild: "La compilation de production du frontend avec Vite a également réussi.",
    techEyebrow: "Stack",
    techTitle: "Technologies",
    techGroups: [
      { label: "Backend", items: ["Node.js", "Express.js", "SQLite", "better-sqlite3", "Zod", "CORS", "dotenv"] },
      { label: "Frontend", items: ["React", "Vite", "JavaScript", "Axios", "CSS", "Lucide React"] },
      { label: "Tests & versionnement", items: ["Vitest", "Supertest", "Git", "GitHub"] },
    ],
    skillsEyebrow: "Ce que ce projet démontre",
    skillsTitle: "Compétences mobilisées",
    skills: [
      "Conception d'une application web complète.",
      "Développement d'une API REST.",
      "Logique métier d'un système de tirage probabiliste.",
      "Gestion des stocks et des participations.",
      "Utilisation de transactions et de contraintes SQLite.",
      "Réalisation de tests automatisés.",
      "Capacité à concevoir et livrer un projet de bout en bout.",
    ],
    publicationTitle: "Publication",
    publicationText: "Le projet est versionné avec Git et publié dans un dépôt GitHub public, avec un README.md, une licence (versions française et anglaise), un fichier AI_USAGE.md et un .gitignore.",
    footer: "© 2026 Daniel Sylva.",
  },
  en: {
    back: "Back to projects",
    badge: "Full Stack Project",
    status: "Completed",
    title: "YSB Technologies — Mini Tombola",
    subtitle: "Full Stack web application for promotional campaigns and prize draws",
    lead: "Built as a technical exercise proposed by YSB Technologies: a participant enters their name and phone number, then takes part in an automated prize draw. The result — a prize won or a lost entry — is displayed immediately.",
    sourceLabel: "View source code",
    conceptEyebrow: "Context",
    conceptTitle: "Concept & Objective",
    conceptText: "Mini Tombola lets a company run a promotional campaign in which participants can try to win different prizes. The draw is automated and takes into account the configured win probabilities, the available stock, and the limit of one entry per phone number per day.",
    featuresEyebrow: "What the application does",
    featuresTitle: "Features",
    features: [
      "Participant registration through a form.",
      "Automated prize draw.",
      "Prize allocation based on the configured probabilities.",
      "Reward stock management.",
      "Blocking of multiple entries with the same phone number on the same day.",
      "Immediate display of the draw result.",
      "Statistics table: total entries, winners, losers, and remaining stock for each reward.",
      "Validation of the data sent to the API.",
      "Error handling and HTTP responses.",
      "Responsive user interface.",
    ],
    archEyebrow: "Design",
    archTitle: "Technical Architecture",
    archIntro: "The project lives in a single repository with two main parts.",
    backendTitle: "Backend",
    backendItems: [
      "API route handling.",
      "Entry processing.",
      "Draw business logic.",
      "Stock management.",
      "Data persistence with SQLite.",
      "Statistics computation.",
    ],
    frontendTitle: "Frontend",
    frontendItems: [
      "Participation interface.",
      "Registration form.",
      "Result display.",
      "Display of statistics and available rewards.",
      "Communication with the backend through Axios.",
    ],
    securityEyebrow: "Robustness",
    securityTitle: "Security & Reliability",
    securityItems: [
      "User input validation with Zod.",
      "Uniqueness constraint in SQLite to prevent multiple daily entries.",
      "SQLite transactions to secure entry and stock-decrement operations.",
      "Handling of participation errors.",
      "Protection of participation data in the statistics endpoint.",
    ],
    testsEyebrow: "Quality",
    testsTitle: "Automated Tests",
    testsIntro: "The four automated backend tests (Vitest, Supertest) passed:",
    tests: [
      "API health check.",
      "Retrieval of campaign statistics.",
      "Rejection of invalid data.",
      "Acceptance of a valid entry and refusal of a second entry with the same phone number.",
    ],
    testsBuild: "The frontend production build with Vite also succeeded.",
    techEyebrow: "Stack",
    techTitle: "Technologies",
    techGroups: [
      { label: "Backend", items: ["Node.js", "Express.js", "SQLite", "better-sqlite3", "Zod", "CORS", "dotenv"] },
      { label: "Frontend", items: ["React", "Vite", "JavaScript", "Axios", "CSS", "Lucide React"] },
      { label: "Testing & versioning", items: ["Vitest", "Supertest", "Git", "GitHub"] },
    ],
    skillsEyebrow: "What this project demonstrates",
    skillsTitle: "Skills Applied",
    skills: [
      "Design of a complete web application.",
      "Development of a REST API.",
      "Business logic of a probabilistic draw system.",
      "Management of stock and entries.",
      "Use of SQLite transactions and constraints.",
      "Automated testing.",
      "Ability to design and deliver a project end to end.",
    ],
    publicationTitle: "Publication",
    publicationText: "The project is versioned with Git and published in a public GitHub repository, with a README.md, a licence (French and English versions), an AI_USAGE.md file and a .gitignore.",
    footer: "© 2026 Daniel Sylva.",
  },
};

function SectionHeader({ eyebrow, title }) {
  return (
    <div className="mb-6">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--secondary)]">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-2xl font-bold text-[var(--text)] sm:text-3xl">{title}</h2>
    </div>
  );
}

function BulletList({ items }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-6 text-[var(--muted)]">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function SourceButton({ label }) {
  return (
    <a
      href={REPO_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 font-semibold text-white transition hover:brightness-110"
    >
      <FaGithub size={18} />
      {label}
    </a>
  );
}

export default function MiniTombolaPage() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--text)]">
      <Navbar />

      <div className="mx-auto max-w-5xl px-6 pb-20 pt-32">
        <Link
          href="/#more-projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--muted)] transition hover:text-[var(--text)]"
        >
          <ArrowLeft size={16} />
          {t.back}
        </Link>

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-8"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--primary)]/30 bg-[var(--primary)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--primary)]">
              <Gift size={13} />
              {t.badge}
            </span>
            <span className="rounded-full bg-[var(--success)]/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-[var(--success)]">
              {t.status}
            </span>
          </div>

          <h1 className="mt-5 text-4xl font-bold leading-tight text-[var(--text)] sm:text-5xl">
            {t.title}
          </h1>
          <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--secondary)]">
            {t.subtitle}
          </p>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--muted)]">{t.lead}</p>

          <div className="mt-8">
            <SourceButton label={t.sourceLabel} />
          </div>
        </motion.header>

        {/* Concept */}
        <section className="mt-16">
          <SectionHeader eyebrow={t.conceptEyebrow} title={t.conceptTitle} />
          <p className="max-w-3xl leading-7 text-[var(--muted)]">{t.conceptText}</p>
        </section>

        {/* Features */}
        <section className="mt-16">
          <SectionHeader eyebrow={t.featuresEyebrow} title={t.featuresTitle} />
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6 shadow-sm">
            <BulletList items={t.features} />
          </div>
        </section>

        {/* Architecture */}
        <section className="mt-16">
          <SectionHeader eyebrow={t.archEyebrow} title={t.archTitle} />
          <p className="mb-6 max-w-3xl text-sm leading-6 text-[var(--muted)]">{t.archIntro}</p>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2 text-[var(--secondary)]">
                <Server size={20} />
                <h3 className="text-lg font-semibold text-[var(--text)]">{t.backendTitle}</h3>
              </div>
              <BulletList items={t.backendItems} />
            </div>
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2 text-[var(--secondary)]">
                <Monitor size={20} />
                <h3 className="text-lg font-semibold text-[var(--text)]">{t.frontendTitle}</h3>
              </div>
              <BulletList items={t.frontendItems} />
            </div>
          </div>
        </section>

        {/* Security */}
        <section className="mt-16">
          <SectionHeader eyebrow={t.securityEyebrow} title={t.securityTitle} />
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6 shadow-sm">
            <ul className="space-y-3">
              {t.securityItems.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-[var(--muted)]">
                  <ShieldCheck size={18} className="mt-0.5 shrink-0 text-[var(--secondary)]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Tests */}
        <section className="mt-16">
          <SectionHeader eyebrow={t.testsEyebrow} title={t.testsTitle} />
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6 shadow-sm">
            <p className="mb-4 text-sm font-medium text-[var(--text)]">{t.testsIntro}</p>
            <ul className="space-y-3">
              {t.tests.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-[var(--muted)]">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[var(--success)]" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-[var(--border-color)] pt-4 text-sm text-[var(--muted)]">
              {t.testsBuild}
            </p>
          </div>
        </section>

        {/* Technologies */}
        <section className="mt-16">
          <SectionHeader eyebrow={t.techEyebrow} title={t.techTitle} />
          <div className="grid gap-5 md:grid-cols-3">
            {t.techGroups.map((group) => (
              <div
                key={group.label}
                className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6 shadow-sm"
              >
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-[var(--secondary)]">
                  {group.label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[var(--border-color)] bg-[var(--background)] px-3 py-1.5 text-xs text-[var(--text)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="mt-16">
          <SectionHeader eyebrow={t.skillsEyebrow} title={t.skillsTitle} />
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6 shadow-sm">
            <BulletList items={t.skills} />
          </div>
        </section>

        {/* Publication */}
        <section className="mt-16">
          <SectionHeader eyebrow="GitHub" title={t.publicationTitle} />
          <p className="max-w-3xl leading-7 text-[var(--muted)]">{t.publicationText}</p>
          <div className="mt-6">
            <SourceButton label={t.sourceLabel} />
          </div>
        </section>

        <p className="mt-16 border-t border-[var(--border-color)] pt-6 text-sm text-[var(--muted)]">
          {t.footer}
        </p>
      </div>
    </main>
  );
}