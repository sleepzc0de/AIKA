// Repository — regulations, case studies
const ScreenRepository = () => {
  const [tab, setTab] = useState("regulasi");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState(null);
  const isMobile = useIsMobile();

  return (
    <div className="fade-in">
      <SectionTitle eyebrow="Repository" title="Pusat Pengetahuan BMN" sub="Regulasi, SOP, studi kasus, dan putusan yang terstruktur dan terkurasi." />

      {/* Layer cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 10, marginBottom: 22 }}>
        {[
          { layer: "Layer 1", title: "Regulasi Formal", n: "326", icon: "scales", tone: "brand" },
          { layer: "Layer 2", title: "Juknis & SOP", n: "184", icon: "doc", tone: "success" },
          { layer: "Layer 3", title: "Knowledge Praktisi", n: "247", icon: "users", tone: "warn" },
          { layer: "Layer 4", title: "Putusan & Yurisprudensi", n: "92", icon: "shield", tone: "danger" },
        ].map((l, i) => (
          <Card key={i} className="card-hover" style={{ padding: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, background: `var(--${l.tone}-tint)`, color: `var(--${l.tone})`, display: "grid", placeItems: "center" }}>
                <Icon name={l.icon} size={15} />
              </div>
              <div style={{ fontSize: 10.5, fontWeight: 700, color: "var(--ink-4)", letterSpacing: 0.4, textTransform: "uppercase" }}>{l.layer}</div>
            </div>
            <div style={{ marginTop: 12, fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>{l.n}</div>
            <div style={{ fontSize: 12.5, color: "var(--ink-3)" }}>{l.title}</div>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, borderBottom: "1px solid var(--line)", marginBottom: 16, overflowX: "auto" }}>
        {[
          { id: "regulasi", label: "Regulasi", n: 326 },
          { id: "kasus", label: "Studi Kasus", n: 247 },
          { id: "sop", label: "SOP & Juknis", n: 184 },
          { id: "putusan", label: "Putusan", n: 92 },
        ].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            padding: "10px 14px", fontSize: 13.5, fontWeight: 600,
            color: tab === t.id ? "var(--brand)" : "var(--ink-3)",
            borderBottom: `2px solid ${tab === t.id ? "var(--brand)" : "transparent"}`,
            marginBottom: -1, whiteSpace: "nowrap",
          }}>{t.label} <span style={{ color: "var(--ink-4)", fontWeight: 500, marginLeft: 4 }}>{t.n}</span></button>
        ))}
      </div>

      {/* Toolbar */}
      <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--bg-elev)", border: "1px solid var(--line)", borderRadius: "var(--radius)", padding: "7px 12px", flex: 1, minWidth: 200 }}>
          <Icon name="search" size={15} style={{ color: "var(--ink-4)" }} />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Cari di repository…" style={{ flex: 1, border: 0, outline: 0, background: "transparent", fontSize: 13 }} />
        </div>
        <Button icon="filter">Filter</Button>
        <Button icon="plus" kind="primary">Tambah</Button>
      </div>

      {tab === "regulasi" && <RegulasiList q={q} setSelected={setSelected} />}
      {tab === "kasus" && <KasusGrid q={q} />}
      {tab === "sop" && <PlaceholderList kind="SOP" />}
      {tab === "putusan" && <PlaceholderList kind="Putusan" />}

      {selected && <RegulasiSheet item={selected} onClose={() => setSelected(null)} />}
    </div>
  );
};

const RegulasiList = ({ q, setSelected }) => {
  const items = window.AIKA_DATA.REGULATIONS.filter(r =>
    !q || (r.title + " " + r.number).toLowerCase().includes(q.toLowerCase())
  );
  return (
    <Card padded={false}>
      {items.map((r, i) => (
        <button key={r.id} onClick={() => setSelected(r)} className="row-hover" style={{
          display: "grid", gridTemplateColumns: "auto 80px 1fr auto",
          gap: 14, padding: "14px 18px", borderTop: i ? "1px solid var(--line)" : "none",
          width: "100%", alignItems: "center", textAlign: "left",
        }}>
          <div style={{
            width: 38, height: 38, borderRadius: 9,
            background: "var(--brand-tint)", color: "var(--brand)",
            display: "grid", placeItems: "center", fontWeight: 700, fontSize: 11,
          }}>{r.type}</div>
          <div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 12.5, fontWeight: 600 }}>{r.number}</div>
            <div style={{ fontSize: 11, color: "var(--ink-4)" }}>{new Date(r.date).toLocaleDateString("id-ID", { year: "numeric", month: "short", day: "numeric" })}</div>
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 2 }}>{r.title}</div>
            <div style={{ fontSize: 12, color: "var(--ink-3)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.summary}</div>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <Pill tone={r.status === "Berlaku" ? "success" : "warn"} size="xs">{r.status}</Pill>
            <Icon name="chevRight" size={16} style={{ color: "var(--ink-4)" }} />
          </div>
        </button>
      ))}
    </Card>
  );
};

