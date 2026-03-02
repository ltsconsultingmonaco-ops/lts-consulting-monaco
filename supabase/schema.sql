create table if not exists public.site_content (
  id int primary key default 1 check (id = 1),
  content jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;

create policy if not exists "Public can read site content"
on public.site_content
for select
using (true);

create policy if not exists "Authenticated can edit site content"
on public.site_content
for all
to authenticated
using (true)
with check (true);

insert into public.site_content (id, content)
values (
  1,
  '{
    "hero": {
      "title": "Vos autorisations à Monaco, pilotées de bout en bout.",
      "subtitle": "LTS Consulting Monaco sécurise vos démarches OVP, stationnement et autorisations administratives avec un accompagnement rigoureux et réactif.",
      "primaryCtaText": "Demander un rappel",
      "primaryCtaHref": "#contact",
      "secondaryCtaText": "Voir les prestations",
      "secondaryCtaHref": "#prestations"
    },
    "prestations": {
      "title": "Prestations",
      "items": [
        {"title": "OVP", "description": "Occupation de la voie publique, coordination et dépôt complet."},
        {"title": "Stationnement", "description": "Réservations de zones, suivi administratif et validations."},
        {"title": "Chantiers", "description": "Autorisations de travaux, interfaces techniques et conformité."},
        {"title": "Événements", "description": "Gestion des demandes multi-services pour événements privés et pro."},
        {"title": "Autorisations", "description": "Constitution de dossiers réglementaires et pièces justificatives."},
        {"title": "Dossiers", "description": "Montage et contrôle qualité des dossiers avant soumission."},
        {"title": "Suivi & relances", "description": "Relances ciblées, reporting et gestion des délais critiques."}
      ]
    },
    "process": {
      "title": "Process",
      "steps": [
        {"title": "1. Cadrage", "description": "Analyse du besoin, du calendrier et des contraintes administratives."},
        {"title": "2. Dossier", "description": "Préparation des pièces et validation avant dépôt."},
        {"title": "3. Dépôt", "description": "Soumission auprès des services concernés à Monaco."},
        {"title": "4. Suivi", "description": "Relances, ajustements et confirmation finale de l'autorisation."}
      ]
    },
    "tarifs": {
      "title": "Tarifs",
      "packs": [
        {"name": "Essentiel", "price": "À partir de 390€", "details": "Dossier simple, dépôt unique et suivi standard.", "ctaText": "Choisir ce pack", "ctaHref": "#contact"},
        {"name": "Business", "price": "À partir de 790€", "details": "Multi-demandes, coordination renforcée et relances prioritaires.", "ctaText": "Parler à un expert", "ctaHref": "#contact"},
        {"name": "Premium", "price": "Sur devis", "details": "Pilotage complet, interlocuteur dédié et gestion continue.", "ctaText": "Demander un devis", "ctaHref": "#contact"}
      ]
    },
    "faq": {
      "title": "FAQ",
      "items": [
        {"question": "Quels délais pour obtenir une autorisation ?", "answer": "Les délais varient selon la nature du dossier et les services sollicités. Un planning estimatif est fourni dès le cadrage."},
        {"question": "Intervenez-vous sur les dossiers urgents ?", "answer": "Oui, avec un protocole accéléré selon la faisabilité et la disponibilité des administrations concernées."},
        {"question": "Puis-je déléguer la totalité du suivi ?", "answer": "Oui, LTS peut prendre en charge la coordination de bout en bout, avec points d'avancement réguliers."}
      ]
    },
    "contact": {
      "title": "Contact",
      "text": "Parlez-nous de votre besoin et recevez une proposition claire sous 24h ouvrées.",
      "primaryCtaText": "Appeler",
      "secondaryCtaText": "Écrire un email"
    }
  }'::jsonb
)
on conflict (id) do nothing;
