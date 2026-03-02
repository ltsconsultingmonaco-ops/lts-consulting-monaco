"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { SITE } from "@/config/site";
import { SiteContent } from "@/lib/content";
import { getSupabaseBrowser } from "@/lib/supabase-browser";

type Props = {
  initialContent: SiteContent;
  userEmail: string;
};

function JsonBox({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm text-sand-200">{label}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={8}
        className="w-full rounded-lg border border-gold-800/50 bg-ink-900 px-3 py-2 font-mono text-xs text-sand-100 outline-none ring-gold-500/30 focus:ring"
      />
    </label>
  );
}

export function ContentEditor({ initialContent, userEmail }: Props) {
  const router = useRouter();

  const [heroTitle, setHeroTitle] = useState(initialContent.hero.title);
  const [heroSubtitle, setHeroSubtitle] = useState(initialContent.hero.subtitle);
  const [heroPrimaryText, setHeroPrimaryText] = useState(initialContent.hero.primaryCtaText);
  const [heroPrimaryHref, setHeroPrimaryHref] = useState(initialContent.hero.primaryCtaHref);
  const [heroSecondaryText, setHeroSecondaryText] = useState(initialContent.hero.secondaryCtaText);
  const [heroSecondaryHref, setHeroSecondaryHref] = useState(initialContent.hero.secondaryCtaHref);

  const [prestationsTitle, setPrestationsTitle] = useState(initialContent.prestations.title);
  const [processTitle, setProcessTitle] = useState(initialContent.process.title);
  const [tarifsTitle, setTarifsTitle] = useState(initialContent.tarifs.title);
  const [faqTitle, setFaqTitle] = useState(initialContent.faq.title);

  const [contactTitle, setContactTitle] = useState(initialContent.contact.title);
  const [contactText, setContactText] = useState(initialContent.contact.text);
  const [contactPrimaryText, setContactPrimaryText] = useState(initialContent.contact.primaryCtaText);
  const [contactSecondaryText, setContactSecondaryText] = useState(initialContent.contact.secondaryCtaText);

  const [prestationsJson, setPrestationsJson] = useState(JSON.stringify(initialContent.prestations.items, null, 2));
  const [processJson, setProcessJson] = useState(JSON.stringify(initialContent.process.steps, null, 2));
  const [tarifsJson, setTarifsJson] = useState(JSON.stringify(initialContent.tarifs.packs, null, 2));
  const [faqJson, setFaqJson] = useState(JSON.stringify(initialContent.faq.items, null, 2));

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const contactInfo = useMemo(
    () => `Téléphone: ${SITE.phoneDisplay} | Email: ${SITE.emailTo} | WhatsApp: +${SITE.whatsappPhone}`,
    [],
  );

  async function signOut() {
    const supabase = getSupabaseBrowser();
    await supabase.auth.signOut();
    router.push(SITE.adminPath);
    router.refresh();
  }

  async function save() {
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const nextContent: SiteContent = {
        hero: {
          title: heroTitle,
          subtitle: heroSubtitle,
          primaryCtaText: heroPrimaryText,
          primaryCtaHref: heroPrimaryHref,
          secondaryCtaText: heroSecondaryText,
          secondaryCtaHref: heroSecondaryHref,
        },
        prestations: {
          title: prestationsTitle,
          items: JSON.parse(prestationsJson) as SiteContent["prestations"]["items"],
        },
        process: {
          title: processTitle,
          steps: JSON.parse(processJson) as SiteContent["process"]["steps"],
        },
        tarifs: {
          title: tarifsTitle,
          packs: JSON.parse(tarifsJson) as SiteContent["tarifs"]["packs"],
        },
        faq: {
          title: faqTitle,
          items: JSON.parse(faqJson) as SiteContent["faq"]["items"],
        },
        contact: {
          title: contactTitle,
          text: contactText,
          primaryCtaText: contactPrimaryText,
          secondaryCtaText: contactSecondaryText,
        },
      };

      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: nextContent }),
      });

      const payload = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !payload.ok) {
        throw new Error(payload.error || "Enregistrement impossible");
      }

      setMessage("Contenu enregistré. Les changements sont visibles immédiatement.");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inconnue");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-ink-900 px-4 py-8 text-sand-50 sm:px-6">
      <div className="mx-auto w-full max-w-6xl rounded-2xl border border-gold-700/50 bg-ink-850 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-gold-300">Back-office</p>
            <h1 className="font-title text-4xl">Édition du contenu</h1>
            <p className="mt-1 text-xs text-sand-300">Connecté: {userEmail}</p>
          </div>
          <button
            type="button"
            onClick={signOut}
            className="rounded-lg border border-gold-700/50 px-3 py-2 text-xs text-sand-200"
          >
            Se déconnecter
          </button>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-sm text-sand-200">Titre Hero</span>
            <input
              value={heroTitle}
              onChange={(e) => setHeroTitle(e.target.value)}
              className="w-full rounded-lg border border-gold-800/50 bg-ink-900 px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm text-sand-200">Sous-texte Hero</span>
            <input
              value={heroSubtitle}
              onChange={(e) => setHeroSubtitle(e.target.value)}
              className="w-full rounded-lg border border-gold-800/50 bg-ink-900 px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm text-sand-200">CTA Hero principal (texte)</span>
            <input
              value={heroPrimaryText}
              onChange={(e) => setHeroPrimaryText(e.target.value)}
              className="w-full rounded-lg border border-gold-800/50 bg-ink-900 px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm text-sand-200">CTA Hero principal (lien)</span>
            <input
              value={heroPrimaryHref}
              onChange={(e) => setHeroPrimaryHref(e.target.value)}
              className="w-full rounded-lg border border-gold-800/50 bg-ink-900 px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm text-sand-200">CTA Hero secondaire (texte)</span>
            <input
              value={heroSecondaryText}
              onChange={(e) => setHeroSecondaryText(e.target.value)}
              className="w-full rounded-lg border border-gold-800/50 bg-ink-900 px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm text-sand-200">CTA Hero secondaire (lien)</span>
            <input
              value={heroSecondaryHref}
              onChange={(e) => setHeroSecondaryHref(e.target.value)}
              className="w-full rounded-lg border border-gold-800/50 bg-ink-900 px-3 py-2 text-sm"
            />
          </label>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-sm text-sand-200">Titre Prestations</span>
            <input
              value={prestationsTitle}
              onChange={(e) => setPrestationsTitle(e.target.value)}
              className="w-full rounded-lg border border-gold-800/50 bg-ink-900 px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm text-sand-200">Titre Process</span>
            <input
              value={processTitle}
              onChange={(e) => setProcessTitle(e.target.value)}
              className="w-full rounded-lg border border-gold-800/50 bg-ink-900 px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm text-sand-200">Titre Tarifs</span>
            <input
              value={tarifsTitle}
              onChange={(e) => setTarifsTitle(e.target.value)}
              className="w-full rounded-lg border border-gold-800/50 bg-ink-900 px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm text-sand-200">Titre FAQ</span>
            <input
              value={faqTitle}
              onChange={(e) => setFaqTitle(e.target.value)}
              className="w-full rounded-lg border border-gold-800/50 bg-ink-900 px-3 py-2 text-sm"
            />
          </label>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <JsonBox label="Prestations (JSON)" value={prestationsJson} onChange={setPrestationsJson} />
          <JsonBox label="Étapes Process (JSON)" value={processJson} onChange={setProcessJson} />
          <JsonBox label="Packs Tarifs (JSON)" value={tarifsJson} onChange={setTarifsJson} />
          <JsonBox label="FAQ (JSON)" value={faqJson} onChange={setFaqJson} />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-sm text-sand-200">Titre Contact</span>
            <input
              value={contactTitle}
              onChange={(e) => setContactTitle(e.target.value)}
              className="w-full rounded-lg border border-gold-800/50 bg-ink-900 px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm text-sand-200">Texte Contact</span>
            <input
              value={contactText}
              onChange={(e) => setContactText(e.target.value)}
              className="w-full rounded-lg border border-gold-800/50 bg-ink-900 px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm text-sand-200">Bouton Contact 1</span>
            <input
              value={contactPrimaryText}
              onChange={(e) => setContactPrimaryText(e.target.value)}
              className="w-full rounded-lg border border-gold-800/50 bg-ink-900 px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm text-sand-200">Bouton Contact 2</span>
            <input
              value={contactSecondaryText}
              onChange={(e) => setContactSecondaryText(e.target.value)}
              className="w-full rounded-lg border border-gold-800/50 bg-ink-900 px-3 py-2 text-sm"
            />
          </label>
        </div>

        <div className="mt-6 rounded-lg border border-gold-800/50 bg-ink-900/70 p-3 text-xs text-sand-300">
          Coordonnées centralisées (`src/config/site.ts`) : {contactInfo}
        </div>

        {message ? <p className="mt-4 text-sm text-emerald-300">{message}</p> : null}
        {error ? <p className="mt-4 text-sm text-red-300">{error}</p> : null}

        <div className="mt-6">
          <button
            type="button"
            onClick={save}
            disabled={loading}
            className="rounded-lg bg-gold-500 px-5 py-3 text-sm font-semibold text-ink-900 disabled:opacity-50"
          >
            {loading ? "Enregistrement..." : "Enregistrer"}
          </button>
        </div>
      </div>
    </main>
  );
}