const KasusGrid = ({ q }) => {
  const items = window.AIKA_DATA.CASE_STUDIES.filter(c =>
    !q || (c.title + " " + c.unit).toLowerCase().includes(q.toLowerCase())
  );
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 12 }}>
      {items.map(c => (
        <Card key={c.id} className="card-hover">
          <div style={{ display: "flex", gap: 6, marginBottom: 8, flexWrap: "wrap" }}>
            <Pill tone="success" size="xs" icon="check">Terverifikasi</Pill>
            {c.tags.map(t => <Pill key={t} size="xs">{t}</Pill>)}
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 700, lineHeight: 1.3, marginBottom: 6 }}>{c.title}</div>
          <div style={{ fontSize: 12, color: "var(--ink-3)", marginBottom: 10 }}>{c.unit} · {c.year}</div>
          <div style={{ fontSize: 13, color: "var(--ink-2)", lineHeight: 1.55 }}>{c.summary}</div>
          <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid var(--line)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Avatar name={c.contributor} size={22} color="#7c5cff" />
              <span style={{ fontSize: 12, color: "var(--ink-3)" }}>{c.contributor}</span>
            </div>
            <Button kind="ghost" size="sm" iconRight="arrowRight">Detail</Button>
          </div>
        </Card>
      ))}
    </div>
  );
};

const PlaceholderList = ({ kind }) => (
  <Card>
    <div className="stripe-bg" style={{ height: 200, borderRadius: 8, display: "grid", placeItems: "center", color: "var(--ink-4)", fontFamily: "var(--font-mono)", fontSize: 12 }}>
      {kind} list — populated saat repository diisi
    </div>
  </Card>
);

const RegulasiSheet = ({ item, onClose }) => (
  <div onClick={onClose} style={{
    position: "fixed", inset: 0, background: "rgba(11,18,32,0.5)", backdropFilter: "blur(4px)",
    display: "grid", placeItems: "center", zIndex: 200, padding: 16,
    animation: "fadeIn .2s",
  }}>
    <div onClick={e => e.stopPropagation()} className="slide-up" style={{
      background: "var(--bg-elev)", borderRadius: "var(--radius-xl)",
      width: "100%", maxWidth: 720, maxHeight: "85vh", overflow: "auto",
      border: "1px solid var(--line)",
    }}>
      <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--line)", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
            <Pill tone="brand" size="xs">{item.type}</Pill>
            <Pill tone="success" size="xs">{item.status}</Pill>
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 600, color: "var(--ink-3)" }}>{item.number}</div>
          <h3 style={{ margin: "4px 0 0", fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>{item.title}</h3>
        </div>
        <button onClick={onClose} className="icon-btn" style={{ padding: 8, borderRadius: 8, color: "var(--ink-3)" }}><Icon name="close" size={18} /></button>
      </div>
      <div style={{ padding: "20px 24px" }}>
        <div style={{ fontSize: 13.5, lineHeight: 1.65, color: "var(--ink-2)", marginBottom: 18 }}>{item.summary}</div>

        <div style={{ fontSize: 11.5, fontWeight: 700, color: "var(--ink-4)", letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 8 }}>Pasal Terkait</div>
        <div style={{ background: "var(--bg-sunken)", borderRadius: 8, padding: 14, fontSize: 13, lineHeight: 1.6, color: "var(--ink-2)", marginBottom: 18, borderLeft: "3px solid var(--brand)" }}>
          <strong>Pasal 14.</strong> Penghapusan Barang Milik Negara dapat dilakukan karena: a) penyerahan kepada Pengelola Barang; b) pengalihan status penggunaan; c) pemindahtanganan; d) pemusnahan; <strong>e) sebab-sebab lain di luar kemampuan Pengguna Barang yang secara normal dapat diperkirakan wajar menjadi penyebab penghapusan.</strong>
        </div>

        <div style={{ fontSize: 11.5, fontWeight: 700, color: "var(--ink-4)", letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 8 }}>Regulasi Terkait</div>
        <div style={{ display: "grid", gap: 6 }}>
          {window.AIKA_DATA.REGULATIONS.slice(0, 3).filter(r => r.id !== item.id).map(r => (
            <div key={r.id} className="row-hover" style={{ display: "flex", gap: 10, padding: "10px 12px", borderRadius: 8, border: "1px solid var(--line)", alignItems: "center" }}>
              <Pill tone="brand" size="xs">{r.type}</Pill>
              <span style={{ fontSize: 13, fontWeight: 500, flex: 1 }}>{r.title}</span>
              <Icon name="link" size={14} style={{ color: "var(--ink-4)" }} />
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding: "14px 24px", borderTop: "1px solid var(--line)", display: "flex", gap: 8, justifyContent: "flex-end" }}>
        <Button icon="bookmark">Simpan</Button>
        <Button icon="download">Unduh PDF</Button>
        <Button kind="primary" icon="chat">Tanya Broset</Button>
      </div>
    </div>
  </div>
);

window.ScreenRepository = ScreenRepository;
