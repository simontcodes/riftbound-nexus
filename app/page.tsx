import Link from "next/link";
import Image from "next/image";
import rbnLogo from "@/public/logo.png";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      {/* Background: Riftbound-y deep blue + subtle swirl */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#020818]">
        <div className="absolute inset-0 opacity-40">
          <div className="absolute -top-40 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,#1f4fff_0,#020818_60%)] blur-3xl" />
          <div className="absolute bottom-[-10%] left-[-5%] h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle_at_center,#16a898_0,#020818_65%)] blur-3xl" />
          <div className="absolute bottom-[-15%] right-[-5%] h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle_at_center,#f97316_0,#020818_70%)] blur-3xl" />
        </div>

        {/* Subtle diagonal lines to hint at card frame */}
        <div className="absolute inset-0 opacity-[0.08]">
          <div className="absolute left-[-10%] top-0 h-full w-px bg-gradient-to-b from-transparent via-sky-300/60 to-transparent rotate-6" />
          <div className="absolute right-[-5%] top-0 h-full w-px bg-gradient-to-b from-transparent via-emerald-300/60 to-transparent -rotate-6" />
        </div>
      </div>

      {/* Page container */}
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 pb-12 pt-6 sm:px-6 lg:px-8">
        {/* Top nav with “card frame” accent */}
        <header className="mb-2 flex items-center justify-between border-b border-[#28324a] pb-4">
          <div className="flex items-center gap-3">
            <Image
              src={rbnLogo}
              alt="Riftbound Nexus Logo"
              width={48}
              height={48}
              className="rounded-lg shadow-[0_0_20px_rgba(251,191,36,0.25)]"
            />
            <div>
              <p className="text-sm font-semibold tracking-[0.18em] text-amber-200 uppercase">
                Riftbound Nexus
              </p>
              <p className="text-xs text-slate-400">
                Unofficial League of Legends TCG Companion App
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-xs font-medium text-slate-300 md:flex">
            <a href="#features" className="hover:text-amber-200">
              Features
            </a>
            <a href="#players" className="hover:text-amber-200">
              For Players
            </a>
            <a href="#riot" className="hover:text-amber-200">
              For Riot
            </a>
            <a href="#roadmap" className="hover:text-amber-200">
              Roadmap
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button className="hidden rounded-full border border-[#28324a] bg-slate-900/70 px-4 py-1.5 text-xs font-medium text-slate-200 shadow-sm shadow-black/40 hover:border-amber-300/80 hover:text-amber-100 md:inline-flex">
              Concept Gallery
            </button>
            <button className="rounded-full border border-amber-400 bg-[linear-gradient(130deg,#fbbf24,#f97316)] px-4 py-1.5 text-xs font-semibold text-slate-950 shadow-[0_0_24px_rgba(251,191,36,0.45)] hover:brightness-110">
              API Key Proposal View
            </button>
          </div>
        </header>

        {/* Hero */}
        <section className="grid flex-1 items-center gap-10 py-8 md:grid-cols-[3.1fr,2.3fr] md:py-12">
          {/* Left: text */}
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-emerald-100">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              Concept app – tabletop-first, non-automated
            </p>

            <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[2.9rem]">
              A{" "}
              <span className="bg-gradient-to-br from-amber-200 via-emerald-100 to-sky-200 bg-clip-text text-transparent">
                premium companion
              </span>{" "}
              for Riftbound decks, collections, and meta—designed to feel like
              sitting at the table in Runeterra.
            </h1>

            <p className="mt-5 max-w-xl text-sm text-slate-300 sm:text-[0.95rem]">
              Riftbound Nexus is a web experience for Origins, Spiritforged, and
              future sets: a high-fidelity card database, deck builder, and
              strategy hub that never automates rules or replaces in-person
              gameplay.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#features"
                className="rounded-full bg-slate-50 px-5 py-2 text-sm font-medium text-slate-950 shadow-lg shadow-slate-50/30 hover:bg-slate-200"
              >
                Explore planned features
              </a>
              <a
                href="#riot"
                className="rounded-full border border-[#28324a] bg-slate-900/80 px-5 py-2 text-sm font-medium text-slate-100 hover:border-amber-400/80 hover:text-amber-100"
              >
                Read compliance notes
              </a>
              <p className="w-full text-xs text-slate-400 sm:w-auto">
                Unofficial, fan-made, API-only concept.
              </p>
            </div>
          </div>

          {/* Right: “card table” mockup with game-ish vibes */}
          <div className="space-y-3">
            <div className="relative overflow-hidden rounded-[1.75rem] border border-[#28324a] bg-[radial-gradient(circle_at_top,#0f172a,#020617)] p-4 shadow-[0_18px_40px_rgba(0,0,0,0.7)]">
              {/* Corner gold lines like a TCG frame */}
              <FrameCorners />

              <div className="relative flex items-center justify-between pb-3">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-sky-300">
                    Tabletop companion
                  </p>
                  <p className="text-sm font-semibold text-slate-50">
                    Card browsing, decks &amp; meta at a glance
                  </p>
                </div>
                <span className="rounded-full border border-emerald-400/60 bg-emerald-500/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-emerald-200">
                  Prototype UI
                </span>
              </div>

              <div className="mt-2 grid gap-3 md:grid-cols-[1.9fr,1.6fr]">
                {/* card “grid” mock */}
                <div className="rounded-2xl border border-[#1e293b] bg-slate-950/60 p-3">
                  <div className="mb-3 flex items-center gap-2">
                    <div className="h-7 flex-1 rounded-full bg-slate-800/80" />
                    <div className="h-7 w-16 rounded-full bg-slate-900/80" />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {["#22c55e", "#0ea5e9", "#fbbf24", "#a855f7"].map(
                      (color, idx) => (
                        <div
                          key={idx}
                          className="group relative overflow-hidden rounded-xl border border-slate-700/80 bg-slate-900 shadow-sm shadow-black/40"
                        >
                          <div
                            className="h-20"
                            style={{
                              background:
                                "radial-gradient(circle at 20% 0%, rgba(15,23,42,0.6) 0, rgba(15,23,42,1) 40%), radial-gradient(circle at 80% 100%, rgba(15,23,42,0.6) 0, rgba(15,23,42,1) 40%)",
                            }}
                          />
                          <div
                            className="absolute inset-0 opacity-60 mix-blend-screen"
                            style={{
                              background: `conic-gradient(from 220deg, transparent 0deg, ${color} 90deg, transparent 180deg, ${color} 260deg, transparent 360deg)`,
                            }}
                          />
                          <div className="absolute inset-0 flex flex-col justify-end p-2">
                            <div className="flex items-center justify-between">
                              <div className="h-2.5 w-16 rounded bg-slate-200/80" />
                              <div className="flex items-center gap-1">
                                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-amber-300/80 bg-slate-950/80 text-[10px] font-semibold text-amber-200">
                                  5
                                </span>
                              </div>
                            </div>
                            <div className="mt-1 h-1.5 w-20 rounded bg-slate-500/80" />
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* deck summary “legend panel” */}
                <div className="flex flex-col gap-3 rounded-2xl border border-[#1e293b] bg-slate-950/70 p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-amber-200">
                        Origins-ready
                      </p>
                      <p className="mt-1 text-xs text-slate-200">
                        Example layout for champion-centric deck pages, with
                        stats &amp; readable rules text.
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-1 rounded-full border border-[#28324a] bg-slate-900 px-2 py-1 text-[10px] text-slate-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                      <span>Tabletop only</span>
                    </div>
                  </div>

                  <div className="relative mt-1 flex-1 rounded-xl border border-amber-500/50 bg-[radial-gradient(circle_at_top,#0f172a,#020617)] p-3">
                    <div className="absolute inset-0 rounded-xl border border-amber-300/20" />
                    <div className="relative flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="h-3 w-24 rounded bg-amber-100/80" />
                        <div className="flex gap-1">
                          <Dot color="#22c55e" />
                          <Dot color="#0ea5e9" />
                          <Dot color="#f97316" />
                        </div>
                      </div>
                      <div className="h-2 w-28 rounded bg-amber-200/70" />
                      <div className="mt-2 h-12 rounded bg-slate-900/90" />
                      <div className="mt-2 flex items-center justify-between text-[10px] text-amber-100/80">
                        <span>Curve • Factions • Legend slots</span>
                        <span>All human-authored, no rules engine</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-[11px] text-slate-400">
              Visual mockups only. No Riot art, no rules automation, and no
              in-game assistance&mdash;just a design study for a future,
              API-compliant companion.
            </p>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mt-4 space-y-6">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-lg font-semibold sm:text-xl">
                Built around the feel of Riftbound: sets, legends, and the
                tabletop “spread”.
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                The UI borrows the visual language of card frames, faction
                colors, and playmats&mdash;without using any official assets or
                in-game automation.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <FeatureCard
              accent="from-emerald-400/70 to-emerald-600/40"
              title="Set-focused Card Library"
              body="Browse Origins, Spiritforged, and future sets with filters for cost, type, and region-style affinities. Designed to feel like flipping through a binder, not navigating a spreadsheet."
              tag="Card Database"
            />
            <FeatureCard
              accent="from-sky-400/70 to-indigo-600/40"
              title="Champion-centric Deck Pages"
              body="Decks are presented like extended Legend cards: core champions at the top, then supporting units and spells grouped visually for easier teaching and discussion at the table."
              tag="Deck Builder"
            />
            <FeatureCard
              accent="from-amber-300/80 to-pink-500/50"
              title="Meta, Stories &amp; Learn-to-Play"
              body="Editorial guides, new-player walkthroughs, and community spotlights that talk about the meta and highlight beautiful card art—once available via the official APIs."
              tag="Guides &amp; Meta"
            />
          </div>
        </section>

        {/* For Players / For Riot */}
        <section
          id="players"
          className="mt-10 grid gap-6 border-t border-[#28324a] pt-8 md:grid-cols-2"
        >
          <div>
            <h3 className="text-base font-semibold sm:text-lg">
              For Riftbound players
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              The experience is tuned for what actually happens at a local game
              store: brewing lists between rounds, showing friends your new
              Legend, and checking card text without slowing the game down.
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                • Origins &amp; Spiritforged-ready card lookup and tagging.
              </li>
              <li>• Shareable deck links for communities and events.</li>
              <li>• Learn-to-play flows aimed at tabletop onboarding.</li>
            </ul>
          </div>

          <div id="riot">
            <h3 className="text-base font-semibold sm:text-lg">
              For Riot: policy-first by design
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              Riftbound Nexus will only use card data, art, and rules via an
              App-specific API key, following the Digital Tools Policy. The app
              is strictly informational: no automated rules, no overlays, no
              live-tracking gameplay.
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                • Zero scraping, zero asset mirroring, and no export of Riot
                assets to third parties.
              </li>
              <li>
                • No rules engine, no state tracking, no opponent hand or deck
                prediction tools.
              </li>
              <li>
                • Clear &quot;Unofficial&quot; branding, with prominent
                attribution and legal copy.
              </li>
            </ul>
          </div>
        </section>

        {/* Roadmap */}
        <section
          id="roadmap"
          className="mt-10 space-y-5 border-t border-[#28324a] pt-8"
        >
          <div>
            <h3 className="text-base font-semibold sm:text-lg">
              Roadmap from concept to live companion
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              This page is phase zero: a visual pitch. With an approved API key,
              the next phases focus on a secure backend, Riot API consumption,
              and deliberate, policy-compliant feature growth.
            </p>
          </div>

          <ol className="space-y-4 text-sm">
            <RoadmapItem
              label="Phase I"
              title="Concept &amp; UX (current)"
              body="Static UI, visual card tables, and written feature scope used solely to request an official API key for Riftbound."
              active
            />
            <RoadmapItem
              label="Phase II"
              title="Backend &amp; Riot API integration"
              body="NestJS + PostgreSQL backend that periodically syncs card data and assets from Riot’s APIs, exposed as read-only endpoints to the frontend."
            />
            <RoadmapItem
              label="Phase III"
              title="Decks, profiles &amp; sharing"
              body="Player accounts, deck saving, and shareable deck pages usable at events and local game stores, still without gameplay automation."
            />
            <RoadmapItem
              label="Phase IV"
              title="Guides, meta insights &amp; optional premium tools"
              body="Editorial content, light analytics, and optional premium features that operate purely on collection and deck data, not live match logic."
            />
          </ol>
        </section>

        {/* Footer */}
        <footer className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#111827] pt-4 text-[11px] text-slate-500 sm:flex-row sm:items-center">
          <p>
            Riftbound Nexus is an unofficial, fan-made companion concept for
            Riftbound: League of Legends TCG. It is not endorsed by or
            affiliated with Riot Games.
          </p>
          <p>
            Visual design only. Implementation and use of Riot assets are
            contingent on an approved App-specific API key.
          </p>
        </footer>
      </div>
    </main>
  );
}

/* Small helpers */

function FrameCorners() {
  const cornerClass = "absolute h-5 w-5 border border-amber-300/60 opacity-80";
  return (
    <>
      <div className={`${cornerClass} left-3 top-3 border-b-0 border-r-0`} />
      <div className={`${cornerClass} right-3 top-3 border-b-0 border-l-0`} />
      <div className={`${cornerClass} bottom-3 left-3 border-t-0 border-r-0`} />
      <div
        className={`${cornerClass} bottom-3 right-3 border-t-0 border-l-0`}
      />
    </>
  );
}

function Dot({ color }: { color: string }) {
  return (
    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
  );
}

type FeatureCardProps = {
  title: string;
  body: string;
  tag: string;
  accent: string;
};

function FeatureCard({ title, body, tag, accent }: FeatureCardProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#28324a] bg-slate-950/70 p-4 shadow-lg shadow-black/50">
      <div
        className={`pointer-events-none absolute inset-0 opacity-50 mix-blend-screen bg-gradient-to-br ${accent}`}
      />
      <div className="relative flex flex-col gap-2">
        <span className="inline-flex w-fit rounded-full border border-slate-600/80 bg-slate-900/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-200">
          {tag}
        </span>
        <h3 className="text-sm font-semibold text-slate-50">{title}</h3>
        <p className="text-xs leading-relaxed text-slate-200/90">{body}</p>
      </div>
    </div>
  );
}

type RoadmapItemProps = {
  label: string;
  title: string;
  body: string;
  active?: boolean;
};

function RoadmapItem({ label, title, body, active }: RoadmapItemProps) {
  return (
    <li className="flex gap-3">
      <div className="mt-0.5 flex flex-col items-center">
        <div
          className={`flex h-8 w-8 items-center justify-center rounded-full border text-[10px] font-semibold tracking-wide ${
            active
              ? "border-emerald-300 bg-emerald-500/15 text-emerald-200 shadow-[0_0_12px_rgba(16,185,129,0.45)]"
              : "border-slate-600 bg-slate-950 text-slate-200"
          }`}
        >
          {label}
        </div>
      </div>
      <div>
        <p className="text-xs font-semibold text-slate-50">{title}</p>
        <p className="mt-1 text-xs text-slate-300">{body}</p>
      </div>
    </li>
  );
}
