// Shared UI primitives
const { useState, useEffect, useRef, useMemo, useCallback } = React;

const cls = (...xs) => xs.filter(Boolean).join(" ");

const Button = ({ kind = "default", size = "md", icon, iconRight, children, onClick, style, className, type, disabled }) => {
  const base = {
    display: "inline-flex", alignItems: "center", gap: 8,
    padding: size === "sm" ? "6px 12px" : size === "lg" ? "12px 18px" : "9px 14px",
    fontSize: size === "sm" ? 13 : 14, fontWeight: 600,
    borderRadius: "var(--radius-sm)",
    border: "1px solid transparent",
    transition: "all .15s ease",
    whiteSpace: "nowrap", cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
  };
  const variants = {
    primary: { background: "var(--brand)", color: "white", borderColor: "var(--brand)" },
    default: { background: "var(--bg-elev)", color: "var(--ink)", borderColor: "var(--line)" },
    ghost: { background: "transparent", color: "var(--ink-2)" },
    soft: { background: "var(--brand-tint)", color: "var(--brand-ink)" },
    danger: { background: "var(--danger)", color: "white" },
  };
  return (
    <button type={type || "button"} onClick={onClick} disabled={disabled}
      className={className}
      style={{ ...base, ...variants[kind], ...style }}>
      {icon && <Icon name={icon} size={size === "sm" ? 14 : 16} />}
      {children}
      {iconRight && <Icon name={iconRight} size={size === "sm" ? 14 : 16} />}
    </button>
  );
};

const Card = ({ children, style, padded = true, hoverable, onClick, className }) => (
  <div onClick={onClick} className={className}
    style={{
      background: "var(--bg-elev)",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-lg)",
      padding: padded ? 18 : 0,
      transition: "all .15s ease",
      cursor: onClick ? "pointer" : "default",
      ...(hoverable && { ":hover": {} }),
      ...style,
    }}>
    {children}
  </div>
);

const Pill = ({ children, tone = "neutral", size = "sm", icon }) => {
  const tones = {
    neutral: { bg: "var(--bg-sunken)", fg: "var(--ink-2)", bd: "var(--line)" },
    brand: { bg: "var(--brand-tint)", fg: "var(--brand-ink)", bd: "transparent" },
    success: { bg: "var(--success-tint)", fg: "var(--success)", bd: "transparent" },
    warn: { bg: "var(--warn-tint)", fg: "var(--warn)", bd: "transparent" },
    danger: { bg: "var(--danger-tint)", fg: "var(--danger)", bd: "transparent" },
    ai: { bg: "linear-gradient(90deg,#7c5cff22,#0b5fff22)", fg: "var(--brand)", bd: "transparent" },
  };
  const t = tones[tone];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: size === "xs" ? "2px 7px" : "3px 9px",
      fontSize: size === "xs" ? 10.5 : 11.5,
      fontWeight: 600, letterSpacing: 0.1,
      background: t.bg, color: t.fg,
      border: `1px solid ${t.bd}`,
      borderRadius: 999,
    }}>
      {icon && <Icon name={icon} size={11} />}
      {children}
    </span>
  );
};

const SectionTitle = ({ eyebrow, title, sub, action }) => (
  <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 14, gap: 16 }}>
    <div style={{ minWidth: 0 }}>
      {eyebrow && <div style={{ fontSize: 11.5, fontWeight: 600, color: "var(--ink-4)", textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 6 }}>{eyebrow}</div>}
      <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, letterSpacing: "-0.015em" }}>{title}</h2>
      {sub && <div style={{ marginTop: 4, color: "var(--ink-3)", fontSize: 13.5 }}>{sub}</div>}
    </div>
    {action}
  </div>
);

const Logo = ({ size = 28 }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 9 }}>
    <div style={{
      width: size, height: size, borderRadius: size / 4,
      background: "linear-gradient(135deg, var(--brand) 0%, #7c5cff 100%)",
      display: "grid", placeItems: "center",
      boxShadow: "0 4px 14px -4px rgba(11,95,255,0.5), inset 0 1px 0 rgba(255,255,255,0.3)",
      position: "relative", overflow: "hidden",
    }}>
      <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24" fill="none">
        <path d="M4 20 L12 4 L20 20 M7.5 14 H16.5" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="20" cy="5" r="1.5" fill="white" opacity="0.9" />
      </svg>
    </div>
    <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
      <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 17, letterSpacing: "-0.02em" }}>AIKA</div>
      <div style={{ fontSize: 9.5, color: "var(--ink-4)", marginTop: 2, fontWeight: 500, letterSpacing: 0.4 }}>AI ASET KEMENKEU</div>
    </div>
  </div>
);

