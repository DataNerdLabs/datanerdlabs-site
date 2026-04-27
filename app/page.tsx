import React from "react";

const services = [
  "Water treatment",
  "Pest control",
  "HVAC",
  "Solar service",
  "Landscaping",
  "Roofing",
  "Moving services",
  "Home security",
];

const reportItems = [
  "New homeowner zones",
  "Subdivision growth areas",
  "Route-ready address clusters",
  "Builder activity zones",
  "Likely service-fit neighborhoods",
  "Cleaned records with bad data removed",
];

const pricing = [
  {
    name: "Starter Drop",
    price: "$149",
    note: "One local intelligence report for a defined service area.",
    items: ["Great for testing one city or route", "Includes cleaned opportunity summary", "Delivered as PDF + spreadsheet"],
  },
  {
    name: "Monthly Edge",
    price: "$399/mo",
    note: "Fresh monthly intelligence for teams that market every month.",
    items: ["Monthly report refresh", "Priority service-fit lens", "Route-ready cluster updates"],
    featured: true,
  },
  {
    name: "Custom Territory Build",
    price: "Quote",
    note: "For larger markets, multi-city coverage, or custom service categories.",
    items: ["Phoenix, Mesa, Queen Creek, Casa Grande", "Custom filters", "Campaign-ready exports"],
  },
];

