import React, { useState } from "react";
import {
  Search, ShieldCheck, ClipboardCheck, Sparkles,
  Car, HeartPulse, Home as HomeIcon, Plane,
  Camera, Bell, Wrench, Stethoscope, ChevronRight, Check,
} from "lucide-react";

const COLOR = {
  maroon: "#6B1029",
  maroonDark: "#470B1B",
  maroonTint: "#F4E7EA",
  gold: "#C9A227",
  goldDark: "#8F6E13",
  goldTint: "#FAF3DE",
  paper: "#FAF6EF",
  surface: "#FFFFFF",
  ink: "#241713",
  ink2: "#6E6259",
  ink3: "#A79C8E",
  line: "#E6DDCE",
  success: "#2F6F4E",
  successBg: "#E7F1EA",
  warn: "#B8791F",
  warnBg: "#FBF0DE",
};

const FONT_DISPLAY = "'Fraunces', Georgia, serif";
const FONT_BODY = "'IBM Plex Sans', system-ui, sans-serif";
const FONT_MONO = "'IBM Plex Mono', monospace";

function Ring({ pct, size = 52, color = COLOR.maroon }) {
  const stroke = 4;
  const r = (size - stroke * 2) / 2;
  const c = 2 * Math.PI * r;
  const off = c - (pct / 100) * c;
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={COLOR.line} strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke}
          strokeLinecap="round" strokeDasharray={c} strokeDashoffset={off} />
      </svg>
      <div style={{
        position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: FONT_MONO, fontSize: 11, fontWeight: 500, color: COLOR.ink,
      }}>{pct}%</div>
    </div>
  );
}

function Chip({ children, tone = "ok" }) {
  const tones = {
    ok: { bg: COLOR.successBg, fg: COLOR.success },
    warn: { bg: COLOR.warnBg, fg: COLOR.warn },
    gold: { bg: COLOR.goldTint, fg: COLOR.goldDark },
  };
  const t = tones[tone];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", padding: "4px 10px", borderRadius: 20,
      fontSize: 11, fontWeight: 500, background: t.bg, color: t.fg,
    }}>{children}</span>
  );
}

function Card({ children, style, onClick }) {
  return (
    <div onClick={onClick} style={{
      background: COLOR.surface, border: `0.5px solid ${COLOR.line}`, borderRadius: 14,
      padding: "14px 16px", marginBottom: 10, cursor: onClick ? "pointer" : "default", ...style,
    }}>{children}</div>
  );
}

function Btn({ children, onClick, variant = "solid", style }) {
  const solid = { background: COLOR.maroon, color: "#fff", border: `0.5px solid ${COLOR.maroon}` };
  const ghost = { background: "transparent", color: COLOR.maroon, border: `0.5px solid ${COLOR.line}` };
  return (
    <button onClick={onClick} style={{
      fontFamily: FONT_BODY, fontWeight: 500, fontSize: 14, padding: 12, borderRadius: 10,
      width: "100%", textAlign: "center", cursor: "pointer", ...(variant === "solid" ? solid : ghost), ...style,
    }}>{children}</button>
  );
}

function TopBar({ title, sub }) {
  return (
    <div style={{ padding: "20px 20px 12px", background: COLOR.surface, borderBottom: `0.5px solid ${COLOR.line}` }}>
      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 20, fontWeight: 500, color: COLOR.ink }}>{title}</div>
      <div style={{ fontSize: 12, color: COLOR.ink2, marginTop: 2 }}>{sub}</div>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{
      fontSize: 11, letterSpacing: "0.04em", textTransform: "uppercase", color: COLOR.ink3,
      fontWeight: 500, margin: "18px 0 10px",
    }}>{children}</div>
  );
}

const QUESTIONS = [
  { q: "What are we protecting today?", opts: [
    { id: "car", label: "My vehicle", Icon: Car },
    { id: "health", label: "Myself & family", Icon: HeartPulse },
    { id: "home", label: "My home", Icon: HomeIcon },
  ]},
  { q: "How would you describe your risk appetite?", opts: [
    { id: "low", label: "Play it safe — maximum cover", Icon: Check },
    { id: "mid", label: "Balanced — cover the essentials", Icon: Check },
    { id: "high", label: "Lean — lowest premium possible", Icon: Check },
  ]},
];

