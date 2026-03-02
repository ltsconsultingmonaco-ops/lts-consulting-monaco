"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { SITE } from "@/config/site";
import { getSupabaseBrowser, hasSupabaseConfig } from "@/lib/supabase-browser";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!hasSupabaseConfig) {
      setError("Supabase n'est pas configuré. Ajoutez vos variables .env.local.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const supabase = getSupabaseBrowser();
      const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });

      if (signInError) {
        throw signInError;
      }

      router.push(`${SITE.adminPath}/content`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Connexion impossible.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-ink-900 px-4 py-10 text-sand-50 sm:px-6">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-gold-700/50 bg-ink-850 p-6">
        <p className="text-xs uppercase tracking-[0.24em] text-gold-300">{SITE.brand}</p>
        <h1 className="mt-2 font-title text-4xl text-sand-50">Admin</h1>
        <p className="mt-2 text-sm text-sand-200">Connexion au back-office de contenu.</p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <label className="block text-sm">
            <span className="mb-1 block text-sand-200">Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-lg border border-gold-800/50 bg-ink-900 px-3 py-2 outline-none ring-gold-500/30 focus:ring"
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block text-sand-200">Mot de passe</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-lg border border-gold-800/50 bg-ink-900 px-3 py-2 outline-none ring-gold-500/30 focus:ring"
            />
          </label>
          {error ? <p className="text-sm text-red-300">{error}</p> : null}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-gold-500 px-4 py-2 text-sm font-semibold text-ink-900 disabled:opacity-50"
          >
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>
      </div>
    </main>
  );
}
