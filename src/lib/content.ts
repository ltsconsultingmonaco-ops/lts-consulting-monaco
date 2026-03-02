import { unstable_noStore as noStore } from "next/cache";
import { getSupabaseServer, hasSupabaseConfig } from "@/lib/supabase-server";

export type ContentItem = {
  title: string;
  description: string;
};

export type PricingItem = {
  name: string;
  price: string;
  details: string;
  ctaText: string;
  ctaHref: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type SiteContent = {
  hero: {
    title: string;
    subtitle: string;
    primaryCtaText: string;
    primaryCtaHref: string;
    secondaryCtaText: string;
    secondaryCtaHref: string;
  };
  prestations: {
    title: string;
    items: ContentItem[];
  };
  process: {
    title: string;
    steps: ContentItem[];
  };
  tarifs: {
    title: string;
    packs: PricingItem[];
  };
  faq: {
    title: string;
    items: FaqItem[];
  };
  contact: {
    title: string;
    text: string;
    primaryCtaText: string;
    secondaryCtaText: string;
  };
};

export const DEFAULT_CONTENT: SiteContent = {
  hero: {
    title: "Vos autorisations à Monaco, pilotées de bout en bout.",
    subtitle:
      "LTS Consulting Monaco sécurise vos démarches OVP, stationnement et autorisations administratives avec un accompagnement rigoureux et réactif.",
    primaryCtaText: "Demander un rappel",
    primaryCtaHref: "#contact",
    secondaryCtaText: "Voir les prestations",
    secondaryCtaHref: "#prestations",
  },
  prestations: {
    title: "Prestations",
    items: [
      { title: "OVP", description: "Occupation de la voie publique, coordination et dépôt complet." },
      { title: "Stationnement", description: "Réservations de zones, suivi administratif et validations." },
      { title: "Chantiers", description: "Autorisations de travaux, interfaces techniques et conformité." },
      { title: "Événements", description: "Gestion des demandes multi-services pour événements privés et pro." },
      { title: "Autorisations", description: "Constitution de dossiers réglementaires et pièces justificatives." },
      { title: "Dossiers", description: "Montage et contrôle qualité des dossiers avant soumission." },
      { title: "Suivi & relances", description: "Relances ciblées, reporting et gestion des délais critiques." },
    ],
  },
  process: {
    title: "Process",
    steps: [
      { title: "1. Cadrage", description: "Analyse du besoin, du calendrier et des contraintes administratives." },
      { title: "2. Dossier", description: "Préparation des pièces et validation avant dépôt." },
      { title: "3. Dépôt", description: "Soumission auprès des services concernés à Monaco." },
      { title: "4. Suivi", description: "Relances, ajustements et confirmation finale de l'autorisation." },
    ],
  },
  tarifs: {
    title: "Tarifs",
    packs: [
      {
        name: "Essentiel",
        price: "À partir de 390€",
        details: "Dossier simple, dépôt unique et suivi standard.",
        ctaText: "Choisir ce pack",
        ctaHref: "#contact",
      },
      {
        name: "Business",
        price: "À partir de 790€",
        details: "Multi-demandes, coordination renforcée et relances prioritaires.",
        ctaText: "Parler à un expert",
        ctaHref: "#contact",
      },
      {
        name: "Premium",
        price: "Sur devis",
        details: "Pilotage complet, interlocuteur dédié et gestion continue.",
        ctaText: "Demander un devis",
        ctaHref: "#contact",
      },
    ],
  },
  faq: {
    title: "FAQ",
    items: [
      {
        question: "Quels délais pour obtenir une autorisation ?",
        answer: "Les délais varient selon la nature du dossier et les services sollicités. Un planning estimatif est fourni dès le cadrage.",
      },
      {
        question: "Intervenez-vous sur les dossiers urgents ?",
        answer: "Oui, avec un protocole accéléré selon la faisabilité et la disponibilité des administrations concernées.",
      },
      {
        question: "Puis-je déléguer la totalité du suivi ?",
        answer: "Oui, LTS peut prendre en charge la coordination de bout en bout, avec points d'avancement réguliers.",
      },
    ],
  },
  contact: {
    title: "Contact",
    text: "Parlez-nous de votre besoin et recevez une proposition claire sous 24h ouvrées.",
    primaryCtaText: "Appeler",
    secondaryCtaText: "Écrire un email",
  },
};

function asString(value: unknown, fallback: string) {
  return typeof value === "string" && value.trim() ? value : fallback;
}

function asObject(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" ? (value as Record<string, unknown>) : {};
}

function asArray<T>(value: unknown, fallback: T[], mapper: (item: unknown, index: number) => T): T[] {
  if (!Array.isArray(value) || value.length === 0) {
    return fallback;
  }

  return value.map(mapper);
}

export function normalizeContent(value: unknown): SiteContent {
  const root = asObject(value);

  const hero = asObject(root.hero);
  const prestations = asObject(root.prestations);
  const process = asObject(root.process);
  const tarifs = asObject(root.tarifs);
  const faq = asObject(root.faq);
  const contact = asObject(root.contact);

  return {
    hero: {
      title: asString(hero.title, DEFAULT_CONTENT.hero.title),
      subtitle: asString(hero.subtitle, DEFAULT_CONTENT.hero.subtitle),
      primaryCtaText: asString(hero.primaryCtaText, DEFAULT_CONTENT.hero.primaryCtaText),
      primaryCtaHref: asString(hero.primaryCtaHref, DEFAULT_CONTENT.hero.primaryCtaHref),
      secondaryCtaText: asString(hero.secondaryCtaText, DEFAULT_CONTENT.hero.secondaryCtaText),
      secondaryCtaHref: asString(hero.secondaryCtaHref, DEFAULT_CONTENT.hero.secondaryCtaHref),
    },
    prestations: {
      title: asString(prestations.title, DEFAULT_CONTENT.prestations.title),
      items: asArray(prestations.items, DEFAULT_CONTENT.prestations.items, (item, idx) => {
        const row = asObject(item);
        const fallback = DEFAULT_CONTENT.prestations.items[idx] ?? DEFAULT_CONTENT.prestations.items[0];
        return {
          title: asString(row.title, fallback.title),
          description: asString(row.description, fallback.description),
        };
      }),
    },
    process: {
      title: asString(process.title, DEFAULT_CONTENT.process.title),
      steps: asArray(process.steps, DEFAULT_CONTENT.process.steps, (item, idx) => {
        const row = asObject(item);
        const fallback = DEFAULT_CONTENT.process.steps[idx] ?? DEFAULT_CONTENT.process.steps[0];
        return {
          title: asString(row.title, fallback.title),
          description: asString(row.description, fallback.description),
        };
      }),
    },
    tarifs: {
      title: asString(tarifs.title, DEFAULT_CONTENT.tarifs.title),
      packs: asArray(tarifs.packs, DEFAULT_CONTENT.tarifs.packs, (item, idx) => {
        const row = asObject(item);
        const fallback = DEFAULT_CONTENT.tarifs.packs[idx] ?? DEFAULT_CONTENT.tarifs.packs[0];
        return {
          name: asString(row.name, fallback.name),
          price: asString(row.price, fallback.price),
          details: asString(row.details, fallback.details),
          ctaText: asString(row.ctaText, fallback.ctaText),
          ctaHref: asString(row.ctaHref, fallback.ctaHref),
        };
      }),
    },
    faq: {
      title: asString(faq.title, DEFAULT_CONTENT.faq.title),
      items: asArray(faq.items, DEFAULT_CONTENT.faq.items, (item, idx) => {
        const row = asObject(item);
        const fallback = DEFAULT_CONTENT.faq.items[idx] ?? DEFAULT_CONTENT.faq.items[0];
        return {
          question: asString(row.question, fallback.question),
          answer: asString(row.answer, fallback.answer),
        };
      }),
    },
    contact: {
      title: asString(contact.title, DEFAULT_CONTENT.contact.title),
      text: asString(contact.text, DEFAULT_CONTENT.contact.text),
      primaryCtaText: asString(contact.primaryCtaText, DEFAULT_CONTENT.contact.primaryCtaText),
      secondaryCtaText: asString(contact.secondaryCtaText, DEFAULT_CONTENT.contact.secondaryCtaText),
    },
  };
}

export async function getSiteContent(): Promise<SiteContent> {
  noStore();

  if (!hasSupabaseConfig) {
    return DEFAULT_CONTENT;
  }

  try {
    const supabase = await getSupabaseServer();
    const { data, error } = await supabase.from("site_content").select("content").eq("id", 1).single();

    if (error || !data) {
      return DEFAULT_CONTENT;
    }

    return normalizeContent(data.content);
  } catch {
    return DEFAULT_CONTENT;
  }
}
