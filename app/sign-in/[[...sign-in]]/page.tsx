import { SignIn } from "@clerk/nextjs";
import { clerkAppearance } from "@/lib/clerkAppearance";

export default function SignInPage() {
  return (
    <div className="relative flex-1 grid lg:grid-cols-2">
      {/* Left — editorial panel */}
      <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-gradient-to-br from-paprika via-ember to-terracotta p-12 text-cream">
        <div
          className="absolute inset-0 opacity-20 mix-blend-overlay"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.4) 0px, transparent 40%), radial-gradient(circle at 80% 70%, rgba(0,0,0,0.3) 0px, transparent 40%)",
          }}
        />
        <div className="relative">
          <span className="text-sm uppercase tracking-[0.25em] text-cream/70">
            La recette secrète
          </span>
        </div>
        <div className="relative">
          <p className="font-display text-4xl xl:text-5xl leading-tight text-balance">
            « La loubia, c'est comme les vieux amis — plus tu la laisses mijoter,
            meilleure elle devient. »
          </p>
          <p className="mt-6 text-cream/70 text-sm">
            — Grand-mère, Algérois
          </p>
        </div>
        <div className="relative flex items-center gap-6 text-sm text-cream/80">
          <span>3 générations</span>
          <span className="h-1 w-1 rounded-full bg-cream/40" />
          <span>8 étapes</span>
          <span className="h-1 w-1 rounded-full bg-cream/40" />
          <span>1 secret
          </span>
        </div>
      </div>

      {/* Right — auth form */}
      <div className="flex items-center justify-center p-6 sm:p-12 bg-paper">
        <div className="w-full max-w-md animate-float-up">
          <div className="mb-8 text-center">
            <h1 className="font-display text-3xl text-espresso">Bon retour</h1>
            <p className="mt-2 text-mocha">
              Connectez-vous pour accéder à votre recette et votre liste de
              courses.
            </p>
          </div>
          <SignIn
            appearance={clerkAppearance}
            routing="path"
            path="/sign-in"
            fallbackRedirectUrl="/recette"
          />
        </div>
      </div>
    </div>
  );
}