function DiscoverScreen({ toast }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const choose = (i, id) => {
    setAnswers((a) => ({ ...a, [i]: id }));
    setTimeout(() => setStep(i + 1), 200);
  };

  if (step < QUESTIONS.length) {
    const s = QUESTIONS[step];
    return (
      <>
        <TopBar title="Find your cover" sub="2 quick questions, no jargon" />
        <div style={{ padding: "16px 18px 90px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 14 }}>
            {QUESTIONS.map((_, i) => (
              <React.Fragment key={i}>
                <div style={{
                  width: 8, height: 8, borderRadius: "50%",
                  background: i < step ? COLOR.success : i === step ? COLOR.maroon : COLOR.line,
                }} />
                {i < QUESTIONS.length - 1 && <div style={{ flex: 1, height: 2, background: i < step ? COLOR.success : COLOR.line }} />}
              </React.Fragment>
            ))}
          </div>
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 20, fontWeight: 500, color: COLOR.ink, marginBottom: 16 }}>{s.q}</div>
          {s.opts.map((o) => {
            const selected = answers[step] === o.id;
            return (
              <div key={o.id} onClick={() => choose(step, o.id)} style={{
                display: "flex", alignItems: "center", gap: 10, padding: "12px 14px",
                border: `0.5px solid ${selected ? COLOR.maroon : COLOR.line}`, borderRadius: 12, marginBottom: 8,
                cursor: "pointer", fontSize: 14, background: selected ? COLOR.maroonTint : COLOR.surface,
                color: selected ? COLOR.maroonDark : COLOR.ink, fontWeight: selected ? 500 : 400,
              }}>
                <o.Icon size={20} color={selected ? COLOR.maroon : COLOR.ink3} />
                <div>{o.label}</div>
              </div>
            );
          })}
        </div>
      </>
    );
  }

  return (
    <>
      <TopBar title="Your match" sub="Based on what you told us" />
      <div style={{ padding: "16px 18px 90px" }}>
        <Card style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <Ring pct={82} size={56} color={COLOR.maroon} />
          <div>
            <div style={{ fontWeight: 500, fontSize: 15 }}>Comprehensive Motor Cover</div>
            <div style={{ fontSize: 12, color: COLOR.ink2, marginTop: 2 }}>Coverage match for your profile</div>
          </div>
        </Card>
        <SectionLabel>Why this plan</SectionLabel>
        <Card>
          <Row label="Own damage + third party" right={<Chip tone="ok">Included</Chip>} />
          <Divider />
          <Row label="Zero depreciation add-on" right={<Chip tone="gold">Recommended</Chip>} />
          <Divider />
          <Row label="Roadside assistance" right={<Chip tone="ok">Included</Chip>} />
        </Card>
        <SectionLabel>Premium</SectionLabel>
        <Card>
          <Row label="Annual premium" right={<span style={{ fontFamily: FONT_MONO, fontWeight: 500, fontSize: 16 }}>₹6,240</span>} />
          <div style={{ fontSize: 12, color: COLOR.ink3, marginTop: 6 }}>No hidden charges — full breakup in next step</div>
        </Card>
        <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
          <Btn variant="ghost" onClick={() => { setStep(0); setAnswers({}); }}>Compare plans</Btn>
          <Btn onClick={() => toast("Redirecting to secure checkout")}>Buy now</Btn>
        </div>
      </div>
    </>
  );
}

function Row({ label, right }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <span style={{ fontSize: 13, color: COLOR.ink2 }}>{label}</span>
      {right}
    </div>
  );
}
function Divider() {
  return <div style={{ height: 0.5, background: COLOR.line, margin: "12px 0" }} />;
}

