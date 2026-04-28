"use client"

import { useState } from "react"
import { useTranslation } from "react-i18next"
import { Shield, Sparkles, Cpu, Gem, Star } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

// ── Types ──────────────────────────────────────────────────────────────────

type Side = "jedi" | "sith"

// ── Static config (icons + translation keys) ──────────────────────────────

const SERVICE_CONFIGS = [
  { key: "jedi_path", icon: Shield },
  { key: "kyber", icon: Sparkles },
  { key: "droid", icon: Cpu },
  { key: "imperial", icon: Gem },
] as const

const STAT_CONFIGS = [
  { key: "patients", stat: "10,000+", value: 92 },
  { key: "success_rate", stat: "99.8%", value: 99.8 },
  { key: "years", stat: "15 YRS", value: 75 },
  { key: "satisfaction", stat: "4.9 / 5", value: 98 },
] as const

// ── Starfield ──────────────────────────────────────────────────────────────

const STARS = [
  { x: 2, y: 5, r: 1, o: 0.8 }, { x: 8, y: 15, r: 1, o: 0.5 },
  { x: 15, y: 3, r: 1, o: 0.7 }, { x: 22, y: 45, r: 1.5, o: 0.6 },
  { x: 28, y: 12, r: 1, o: 0.9 }, { x: 35, y: 78, r: 1, o: 0.4 },
  { x: 42, y: 25, r: 1, o: 0.7 }, { x: 48, y: 60, r: 1.5, o: 0.5 },
  { x: 55, y: 8, r: 1, o: 0.8 }, { x: 62, y: 35, r: 1, o: 0.6 },
  { x: 68, y: 88, r: 1, o: 0.4 }, { x: 75, y: 20, r: 1, o: 0.7 },
  { x: 82, y: 55, r: 1.5, o: 0.9 }, { x: 89, y: 10, r: 1, o: 0.5 },
  { x: 95, y: 70, r: 1, o: 0.6 }, { x: 12, y: 90, r: 1, o: 0.8 },
  { x: 25, y: 65, r: 1, o: 0.4 }, { x: 38, y: 50, r: 1.5, o: 0.7 },
  { x: 52, y: 80, r: 1, o: 0.5 }, { x: 65, y: 5, r: 1, o: 0.9 },
  { x: 78, y: 40, r: 1, o: 0.6 }, { x: 91, y: 85, r: 1.5, o: 0.4 },
  { x: 5, y: 50, r: 1, o: 0.7 }, { x: 18, y: 30, r: 1, o: 0.8 },
  { x: 45, y: 95, r: 1, o: 0.5 }, { x: 72, y: 65, r: 1, o: 0.6 },
  { x: 85, y: 30, r: 1, o: 0.9 }, { x: 98, y: 45, r: 1.5, o: 0.4 },
  { x: 33, y: 20, r: 1, o: 0.7 }, { x: 57, y: 72, r: 1, o: 0.8 },
  { x: 10, y: 75, r: 1, o: 0.5 }, { x: 44, y: 38, r: 1.5, o: 0.6 },
  { x: 66, y: 92, r: 1, o: 0.7 }, { x: 80, y: 18, r: 1, o: 0.9 },
  { x: 93, y: 55, r: 1, o: 0.4 }, { x: 7, y: 35, r: 1, o: 0.8 },
  { x: 20, y: 85, r: 1, o: 0.5 }, { x: 50, y: 15, r: 1, o: 0.7 },
  { x: 77, y: 48, r: 1, o: 0.6 }, { x: 88, y: 75, r: 1.5, o: 0.9 },
]

function StarField() {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden"
      aria-hidden
    >
      <svg
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {STARS.map((s, i) => (
          <circle key={i} cx={`${s.x}%`} cy={`${s.y}%`} r={s.r} fill="white" opacity={s.o} />
        ))}
      </svg>
    </div>
  )
}

// ── Holocron hexagon icon container ───────────────────────────────────────

function Holocron({
  icon: Icon,
  side,
}: {
  icon: React.ElementType
  side: Side
}) {
  return (
    <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 transition-all duration-500",
          side === "jedi"
            ? "bg-cyan-400/10 shadow-[0_0_20px_rgba(34,211,238,0.45)]"
            : "bg-red-400/10 shadow-[0_0_20px_rgba(248,113,113,0.45)]"
        )}
        style={{
          clipPath:
            "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
        }}
      />
      <Icon
        size={22}
        className={cn(
          "relative z-10 transition-colors duration-500",
          side === "jedi" ? "text-cyan-400" : "text-red-400"
        )}
      />
    </div>
  )
}

