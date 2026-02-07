import type { Member } from "@/data/members";

const glowColorMap: Record<string, string> = {
  rose: "shadow-rose-accent/20 hover:shadow-rose-accent/40 border-rose-accent/20 hover:border-rose-accent/60",
  cyan: "shadow-cyan-accent/20 hover:shadow-cyan-accent/40 border-cyan-accent/20 hover:border-cyan-accent/60",
  amber:
    "shadow-amber-accent/20 hover:shadow-amber-accent/40 border-amber-accent/20 hover:border-amber-accent/60",
  emerald:
    "shadow-emerald-accent/20 hover:shadow-emerald-accent/40 border-emerald-accent/20 hover:border-emerald-accent/60",
  violet:
    "shadow-violet-accent/20 hover:shadow-violet-accent/40 border-violet-accent/20 hover:border-violet-accent/60",
};

const badgeColorMap: Record<string, string> = {
  rose: "bg-rose-accent/10 text-rose-accent border-rose-accent/30",
  cyan: "bg-cyan-accent/10 text-cyan-accent border-cyan-accent/30",
  amber: "bg-amber-accent/10 text-amber-accent border-amber-accent/30",
  emerald: "bg-emerald-accent/10 text-emerald-accent border-emerald-accent/30",
  violet: "bg-violet-accent/10 text-violet-accent border-violet-accent/30",
};

const skillColorMap: Record<string, string> = {
  rose: "bg-rose-accent/5 text-rose-accent/80 border-rose-accent/20 hover:bg-rose-accent/15 hover:scale-105",
  cyan: "bg-cyan-accent/5 text-cyan-accent/80 border-cyan-accent/20 hover:bg-cyan-accent/15 hover:scale-105",
  amber: "bg-amber-accent/5 text-amber-accent/80 border-amber-accent/20 hover:bg-amber-accent/15 hover:scale-105",
  emerald:
    "bg-emerald-accent/5 text-emerald-accent/80 border-emerald-accent/20 hover:bg-emerald-accent/15 hover:scale-105",
  violet: "bg-violet-accent/5 text-violet-accent/80 border-violet-accent/20 hover:bg-violet-accent/15 hover:scale-105",
};

const quoteColorMap: Record<string, string> = {
  rose: "border-rose-accent/40 text-rose-accent/60",
  cyan: "border-cyan-accent/40 text-cyan-accent/60",
  amber: "border-amber-accent/40 text-amber-accent/60",
  emerald: "border-emerald-accent/40 text-emerald-accent/60",
  violet: "border-violet-accent/40 text-violet-accent/60",
};

const nameColorMap: Record<string, string> = {
  rose: "text-rose-accent",
  cyan: "text-cyan-accent",
  amber: "text-amber-accent",
  emerald: "text-emerald-accent",
  violet: "text-violet-accent",
};

export function MemberCard({ member }: { member: Member }) {
  const glowClasses = glowColorMap[member.themeColor] ?? "";
  const badgeClasses = badgeColorMap[member.themeColor] ?? "";
  const skillClasses = skillColorMap[member.themeColor] ?? "";
  const quoteClasses = quoteColorMap[member.themeColor] ?? "";
  const nameClasses = nameColorMap[member.themeColor] ?? "";

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-surface/80 p-6 shadow-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${glowClasses}`}
      style={
        { "--accent": member.accentHex } as React.CSSProperties
      }
    >
      {/* Top accent gradient line - expands on hover */}
      <div
        className="absolute inset-x-0 top-0 h-[2px] opacity-60 transition-all duration-500 group-hover:h-[3px] group-hover:opacity-100"
        style={{
          background: `linear-gradient(90deg, transparent, ${member.accentHex}, transparent)`,
        }}
      />

      {/* Hover glow overlay */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-linear-to-b from-white/[0.03] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Header: Large emoji with glow + Attribute badge */}
      <div className="relative mb-5 flex items-start gap-4">
        <div className="relative">
          <span
            className="relative z-10 block text-5xl leading-none transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
            role="img"
            aria-label={member.attribute}
          >
            {member.emoji}
          </span>
          {/* Emoji background glow - intensifies on hover */}
          <div
            className="absolute inset-0 -m-2 rounded-full opacity-20 blur-lg transition-all duration-500 group-hover:-m-3 group-hover:opacity-50 group-hover:blur-xl"
            style={{ backgroundColor: member.accentHex }}
          />
        </div>
        <div className="flex-1 pt-1">
          <span
            className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium transition-all duration-300 group-hover:scale-105 group-hover:shadow-sm ${badgeClasses}`}
          >
            {member.attribute}
          </span>
        </div>
      </div>

      {/* Name */}
      <h3 className={`mb-1 text-xl font-bold tracking-tight transition-all duration-300 group-hover:tracking-normal ${nameClasses}`}>
        {member.name}
      </h3>

      {/* Role & Grade */}
      <p className="mb-4 text-sm text-foreground/40 transition-colors duration-300 group-hover:text-foreground/60">
        {member.role}
        <span className="mx-2 text-foreground/15">|</span>
        {member.grade}
      </p>

      {/* Description */}
      <p className="mb-5 flex-1 text-sm leading-relaxed text-foreground/50 transition-colors duration-300 group-hover:text-foreground/65">
        {member.description}
      </p>

      {/* Skills - pill-style badges with hover pop effect */}
      <div className="mb-5 flex flex-wrap gap-1.5">
        {member.skills.map((skill) => (
          <span
            key={skill}
            className={`cursor-default rounded-full border px-2.5 py-0.5 text-xs transition-all duration-200 ${skillClasses}`}
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Divider - glows on hover */}
      <div
        className="mb-4 h-px w-full opacity-15 transition-opacity duration-300 group-hover:opacity-30"
        style={{ backgroundColor: member.accentHex }}
      />

      {/* Quote with accent border-left - slides on hover */}
      <blockquote
        className={`border-l-2 pl-3 text-[13px] italic leading-relaxed transition-all duration-300 group-hover:translate-x-1 group-hover:border-l-[3px] ${quoteClasses}`}
      >
        「{member.quote}」
      </blockquote>
    </article>
  );
}
