"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { UserButton, useUser } from "@clerk/nextjs";
import { Lock, Menu, X, Soup } from "lucide-react";
import { checkPaidStatus } from "@/app/actions/account";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/recette", label: "La Recette", premium: true },
  { href: "/liste", label: "Liste de courses", premium: true },
  { href: "/paiement", label: "Payer" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [paid, setPaid] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, isSignedIn } = useUser();

  useEffect(() => {
    // Check payment status when auth state changes.
    let active = true;
    checkPaidStatus()
      .then((s) => {
        if (active) setPaid(s.paid);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [user]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream/85 backdrop-blur-md border-b border-parchment/60 shadow-sm shadow-espresso/5"
          : "bg-cream/40 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-4">
          {/* Brand */}
          <Link href="/" className="group flex items-center gap-2.5 shrink-0">
            <span className="grid place-items-center h-9 w-9 rounded-xl bg-gradient-to-br from-terracotta to-paprika text-cream shadow-md shadow-terracotta/30 transition-transform group-hover:rotate-6">
              <Soup className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-xl tracking-tight text-espresso">
                Loubia
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-mocha/80">
                Recette secrète
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              const locked = link.premium && !paid;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "text-terracotta"
                      : "text-bark hover:text-terracotta"
                  }`}
                >
                  <span>{link.label}</span>
                  {locked && (
                    <Lock className="h-3 w-3 text-stone group-hover:text-terracotta transition-colors" strokeWidth={2.4} />
                  )}
                  {active && (
                    <span className="absolute inset-x-3 -bottom-px h-px bg-gradient-to-r from-transparent via-terracotta to-transparent" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Auth zone */}
          <div className="flex items-center gap-3">
            {isSignedIn ? (
              <>
                {paid && (
                  <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-olive/10 px-3 py-1 text-xs font-semibold text-olive-dark">
                    <span className="h-1.5 w-1.5 rounded-full bg-olive" />
                    Accès déverrouillé
                  </span>
                )}
                <div className="rounded-full ring-2 ring-cream">
                  <UserButton
                    appearance={{
                      elements: {
                        avatarBox: "h-9 w-9",
                      },
                    }}
                  />
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/sign-up"
                  className="hidden sm:inline-flex items-center rounded-full bg-espresso px-5 py-2.5 text-sm font-semibold text-cream transition-all hover:bg-bark hover:shadow-lg hover:shadow-espresso/20"
                >
                  Créer un compte
                </Link>
                <Link
                  href="/sign-in"
                  className="hidden sm:inline-flex items-center rounded-full border border-parchment px-5 py-2.5 text-sm font-semibold text-bark transition-colors hover:border-terracotta hover:text-terracotta"
                >
                  Connexion
                </Link>
              </>
            )}

            {/* Mobile toggle */}
            <button
              onClick={() => setOpen((o) => !o)}
              className="md:hidden grid place-items-center h-10 w-10 rounded-xl border border-parchment text-bark hover:border-terracotta hover:text-terracotta transition-colors"
              aria-label="Menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-parchment/60 bg-cream/95 backdrop-blur-md">
          <nav className="mx-auto max-w-7xl px-5 py-4 flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              const locked = link.premium && !paid;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    active
                      ? "bg-terracotta/10 text-terracotta"
                      : "text-bark hover:bg-sand"
                  }`}
                >
                  <span>{link.label}</span>
                  {locked && <Lock className="h-4 w-4 text-stone" strokeWidth={2.4} />}
                </Link>
              );
            })}
            {!isSignedIn && (
              <div className="mt-2 flex flex-col gap-2 pt-2 border-t border-parchment/60">
                <Link
                  href="/sign-up"
                  className="text-center rounded-xl bg-espresso px-5 py-3 text-sm font-semibold text-cream"
                >
                  Créer un compte
                </Link>
                <Link
                  href="/sign-in"
                  className="text-center rounded-xl border border-parchment px-5 py-3 text-sm font-semibold text-bark"
                >
                  Connexion
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
