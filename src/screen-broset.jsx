// Broset — AI chat with citations
const { BROSET_DEMO_QA, REGULATIONS, CASE_STUDIES, TEMPLATES } = window.AIKA_DATA;

const ScreenBroset = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeRef, setActiveRef] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const isMobile = useIsMobile();
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, loading]);

  const sendDemo = () => {
    setMessages([BROSET_DEMO_QA[0]]);
    setLoading(true);
    setTimeout(() => {
      setMessages([BROSET_DEMO_QA[0], BROSET_DEMO_QA[1]]);
      setLoading(false);
    }, 1400);
  };

  const send = () => {
    if (!input.trim()) return;
    if (messages.length === 0 && /banjir|hilang|hanyut|force majeure|hapus/i.test(input)) {
      setMessages([{ role: "user", text: input }]);
      setInput("");
      setLoading(true);
      setTimeout(() => {
        setMessages([{ role: "user", text: input }, BROSET_DEMO_QA[1]]);
        setLoading(false);
      }, 1400);
    } else {
      setMessages(prev => [...prev, { role: "user", text: input }]);
      setInput("");
      setLoading(true);
      setTimeout(() => {
        setMessages(prev => [...prev, { role: "assistant", intro: "Pertanyaan ini sedang saya cari dalam repository. Untuk demo, gunakan contoh kasus banjir bandang atau klik salah satu starter di bawah.", sections: [], refs: [], confidence: 0.6 }]);
        setLoading(false);
      }, 1100);
    }
  };

  const refForMsg = messages.find(m => m.role === "assistant" && m.refs);
  const showRefsPanel = !isMobile && refForMsg && refForMsg.refs.length > 0;

  return (
    <div className="ai-bg fade-in" style={{
      display: "grid",
      gridTemplateColumns: showRefsPanel ? "minmax(0,1fr) 340px" : "minmax(0,1fr)",
      gap: 18,
      minHeight: "calc(100vh - 120px)",
    }}>
      <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* Header */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 9,
              background: "linear-gradient(135deg, var(--brand) 0%, #7c5cff 100%)",
              display: "grid", placeItems: "center", color: "white",
              boxShadow: "0 6px 18px -6px var(--brand)",
            }}><Icon name="sparkle2" size={17} /></div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 19, fontWeight: 700, letterSpacing: "-0.015em" }}>Broset</div>
              <div style={{ fontSize: 11.5, color: "var(--ink-3)" }}>Asisten BMN · RAG dengan repository Kemenkeu</div>
            </div>
            <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
              <Pill tone="success" icon="shield">Citation-grounded</Pill>
              <Pill tone="neutral" icon="lock" size="xs">Internal</Pill>
            </div>
          </div>
        </div>

        {/* Conversation */}
        <div ref={scrollRef} style={{
          flex: 1,
          background: "var(--bg-elev)",
          border: "1px solid var(--line)",
          borderRadius: "var(--radius-xl)",
          padding: isMobile ? 16 : 28,
          overflowY: "auto",
          minHeight: 420,
          maxHeight: "calc(100vh - 280px)",
        }}>
          {messages.length === 0 ? (
            <EmptyState onPick={sendDemo} />
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              {messages.map((m, i) => (
                <Message key={i} m={m} onCite={setActiveRef} feedback={feedback} setFeedback={setFeedback} />
              ))}
              {loading && <ThinkingDots />}
            </div>
          )}
        </div>

        {/* Composer */}
        <Composer input={input} setInput={setInput} onSend={send} />

        <div style={{ marginTop: 10, fontSize: 11, color: "var(--ink-4)", textAlign: "center", padding: "0 12px" }}>
          Broset adalah <em>decision support</em>, bukan pengganti konsultasi resmi ke DJKN. Selalu verifikasi dengan sumber yang tertera.
        </div>
      </div>

      {showRefsPanel && <RefsPanel refs={refForMsg.refs} active={activeRef} setActive={setActiveRef} confidence={refForMsg.confidence} />}
    </div>
  );
};

