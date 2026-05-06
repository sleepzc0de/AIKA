// App shell: sidebar, topbar, role switcher, responsive layout
const { ROLES, NAV } = window.AIKA_DATA;

const Shell = ({ route, setRoute, role, setRole, children, theme, setTheme, density }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false);
  const isMobile = useIsMobile();
  const sidebarCollapsed = false;

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg)" }}>
      {/* Sidebar */}
      {!isMobile && (
        <aside style={{
          width: 232, flexShrink: 0,
          background: "var(--bg-elev)",
          borderRight: "1px solid var(--line)",
          padding: "18px 14px",
          display: "flex", flexDirection: "column", gap: 4,
          position: "sticky", top: 0, height: "100vh",
        }}>
          <div style={{ padding: "4px 6px 14px" }}>
            <Logo />
          </div>

          <NewChatBtn onClick={() => setRoute("broset")} />

          <div style={{ height: 14 }} />
          <NavSection items={NAV} route={route} setRoute={setRoute} />

          <div style={{ flex: 1 }} />

          {/* Role pill */}
          <RoleCard role={role} setRole={setRole} open={roleOpen} setOpen={setRoleOpen} />
        </aside>
      )}

      {/* Mobile drawer */}
      {isMobile && sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)} style={{
          position: "fixed", inset: 0, zIndex: 100, background: "rgba(11,18,32,0.4)", backdropFilter: "blur(2px)",
          animation: "fadeIn .2s",
        }}>
          <aside onClick={e => e.stopPropagation()} style={{
            width: 280, height: "100%", background: "var(--bg-elev)",
            padding: "18px 14px", display: "flex", flexDirection: "column", gap: 4,
            borderRight: "1px solid var(--line)",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4px 6px 14px" }}>
              <Logo />
              <button className="icon-btn" onClick={() => setSidebarOpen(false)} style={{ padding: 6, borderRadius: 6, color: "var(--ink-3)" }}>
                <Icon name="close" size={18} />
              </button>
            </div>
            <NewChatBtn onClick={() => { setRoute("broset"); setSidebarOpen(false); }} />
            <div style={{ height: 14 }} />
            <NavSection items={NAV} route={route} setRoute={(r) => { setRoute(r); setSidebarOpen(false); }} />
            <div style={{ flex: 1 }} />
            <RoleCard role={role} setRole={setRole} open={roleOpen} setOpen={setRoleOpen} />
          </aside>
        </div>
      )}

      {/* Main column */}
      <main style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        {/* Topbar */}
        <header style={{
          height: 60, borderBottom: "1px solid var(--line)",
          background: "color-mix(in oklab, var(--bg-elev) 80%, transparent)",
          backdropFilter: "blur(10px)",
          position: "sticky", top: 0, zIndex: 20,
          display: "flex", alignItems: "center", padding: "0 18px", gap: 12,
        }}>
          {isMobile && (
            <>
              <button className="icon-btn" onClick={() => setSidebarOpen(true)} style={{ padding: 8, borderRadius: 8, color: "var(--ink-2)", marginLeft: -6 }}>
                <Icon name="menu" size={20} />
              </button>
              <Logo size={26} />
              <div style={{ flex: 1 }} />
            </>
          )}
          {!isMobile && <Search />}
          {!isMobile && <div style={{ flex: 1 }} />}
          <TopbarActions theme={theme} setTheme={setTheme} />
        </header>

        <div style={{ flex: 1, padding: isMobile ? "16px 14px 80px" : "26px 32px 60px", maxWidth: 1280, width: "100%", margin: "0 auto" }}>
          {children}
        </div>
      </main>
    </div>
  );
};

const NewChatBtn = ({ onClick }) => (
  <button onClick={onClick} style={{
    display: "flex", alignItems: "center", gap: 9,
    padding: "10px 12px", borderRadius: "var(--radius)",
    background: "linear-gradient(135deg, var(--brand) 0%, #7c5cff 100%)",
    color: "white", fontWeight: 600, fontSize: 13.5,
    boxShadow: "0 6px 18px -8px var(--brand)",
    width: "100%", justifyContent: "flex-start",
  }}>
    <Icon name="sparkle2" size={15} />
    Tanya Broset
    <span style={{ marginLeft: "auto", fontSize: 10.5, opacity: 0.8, fontFamily: "var(--font-mono)" }}>⌘K</span>
  </button>
);

