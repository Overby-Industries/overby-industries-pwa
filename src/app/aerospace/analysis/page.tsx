"use client";

import { useEffect } from "react";
import Image from "next/image";

const POLAR = [
  { a: -4, cl: -0.054, cdi: 0.0002, ld: "—", cm: -0.011 },
  { a: 0, cl: 0.126, cdi: 0.0022, ld: "58.4", cm: -0.089 },
  { a: 4, cl: 0.306, cdi: 0.0114, ld: "26.8", cm: -0.165 },
  { a: 8, cl: 0.485, cdi: 0.028, ld: "17.3", cm: -0.239 },
  { a: 10, cl: 0.573, cdi: 0.039, ld: "14.7", cm: -0.275 },
  { a: 11, cl: 0.616, cdi: 0.0451, ld: "13.7", cm: -0.293 },
  { a: 12, cl: 0.659, cdi: 0.0516, ld: "12.8", cm: -0.31 },
  { a: 14, cl: 0.743, cdi: 0.0658, ld: "11.3", cm: -0.343 },
  { a: 16, cl: 0.826, cdi: 0.0815, ld: "10.1", cm: -0.375 },
];

const FIGS = [
  {
    src: "/helga-analysis-polars.jpg",
    alt: "XFLR5 inviscid polar graphs for Project Helga at 60 m/s",
    label: "Fig. A1 — Polar Graphs, 60 m/s",
    caption:
      "XFLR5 VLM1 results from −4° to 16° angle of attack at 60 m/s sea level: CL, induced drag, pitching moment and centre of pressure. These are inviscid results, so they contain induced drag only.",
  },
  {
    src: "/helga-analysis-induced-angle.jpg",
    alt: "Induced angle distribution across the Project Helga span",
    label: "Fig. A2 — Induced Angle Across the Span",
    caption:
      "Spanwise induced angle for every alpha in the sweep. The low-aspect-ratio double delta carries a strongly non-elliptic loading, which is why the span efficiency sits near 0.68.",
  },
  {
    src: "/helga-tail-before.png",
    alt: "Original tail with gaps between the body, boat-tail elevator and wings",
    label: "Fig. A3 — Tail Junction, Before",
    caption:
      "The original model left gaps where the rear fuselage meets the boat-tail elevator and the wings.",
  },
  {
    src: "/helga-tail-after.png",
    alt: "Blended tail with a thicker elevator root",
    label: "Fig. A4 — Tail Junction, After",
    caption:
      "The current model gives the elevator a thicker, taller root that intersects the body, so the junction is closed and the elevator has more height at the hinge.",
  },
];

const VIEWS = [
  { src: "/helga-v5-perspective.png", alt: "Project Helga v5 — perspective", label: "Perspective" },
  { src: "/helga-v5-plan.png", alt: "Project Helga v5 — plan view", label: "Plan" },
  { src: "/helga-v5-profile.png", alt: "Project Helga v5 — port profile", label: "Profile" },
  { src: "/helga-v5-front.png", alt: "Project Helga v5 — front elevation", label: "Front" },
];

const mono = { fontFamily: "var(--mono)", fontSize: 13, color: "var(--ink-soft)", lineHeight: 1.9 } as const;
const h2 = { fontFamily: "var(--serif)", fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 400, color: "var(--ink)", lineHeight: 1.2, marginBottom: 16 } as const;

