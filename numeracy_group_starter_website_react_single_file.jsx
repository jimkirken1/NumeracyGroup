import React from "react";

// Single-file React landing page with an in-app Design Panel.
// Fixes: "ReferenceError: DesignPanel is not defined" by defining all components locally.
// Adds lightweight self-tests (console asserts) so missing components are flagged in DevTools.

export default function NumeracyGroupSite() {
  // --- simple design tokens you can tweak live ---
  const [brand, setBrand] = React.useState("#4f46e5"); // indigo-600
  const [brandName, setBrandName] = React.useState("Numeracy Group");
  const [accent, setAccent] = React.useState("#14b8a6"); // teal-500
  const [rounded, setRounded] = React.useState(16); // border radius in px
  const [heroVariant, setHeroVariant] = React.useState("split"); // split | centered | image

  React.useEffect(() => {
    const root = document.documentElement.style;
    root.setProperty("--brand", brand);
    root.setProperty("--accent", accent);
    root.setProperty("--rounded", `${rounded}px`);
  }, [brand, accent, rounded]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* STYLE PANEL (for design iteration) */}
      <DesignPanel
        brand={brand}
        setBrand={setBrand}
        brandName={brandName}
        setBrandName={setBrandName}
        accent={accent}
        setAccent={setAccent}
        rounded={rounded}
        setRounded={setRounded}
        heroVariant={heroVariant}
        setHeroVariant={setHeroVariant}
      />

      {/* NAV */}
      <header className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#home" className="font-semibold text-xl" style={{ color: "var(--brand)" }}>
            {brandName}
          </a>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#solutions" className="hover:text-indigo-600">Solutions</a>
            <a href="#platform" className="hover:text-indigo-600">Platform</a>
            <a href="#insights" className="hover:text-indigo-600">Insights</a>
            <a href="#clients" className="hover:text-indigo-600">Clients</a>
            <a href="#contact" className="hover:text-indigo-600">Contact</a>
          </nav>
          <a href="#contact" className="md:inline-block hidden rounded-full text-white px-4 py-2 text-sm font-medium hover:opacity-90" style={{ background: "var(--brand)" }}>
            Request Demo
          </a>
        </div>
      </header>

      {/* --- HERO VARIANTS --- */}
      <section id="home" className="bg-gradient-to-b from-indigo-50/60 to-transparent">
        {heroVariant === "split" && <HeroSplit brandName={brandName} />}
        {heroVariant === "centered" && <HeroCentered brandName={brandName} />}
        {heroVariant === "image" && <HeroImage brandName={brandName} />} 
      </section>

      {/* SOLUTIONS */}
      <Section id="solutions" title="Solutions">
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <Card
            title="Risk Adjustment"
            desc="Close documentation gaps by flagging likely HCCs that lack sufficient clinical notes so they can be compliantly captured. All surfaced inside the EHR workflow."
          />
          <Card
            title="Cost Containment"
            desc="Dashboards that highlight high-risk, high-needs patients so care teams can intervene early and drive down total cost of care. Delivered directly within the EHR to streamline physician use."
          />
          <Card
            title="Revenue Integrity"
            desc="Safeguard compliance and revenue integrity by surfacing documentation and coding patterns that could create audit risk—integrated into everyday EHR workflows."
          />
        </div>
      </Section>

      {/* PLATFORM OVERVIEW */}
      <Section id="platform" title="Platform">
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          <Feature icon="📊" title="Provider drilldowns" desc="Panel → patient → encounter with action queues, embedded in EHR screens." />
          <Feature icon="🔌" title="Integrations" desc="Snowflake, S3, HL7/ADT, FHIR, payer 837/835, and EHR-native integration." />
          <Feature icon="🔒" title="Security" desc="HIPAA, RBAC, audit logs, PHI minimization." />
        </div>
        <div className="mt-8 rounded-2xl border bg-white p-6" style={{ borderRadius: "var(--rounded)" }}>
          <div className="text-sm text-gray-600 mb-2">Style tile</div>
          <StyleTile />
        </div>
      </Section>

      {/* INSIGHTS */}
      <Section id="insights" title="Insights">
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          <Resource title="2025 Risk Adjustment Trends" tag="Report" />
          <Resource title="Cost Containment Strategies" tag="Whitepaper" />
          <Resource title="Provider Engagement Playbook" tag="Guide" />
        </div>
      </Section>

      {/* CLIENTS / PROJECTED IMPACT */}
      <Section id="clients" title="Projected Impact">
        <ul className="mt-6 grid md:grid-cols-3 gap-6">
          <Case stat="+10%" label="RAF Score Potential" notes="AI-driven documentation analytics, surfaced in EHR workflow." />
          <Case stat="2%" label="Cost Improvement Target" notes="Pilot savings target by focusing on high-needs patients." />
          <Case stat="∞" label="ER Data Access" notes="No integration limits; analytics available directly in workflow." />
        </ul>
      </Section>

      {/* CONTACT */}
      <footer id="contact" className="py-12 bg-gray-900 text-gray-100 mt-16">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
          <div>
            <h4 className="font-semibold">{brandName}</h4>
            <p className="mt-2 text-gray-300 text-sm">AI-driven analytics, integrated into the EHR, to close documentation gaps, reduce total cost of care, and protect revenue integrity.</p>
          </div>
          <div>
            <h4 className="font-semibold">Contact</h4>
            <ul className="mt-2 text-sm text-gray-300 space-y-1">
              <li><a href="mailto:info@numeracygroup.com" className="hover:underline">info@numeracygroup.com</a></li>
              <li>123 Innovation Drive, Tucson AZ</li>
              <li>Mon–Fri 9–5</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Follow</h4>
            <ul className="mt-2 text-sm text-gray-300 space-y-1">
              <li><a href="#" className="hover:underline">LinkedIn</a></li>
              <li><a href="#" className="hover:underline">Twitter</a></li>
              <li><a href="#" className="hover:underline">YouTube</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-800">
          <p className="max-w-7xl mx-auto px-4 py-6 text-xs text-gray-400">© {new Date().getFullYear()} {brandName}. All rights reserved.</p>
        </div>
      </footer>

      {/* design token styles */}
      <style>{`
        :root { --brand: #4f46e5; --accent: #14b8a6; --rounded: ${rounded}px; }
        .btn-brand { background: var(--brand); color:#fff; }
        .chip { border:1px solid #e5e7eb; padding:2px 8px; border-radius: 9999px; font-size:12px; }
      `}</style>
    </div>
  );
}

