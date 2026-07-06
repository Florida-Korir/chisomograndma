import Image from "next/image";
import { Heart, Sparkles, HandHeart } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/reveal";
import { AmbientOrnaments, DriftingPetals, Divider } from "@/components/decor";
import { FallingSurprises } from "@/components/falling-surprises";
import { BirthdayMessageAndGifts } from "@/components/birthday";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-cream">
      <DriftingPetals />

      <div className="relative z-10">
      {/* ---------- HERO ---------- */}
      <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 py-20 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-blush/50 via-cream to-cream" />
        <AmbientOrnaments />

        <div className="relative z-10 flex flex-col items-center">
          <p className="mb-6 font-display text-sm uppercase tracking-[0.35em] text-wine/70 animate-fadeUp">
            For Jacob
          </p>

          <div className="relative mb-8 h-40 w-40 shrink-0 sm:h-48 sm:w-48">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold via-goldsoft to-blushdeep opacity-70 blur-[2px]" />
            <div className="absolute inset-[3px] rounded-full bg-cream" />
            <div className="absolute inset-[7px] overflow-hidden rounded-full border-2 border-white shadow-lg">
              <Image
                src="/jaqobo.jfif"
                alt="Jaqobo smiling"
                fill
                sizes="192px"
                className="object-cover"
                priority
              />
            </div>
          </div>

          <h1 className="max-w-3xl text-balance font-display text-5xl font-semibold italic leading-tight text-wine sm:text-6xl md:text-7xl">
            Happy Birthday,J 🤍
          </h1>

          <p className="mt-5 font-display text-2xl text-gold sm:text-3xl">
            With love from Florida
          </p>
            <section className="relative px-6 py-20 sm:py-28">
        <Reveal className="mx-auto max-w-xl text-center">
          <Divider />
          <blockquote className="mt-8 text-balance font-display text-2xl italic leading-relaxed text-ink sm:text-3xl">
          Jaqobo, Jacob, J ~ Najua wewe ni sumbua sumbua sometimes, or rather its me, but I
          really do celebrate you. I appreciate your heart, your presence, your
          wisdom, and the way you make always understand some things.
          </blockquote>
          <p className="mt-8 font-display text-xl text-wine sm:text-2xl">
            Happy birthday J. 
          </p>
          <p className="mt-2 font-display text-lg italic text-gold">
            — Florida
          </p>
        </Reveal>
      </section>
        </div>
      </section>
        <FallingSurprises />
      {/* ---------- BIRTHDAY MESSAGE ---------- */}
    
        <BirthdayMessageAndGifts />
      {/* ---------- APPRECIATION CARDS ---------- */}
      <section className="relative px-6 py-16 sm:py-20">
        <Reveal className="mx-auto mb-14 max-w-xl text-center">
          <h2 className="text-balance font-display text-3xl font-semibold text-wine sm:text-4xl">
            A Few of the Things I Cherish
          </h2>
        </Reveal>

        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-3">
          <Reveal delayMs={0}>
            <Card className="h-full transition-transform duration-300 hover:-translate-y-1">
              <CardHeader>
                <Heart className="h-8 w-8 text-blushdeep" strokeWidth={1.5} />
                <CardTitle>Leadership</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-ink/75">
                 From everything I have observed about you, you are a great leader, a humane one. That 
                 is beautiful to watch in you.
                </p>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delayMs={150}>
            <Card className="h-full transition-transform duration-300 hover:-translate-y-1">
              <CardHeader>
                <Sparkles className="h-8 w-8 text-gold" strokeWidth={1.5} />
                <CardTitle>Humane</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-ink/75">
                  You are very humane, you listen when its really important. Full of wisdom too. Sometimes you are sumbua, true, overally you are nice. 
                </p>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delayMs={300}>
            <Card className="h-full transition-transform duration-300 hover:-translate-y-1">
              <CardHeader>
                <HandHeart className="h-8 w-8 text-wine" strokeWidth={1.5} />
                <CardTitle>Deflect</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-ink/75">
                  This one I don't like, you deflect a lot, and thought me how to do that too. It's a learning point to which you need to improve on.
                </p>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* ---------- FINAL WISH ---------- */}
      <section className="relative overflow-hidden px-6 py-24 sm:py-32">
        <div className="absolute inset-0 bg-gradient-to-t from-blush/60 via-cream to-cream" />
        <Reveal className="relative z-10 mx-auto max-w-xl text-center">
          <Divider />
          <h2 className="mt-8 font-display text-3xl font-semibold text-wine sm:text-4xl">
            A wish for you
          </h2>
          <p className="mt-6 text-balance font-display text-2xl italic leading-relaxed text-ink sm:text-3xl">
            May this new year bring you health, laughter, deep peace, and
            many more birthdays to come.
          </p>
          <p className="mt-8 text-lg text-wine sm:text-xl">
            Once again, Happy birthday Jacob.🌸
          </p>
        </Reveal>
      </section>
      <footer className="px-6 pb-10 text-center">
        <p className="text-sm text-ink/50">
          Made with love, for Jaqobo.
        </p>
      </footer>
      </div>
    </main>
  );
}