export default function AnalysisPage() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".fade-up");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => observer.observe(el));
    document.querySelectorAll<HTMLElement>(".hero-immediate").forEach((el, i) => {
      setTimeout(() => el.classList.add("visible"), 100 + i * 80);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section className="whitepaper-page graph-bg">
      {/* ── Header ── */}
      <div style={{ maxWidth: 900, marginBottom: 72 }}>
        <span className="eyebrow fade-up hero-immediate">Aerospace Division · Project Helga — Analysis</span>
        <h1 className="hero-title fade-up hero-immediate" style={{ transitionDelay: "0.08s", marginBottom: 24 }}>
          Slow-Speed Flight, <em>Run Through XFLR5</em>
        </h1>
        <p className="hero-sub fade-up hero-immediate" style={{ transitionDelay: "0.16s", maxWidth: 700 }}>
          First low-speed aerodynamic analysis of the SSTO-44 Starlifter II airframe: a vortex-lattice sweep at
          60 m/s with the full wing, body and tail, plus a hand estimate of parasitic drag. Results are early
          design numbers, not flight-test data.
        </p>
        <div className="rule-divider fade-up hero-immediate" style={{ transitionDelay: "0.24s", marginTop: 40 }}>
          <div className="diamond" />
        </div>
      </div>

      {/* ── Current model ── */}
      <div style={{ maxWidth: 960, marginBottom: 96 }}>
        <div className="fade-up" style={{ marginBottom: 40 }}>
          <span className="eyebrow">Current Airframe Model</span>
          <h2 style={h2}>
            Rebuilt, Symmetric, <em style={{ fontStyle: "italic", color: "var(--blue)" }}>Gap-Free</em>
          </h2>
          <p style={{ ...mono, maxWidth: 680 }}>
            The XFLR5 plane was cleaned up to a single symmetric body, wing and elevator using real airfoil
            coordinates, and the same model drives the Helga flight simulator. The renders below come straight
            from that model.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))", gap: 24 }}>
          {VIEWS.map(({ src, alt, label }, i) => (
            <div key={label} className="fade-up" style={{ transitionDelay: `${i * 0.06}s` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 12 }}>
                <span style={{ fontFamily: "var(--sans)", fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--gold)" }}>{label}</span>
                <div style={{ flex: 1, height: 1, background: "var(--rule)" }} />
              </div>
              <div style={{ border: "1px solid var(--rule)", background: "var(--surface)" }}>
                <Image src={src} alt={alt} width={1600} height={900} unoptimized style={{ width: "100%", height: "auto", display: "block" }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rule-divider fade-up" style={{ marginBottom: 96 }}><div className="diamond" /></div>

      {/* ── Key numbers ── */}
      <div style={{ maxWidth: 960, marginBottom: 96 }}>
        <div className="fade-up" style={{ marginBottom: 40 }}>
          <span className="eyebrow">Results · 60 m/s, Sea Level</span>
          <h2 style={h2}>
            What the Sweep <em style={{ fontStyle: "italic", color: "var(--blue)" }}>Says</em>
          </h2>
          <p style={{ ...mono, maxWidth: 680 }}>
            Conditions: 79,000 lb, 236.9 m² reference area, 100 ft span, 42.65 ft mean chord, VLM1, body panels
            ignored, α from −4° to 16°.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", border: "1px solid var(--rule)", background: "var(--surface)", marginBottom: 40 }}>
          {[
            { num: "0.126", label: "CL at 0°" },
            { num: "0.045", label: "CL per degree" },
            { num: "≈11.5°", label: "α for level flight\nat 60 m/s" },
            { num: "13.7", label: "Induced-only L/D\nat 11°" },
          ].map(({ num, label }, i) => (
            <div key={label} className="fade-up" style={{ padding: "24px 20px", borderRight: i < 3 ? "1px solid var(--rule)" : "none", textAlign: "center" }}>
              <span style={{ fontFamily: "var(--sans)", fontSize: 28, fontWeight: 800, color: "var(--blue)", display: "block", lineHeight: 1, marginBottom: 8 }}>{num}</span>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-soft)", whiteSpace: "pre-line", lineHeight: 1.6 }}>{label}</div>
            </div>
          ))}
        </div>

        <div className="fade-up" style={{ overflowX: "auto", border: "1px solid var(--rule)", background: "var(--surface)", marginBottom: 40 }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "var(--mono)", fontSize: 12, color: "var(--ink-soft)" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--rule)", color: "var(--ink)" }}>
                {["α (deg)", "CL", "CDi", "CL/CDi", "Cm"].map((h) => (
                  <th key={h} style={{ padding: "12px 16px", textAlign: "right", fontWeight: 600 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {POLAR.map((r) => (
                <tr key={r.a} style={{ borderBottom: "1px solid var(--rule)" }}>
                  <td style={{ padding: "10px 16px", textAlign: "right" }}>{r.a}</td>
                  <td style={{ padding: "10px 16px", textAlign: "right" }}>{r.cl.toFixed(3)}</td>
                  <td style={{ padding: "10px 16px", textAlign: "right" }}>{r.cdi.toFixed(4)}</td>
                  <td style={{ padding: "10px 16px", textAlign: "right" }}>{r.ld}</td>
                  <td style={{ padding: "10px 16px", textAlign: "right" }}>{r.cm.toFixed(3)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {[
            { title: "Trim", color: "var(--blue)", desc: "Cm0 is −0.089 and Cm falls about 0.019 per degree, so the airframe is statically stable but needs elevator deflection to trim at a useful lift coefficient." },
            { title: "Span Efficiency", color: "var(--gold)", desc: "Oswald efficiency is about 0.68 for the low-aspect-ratio double delta, so induced drag is the dominant term at approach alpha." },
            { title: "Parasitic Drag (Estimate)", color: "var(--blue)", desc: "Hand build-up from a 1,069 m² wetted area, Cf ≈ 0.0022 and a 1.2 form factor gives CD0 ≈ 0.012–0.014. At CL 0.67 that is CD ≈ 0.062, L/D ≈ 10.8 and about 32 kN of drag at 60 m/s (±30%)." },
            { title: "Not Yet Available", color: "var(--gold)", desc: "The viscous 3D run did not converge: local strip lift coefficients (1.1–2.0) exceed what 2D XFoil gives for this thin, sharp-edged foil. Stall behaviour is therefore not predicted yet." },
          ].map(({ title, color, desc }, i) => (
            <div key={title} className="cap-card fade-up" style={{ borderLeft: `3px solid ${color}`, transitionDelay: `${i * 0.08}s` }}>
              <div className="cap-title">{title}</div>
              <p className="cap-desc">{desc}</p>
            </div>
          ))}
        </div>
        <p style={{ ...mono, fontSize: 12, maxWidth: 760, marginTop: 24 }}>
          The sweep was run on the earlier tail configuration. The airframe has since been blended and made
          symmetric, so the numbers will be re-run on the current model before being relied on.
        </p>
      </div>

      <div className="rule-divider fade-up" style={{ marginBottom: 96 }}><div className="diamond" /></div>

      {/* ── Figures ── */}
      <div style={{ maxWidth: 960, marginBottom: 96 }}>
        {FIGS.map(({ src, alt, label, caption }, i) => (
          <div key={label} className="fade-up" style={{ marginBottom: 56, transitionDelay: `${i * 0.06}s` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
              <span style={{ fontFamily: "var(--sans)", fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--gold)" }}>{label}</span>
              <div style={{ flex: 1, height: 1, background: "var(--rule)" }} />
            </div>
            <div style={{ border: "1px solid var(--rule)", background: "var(--surface)", overflow: "hidden" }}>
              <Image src={src} alt={alt} width={1389} height={868} unoptimized style={{ width: "100%", height: "auto", display: "block" }} />
            </div>
            <p style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--ink-soft)", lineHeight: 1.8, marginTop: 14, paddingLeft: 16, borderLeft: "2px solid var(--rule)" }}>
              {caption}
            </p>
          </div>
        ))}
      </div>

      <div className="fade-up" style={{ paddingTop: 40, borderTop: "1px solid var(--rule)", maxWidth: 960, display: "flex", gap: 16, flexWrap: "wrap" }}>
        <a href="/aerospace/airframe" className="btn btn-ghost">← Airframe</a>
        <a href="/aerospace" className="btn btn-primary">Aerospace Overview →</a>
      </div>
    </section>
  );
}