// ── Lightsaber progress bar ────────────────────────────────────────────────

function LightsaberBar({
  label,
  stat,
  value,
  side,
}: {
  label: string
  stat: string
  value: number
  side: Side
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          {label}
        </span>
        <span
          className={cn(
            "font-mono text-xs font-bold transition-colors duration-500",
            side === "jedi" ? "text-cyan-400" : "text-red-400"
          )}
        >
          {stat}
        </span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-800/80">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-700",
            side === "jedi"
              ? "bg-gradient-to-r from-cyan-700 via-cyan-300 to-white shadow-[0_0_10px_3px_rgba(34,211,238,0.7)]"
              : "bg-gradient-to-r from-red-800 via-red-400 to-white shadow-[0_0_10px_3px_rgba(248,113,113,0.7)]"
          )}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  )
}

// ── Custom lightsaber toggle ───────────────────────────────────────────────

function LightsaberSwitch({
  checked,
  onChange,
}: {
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-9 w-20 rounded-full border transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950",
        checked
          ? "border-red-500/40 bg-red-950/40 focus-visible:ring-red-500"
          : "border-cyan-500/40 bg-cyan-950/40 focus-visible:ring-cyan-500"
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute inset-y-1 rounded-full transition-all duration-500",
          checked ? "right-1 left-9 bg-red-400/20" : "left-1 right-9 bg-cyan-400/20"
        )}
      />
      <span
        className={cn(
          "absolute top-1 h-7 w-7 rounded-full transition-all duration-500",
          checked
            ? "left-[calc(100%-2.25rem)] bg-red-400 shadow-[0_0_12px_4px_rgba(248,113,113,0.8)]"
            : "left-1 bg-cyan-400 shadow-[0_0_12px_4px_rgba(34,211,238,0.8)]"
        )}
      />
    </button>
  )
}

// ── Main component ─────────────────────────────────────────────────────────