const NavSection = ({ items, route, setRoute }) => (
  <nav style={{ display: "flex", flexDirection: "column", gap: 1 }}>
    <div style={{ fontSize: 10.5, fontWeight: 600, color: "var(--ink-4)", textTransform: "uppercase", letterSpacing: 0.6, padding: "6px 10px 8px" }}>
      Workspace
    </div>
    {items.map(it => {
      const active = route === it.id;
      return (
        <button key={it.id} className="nav-item" onClick={() => setRoute(it.id)}
          style={{
            display: "flex", alignItems: "center", gap: 11,
            padding: "9px 10px", borderRadius: 8,
            color: active ? "var(--brand-ink)" : "var(--ink-2)",
            background: active ? "var(--brand-tint)" : "transparent",
            fontWeight: active ? 600 : 500, fontSize: 13.5,
            transition: "all .15s",
          }}>
          <Icon name={it.icon} size={17} />
          <span>{it.label}</span>
          {it.badge && (
            <span style={{
              marginLeft: "auto", fontSize: 9.5, fontWeight: 700, letterSpacing: 0.3,
              padding: "1px 6px", borderRadius: 4,
              background: it.isAI ? "linear-gradient(90deg,#7c5cff,#0b5fff)" : "var(--ink-4)",
              color: "white",
            }}>{it.badge}</span>
          )}
        </button>
      );
    })}
  </nav>
);

const RoleCard = ({ role, setRole, open, setOpen }) => {
  const cur = ROLES.find(r => r.id === role);
  return (
    <div style={{ position: "relative" }}>
      {open && (
        <div style={{
          position: "absolute", bottom: "calc(100% + 6px)", left: 0, right: 0,
          background: "var(--bg-elev)", border: "1px solid var(--line)",
          borderRadius: "var(--radius)", padding: 5,
          boxShadow: "var(--shadow-lg)", zIndex: 50,
          animation: "slideUp .15s",
        }}>
          <div style={{ fontSize: 10.5, fontWeight: 700, color: "var(--ink-4)", padding: "8px 8px 6px", letterSpacing: 0.5, textTransform: "uppercase" }}>Lihat sebagai</div>
          {ROLES.map(r => (
            <button key={r.id} onClick={() => { setRole(r.id); setOpen(false); }}
              className="row-hover"
              style={{
                display: "flex", alignItems: "center", gap: 10, padding: "8px 8px",
                borderRadius: 6, width: "100%", textAlign: "left",
                background: r.id === role ? "var(--brand-tint)" : "transparent",
              }}>
              <div style={{ width: 28, height: 28, borderRadius: 7, background: r.color + "22", color: r.color, display: "grid", placeItems: "center" }}>
                <Icon name={r.icon} size={14} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 12.5, fontWeight: 600 }}>{r.label}</div>
                <div style={{ fontSize: 10.5, color: "var(--ink-4)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.unit}</div>
              </div>
              {r.id === role && <Icon name="check" size={14} style={{ marginLeft: "auto", color: "var(--brand)" }} />}
            </button>
          ))}
        </div>
      )}
      <button onClick={() => setOpen(!open)} className="row-hover" style={{
        display: "flex", alignItems: "center", gap: 10, padding: "8px 10px",
        borderRadius: "var(--radius)", width: "100%", textAlign: "left",
        border: "1px solid var(--line)", background: "var(--bg)",
      }}>
        <div style={{ width: 30, height: 30, borderRadius: 8, background: cur.color + "22", color: cur.color, display: "grid", placeItems: "center", flexShrink: 0 }}>
          <Icon name={cur.icon} size={15} />
        </div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontSize: 12.5, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{cur.label}</div>
          <div style={{ fontSize: 10.5, color: "var(--ink-4)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{cur.unit}</div>
        </div>
        <Icon name="chevUp" size={14} style={{ color: "var(--ink-4)" }} />
      </button>
    </div>
  );
};

const Search = () => {
  const [v, setV] = useState("");
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 8,
      background: "var(--bg-sunken)", border: "1px solid transparent",
      borderRadius: "var(--radius)", padding: "7px 12px",
      width: 360, maxWidth: "40vw",
    }}>
      <Icon name="search" size={15} style={{ color: "var(--ink-4)" }} />
      <input value={v} onChange={e => setV(e.target.value)}
        placeholder="Cari regulasi, kasus, template…"
        style={{ flex: 1, border: 0, outline: 0, background: "transparent", fontSize: 13 }} />
      <kbd style={{ fontSize: 10.5, color: "var(--ink-4)", fontFamily: "var(--font-mono)", padding: "1px 5px", border: "1px solid var(--line-2)", borderRadius: 4 }}>⌘K</kbd>
    </div>
  );
};

const TopbarActions = ({ theme, setTheme }) => {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
      <button className="icon-btn" style={{ padding: 8, borderRadius: 8, color: "var(--ink-3)", position: "relative" }}>
        <Icon name="bell" size={18} />
        <span style={{ position: "absolute", top: 7, right: 7, width: 7, height: 7, borderRadius: "50%", background: "var(--brand)", border: "2px solid var(--bg-elev)" }} />
      </button>
      <Avatar name="Andi Pratama" size={32} color="var(--brand)" />
    </div>
  );
};

function useIsMobile() {
  const [m, setM] = useState(window.innerWidth < 901);
  useEffect(() => {
    const h = () => setM(window.innerWidth < 901);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return m;
}

window.Shell = Shell;
window.useIsMobile = useIsMobile;