function VaultScreen({ toast }) {
  const policies = [
    { Icon: HeartPulse, name: "Family Health Shield", num: "HLT-88213", amt: "₹5,00,000", status: "active" },
    { Icon: Car, name: "Comprehensive Motor", num: "MTR-40217", amt: "₹6,240 / yr", status: "active" },
    { Icon: HomeIcon, name: "Home Structure Cover", num: "HOM-11029", amt: "₹35,00,000", status: "active" },
    { Icon: Plane, name: "Travel — Bali trip", num: "TRV-90044", amt: "Ends in 6 days", status: "ending" },
  ];
  return (
    <>
      <TopBar title="Your vault" sub="4 policies, all in one place" />
      <div style={{ padding: "16px 18px 90px" }}>
        <Card style={{ background: COLOR.maroonTint, border: `0.5px solid ${COLOR.maroonTint}` }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <Ring pct={18} size={44} color={COLOR.warn} />
            <div style={{ flex: 1, marginLeft: 12 }}>
              <div style={{ fontWeight: 500, fontSize: 14, color: COLOR.maroonDark }}>Health policy renews in 18 days</div>
              <div style={{ fontSize: 12, color: COLOR.ink2, marginTop: 2 }}>Renew now to keep your 2-year no-claim bonus</div>
            </div>
          </div>
          <div style={{ marginTop: 12 }}>
            <Btn onClick={() => toast("Renewal started — premium locked at ₹14,900")}>Renew now</Btn>
          </div>
        </Card>

        <SectionLabel>Active policies</SectionLabel>
        {policies.map((p) => (
          <Card key={p.num} onClick={() => toast(`Opening ${p.name}`)}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 9, background: COLOR.maroonTint,
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                }}><p.Icon size={18} color={COLOR.maroon} /></div>
                <div>
                  <div style={{ fontWeight: 500, fontSize: 14 }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: COLOR.ink3, fontFamily: FONT_MONO, marginTop: 2 }}>{p.num}</div>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 500, fontSize: 13 }}>{p.amt}</div>
                <div style={{ marginTop: 4 }}>
                  <Chip tone={p.status === "active" ? "ok" : "warn"}>{p.status === "active" ? "Active" : "Ending soon"}</Chip>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}

function ClaimsScreen({ toast }) {
  const [claimStep, setClaimStep] = useState(1);
  const steps = ["Report", "Documents", "Assessment", "Payout"];
  const advance = () => {
    if (claimStep < 3) { setClaimStep((s) => s + 1); toast("Photos uploaded — moving to assessment"); }
    else toast("Claim already at final stage");
  };
  return (
    <>
      <TopBar title="File a claim" sub="Guided, camera-first, no branch visit" />
      <div style={{ padding: "16px 18px 90px" }}>
        <Card>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
            <span style={{ fontSize: 12, color: COLOR.ink2, fontWeight: 500 }}>CLM-77291 — Motor</span>
            <Chip tone="gold">In review</Chip>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
            {steps.map((st, i) => (
              <React.Fragment key={st}>
                <div style={{ flex: 1, textAlign: "center" }}>
                  <div style={{
                    width: 10, height: 10, borderRadius: "50%", margin: "0 auto 6px",
                    background: i < claimStep ? COLOR.success : i === claimStep ? COLOR.maroon : COLOR.line,
                  }} />
                  <div style={{ fontSize: 10, color: i <= claimStep ? COLOR.ink : COLOR.ink3 }}>{st}</div>
                </div>
                {i < steps.length - 1 && <div style={{ flex: 1, height: 2, marginTop: 5, background: i < claimStep ? COLOR.success : COLOR.line }} />}
              </React.Fragment>
            ))}
          </div>
        </Card>

        <SectionLabel>Next step</SectionLabel>
        <Card style={{ textAlign: "center", padding: "24px 16px" }}>
          <Camera size={30} color={COLOR.maroon} style={{ margin: "0 auto 10px" }} />
          <div style={{ fontWeight: 500, fontSize: 14, marginBottom: 4 }}>Upload photos of the damage</div>
          <div style={{ fontSize: 12, color: COLOR.ink2, marginBottom: 14 }}>4 angles — our AI checks image quality instantly</div>
          <Btn onClick={advance}>Open camera</Btn>
        </Card>

        <SectionLabel>Estimated timeline</SectionLabel>
        <Card>
          <Row label="Assessment" right={<span style={{ fontSize: 13 }}>1–2 business days</span>} />
          <Divider />
          <Row label="Payout to account" right={<span style={{ fontSize: 13 }}>Within 24hrs of approval</span>} />
        </Card>
      </div>
    </>
  );
}