export function GalacticPage() {
  const [side, setSide] = useState<Side>("jedi")
  const { t } = useTranslation()
  const isSith = side === "sith"

  const accent = isSith ? "text-red-400" : "text-cyan-400"
  const heroPrimary = isSith
    ? "bg-red-500 hover:bg-red-400 text-white shadow-[0_0_25px_rgba(248,113,113,0.55)] hover:shadow-[0_0_40px_rgba(248,113,113,0.75)]"
    : "bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-[0_0_25px_rgba(34,211,238,0.55)] hover:shadow-[0_0_40px_rgba(34,211,238,0.75)]"
  const heroOutline = isSith
    ? "border border-red-500/50 text-red-400 hover:bg-red-500/10 hover:shadow-[0_0_18px_rgba(248,113,113,0.3)]"
    : "border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 hover:shadow-[0_0_18px_rgba(34,211,238,0.3)]"
  const cardGlow = isSith
    ? "ring-red-400/25 shadow-[0_0_20px_rgba(248,113,113,0.1),inset_0_0_20px_rgba(248,113,113,0.03)]"
    : "ring-cyan-400/25 shadow-[0_0_20px_rgba(34,211,238,0.1),inset_0_0_20px_rgba(34,211,238,0.03)]"

  return (
    <>
      {/* Fixed space backdrop */}
      <div className="fixed inset-0 bg-[#010118]" aria-hidden />
      <StarField />

      <div className="relative z-10">
        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 py-32 text-center sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div
              className={cn(
                "mb-8 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] transition-all duration-500",
                isSith
                  ? "border-red-500/30 bg-red-400/5 text-red-400"
                  : "border-cyan-500/30 bg-cyan-400/5 text-cyan-400"
              )}
            >
              <Star size={10} />
              {t("hero.badge")}
              <Star size={10} />
            </div>

            <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-8xl">
              {t("hero.headline")}
              <br />
              {t("hero.headline_for")}{" "}
              <span className={cn("transition-colors duration-500", accent)}>
                {t("hero.headline_accent")}
              </span>
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-slate-400 sm:text-xl">
              {t("hero.subtext")}
            </p>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#contact"
                className={cn(
                  "inline-flex h-12 items-center justify-center rounded-lg px-8 text-sm font-semibold tracking-wide transition-all duration-300",
                  heroPrimary
                )}
              >
                {t("hero.cta_primary")}
              </a>
              <a
                href="#services"
                className={cn(
                  "inline-flex h-12 items-center justify-center rounded-lg px-8 text-sm font-semibold tracking-wide transition-all duration-300",
                  heroOutline
                )}
              >
                {t("hero.cta_secondary")}
              </a>
            </div>
          </div>
        </section>

        {/* ── Services ─────────────────────────────────────────── */}
        <section id="services" className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-16 text-center">
              <p
                className={cn(
                  "mb-4 text-xs font-bold uppercase tracking-[0.35em] transition-colors duration-500",
                  accent
                )}
              >
                {t("services.section_label")}
              </p>
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                {t("services.section_title")}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICE_CONFIGS.map(({ key, icon }) => (
                <Card
                  key={key}
                  className={cn(
                    "bg-slate-900/50 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5",
                    cardGlow
                  )}
                >
                  <CardHeader>
                    <Holocron icon={icon} side={side} />
                    <CardTitle className="mt-4 text-white">
                      {t(`services.${key}.title`)}
                    </CardTitle>
                    <CardDescription
                      className={cn(
                        "text-xs font-bold uppercase tracking-[0.2em] transition-colors duration-500",
                        accent
                      )}
                    >
                      {t(`services.${key}.subtitle`)}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-slate-400">
                      {t(`services.${key}.description`)}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ── Lightsaber Stats ─────────────────────────────────── */}
        <section className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <div className="mb-16 text-center">
              <p
                className={cn(
                  "mb-4 text-xs font-bold uppercase tracking-[0.35em] transition-colors duration-500",
                  accent
                )}
              >
                {t("stats.section_label")}
              </p>
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                {t("stats.section_title")}
              </h2>
            </div>
            <div className="space-y-8">
              {STAT_CONFIGS.map(({ key, stat, value }) => (
                <LightsaberBar
                  key={key}
                  label={t(`stats.${key}`)}
                  stat={stat}
                  value={value}
                  side={side}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ── Allegiance Toggle ────────────────────────────────── */}
        <section
          className={cn(
            "relative border-y px-4 py-24 sm:px-6 lg:px-8 transition-colors duration-700",
            isSith ? "border-red-500/20" : "border-cyan-500/20"
          )}
        >
          <div
            aria-hidden
            className={cn(
              "absolute inset-0 transition-all duration-700",
              isSith
                ? "bg-gradient-to-b from-red-950/30 to-transparent"
                : "bg-gradient-to-b from-cyan-950/30 to-transparent"
            )}
          />

          <div className="relative mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              {t("toggle.title")}
            </h2>
            <p className="mt-4 leading-relaxed text-slate-400">
              {t("toggle.description")}
            </p>

            <div className="mt-12 flex items-center justify-center gap-10">
              <div
                className={cn(
                  "flex flex-col items-center gap-2 transition-all duration-500",
                  !isSith ? "scale-110 opacity-100" : "scale-95 opacity-35"
                )}
              >
                <span className="text-3xl" role="img" aria-label="Lightsaber">⚔️</span>
                <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                  {t("toggle.jedi")}
                </span>
              </div>

              <LightsaberSwitch
                checked={isSith}
                onChange={(v) => setSide(v ? "sith" : "jedi")}
              />

              <div
                className={cn(
                  "flex flex-col items-center gap-2 transition-all duration-500",
                  isSith ? "scale-110 opacity-100" : "scale-95 opacity-35"
                )}
              >
                <span className="text-3xl" role="img" aria-label="Dark side">🌑</span>
                <span className="text-xs font-bold uppercase tracking-widest text-red-400">
                  {t("toggle.sith")}
                </span>
              </div>
            </div>

            <p
              className={cn(
                "mt-10 text-sm font-medium italic tracking-wide transition-all duration-500",
                isSith ? "text-red-400" : "text-cyan-400"
              )}
            >
              {isSith ? t("toggle.quote_sith") : t("toggle.quote_jedi")}
            </p>
          </div>
        </section>

        {/* ── Contact CTA ──────────────────────────────────────── */}
        <section id="contact" className="px-4 py-32 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              {t("contact.title")}
            </h2>
            <p className="mt-4 leading-relaxed text-slate-400">
              {t("contact.description")}
            </p>
            <a
              href="tel:+1234567890"
              className={cn(
                "mt-10 inline-flex h-14 items-center justify-center rounded-lg px-10 text-sm font-bold uppercase tracking-[0.2em] transition-all duration-300",
                heroPrimary
              )}
            >
              {t("contact.cta")}
            </a>
          </div>
        </section>
      </div>
    </>
  )
}