const EmptyState = ({ onPick }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "30px 20px 10px" }}>
    <div style={{
      width: 64, height: 64, borderRadius: 18,
      background: "linear-gradient(135deg, var(--brand) 0%, #7c5cff 100%)",
      display: "grid", placeItems: "center", color: "white",
      boxShadow: "0 20px 50px -15px var(--brand)",
      marginBottom: 18,
    }}><Icon name="sparkle2" size={30} /></div>
    <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em" }}>Selamat datang di Broset</h2>
    <p style={{ color: "var(--ink-3)", margin: "8px 0 22px", maxWidth: 460, fontSize: 14 }}>
      Tanyakan apa pun tentang pengelolaan BMN. Saya akan menjawab berdasarkan regulasi, SOP, dan studi kasus internal Kemenkeu — dengan sitasi yang dapat ditelusuri.
    </p>

    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 10, width: "100%", maxWidth: 760 }}>
      {[
        { ic: "flame", t: "Penghapusan kendaraan dinas hilang akibat banjir bandang", on: true },
        { ic: "scales", t: "Bagaimana prosedur hibah BMN ke Pemda?" },
        { ic: "doc", t: "Buatkan draft surat permohonan penghapusan ATK" },
        { ic: "info", t: "Apa beda pemindahtanganan dan pemanfaatan?" },
      ].map((s, i) => (
        <button key={i} onClick={s.on ? onPick : undefined} className="card-hover" style={{
          padding: "12px 14px", textAlign: "left",
          background: "var(--bg-sunken)", border: "1px solid var(--line)",
          borderRadius: "var(--radius)",
          display: "flex", gap: 10, alignItems: "flex-start",
          cursor: "pointer", fontSize: 13, color: "var(--ink-2)",
        }}>
          <Icon name={s.ic} size={16} style={{ color: "var(--brand)", marginTop: 1, flexShrink: 0 }} />
          {s.t}
          {s.on && <Pill tone="brand" size="xs">Demo</Pill>}
        </button>
      ))}
    </div>
  </div>
);