/* ---------------- COMPONENTS ---------------- */
function DesignPanel({ brand, setBrand, brandName, setBrandName, accent, setAccent, rounded, setRounded, heroVariant, setHeroVariant }) {
  return (
    <div className="border-b bg-white">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap gap-4 items-center text-sm">
        <span className="font-medium">Design panel</span>
        <label className="flex items-center gap-2">Brand name
          <input value={brandName} onChange={(e) => setBrandName(e.target.value)} className="border rounded px-2 py-1" />
        </label>
        <label className="flex items-center gap-2">Brand color
          <input type="color" value={brand} onChange={(e) => setBrand(e.target.value)} />
        </label>
        <label className="flex items-center gap-2">Accent
          <input type="color" value={accent} onChange={(e) => setAccent(e.target.value)} />
        </label>
        <label className="flex items-center gap-2">Radius
          <input type="range" min={0} max={28} value={rounded} onChange={(e) => setRounded(Number(e.target.value))} />
        </label>
        <div className="flex items-center gap-2">Hero:
          {["split", "centered", "image"].map((v) => (
            <button key={v} onClick={() => setHeroVariant(v)} className={`chip ${heroVariant === v ? "bg-gray-100 border-gray-300" : ""}`}>{v}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

function HeroSplit({ brandName }) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h1 className="text-3xl md:text-5xl font-bold leading-tight">Healthcare Analytics to Power Better Outcomes</h1>
        <p className="mt-4 text-gray-600">
          {brandName} provides AI-driven insights for ACOs, provider groups, and health plans to close documentation gaps for more accurate risk adjustment, target high-risk patients to lower total cost of care, and safeguard revenue integrity through early detection of audit-risk documentation.
        </p>
        <div className="mt-6 flex gap-3">
          <a href="#solutions" className="rounded-full text-white px-5 py-3 text-sm font-semibold hover:opacity-90" style={{ background: "var(--brand)" }}>Explore Solutions</a>
          <a href="#contact" className="rounded-full bg-white border px-5 py-3 text-sm font-semibold hover:bg-gray-50">Schedule Demo</a>
        </div>
      </div>
      <div className="md:pl-8">
        <div className="aspect-[4/3] rounded-2xl bg-white border shadow-sm grid grid-cols-2 p-4 gap-4" style={{ borderRadius: "var(--rounded)" }}>
          <Stat kpi="+10%" label="RAF Score Potential" sub="AI-driven analytics" />
          <Stat kpi="2%" label="Cost Improvement Target" sub="Pilot savings target" />
          <Stat kpi="100+" label="Years Combined Experience" sub="Four founders, decades each" />
          <Stat kpi="∞" label="ER Data Access" sub="No limits on integration" />
        </div>
      </div>
    </div>
  );
}

function HeroCentered({ brandName }) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-24 text-center">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs" style={{ background: "#eef2ff", color: "var(--brand)" }}>
        <span>HIPAA-ready</span>
        <span>•</span>
        <span>Snowflake-native</span>
        <span>•</span>
        <span>Provider-first UX</span>
      </div>
      <h1 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight">Actionable analytics for value-based care</h1>
      <p className="mt-4 text-gray-600">
        {brandName} provides AI-driven insights for ACOs, provider groups, and health plans to close documentation gaps for more accurate risk adjustment, target high-risk patients to lower total cost of care, and safeguard revenue integrity through early detection of audit-risk documentation.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <a href="#solutions" className="rounded-full text-white px-5 py-3 text-sm font-semibold hover:opacity-90" style={{ background: "var(--brand)" }}>Explore Solutions</a>
        <a href="#contact" className="rounded-full bg-white border px-5 py-3 text-sm font-semibold hover:bg-gray-50">Get a Demo</a>
      </div>
    </div>
  );
}

function HeroImage({ brandName }) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20 grid md:grid-cols-12 gap-8 items-center">
      <div className="md:col-span-7">
        <h1 className="text-3xl md:text-5xl font-bold leading-tight">{brandName}: AI that meets clinicians where they work</h1>
        <p className="mt-4 text-gray-600">
          {brandName} provides AI-driven insights for ACOs, provider groups, and health plans to close documentation gaps for more accurate risk adjustment, target high-risk patients to lower total cost of care, and safeguard revenue integrity through early detection of audit-risk documentation.
        </p>
        <div className="mt-6 flex gap-3">
          <a href="#solutions" className="rounded-full text-white px-5 py-3 text-sm font-semibold hover:opacity-90" style={{ background: "var(--brand)" }}>See Modules</a>
          <a href="#contact" className="rounded-full bg-white border px-5 py-3 text-sm font-semibold hover:bg-gray-50">Talk to us</a>
        </div>
      </div>
      <div className="md:col-span-5">
        <div className="aspect-square rounded-2xl border bg-white p-6" style={{ borderRadius: "var(--rounded)" }}>
          <div className="text-sm text-gray-500">Placeholder for product shot / chart</div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Tile label="RAF uplift" value="+0.18" />
            <Tile label="Avoidable ED" value="-23%" />
            <Tile label="Denials" value="-14%" />
            <Tile label="AR days" value="-7.5" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
        {children}
      </div>
    </section>
  );
}