function ServicesScreen({ toast }) {
  const svcs = [
    { Icon: Wrench, name: "Vehicle servicing", desc: "Book a garage slot, cashless where covered" },
    { Icon: Stethoscope, name: "Telemedicine", desc: "Talk to a doctor in minutes, no policy paperwork" },
    { Icon: HomeIcon, name: "Home assistance", desc: "Plumber, electrician — on-demand, vetted" },
    { Icon: Bell, name: "Emergency support", desc: "24x7 roadside & medical helpline" },
  ];
  return (
    <>
      <TopBar title="Beyond insurance" sub="Everyday help for policyholders" />
      <div style={{ padding: "16px 18px 90px" }}>
        <Card style={{ background: COLOR.goldTint, border: `0.5px solid ${COLOR.goldTint}` }}>
          <div style={{ fontSize: 13, color: COLOR.goldDark, fontWeight: 500 }}>You've used 3 services this year</div>
          <div style={{ fontSize: 12, color: COLOR.ink2, marginTop: 2 }}>Engaged policyholders renew 2.3x more often</div>
        </Card>
        <SectionLabel>Available now</SectionLabel>
        {svcs.map((s) => (
          <Card key={s.name} onClick={() => toast(`${s.name} — connecting you now`)}>
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <div style={{
                width: 36, height: 36, borderRadius: 9, background: COLOR.maroonTint,
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}><s.Icon size={18} color={COLOR.maroon} /></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 500, fontSize: 14 }}>{s.name}</div>
                <div style={{ fontSize: 12, color: COLOR.ink2, marginTop: 2 }}>{s.desc}</div>
              </div>
              <ChevronRight size={16} color={COLOR.ink3} style={{ marginTop: 8 }} />
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}

const TABS = [
  { id: "discover", label: "Discover", Icon: Search },
  { id: "vault", label: "Vault", Icon: ShieldCheck },
  { id: "claims", label: "Claims", Icon: ClipboardCheck },
  { id: "services", label: "Services", Icon: Sparkles },
];

export default function InsureFlowPrototype() {
  const [tab, setTab] = useState("discover");
  const [toastMsg, setToastMsg] = useState("");
  const [toastVisible, setToastVisible] = useState(false);

  const toast = (msg) => {
    setToastMsg(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 1600);
  };

  const Screen = { discover: DiscoverScreen, vault: VaultScreen, claims: ClaimsScreen, services: ServicesScreen }[tab];

  return (
    <div style={{
      minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "flex-start",
      padding: "40px 16px", background: COLOR.paper, fontFamily: FONT_BODY,
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { display: none; }
      `}</style>

      <div style={{
        width: 380, height: 780, background: COLOR.surface, borderRadius: 36, border: `8px solid ${COLOR.ink}`,
        overflow: "hidden", display: "flex", flexDirection: "column", position: "relative",
        boxShadow: "0 20px 60px rgba(107,16,41,0.18)",
      }}>
        <div style={{ height: 28, background: COLOR.ink, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <div style={{ width: 80, height: 6, background: "#3a2a25", borderRadius: 4 }} />
        </div>

        <div style={{ flex: 1, overflowY: "auto" }}>
          <Screen toast={toast} />
        </div>

        <div style={{
          display: "flex", background: COLOR.surface, borderTop: `0.5px solid ${COLOR.line}`,
          padding: "8px 6px", flexShrink: 0,
        }}>
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button key={t.id} onClick={() => setTab(t.id)} style={{
                flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
                padding: "6px 0", background: "none", border: "none", cursor: "pointer",
                color: active ? COLOR.maroon : COLOR.ink3, fontFamily: FONT_BODY,
              }}>
                <t.Icon size={20} />
                <span style={{ fontSize: 10, fontWeight: 500 }}>{t.label}</span>
              </button>
            );
          })}
        </div>

        <div style={{
          position: "absolute", left: 16, right: 16, bottom: 90, background: COLOR.ink, color: "#fff",
          fontSize: 13, padding: "12px 14px", borderRadius: 10, textAlign: "center",
          opacity: toastVisible ? 1 : 0, transform: toastVisible ? "translateY(0)" : "translateY(8px)",
          transition: "all .25s ease", pointerEvents: "none", zIndex: 20,
        }}>{toastMsg}</div>
      </div>
    </div>
  );
}