const Message = ({ m, onCite, feedback, setFeedback }) => {
  if (m.role === "user") {
    return (
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <div style={{
          maxWidth: "80%", padding: "11px 16px",
          background: "var(--brand)", color: "white",
          borderRadius: "16px 16px 4px 16px",
          fontSize: 14, lineHeight: 1.5,
        }}>{m.text}</div>
      </div>
    );
  }
  return (
    <div className="slide-up" style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
      <div style={{
        width: 30, height: 30, borderRadius: 8, flexShrink: 0,
        background: "linear-gradient(135deg, var(--brand), #7c5cff)",
        display: "grid", placeItems: "center", color: "white",
      }}><Icon name="sparkle2" size={15} /></div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: "var(--ink-2)", marginBottom: 6, display: "flex", gap: 8, alignItems: "center" }}>
          Broset
          {m.confidence != null && (
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, color: m.confidence > 0.85 ? "var(--success)" : "var(--warn)", fontWeight: 600, background: m.confidence > 0.85 ? "var(--success-tint)" : "var(--warn-tint)", padding: "1px 7px", borderRadius: 4 }}>
              <Icon name="shield" size={10} />
              Confidence {Math.round(m.confidence * 100)}%
            </span>
          )}
        </div>
        <div style={{ fontSize: 14, lineHeight: 1.65, color: "var(--ink)" }}>
          {m.intro && <div style={{ marginBottom: 14 }}>{m.intro}</div>}
          {m.sections && m.sections.map((sec, si) => (
            <div key={si} style={{ marginBottom: 14 }}>
              <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 6 }}>{sec.heading}</div>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 6 }}>
                {sec.items.map((it, ii) => (
                  <li key={ii} style={{ display: "flex", gap: 6, alignItems: "baseline" }}>
                    <span style={{ color: "var(--ink-4)", marginTop: 6, width: 6, height: 6, borderRadius: "50%", background: "var(--ink-4)", flexShrink: 0, transform: "translateY(2px)" }} />
                    <span>{it.text}<InlineCite refLabel={citeLabel(it.cite)} onClick={() => onCite(it.cite)} /></span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {/* Action bar */}
        {m.refs && (
          <div style={{ display: "flex", gap: 4, marginTop: 12, alignItems: "center", flexWrap: "wrap" }}>
            <button onClick={() => setFeedback("up")} className="icon-btn" style={{ padding: "6px 8px", borderRadius: 6, color: feedback === "up" ? "var(--success)" : "var(--ink-4)", display: "inline-flex", gap: 5, fontSize: 12, fontWeight: 500 }}>
              <Icon name="thumbsUp" size={14} /> Akurat
            </button>
            <button onClick={() => setFeedback("down")} className="icon-btn" style={{ padding: "6px 8px", borderRadius: 6, color: feedback === "down" ? "var(--danger)" : "var(--ink-4)", display: "inline-flex", gap: 5, fontSize: 12, fontWeight: 500 }}>
              <Icon name="thumbsDown" size={14} /> Perlu koreksi
            </button>
            <span style={{ width: 1, height: 16, background: "var(--line)", margin: "0 4px" }} />
            <button className="icon-btn" style={{ padding: "6px 8px", borderRadius: 6, color: "var(--ink-4)", display: "inline-flex", gap: 5, fontSize: 12, fontWeight: 500 }}>
              <Icon name="bookmark" size={14} /> Simpan
            </button>
            <button className="icon-btn" style={{ padding: "6px 8px", borderRadius: 6, color: "var(--ink-4)", display: "inline-flex", gap: 5, fontSize: 12, fontWeight: 500 }}>
              <Icon name="link" size={14} /> Bagikan
            </button>
            <button className="icon-btn" style={{ padding: "6px 8px", borderRadius: 6, color: "var(--ink-4)", display: "inline-flex", gap: 5, fontSize: 12, fontWeight: 500 }}>
              <Icon name="users" size={14} /> Eskalasi ke ahli
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const citeLabel = (id) => {
  const r = REGULATIONS.find(x => x.id === id);
  if (r) return `${r.type} ${r.number.split("/")[0]}`;
  if (id.startsWith("cs-")) return "Kasus";
  if (id.startsWith("se-")) return "SE";
  if (id.startsWith("t-")) return "Template";
  return "Sumber";
};

const ThinkingDots = () => (
  <div className="slide-up" style={{ display: "flex", gap: 12, alignItems: "center" }}>
    <div style={{ width: 30, height: 30, borderRadius: 8, background: "linear-gradient(135deg, var(--brand), #7c5cff)", display: "grid", placeItems: "center", color: "white" }}>
      <Icon name="sparkle2" size={15} />
    </div>
    <div style={{ display: "flex", gap: 5, padding: "10px 14px", background: "var(--bg-sunken)", borderRadius: "12px 12px 12px 4px" }}>
      {[0, 1, 2].map(i => (
        <span key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--ink-3)", animation: `pulse 1.2s ${i * 0.15}s infinite` }} />
      ))}
      <span style={{ marginLeft: 6, fontSize: 12, color: "var(--ink-3)" }}>Mencari di repository…</span>
    </div>
  </div>
);

const Composer = ({ input, setInput, onSend }) => {
  const onKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); onSend(); }
  };
  return (
    <div style={{
      marginTop: 12, background: "var(--bg-elev)",
      border: "1px solid var(--line-2)", borderRadius: "var(--radius-lg)",
      padding: 12, boxShadow: "var(--shadow-sm)",
      transition: "border-color .15s",
    }}>
      <textarea value={input} onChange={e => setInput(e.target.value)} onKeyDown={onKey}
        rows={1}
        placeholder="Tanyakan tentang regulasi BMN, kasus, atau minta draft dokumen…"
        style={{
          width: "100%", border: 0, outline: 0, resize: "none",
          background: "transparent", fontSize: 14, padding: "4px 6px",
          minHeight: 36, fontFamily: "inherit",
        }} />
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6 }}>
        <button className="icon-btn" style={{ padding: 7, borderRadius: 6, color: "var(--ink-3)" }}><Icon name="paperclip" size={16} /></button>
        <button className="icon-btn" style={{ padding: "5px 10px", borderRadius: 6, color: "var(--ink-3)", fontSize: 12, fontWeight: 500, display: "inline-flex", gap: 5, border: "1px solid var(--line)" }}>
          <Icon name="filter" size={12} /> Sumber: Semua
        </button>
        <span style={{ flex: 1 }} />
        <span style={{ fontSize: 11, color: "var(--ink-4)" }}>Enter untuk kirim · Shift+Enter baris baru</span>
        <Button kind="primary" size="sm" icon="send" onClick={onSend}>Kirim</Button>
      </div>
    </div>
  );
};

