"use client";

import { useMemo, useState } from "react";
import { SITE } from "@/config/site";

type LeadPayload = {
  fullName: string;
  company: string;
  need: string;
  phone: string;
  email: string;
};

const initialData: LeadPayload = {
  fullName: "",
  company: "",
  need: "",
  phone: "",
  email: "",
};

const labels: Record<keyof LeadPayload, string> = {
  fullName: "Nom",
  company: "Société",
  need: "Besoin",
  phone: "Téléphone",
  email: "Email",
};

const fields: (keyof LeadPayload)[] = ["fullName", "company", "need", "phone", "email"];

export function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [data, setData] = useState<LeadPayload>(initialData);
  const [sendWhatsapp, setSendWhatsapp] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const currentField = fields[step];
  const isLastStep = step === fields.length - 1;

  const canGoNext = useMemo(() => {
    const value = data[currentField];
    return value.trim().length > 1;
  }, [currentField, data]);

  function updateField(value: string) {
    setData((prev) => ({ ...prev, [currentField]: value }));
  }

  function next() {
    if (!canGoNext) {
      return;
    }

    if (isLastStep) {
      void submit();
      return;
    }

    setStep((s) => s + 1);
  }

  async function submit() {
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const payload = (await res.json()) as { ok?: boolean; error?: string; whatsappText?: string };

      if (!res.ok || !payload.ok) {
        throw new Error(payload.error || "Impossible d'envoyer la demande.");
      }

      if (sendWhatsapp) {
        const text = payload.whatsappText || `Demande ${SITE.brand} - ${data.fullName} - ${data.need}`;
        const waUrl = `https://wa.me/${SITE.whatsappPhone}?text=${encodeURIComponent(text)}`;
        window.open(waUrl, "_blank", "noopener,noreferrer");
      }

      setStatus("success");
      setStep(0);
      setData(initialData);
      setSendWhatsapp(false);
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Erreur inconnue");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-20 right-4 z-50 rounded-full border border-gold-500 bg-gold-500 px-5 py-3 text-sm font-semibold text-ink-900 shadow-xl transition hover:bg-gold-400"
      >
        Discuter
      </button>

      {open ? (
        <div className="fixed bottom-36 right-4 z-50 w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-gold-600/50 bg-ink-850 p-4 shadow-2xl">
          <div className="mb-3">
            <p className="text-xs uppercase tracking-[0.2em] text-gold-300">Assistant LTS</p>
            <p className="text-base font-semibold text-sand-50">Dites-nous ce dont vous avez besoin.</p>
          </div>

          {status === "success" ? (
            <p className="rounded-lg bg-emerald-950/50 p-3 text-sm text-emerald-200">Votre demande a bien été envoyée.</p>
          ) : (
            <>
              <label className="mb-2 block text-xs text-sand-300">{labels[currentField]}</label>
              {currentField === "need" ? (
                <textarea
                  value={data[currentField]}
                  onChange={(e) => updateField(e.target.value)}
                  rows={4}
                  className="w-full rounded-lg border border-gold-700/50 bg-ink-900 px-3 py-2 text-sm text-sand-50 outline-none ring-gold-500/30 transition focus:ring"
                  placeholder="Décrivez votre besoin"
                />
              ) : (
                <input
                  value={data[currentField]}
                  onChange={(e) => updateField(e.target.value)}
                  className="w-full rounded-lg border border-gold-700/50 bg-ink-900 px-3 py-2 text-sm text-sand-50 outline-none ring-gold-500/30 transition focus:ring"
                  placeholder={`Votre ${labels[currentField].toLowerCase()}`}
                />
              )}

              {isLastStep ? (
                <label className="mt-3 flex items-center gap-2 text-xs text-sand-300">
                  <input
                    type="checkbox"
                    checked={sendWhatsapp}
                    onChange={(e) => setSendWhatsapp(e.target.checked)}
                    className="h-4 w-4 rounded border-gold-500 bg-ink-900"
                  />
                  Envoyer aussi sur WhatsApp
                </label>
              ) : null}

              {status === "error" ? (
                <p className="mt-3 text-xs text-red-300">{errorMessage}</p>
              ) : null}

              <div className="mt-4 flex items-center justify-between gap-2">
                <button
                  type="button"
                  disabled={step === 0}
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  className="rounded-lg border border-gold-700/50 px-3 py-2 text-xs text-sand-200 disabled:opacity-40"
                >
                  Retour
                </button>
                <button
                  type="button"
                  disabled={!canGoNext || status === "loading"}
                  onClick={next}
                  className="rounded-lg bg-gold-500 px-3 py-2 text-xs font-semibold text-ink-900 disabled:opacity-40"
                >
                  {status === "loading" ? "Envoi..." : isLastStep ? "Envoyer" : "Suivant"}
                </button>
              </div>
            </>
          )}
        </div>
      ) : null}
    </>
  );
}
