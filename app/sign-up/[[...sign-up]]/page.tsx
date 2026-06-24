import { SignUp } from "@clerk/nextjs";
import { clerkAppearance } from "@/lib/clerkAppearance";

export default function SignUpPage() {
  return (
    <div className="relative flex-1 grid lg:grid-cols-2">
      {/* Left — editorial panel */}
      <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-gradient-to-br from-olive-dark via-olive to-stone p-12 text-cream">
        <div
          className="absolute inset-0 opacity-20 mix-blend-overlay"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 25%, rgba(255,255,255,0.35) 0px, transparent 45%), radial-gradient(circle at 75% 75%, rgba(0,0,0,0.3) 0px, transparent 45%)",
          }}
        />
        <div className="relative">
          <span className="text-sm uppercase tracking-[0.25em] text-cream/70">
            Rejoignez la table
          </span>
        </div>
        <div className="relative">
          <p className="font-display text-4xl xl:text-5xl leading-tight text-balance">
            Une recette qui a traversé le temps, enfin à votre portée.
          </p>
          <p className="mt-6 text-cream/70 text-sm max-w-md">
            Créez votre compte pour déverrouiller la recette complète, les
            astuces de grand-mère, et votre liste de courses personnelle —
            sauvegardée pour toujours.
          </p>
        </div>
        <div className="relative flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-cream/80">
          <span>✓ Recette détaillée</span>
          <span>✓ Liste de courses</span>
          <span>✓ Accès à vie</span>
        </div>
      </div>

      {/* Right — auth form */}
      <div className="flex items-center justify-center p-6 sm:p-12 bg-paper">
        <div className="w-full max-w-md animate-float-up">
          <div className="mb-8 text-center">
            <h1 className="font-display text-3xl text-espresso">Créer un compte</h1>
            <p className="mt-2 text-mocha">
              Quelques secondes suffisent pour commencer l'aventure.
            </p>
          </div>
          <SignUp
            appearance={clerkAppearance}
            routing="path"
            path="/sign-up"
            fallbackRedirectUrl="/paiement"
          />
        </div>
      </div>
    </div>
  );
}