const RefsPanel = ({ refs, active, setActive, confidence }) => {
  const cur = refs.find(r => r.id === active) || refs[0];
  return (
    <aside style={{
      background: "var(--bg-elev)", border: "1px solid var(--line)",
      borderRadius: "var(--radius-xl)", padding: 16,
      position: "sticky", top: 80, alignSelf: "flex-start",
      maxHeight: "calc(100vh - 100px)", display: "flex", flexDirection: "column",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 14, fontWeight: 700 }}>Sumber Referensi</div>
          <div style={{ fontSize: 11.5, color: "var(--ink-3)" }}>{refs.length} dokumen tersitasi</div>
        </div>
        <Pill tone="success" icon="check" size="xs">Terverifikasi</Pill>
      </div>

      <div style={{ display: "grid", gap: 6, marginBottom: 14 }}>
        {refs.map(r => (
          <button key={r.id} onClick={() => setActive(r.id)} className="row-hover" style={{
            display: "flex", gap: 10, padding: "9px 10px", textAlign: "left",
            borderRadius: 8, alignItems: "flex-start",
            background: cur.id === r.id ? "var(--brand-tint)" : "transparent",
            border: cur.id === r.id ? "1px solid color-mix(in oklab, var(--brand) 30%, transparent)" : "1px solid transparent",
          }}>
            <div style={{
              width: 28, height: 28, borderRadius: 7,
              background: kindColor(r.kind).bg, color: kindColor(r.kind).fg,
              display: "grid", placeItems: "center", flexShrink: 0,
            }}><Icon name={kindColor(r.kind).icon} size={13} /></div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 10.5, fontWeight: 700, color: "var(--ink-4)", textTransform: "uppercase", letterSpacing: 0.4 }}>{r.kind}</div>
              <div style={{ fontSize: 12.5, fontWeight: 600 }}>{r.label}</div>
            </div>
          </button>
        ))}
      </div>

      <div style={{ borderTop: "1px solid var(--line)", paddingTop: 12, flex: 1, overflowY: "auto" }}>
        <div style={{ fontSize: 11.5, fontWeight: 600, color: "var(--ink-4)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 }}>Cuplikan</div>
        <div style={{
          background: "var(--bg-sunken)", borderRadius: 8, padding: "12px 14px",
          fontSize: 12.5, lineHeight: 1.55, color: "var(--ink-2)",
          borderLeft: "3px solid var(--brand)",
        }}>
          <Icon name="quote" size={14} style={{ color: "var(--brand)", marginRight: 4, verticalAlign: "text-bottom" }} />
          {cur.snippet}
        </div>
        <Button kind="ghost" size="sm" iconRight="arrowRight" style={{ marginTop: 10, padding: "6px 0" }}>Buka sumber lengkap</Button>
      </div>
    </aside>
  );
};

const kindColor = (kind) => ({
  "Regulasi": { bg: "var(--brand-tint)", fg: "var(--brand)", icon: "scales" },
  "Surat Edaran": { bg: "var(--warn-tint)", fg: "var(--warn)", icon: "flag" },
  "Studi Kasus": { bg: "var(--success-tint)", fg: "var(--success)", icon: "bookmark" },
  "Template": { bg: "color-mix(in oklab, #7c5cff 12%, transparent)", fg: "#6d4dff", icon: "doc" },
}[kind] || { bg: "var(--bg-sunken)", fg: "var(--ink-3)", icon: "info" });

window.ScreenBroset = ScreenBroset;