function Card({ title, desc }) {
  return (
    <div className="rounded-2xl border p-5 bg-white shadow-sm" style={{ borderRadius: "var(--rounded)" }}>
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-2 text-gray-600 text-sm">{desc}</p>
      <a href="#contact" className="inline-block mt-4 text-sm font-medium" style={{ color: "var(--brand)" }}>Learn more →</a>
    </div>
  );
}

function Feature({ icon, title, desc }) {
  return (
    <div className="rounded-2xl border p-5 bg-white" style={{ borderRadius: "var(--rounded)" }}>
      <div className="text-2xl" aria-hidden>{icon}</div>
      <div className="mt-2 font-semibold">{title}</div>
      <div className="text-sm text-gray-600">{desc}</div>
    </div>
  );
}

function Resource({ title, tag }) {
  return (
    <div className="rounded-2xl border p-5 bg-white shadow-sm" style={{ borderRadius: "var(--rounded)" }}>
      <span className="inline-block text-[10px] px-2 py-1 rounded-full" style={{ background: "#e0f2fe", color: "#0369a1" }}>{tag}</span>
      <h3 className="mt-2 font-semibold">{title}</h3>
      <a href="#contact" className="inline-block mt-2 text-sm font-medium" style={{ color: "var(--brand)" }}>View →</a>
    </div>
  );
}