const Avatar = ({ name, size = 32, color }) => {
  const initials = name.split(" ").map(p => p[0]).slice(0, 2).join("").toUpperCase();
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: color || "var(--brand)",
      color: "white", fontWeight: 700, fontSize: size * 0.38,
      display: "grid", placeItems: "center",
      flexShrink: 0,
    }}>{initials}</div>
  );
};

const Stat = ({ label, value, delta, deltaTone = "success", icon }) => (
  <div style={{
    background: "var(--bg-elev)", border: "1px solid var(--line)",
    borderRadius: "var(--radius-lg)", padding: 16,
  }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
      <div style={{ fontSize: 12.5, color: "var(--ink-3)", fontWeight: 500 }}>{label}</div>
      {icon && (
        <div style={{ width: 28, height: 28, borderRadius: 8, background: "var(--brand-tint)", color: "var(--brand)", display: "grid", placeItems: "center" }}>
          <Icon name={icon} size={14} />
        </div>
      )}
    </div>
    <div style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 700, marginTop: 8, letterSpacing: "-0.02em" }}>{value}</div>
    {delta && (
      <div style={{ marginTop: 6, fontSize: 12, color: deltaTone === "success" ? "var(--success)" : "var(--danger)", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 3 }}>
        <Icon name={deltaTone === "success" ? "arrowUp" : "arrowUp"} size={11} style={{ transform: deltaTone === "success" ? "none" : "rotate(180deg)" }} />
        {delta}
      </div>
    )}
  </div>
);

const Spinner = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ animation: "spin 1s linear infinite" }}>
    <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="40 60" />
  </svg>
);

const InlineCite = ({ refLabel, onClick }) => (
  <button onClick={onClick} style={{
    display: "inline-flex", alignItems: "center", gap: 4,
    padding: "1px 7px", fontSize: 11, fontWeight: 600,
    background: "var(--brand-tint)", color: "var(--brand-ink)",
    borderRadius: 999, marginLeft: 4, verticalAlign: "baseline",
    border: "1px solid color-mix(in oklab, var(--brand) 30%, transparent)",
  }}>
    <Icon name="link" size={9} />{refLabel}
  </button>
);

// Add keyframes once
if (!document.getElementById("__aika_kf")) {
  const s = document.createElement("style"); s.id = "__aika_kf";
  s.textContent = `
    @keyframes spin { to { transform: rotate(360deg); } }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
    @keyframes slideUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
    @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: .4; } }
    .fade-in { animation: fadeIn .35s ease both; }
    .slide-up { animation: slideUp .4s cubic-bezier(.2,.8,.2,1) both; }

    .nav-item:hover { background: var(--bg-sunken); color: var(--ink); }
    .row-hover:hover { background: var(--bg-sunken); }
    .card-hover:hover { border-color: var(--line-2); transform: translateY(-1px); box-shadow: var(--shadow); }
    .icon-btn:hover { background: var(--bg-sunken); color: var(--ink); }

    .ai-bg {
      background:
        radial-gradient(800px 300px at 100% 0%, color-mix(in oklab, var(--brand) 10%, transparent), transparent 60%),
        radial-gradient(600px 240px at 0% 100%, color-mix(in oklab, #7c5cff 10%, transparent), transparent 60%),
        var(--bg);
    }

    /* Responsive */
    @media (max-width: 900px) {
      .desktop-only { display: none !important; }
      .mobile-stack { flex-direction: column !important; }
    }
    @media (min-width: 901px) {
      .mobile-only { display: none !important; }
    }

    .stripe-bg {
      background-image: repeating-linear-gradient(135deg, var(--line) 0 1px, transparent 1px 8px);
    }
  `;
  document.head.appendChild(s);
}

Object.assign(window, { cls, Button, Card, Pill, SectionTitle, Logo, Avatar, Stat, Spinner, InlineCite });
