import { ChatAssistant } from "@/components/chat-assistant";
import { Header } from "@/components/header";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { SITE } from "@/config/site";
import { getSiteContent } from "@/lib/content";

export const dynamic = "force-dynamic";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="border-t border-gold-900/40 py-14 sm:py-18">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <h2 className="font-title text-3xl font-semibold tracking-wide text-gold-300 sm:text-4xl">{title}</h2>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}

export default async function Home() {
  const content = await getSiteContent();

  return (
    <>
      <Header />

      <main className="bg-[radial-gradient(circle_at_top,_rgba(191,154,74,0.18),_transparent_42%),linear-gradient(180deg,#060606_0%,#0f0f0f_100%)]">
        <section className="mx-auto grid w-full max-w-7xl gap-10 px-4 pb-20 pt-18 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-10 lg:pt-24">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-gold-300">Monaco Consulting</p>
            <h1 className="mt-4 font-title text-4xl leading-tight text-sand-50 sm:text-5xl lg:text-6xl">{content.hero.title}</h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-sand-200 sm:text-lg">{content.hero.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={content.hero.primaryCtaHref}
                className="rounded-md bg-gold-500 px-6 py-3 text-sm font-semibold text-ink-900 transition hover:bg-gold-400"
              >
                {content.hero.primaryCtaText}
              </a>
              <a
                href={content.hero.secondaryCtaHref}
                className="rounded-md border border-gold-600/70 px-6 py-3 text-sm font-semibold text-sand-100 transition hover:border-gold-400"
              >
                {content.hero.secondaryCtaText}
              </a>
            </div>
          </div>
          <div className="rounded-2xl border border-gold-700/40 bg-ink-850 p-6">
            <p className="text-sm uppercase tracking-[0.24em] text-gold-300">Contact direct</p>
            <div className="mt-4 space-y-4 text-sm text-sand-100">
              <p>
                Téléphone: <a href={`tel:${SITE.phoneE164}`} className="text-gold-300">{SITE.phoneDisplay}</a>
              </p>
              <p>
                Email: <a href={`mailto:${SITE.emailTo}`} className="text-gold-300">{SITE.emailTo}</a>
              </p>
              <p>
                WhatsApp: <a href={`https://wa.me/${SITE.whatsappPhone}`} className="text-gold-300">{SITE.phoneDisplay}</a>
              </p>
            </div>
          </div>
        </section>

        <Section id="prestations" title={content.prestations.title}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {content.prestations.items.map((item) => (
              <article key={item.title} className="rounded-xl border border-gold-800/60 bg-ink-850 p-5">
                <h3 className="font-title text-2xl text-gold-300">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sand-200">{item.description}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="process" title={content.process.title}>
          <ol className="grid gap-4 lg:grid-cols-4">
            {content.process.steps.map((step) => (
              <li key={step.title} className="rounded-xl border border-gold-800/60 bg-ink-850 p-5">
                <h3 className="font-title text-2xl text-gold-300">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sand-200">{step.description}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="tarifs" title={content.tarifs.title}>
          <div className="grid gap-4 lg:grid-cols-3">
            {content.tarifs.packs.map((pack) => (
              <article key={pack.name} className="rounded-xl border border-gold-700/50 bg-ink-850 p-6">
                <h3 className="font-title text-3xl text-gold-300">{pack.name}</h3>
                <p className="mt-2 text-lg font-semibold text-sand-100">{pack.price}</p>
                <p className="mt-3 text-sm text-sand-200">{pack.details}</p>
                <a href={pack.ctaHref} className="mt-5 inline-flex rounded-md bg-gold-500 px-4 py-2 text-sm font-semibold text-ink-900">
                  {pack.ctaText}
                </a>
              </article>
            ))}
          </div>
        </Section>

        <Section id="faq" title={content.faq.title}>
          <div className="space-y-4">
            {content.faq.items.map((item) => (
              <article key={item.question} className="rounded-xl border border-gold-800/60 bg-ink-850 p-5">
                <h3 className="text-base font-semibold text-gold-300">{item.question}</h3>
                <p className="mt-2 text-sm text-sand-200">{item.answer}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="contact" title={content.contact.title}>
          <div className="rounded-2xl border border-gold-700/50 bg-ink-850 p-6 sm:p-8">
            <p className="text-sm leading-relaxed text-sand-200">{content.contact.text}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={`tel:${SITE.phoneE164}`} className="rounded-md bg-gold-500 px-5 py-3 text-sm font-semibold text-ink-900">
                {content.contact.primaryCtaText}
              </a>
              <a href={`mailto:${SITE.emailTo}`} className="rounded-md border border-gold-600/70 px-5 py-3 text-sm font-semibold text-sand-100">
                {content.contact.secondaryCtaText}
              </a>
            </div>
          </div>
        </Section>
      </main>

      <ChatAssistant />
      <WhatsAppButton />
    </>
  );
}
