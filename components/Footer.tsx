import Link from "next/link";
import { Soup, Mail } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-auto border-t border-parchment/70 bg-sand/50">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="grid place-items-center h-9 w-9 rounded-xl bg-gradient-to-br from-terracotta to-paprika text-cream">
                <Soup className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <span className="font-display text-xl text-espresso">Loubia</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mocha">
              La recette de famille algérienne, gardée secrète pendant trois
              générations. Enfin transcrite, pour vous.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-stone">
              Explorer
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-bark hover:text-terracotta transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/recette" className="text-bark hover:text-terracotta transition-colors">
                  La recette
                </Link>
              </li>
              <li>
                <Link href="/liste" className="text-bark hover:text-terracotta transition-colors">
                  Liste de courses
                </Link>
              </li>
              <li>
                <Link href="/paiement" className="text-bark hover:text-terracotta transition-colors">
                  Déverrouiller l'accès
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-stone">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li className="flex items-center gap-2 text-bark">
                <Mail className="h-4 w-4 text-terracotta" />
                <a href="mailto:contact@loubia.dz" className="hover:text-terracotta transition-colors">
                  contact@loubia.dz
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-stone">
              Fait avec passion à Alger. Une recette, une histoire, une
              transmission.
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-parchment/70 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-stone">
            © {year} Loubia — Tous droits réservés.
          </p>
          <p className="text-xs text-stone">
            Accès à vie · Paiement sécurisé · Satisfait ou recuit
          </p>
        </div>
      </div>
    </footer>
  );
}