export default function DataNerdLabsContractorPage() {
  return (
    <main className="min-h-screen bg-[#17120d] text-[#fff7ed]">
      <section className="relative overflow-hidden border-b border-[#d97706]/20 px-6 py-20 lg:px-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(194,65,12,0.28),transparent_36%),radial-gradient(circle_at_top_left,rgba(45,90,61,0.24),transparent_34%)]" />
        <div className="relative mx-auto max-w-6xl">
          <nav className="mb-16 flex items-center justify-between">
            <div>
              <p className="text-xl font-black tracking-tight">Data Nerd Labs</p>
              <p className="text-xs uppercase tracking-[0.28em] text-[#c8aa87]">Local Market Intelligence</p>
            </div>
            <a href="mailto:hello@datanerdlabs.com" className="hidden rounded-full border border-[#fed7aa]/20 bg-[#fff7ed]/5 px-5 py-3 text-sm font-semibold text-[#fff7ed] hover:bg-[#fff7ed]/10 sm:inline-block">
              Request Sample
            </a>
          </nav>

          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <div className="mb-6 inline-block rounded-full border border-[#f59e0b]/40 bg-[#f59e0b]/10 px-4 py-2 text-sm text-[#fed7aa]">
                Built first in Pinal County. Designed for fast-growth local markets.
              </div>
              <h1 className="max-w-4xl text-5xl font-black tracking-tight text-[#fff7ed] lg:text-7xl">
                Know where new homeowners are moving next.
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-[#fdebd3]">
                We build local growth reports that show where new move-ins, subdivisions, and service opportunities are forming, so home-service companies can stop guessing where to market.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a href="mailto:hello@datanerdlabs.com?subject=Sample%20Report%20Request" className="rounded-2xl bg-[#c2410c] px-7 py-4 text-center font-bold text-white shadow-lg shadow-[#c2410c]/25 hover:bg-[#ea580c]">
                  Get Sample Report
                </a>
                <a href="mailto:hello@datanerdlabs.com?subject=Quick%20Call%20Request" className="rounded-2xl border border-[#fed7aa]/25 bg-[#fff7ed]/5 px-7 py-4 text-center font-bold text-[#fff7ed] hover:bg-[#fff7ed]/10">
                  Book Quick Call
                </a>
              </div>
              <p className="mt-5 text-sm text-[#c8aa87]">
                For contractors, sales teams, and local service companies serving Arizona homeowners.
              </p>
            </div>

            <div className="rounded-[2rem] border border-[#fed7aa]/15 bg-[#fff7ed]/[0.06] p-6 shadow-2xl shadow-black/30">
              <div className="rounded-3xl bg-[#120d09]/80 p-5">
                <div className="mb-5 flex items-center justify-between border-b border-[#fed7aa]/10 pb-4">
                  <div>
                    <p className="text-sm text-[#c8aa87]">Sample Market Drop</p>
                    <h2 className="text-2xl font-black">Pinal Growth Signals</h2>
                  </div>
                  <span className="rounded-full bg-[#2d5a3d]/50 px-3 py-1 text-xs font-bold text-[#d9f0c7]">Route Ready</span>
                </div>
                <div className="space-y-3">
                  {[
                    ["Subdivision clusters", "High"],
                    ["Move-in activity", "Rising"],
                    ["Water treatment fit", "Strong"],
                    ["Bad records removed", "Cleaned"],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between rounded-2xl border border-[#fed7aa]/10 bg-[#21170f] p-4">
                      <span className="text-[#f5dec4]">{label}</span>
                      <span className="font-bold text-[#fbbf24]">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#21170f] px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <p className="mb-6 text-sm font-bold uppercase tracking-[0.28em] text-[#fbbf24]">Built for teams like</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {services.map((service) => (
              <div key={service} className="rounded-2xl border border-[#fed7aa]/10 bg-[#fff7ed]/[0.045] px-4 py-4 text-center text-sm font-semibold text-[#fdebd3]">
                {service}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#d97706]/20 bg-[#2a1b10] px-6 py-20 lg:px-12">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#fbbf24]">The problem</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight">Stop guessing where to market.</h2>
            <p className="mt-5 text-lg leading-8 text-[#f5dec4]">
              Most contractors spend money on broad ads, stale lists, random mailers, or neighborhoods that are not ready to buy. By the time a homeowner asks for quotes, everyone is already fighting for the same job.
            </p>
          </div>
          <div className="grid gap-4">
            {["Random mailers", "Overpriced shared leads", "Broad ads with weak targeting", "Neighborhoods with low service demand", "Chasing jobs after competitors got there"].map((item) => (
              <div key={item} className="rounded-2xl border border-[#fed7aa]/10 bg-[#17120d]/80 p-5 text-[#fdebd3]">
                <span className="font-black text-[#c2410c]">×</span> {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#17120d] px-6 py-20 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#fbbf24]">The solution</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight">We show you where demand is forming now.</h2>
            <p className="mt-5 text-lg leading-8 text-[#f5dec4]">
              Each report cleans local market signals into practical campaign intelligence. You get a clearer view of where to focus, which areas fit your service, and how to organize outreach without wasting routes.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reportItems.map((item) => (
              <div key={item} className="rounded-3xl border border-[#fed7aa]/10 bg-[#fff7ed]/[0.045] p-6">
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#2d5a3d]/50 text-[#d9f0c7]">✓</div>
                <h3 className="text-lg font-bold text-[#fff7ed]">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#21170f] px-6 py-20 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#fbbf24]">Simple offers</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight">Start with one report. Scale only if it works.</h2>
            <p className="mt-5 text-lg leading-8 text-[#f5dec4]">
              No bloated software subscription required. Start with a focused intelligence drop for your market and use it to test outreach, routing, and campaign timing.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {pricing.map((plan) => (
              <div key={plan.name} className={`rounded-[2rem] border p-7 ${plan.featured ? "border-[#f59e0b]/50 bg-[#c2410c]/15 shadow-2xl shadow-[#c2410c]/10" : "border-[#fed7aa]/10 bg-[#fff7ed]/[0.045]"}`}>
                {plan.featured && <p className="mb-4 inline-block rounded-full bg-[#f59e0b]/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#fed7aa]">Best for repeat marketing</p>}
                <h3 className="text-2xl font-black">{plan.name}</h3>
                <p className="mt-3 text-4xl font-black text-[#fbbf24]">{plan.price}</p>
                <p className="mt-4 min-h-[56px] leading-7 text-[#f5dec4]">{plan.note}</p>
                <ul className="mt-6 space-y-3 text-sm text-[#fdebd3]">
                  {plan.items.map((item) => (
                    <li key={item}>✓ {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#d97706]/20 bg-[#2a1b10] px-6 py-20 lg:px-12">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <div className="mb-5 inline-block rounded-full border border-[#86a873]/30 bg-[#2d5a3d]/40 px-4 py-2 text-sm text-[#d9f0c7]">
              Arizona-first intelligence layer
            </div>
            <h2 className="text-4xl font-black tracking-tight">Born in Pinal County. Built to expand.</h2>
            <p className="mt-5 text-lg leading-8 text-[#f5dec4]">
              We started in one of Arizona’s fastest-growing housing corridors because growth leaves patterns. Patterns create opportunity. The model can expand into any market where clean local signals exist.
            </p>
          </div>
          <div className="rounded-[2rem] border border-[#fed7aa]/10 bg-[#17120d]/80 p-7">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#fbbf24]">Positioning promise</p>
            <p className="mt-4 text-2xl font-black leading-tight">
              Not creepy targeting. Not scraped spam lists. Just cleaner territory intelligence for better local marketing decisions.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#17120d] px-6 py-20 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#fbbf24]">FAQ</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight">Plain answers before you ask.</h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {[
              ["Is this legal?", "Yes. We use lawful market information and transform it into business intelligence reports."],
              ["Is this a lead list?", "No. It is smarter territory intelligence so your team can market with better timing and focus."],
              ["Who is this best for?", "Local companies that serve homeowners and want to focus outreach by neighborhood, route, or growth zone."],
            ].map(([q, a]) => (
              <div key={q} className="rounded-3xl border border-[#fed7aa]/10 bg-[#fff7ed]/[0.045] p-6">
                <h3 className="text-xl font-black">{q}</h3>
                <p className="mt-3 leading-7 text-[#f5dec4]">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#21170f] px-6 py-20 lg:px-12">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-[#f59e0b]/25 bg-[#c2410c]/15 p-8 text-center shadow-2xl shadow-black/30 lg:p-12">
          <h2 className="text-4xl font-black tracking-tight">Want to see what your market looks like right now?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#fdebd3]">
            Request a sample intelligence drop and see how your local service area could be organized by growth, timing, and route efficiency.
          </p>
          <a href="mailto:hello@datanerdlabs.com?subject=Sample%20Intelligence%20Drop%20Request" className="mt-8 inline-block rounded-2xl bg-[#c2410c] px-8 py-4 font-black text-white shadow-lg shadow-[#c2410c]/25 hover:bg-[#ea580c]">
            Request Sample Report
          </a>
        </div>
      </section>

      <footer className="border-t border-[#d97706]/20 bg-[#120d09] px-6 py-10 text-center text-sm text-[#c8aa87]">
        Data Nerd Labs — Local intelligence for growing home-service companies.
      </footer>
    </main>
  );
}
