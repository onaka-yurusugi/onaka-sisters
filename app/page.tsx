import { members } from "@/data/members";
import { HeroSection } from "@/components/hero-section";
import { MemberCard } from "@/components/member-card";

export default function Home() {
  return (
    <>
      <HeroSection />
      <section className="mx-auto max-w-6xl px-4 pb-20">
        {/* Section header */}
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-bold text-foreground/90 animate-fade-in sm:text-3xl">
            メンバー紹介
          </h2>
          <div className="mx-auto mt-3 h-0.5 w-24 animate-line-expand bg-linear-to-r from-transparent via-cyan-500 to-transparent" />
          <p className="mt-4 text-sm text-foreground/40 animate-fade-in [animation-delay:0.2s]">
            ── 5人の個性豊かな姉妹たち
          </p>
        </div>

        {/* Member cards with staggered animation */}
        <div className="flex flex-wrap justify-center gap-6">
          {members.map((member, index) => (
            <div
              key={member.id}
              className="w-full animate-fade-in-up md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              style={{ animationDelay: `${index * 0.12}s` }}
            >
              <MemberCard member={member} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