function Case({ stat, label, notes }) {
  return (
    <li className="rounded-2xl border p-5 bg-white shadow-sm" style={{ borderRadius: "var(--rounded)" }}>
      <div className="text-2xl font-bold" style={{ color: "var(--brand)" }}>{stat}</div>
      <div className="mt-1 font-medium">{label}</div>
      <div className="text-sm text-gray-600">{notes}</div>
    </li>
  );
}

function Stat({ kpi, label, sub }) {
  return (
    <div className="rounded-xl border p-4" style={{ borderRadius: "var(--rounded)" }}>
      <div className="text-2xl font-bold" style={{ color: "var(--brand)" }}>{kpi}</div>
      <div className="text-xs text-gray-500">{label}</div>
      {sub && <div className="text-[10px] text-gray-400/90 italic mt-1">{sub}</div>}
    </div>
  );
}

function Tile({ label, value, sub }) {
  return (
    <div className="rounded-xl border p-4 text-center" style={{ borderRadius: "var(--rounded)" }}>
      <div className="text-xs text-gray-500">{label}</div>
      {sub && <div className="text-[10px] text-gray-400/90 italic mt-1">{sub}</div>}
      <div className="text-xl font-semibold" style={{ color: "var(--brand)" }}>{value}</div>
    </div>
  );
}

function StyleTile() {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {/* Palette */}
      <div>
        <div className="text-sm font-medium mb-2">Colors</div>
        <div className="grid grid-cols-6 gap-2">
          {["#111827", "#4b5563", "#9ca3af", "#e5e7eb", "#4f46e5", "#14b8a6"].map((c) => (
            <div key={c} className="h-8 rounded" style={{ background: c }} title={c}></div>
          ))}
        </div>
      </div>
      {/* Typography */}
      <div>
        <div className="text-sm font-medium mb-2">Type scale</div>
        <div className="space-y-1">
          <div className="text-3xl font-bold">Heading XL</div>
          <div className="text-xl font-semibold">Heading L</div>
          <div className="text-base">Body</div>
          <div className="text-sm text-gray-600">Caption</div>
        </div>
      </div>
      {/* Components */}
      <div>
        <div className="text-sm font-medium mb-2">Buttons</div>
        <div className="flex gap-2">
          <button className="px-3 py-2 rounded text-white" style={{ background: "var(--brand)" }}>Primary</button>
          <button className="px-3 py-2 rounded border">Secondary</button>
          <button className="px-3 py-2 rounded text-white" style={{ background: "var(--accent)" }}>Accent</button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- SELF-TESTS (dev console) ---------------- */
(function selfTests() {
  const isDev = typeof window !== "undefined" && (typeof process === "undefined" || process.env?.NODE_ENV !== "production");
  if (!isDev) return;
  try {
    console.assert(typeof DesignPanel === "function", "DesignPanel should be defined");
    console.assert(typeof HeroSplit === "function", "HeroSplit should be defined");
    console.assert(typeof HeroCentered === "function", "HeroCentered should be defined");
    console.assert(typeof HeroImage === "function", "HeroImage should be defined");
    console.assert(typeof Section === "function", "Section should be defined");
    console.assert(typeof Card === "function", "Card should be defined");
    console.assert(typeof Feature === "function", "Feature should be defined");
    console.assert(typeof Resource === "function", "Resource should be defined");
    console.assert(typeof Case === "function", "Case should be defined");
    console.assert(typeof Stat === "function", "Stat should be defined");
    console.assert(typeof Tile === "function", "Tile should be defined");
    console.assert(typeof StyleTile === "function", "StyleTile should be defined");
  } catch (e) {
    console.error("Self-tests failed", e);
  }
})();
